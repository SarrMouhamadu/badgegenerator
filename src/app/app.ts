import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoEditorComponent } from './photo-editor/photo-editor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PhotoEditorComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  title = 'Photo Badge Generator';
  
  constructor() {
    console.log('App component initialized');
    console.log('Title:', this.title);
  }
}
