import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ToastController } from '@ionic/angular';
import { CommonService } from '../services/common.service';
import { environment } from 'src/environments/environment.prod';
import { constant } from '../services/constant';


@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: false,
})
export class FolderPage implements OnInit {
  public folder!: string;
  private activatedRoute = inject(ActivatedRoute);


  //selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  loading = false;
  progress = 0;
  responseData: any = null;
  error: string | null = null;



  selectedFile: File | null = null;
  uploadProgress: number = -1;
  uploadSuccess: boolean = false;

  //path:any = 'http://localhost:3000/filematcher/ocr'; //'http://localhost:3000/filematcher/uploads';


  drug:any= {
    "isMedical":"none",
    "brand_name": "OSSOPAN XT",
        "generic_name": "Calcium Carbonate",
        "ingredients": [
            "Calcium Carbonate",
            "Vitamin D3",
            "Methylcobalamin",
            "L-Methylfolate Calcium",
            "Pyridoxal-5-Phosphate"
        ],
        "salts": [
            "Calcium Carbonate",
            "Pyridoxal-5-Phosphate"
        ],
        "strength": "Calcium Carbonate 1250 mg + Vitamin D3 2000 IU + Methylcobalamin 1500 mg + L-Methylfolate 200 mcg + Pyridoxal-5-Phosphate 20 mg",
        "dosage_form": "tablet",
        "usage": "For oral use",
        "purpose": "Nutritional supplement",
        "expiry_date": null,
        "batch_no": null,
        "manufacturer": "M/s D. Manohar Laboratories",
        "confidence_score": 0.9,
        "source": "image",
        "region": "US"
  };

  constructor(
    private http: HttpClient,
    private commonService: CommonService
  ) {}

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }

  async goTo(event: Event){

    console.log("inn")
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];

      console.log("selectedFile  >> ",this.selectedFile);
      this.uploadProgress = -1;
      this.uploadSuccess = false;




      if (!this.selectedFile) return;


      console.log("selectedFile before  >> ",this.selectedFile);
      this.selectedFile = await this.commonService.compressImage(this.selectedFile, 1280, 1280, 0.7);

      console.log("selectedFile  >> ",this.selectedFile);


      const MAX_SIZE = environment.maxFileSize * 1024 * 1024;
      if (this.selectedFile.size > MAX_SIZE) {
        this.commonService.show(constant.maxFileSize, 'danger');
      
        // reset input
        input.value = '';
        this.selectedFile = null;
        return;
      }

        const formData = new FormData();
        formData.append('file', this.selectedFile);

        console.log("formData >> ",formData)
        this.commonService.presentLoader(constant.waitAmoment);
         // ✅ RESET input so change fires again
          input.value = '';

        // Replace with your backend upload URL
        this.http.post(environment.mainUrl+'/filematcher/ocr', formData, {
          reportProgress: true,
          observe: 'events',
        }).subscribe((event:any) => {
          console.log("innnnn",event);
          if(event?.body?.success){
            this.commonService.dismissLoader();
            this.drug = event?.body?.extracted_data;
          }
          
          // if (event.type === HttpEventType.UploadProgress) {
          //   if (event.total) {
          //     this.uploadProgress = Math.round((event.loaded / event.total) * 100);
          //   }
          // } else if (event.type === HttpEventType.Response) {
          //   this.uploadSuccess = true;
          // }
        }, error => {
          this.commonService.dismissLoader();
          console.log('Upload failed:', error);
          this.commonService.show(constant.somethingWentWrong, 'danger');
          this.uploadSuccess = false;
        });


    }


    // if (!this.selectedFile) {
    //   this.error = 'Please select an image first';
    //   return;
    // }

    // const formData = new FormData();
    // formData.append('image', this.selectedFile);

    // this.loading = true;
    // this.progress = 0;
    // this.responseData = null;

    // console.log("formData >> ",formData)

    // this.http.post(
    //   this.path, // NestJS endpoint
    //   formData,
    //   {
    //     reportProgress: true,
    //     observe: 'events'
    //   }
    // ).subscribe({
    //   next: (event: HttpEvent<any>) => {
    //     if (event.type === HttpEventType.UploadProgress && event.total) {
    //       this.progress = Math.round((event.loaded / event.total) * 100);
    //     }

    //     if (event.type === HttpEventType.Response) {
    //       this.responseData = event.body;
    //       this.loading = false;
    //     }
    //   },
    //   error: (err) => {
    //     this.error = err.error?.message || 'Upload failed';
    //     this.loading = false;
    //   }
    // });
  }


  formatConfidence(score: number): string {
    return `${Math.round(score * 100)}%`;
  }
}
