import { Injectable } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';

@Injectable({ providedIn: 'root' })
export class CommonService {

  constructor(
    private toastCtrl: ToastController,
    private loadCtrl: LoadingController
    ) {}

  async show(
    message: string,
    color: 'success' | 'danger' | 'warning' | 'primary' = 'primary',
    duration = 2500
  ) {
    const toast = await this.toastCtrl.create({
      message,
      duration,
      color,
      position: 'bottom',
    });

    await toast.present();
  }


  async presentLoader(message = 'Loading...') {
    const loading = await this.loadCtrl.create({
      message,
      spinner: 'crescent',
    });
  
    await loading.present();
    return loading;
  }
  
  async dismissLoader() {
    await this.loadCtrl.dismiss();
  }





  compressImage(
    file: File,
    maxWidth = 1280,
    maxHeight = 1280,
    quality = 0.7
  ): Promise<File> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      const img = new Image();
  
      reader.readAsDataURL(file);
  
      reader.onload = () => {
        img.src = reader.result as string;
      };
  
      img.onerror = reject;
  
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
  
        // Maintain aspect ratio
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = width * ratio;
          height = height * ratio;
        }
  
        canvas.width = width;
        canvas.height = height;
  
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject('Canvas not supported');
  
        ctx.drawImage(img, 0, 0, width, height);
  
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject('Compression failed');
  
            const compressedFile = new File(
              [blob],
              file.name.replace(/\.\w+$/, '.jpg'),
              { type: 'image/jpeg' }
            );
  
            resolve(compressedFile);
          },
          'image/jpeg',
          quality
        );
      };
    });
  }
  
}
