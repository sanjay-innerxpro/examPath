import { NgClass, NgFor, NgIf, } from '@angular/common';
import { Component, } from '@angular/core';
import { RouterModule, } from '@angular/router';
import { AlertController,ModalController } from '@ionic/angular';
import {
  IonContent,
  IonText,
  IonItem,
  IonLabel,
  IonIcon,
  IonRouterOutlet,
  IonRouterLink,
  IonAccordion, 
  IonAccordionGroup
} from '@ionic/angular/standalone';
import { SearchPipePipe } from '../services/search-pipe-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
   imports: [
    IonContent,
    IonText,
    IonItem,
    IonLabel,
    IonIcon,
    NgFor,
    NgIf,
    NgClass,
    NgIf,
    IonRouterOutlet,
    RouterModule,
    IonRouterLink,
    IonAccordion, 
  IonAccordionGroup,
  SearchPipePipe,
  FormsModule
],
providers:[ModalController]
})
export class Tab2Page {
  query:any;
  modalPaperList=[
    {
      name:'यू० पी० बोर्ड 10th',
      subject:[{
        subjectName:'हिंदी',
        downloadLink:''
      },
      {
        subjectName:'अंग्रेज़ी',
        downloadLink:''
      },
     {
        subjectName:'विज्ञान',
        downloadLink:''
      },
     {
        subjectName:'गणित',
        downloadLink:''
      },
     {
        subjectName:'सामाजिक विज्ञान',
        downloadLink:''
      },{
        subjectName:'कला',
        downloadLink:''
      }],
    },

      {
      name:'CBSC Board 10th',
      subject:[{
        subjectName:'English',
        downloadLink:''
      },
      {
        subjectName:'Hindi',
        downloadLink:''
      },
     {
        subjectName:'Mathematics',
        downloadLink:''
      },
     {
        subjectName:'Mathematics',
        downloadLink:''
      },
     {
        subjectName:'Science',
        downloadLink:''
      },{
        subjectName:'Social Science',
        downloadLink:''
      }],
    },
      {
      name:'SSC CGL Model Papers',
      subject:[
     {
        subjectName:'SSC CGL Tier-1 Model Paper',
        downloadLink:''
      },{
        subjectName:'SSC CGL Tier-2 Model Paper',
        downloadLink:''
      }],
    }
  ]
  constructor() {}
  boardSelect(paperId:string){

  }

}
