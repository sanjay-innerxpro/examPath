import { Location, NgFor } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonHeader
} from '@ionic/angular/standalone';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-up-board',
  templateUrl: './up-board.component.html',
  styleUrls: ['./up-board.component.scss'],
  imports: [
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardContent,
    IonCardTitle,
    NgFor,
    IonHeader
  ],
})
export class UpBoardComponent implements OnInit {
  iab = inject(InAppBrowser);
  route = inject(ActivatedRoute);
  router = inject(Router);
  _location=inject(Location)
  allYearPaper = [
    { name: 'गणित प्रश्नपत्र', year: '2024' },
    { name: 'गणित प्रश्नपत्र', year: '2023' },
    { name: 'गणित प्रश्नपत्र', year: '2022' },
    { name: 'गणित प्रश्नपत्र', year: '2021' },
    { name: 'गणित प्रश्नपत्र', year: '2020' },
     { name: 'गणित प्रश्नपत्र', year: '2019' },
      { name: 'गणित प्रश्नपत्र', year: '2018' }
  ];
  subject: string = '';
  constructor() {
    this.route.queryParams.subscribe((res: any) => {
      this.subject =
        this.router.getCurrentNavigation()?.extras?.state?.['subject'];
    });
  }

  ngOnInit() {
    console.log('subje find in up board', this.subject);
  }
  openPDF() {
    const url =
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    this.iab.create(url, '_blank', 'location=yes');
  }
  back(){
    this._location.back();
  }
}
