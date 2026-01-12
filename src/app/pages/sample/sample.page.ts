import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sample',
  templateUrl: './sample.page.html',
  styleUrls: ['./sample.page.scss'],
  standalone: false
})
export class SamplePage implements OnInit {


  showMore = false;
  indexNum:any;
  drug:any= [{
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
  },
  {
    "isMedical": "yes",
        "brand_name": null,
        "generic_name": null,
        "ingredients": [
            "Dextromethorphan Hydrobromide",
            "Phenylephrine Hydrochloride",
            "Chlorpheniramine Maleate"
        ],
        "salts": [],
        "strength": "10 mg",
        "dosage_form": "syrup",
        "usage": "as directed by the Physician",
        "purpose": null,
        "expiry_date": null,
        "batch_no": null,
        "manufacturer": "Ultra Drug Formulations Pvt. Ltd.",
        "confidence_score": 0.7,
        "source": "image",
        "region": "US"
  },

  {
    "isMedical": "yes",
        "brand_name": null,
        "generic_name": null,
        "ingredients": [
            "Clobetasol Propionate",
            "Neomycin Sulphate",
            "Miconazole Nitrate",
            "Chlorocresol"
        ],
        "salts": [],
        "strength": [
            "0.05% w/w",
            "0.5% w/w",
            "2.0% w/w",
            "0.1% w/w"
        ],
        "dosage_form": "cream",
        "usage": "As directed by the Physician.",
        "purpose": "For External Use Only.",
        "expiry_date": null,
        "batch_no": "JK/01/05-06/99",
        "manufacturer": "Ind-Swift Limited",
        "confidence_score": 1,
        "source": "image",
        "region": "US"
  }];

  selectedImageUrl:any = ["assets/ossopan.jpeg","assets/syrup.jpeg","assets/tube.jpeg"];

  constructor() { }

  ngOnInit() {
  }

  formatConfidence(score: number): string {
    return `${Math.round(score * 100)}%`;
  }



// toggleView(index:any) {
//   console.log("index",index);
//   this.showMore = !this.showMore;
//   this.indexNum = index;
// }

expandedIndexes: Set<number> = new Set();

toggleView(index: number) {
  if (this.expandedIndexes.has(index)) {
    this.expandedIndexes.delete(index);
  } else {
    this.expandedIndexes.add(index);
  }
}

isExpanded(index: number): boolean {
  return this.expandedIndexes.has(index);
}

}
