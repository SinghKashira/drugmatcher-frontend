import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sample',
  templateUrl: './sample.page.html',
  styleUrls: ['./sample.page.scss'],
  standalone: false
})
export class SamplePage implements OnInit {

  drug:any= {
    "isMedical":"yes",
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
        "expiry_date": "12/2035",
        "batch_no": "0003157",
        "manufacturer": "M/s D. Manohar Laboratories",
        "confidence_score": 0.9,
        "source": "image",
        "region": "US"
  };

  selectedImageUrl:any = "assets/ossopan.jpeg";

  constructor() { }

  ngOnInit() {
  }

  formatConfidence(score: number): string {
    return `${Math.round(score * 100)}%`;
  }

}
