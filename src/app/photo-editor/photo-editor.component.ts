import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toPng } from 'html-to-image';

// Propriétés du composant

@Component({
  selector: 'app-photo-editor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-editor.component.html',
  styleUrls: ['./photo-editor.component.scss']
})
export class PhotoEditorComponent {
  @ViewChild('templateContainer') templateContainer!: ElementRef;
  @ViewChild('photoInput') photoInput!: ElementRef<HTMLInputElement>;
  

  selectedPhoto: string | ArrayBuffer | null = null;
  isProcessing = false;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.selectedPhoto = e.target?.result || null;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  reset(): void {
    this.selectedPhoto = null;
    if (this.photoInput?.nativeElement) {
      this.photoInput.nativeElement.value = '';
    }
  }

  async downloadImage(): Promise<void> {
    if (!this.templateContainer || !this.selectedPhoto) return;
    
    this.isProcessing = true;
    
    try {
      const dataUrl = await toPng(this.templateContainer.nativeElement);
      const link = document.createElement('a');
      link.download = 'photo-badge.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Erreur lors de la génération de l\'image:', error);
    } finally {
      this.isProcessing = false;
    }
  }

  // Tous les styles sont maintenant gérés par le CSS
}
