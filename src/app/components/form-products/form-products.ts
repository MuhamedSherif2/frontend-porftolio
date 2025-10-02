import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { Services } from '../../cors/services';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-products',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './form-products.html',
  styleUrls: ['./form-products.css']
})

export class FormProducts implements OnChanges {
  @Input() editMode = false;
  @Input() project: any = null;

  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  title = '';
  description = '';
  linkGitHub = '';
  linkVercel = '';
  tech = 'javascript';
  file: File | null = null;

  constructor(private projectsService: Services) {}

  ngOnChanges() {
    if (this.editMode && this.project) {
      this.title = this.project.title;
      this.description = this.project.description;
      this.linkGitHub = this.project.linkGitHub;
      this.linkVercel = this.project.linkVercel;
      this.tech = this.project.tech;
    }
  }

  onFileChange(event: any) {
    this.file = event.target.files[0];
  }

  submitForm() {
    const formData = new FormData();
    formData.append('title', this.title);
    formData.append('description', this.description);
    formData.append('linkGitHub', this.linkGitHub);
    formData.append('linkVercel', this.linkVercel);
    formData.append('tech', this.tech);
    formData.append('type', this.tech);
    if (this.file) formData.append('img', this.file);

    if (this.editMode && this.project?._id) {
      this.projectsService.updateProject(this.project._id, formData).subscribe({
        next: () => this.saved.emit(),
        error: (err) => console.error(err)
      });
    } else {
      this.projectsService.addProject(formData).subscribe({
        next: () => this.saved.emit(),
        error: (err) => console.error(err)
      });
    }
  }
}
