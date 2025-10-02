import { Component, inject } from '@angular/core';

import { Services } from '../../cors/services';


@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  service = inject(Services);
  projectsData:any;

  ngOnInit(){
    this.service.getProjects().subscribe({
      next: (data:any) => {
        console.log(data);
        this.projectsData = data.data
      },
    })
  }

  getImgUrl(path:any){
    return `http://localhost:5008${path}`
  }
}
