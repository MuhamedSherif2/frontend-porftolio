import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormProducts } from '../../components/form-products/form-products';
import { Services } from '../../cors/services';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormProducts],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects implements OnInit {
  showForm = false;
  editMode = false;
  currentProject: any = null;
  projects: any[] = [];

  constructor(private projectsService: Services) { }

  ngOnInit() {
    this.getAllProjects();
  }

  toggleForm(edit = false, project: any = null) {
    this.showForm = !this.showForm;
    this.editMode = edit;
    this.currentProject = project;
  }

  getAllProjects() {
    this.projectsService.getProjects().subscribe({
      next: (res) => {
        this.projects = res.data || res;
      },
      error: (err) => console.error(err)
    });
  }

  deleteProject(id: string) {
    this.projectsService.deleteProject(id).subscribe({
      next: () => this.getAllProjects(),
      error: (err) => console.error(err)
    });
  }

  getImgUrl(path:any){
    return `http://localhost:5008${path}`
  }
}
