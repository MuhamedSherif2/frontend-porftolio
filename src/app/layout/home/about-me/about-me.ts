import { Component, inject } from '@angular/core';
import { Services } from '../../../cors/services';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.css'
})
export class AboutMe {
  service = inject(Services);

  ngOnInit(): void{
    this.service.getAboutMe().subscribe({
      next: (data) => {
        console.log(data);
        
      }
    })
  }
}
