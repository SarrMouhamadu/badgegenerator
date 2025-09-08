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
  dragOver = false;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.processFile(input.files[0]);
    }
  }
  
  private processFile(file: File): void {
    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner un fichier image valide.');
      return;
    }
    
    // Vérifier la taille du fichier (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('Le fichier est trop volumineux. Veuillez choisir une image de moins de 10MB.');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      this.selectedPhoto = e.target?.result || null;
    };
    reader.readAsDataURL(file);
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
      // Créer un canvas pour dessiner l'image finale
      const canvas = document.createElement('canvas');
      const container = this.templateContainer.nativeElement;
      const templateImg = container.querySelector('.template-image') as HTMLImageElement;
      
      // Attendre que l'image du template soit chargée
      await new Promise((resolve) => {
        if (templateImg.complete) {
          resolve(true);
        } else {
          templateImg.onload = resolve;
        }
      });
      
      // Définir la taille du canvas
      canvas.width = templateImg.naturalWidth;
      canvas.height = templateImg.naturalHeight;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Impossible de créer le contexte du canvas');
      }
      
      // Dessiner le template
      ctx.drawImage(templateImg, 0, 0, canvas.width, canvas.height);
      
      // Si une photo utilisateur est sélectionnée, la dessiner par-dessus
      if (this.selectedPhoto) {
        const userPhoto = container.querySelector('.user-photo') as HTMLImageElement;
        if (userPhoto) {
          // Calculer la position et la taille du cercle
          const circleSize = Math.min(canvas.width, canvas.height) * 0.45;
          const circleX = canvas.width / 2;
          const circleY = canvas.height * 0.32 + (circleSize / 2);
          
          // Créer un masque circulaire
          ctx.save();
          ctx.beginPath();
          ctx.arc(circleX, circleY, circleSize / 2, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          
          // Dessiner la photo utilisateur
          const photoX = circleX - (circleSize / 2);
          const photoY = circleY - (circleSize / 2);
          ctx.drawImage(userPhoto, photoX, photoY, circleSize, circleSize);
          ctx.restore();
        }
      }
      
      // Télécharger l'image avec une meilleure qualité
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '');
      link.download = `badge-${timestamp}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Feedback de succès
      console.log('Badge téléchargé avec succès!');
      // Ici on pourrait ajouter une notification toast
    } catch (error) {
      console.error('Erreur lors de la génération de l\'image:', error);
      alert('Une erreur s\'est produite lors de la génération du badge. Veuillez réessayer.');
    } finally {
      this.isProcessing = false;
    }
  }

  // Tous les styles sont maintenant gérés par le CSS
}
