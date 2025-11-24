import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardTitle,
  IonCardHeader,
  IonCardContent,
  IonCardSubtitle,
  IonText,
  IonList,
  IonItem,
  IonLabel,
  IonNote,
  IonIcon,
  IonRouterOutlet,
  IonRouterLink
} from '@ionic/angular/standalone';
import { AlertController,ModalController } from '@ionic/angular';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { NavigationExtras, Router, RouterModule } from '@angular/router';
import { NotificationsComponent } from '../notifications/notifications.component';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonHeader,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardTitle,
    IonCardHeader,
    IonCardContent,
    IonCardSubtitle,
    IonText,
    IonList,
    IonItem,
    IonLabel,
    IonNote,
    IonIcon,
    NgFor,
    NgIf,
    NgClass,
    NgIf,
    IonRouterOutlet,
    RouterModule,
    IonRouterLink
],
providers:[ModalController]
})
export class Tab1Page {
    iab = inject(InAppBrowser);
  router=inject(Router);
  modalController=inject(ModalController)
  selectedBoard='';

   subjects = [
    'English',
    'Hindi',
    'Mathematics',
    'Science',
    'Social Science',
  ];
  upboardSubject=[
     'हिंदी',
    'अंग्रेज़ी',
    'विज्ञान',
    'गणित',
    'सामाजिक विज्ञान',
    'कला'
  ]
  constructor(private alertCtrl: AlertController) {
    // addIcons(notificationsOutline)
  }
   async selectSubject(s: string) {
    const a = await this.alertCtrl.create({
      header: 'Selected',
      message: `${s}`,
      buttons: ['OK']
    });
    await a.present();
  }

  boardSelect(boardName:string){
    this.selectedBoard = boardName;
  }

 async notificationModal(){
  let modal = await this.modalController.create({
    component:NotificationsComponent,
  });
  await modal.present();
  }
  redirectToSubject(subject:string){
    if(this.selectedBoard == 'upBoard'){
      let navigation:NavigationExtras={
        state:{sebject:subject}
      }
      this.router.navigate(['upBoard'],navigation)
    }else{
       let navigation:NavigationExtras={
        state:{sebject:subject}
      }
      this.router.navigate(['cbscBoard'],navigation)
    }
  }
    openPDF(pdfUrl:string) {
    const url =
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    this.iab.create(url);
  }
}
