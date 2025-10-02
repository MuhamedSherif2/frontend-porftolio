import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Services } from '../../cors/services';

@Component({
  selector: 'app-form-certfication',
  imports: [CommonModule, FormsModule],
  templateUrl: './form-certfication.html',
  styleUrl: './form-certfication.css'
})
export class FormCertfication implements OnChanges {
  constructor(private Services: Services) { }

  @Input() editMode = false;
  @Input() project: any = null;

  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  title = ''
  description = ''
  file: File | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (this.editMode && this.project) {
      this.title = this.project.title,
        this.description = this.project.description
    }
  }

  onFileChange(event: any) {
    this.file = event.target.files[0];
  }

  onSubmit(){
    const formData = new FormData();

    formData.append('title', this.title)
    formData.append('description', this.description)
    if(this.file) formData.append('img', this.file)

      if (this.editMode && this.project?._id) {
        this.Services.updateProject(this.project._id, formData).subscribe({
          next: () => this.saved.emit(),
          error: (err) => console.error(err)
        });
      } else {
        this.Services.addProject(formData).subscribe({
          next: () => this.saved.emit(),
          error: (err) => console.error(err)
        });
      }
  }
}
