import { Component, inject, OnInit } from '@angular/core';
import { Services } from '../../cors/services';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './message.html',
  styleUrl: './message.css'
})
export class Message {
  service = inject(Services);

  myForm = new FormGroup({
    email: new FormControl(''),
    phoneNumber: new FormControl(''),
    message: new FormControl('')
  });

  onSubmit(){
    this.service.addMessage(this.myForm.value).subscribe({
      next: (res) => {
        console.log(res);
      }
    })
  }
}
