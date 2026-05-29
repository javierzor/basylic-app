import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SinglepostPageRoutingModule } from './singlepost-routing.module';

import { SinglepostPage } from './singlepost.page';
import { WordpressService } from '../services/wordpress.service';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SinglepostPageRoutingModule
  ],
  declarations: [SinglepostPage],

  providers: [
    WordpressService
  ]
})
export class SinglepostPageModule {}
