import { Component, inject } from '@angular/core';
import { Services } from '../../cors/services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages-user',
  imports: [CommonModule],
  templateUrl: './messages-user.html',
  styleUrl: './messages-user.css'
})
export class MessagesUser {
  constructor (private messageServices:Services){}
  messages : any[] = []

  ngOnInit(){
    this.getAllMessage()
  }

  getAllMessage(){
    this.messageServices.getMessage().subscribe({
      next: (res) => {
        this.messages = res.data || res;
        console.log(this.messages);
        
      },
      error: (err) => console.error(err)
    })
  }

}
