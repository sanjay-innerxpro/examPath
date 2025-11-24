import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonText } from "@ionic/angular/standalone";
import { SearchPipePipe } from '../services/search-pipe-pipe';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss'],
  imports:[IonContent,IonText,FormsModule,SearchPipePipe]
})
export class ResultsComponent  implements OnInit {
  query:any;
  resultDeclared:boolean=false;
  constructor() { }

  ngOnInit() {}

}
