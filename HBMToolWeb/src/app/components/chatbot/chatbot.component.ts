import { Component, OnInit } from '@angular/core';
import { ChatbotService } from 'src/app/services/chatbot.service';


@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
})
export class ChatbotComponent implements OnInit {
  messages: { sender: 'user' | 'bot'; text: string }[] = [];
  currentMessage = '';

  constructor(private chatbotService: ChatbotService) {}

  ngOnInit() {
    // Add a welcome message
    this.messages.push({ 
      sender: 'bot', 
      text: 'Hello! I\'m here to help you with hotel bookings. You can ask me about room availability, booking information, or any other questions.' 
    });
  }

  sendMessage() {
    const msg = this.currentMessage.trim();
    if (!msg) return;

    this.messages.push({ sender: 'user', text: msg });
    this.currentMessage = '';

    // Add a loading message
    this.messages.push({ sender: 'bot', text: 'Typing...' });

    this.chatbotService.sendMessage(msg).subscribe({
      next: (res) => {
        // Remove the loading message
        this.messages.pop();
        this.messages.push({ sender: 'bot', text: res.response });
      },
      error: (error) => {
        console.error('Chatbot error:', error);
        // Remove the loading message
        this.messages.pop();
        this.messages.push({ 
          sender: 'bot', 
          text: 'Sorry, I\'m having trouble connecting right now. Please try again later.' 
        });
      }
    });
  }

  clearChat() {
    this.messages = [];
    this.ngOnInit(); // Add welcome message back
  }
}
