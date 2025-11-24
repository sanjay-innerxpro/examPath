import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonContent, IonRouterLink } from "@ionic/angular/standalone";

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss'],
  imports:[IonContent,IonRouterLink,RouterModule]
})
export class IntroComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}
check(){
  console.log('clicked')
}
}
