import { Component } from '@angular/core';
import { Landing } from './landing/landing';
import { AboutMe } from './about-me/about-me';

@Component({
  selector: 'app-home',
  imports: [Landing, AboutMe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
