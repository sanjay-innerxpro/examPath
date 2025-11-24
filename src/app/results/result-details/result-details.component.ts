import { Component, OnInit } from '@angular/core';
import { IonContent } from "@ionic/angular/standalone";

@Component({
  selector: 'app-result-details',
  templateUrl: './result-details.component.html',
  styleUrls: ['./result-details.component.scss'],
  imports:[IonContent]
})
export class ResultDetailsComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
