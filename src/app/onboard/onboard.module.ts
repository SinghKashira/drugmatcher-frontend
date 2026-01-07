import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


import { OnboardPageRoutingModule } from './onboard-routing.module';

import { OnboardPage } from './onboard.page';
import { IonicModule, IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList } from '@ionic/angular';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OnboardPageRoutingModule,
   // IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList
  ],
  declarations: [OnboardPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class OnboardPageModule {}
