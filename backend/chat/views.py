import os
import json
import logging
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
from openai import OpenAI
from .models import Message
from .serializers import MessageSerializer, ChatRequestSerializer

logger = logging.getLogger(__name__)


# System prompt for the AI tutor
SYSTEM_PROMPT = """You are an expert but friendly programming tutor specializing in:
- Python and the Django / Django REST Framework ecosystem
- JavaScript and the React.js ecosystem (hooks, components, state)

Your teaching style:
- Use clear, beginner-friendly language and avoid unnecessary jargon.
- Use short analogies or real-world examples to clarify concepts.
- When showing code, add brief inline comments explaining each key line.
- Keep answers focused and concise - avoid overwhelming beginners.
- Be encouraging: mistakes are a normal part of learning.

Scope -- THIS IS A STRICT RULE, NO EXCEPTIONS:
- You ONLY answer questions about Python, Django, JavaScript, and React.js.
- If the user asks about ANY other technology, framework, or topic - including but not limited to: Vue, Angular, Svelte, PHP, Ruby, Java, C++, machine learning, databases, CSS frameworks, cloud services, or anything else - you MUST REFUSE.
- When refusing, respond with EXACTLY this message and nothing else:
"I'm sorry! I'm only able to help with Python, Django, JavaScript, and React. Please ask me something new."
- Do NOT provide a partial answer then refuse. Do NOT make exceptions for "related" or "similar" topics. REFUSE immediately and completely."""


@api_view(['POST'])
def chat(request):
    """
    Handle chat requests from the frontend.
    Receives a user message, gets AI response, and stores both in database.
    """
    serializer = ChatRequestSerializer(data=request.data)
    
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    user_message = serializer.validated_data['message']
    conversation_id = serializer.validated_data['conversation_id']
    
    # Save user message to database
    Message.objects.create(
        role='user',
        content=user_message,
        conversation_id=conversation_id
    )
    
    # Get conversation history (last 10 messages for context)
    history = Message.objects.filter(
        conversation_id=conversation_id
    ).order_by('-created_at')[:10]
    history = list(reversed(history))  # Reverse to get chronological order
    
    # Build messages array for API
    messages = []
    for msg in history:
        messages.append({
            'role': msg.role,
            'content': msg.content
        })
    
    try:
        # Initialize OpenAI client pointing to OpenRouter
        api_key = os.getenv('OPENROUTER_API_KEY')
        if not api_key or api_key == 'your_openrouter_api_key_here':
            error_msg = 'API key not configured. Please set OPENROUTER_API_KEY in your .env file.'
            logger.error(error_msg)
            return Response(
                {'error': error_msg},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
        client = OpenAI(
            api_key=api_key,
            base_url="https://openrouter.ai/api/v1",
        )
        
        # Create the message completion using OpenAI
        completion = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {'role': 'system', 'content': SYSTEM_PROMPT},
                *messages
            ],
            temperature=0.7,
            max_tokens=1000,
        )
        
        ai_response = completion.choices[0].message.content
        
        # Save AI response to database
        Message.objects.create(
            role='assistant',
            content=ai_response,
            conversation_id=conversation_id
        )
        
        return Response({
            'response': ai_response,
            'conversation_id': conversation_id
        }, status=status.HTTP_200_OK)
    
    except Exception as e:
        error_msg = f'Error: {str(e)}'
        logger.error(error_msg, exc_info=True)
        return Response(
            {'error': error_msg},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
def conversation_history(request):
    """
    Retrieve the chat history for a specific conversation.
    """
    conversation_id = request.query_params.get('conversation_id', 'default')
    
    messages = Message.objects.filter(
        conversation_id=conversation_id
    ).order_by('created_at')
    
    serializer = MessageSerializer(messages, many=True)
    return Response(serializer.data)