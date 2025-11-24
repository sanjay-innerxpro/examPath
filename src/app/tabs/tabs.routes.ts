import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { UpBoardComponent } from '../HighSchool/up-board/up-board.component';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadComponent: () =>
          import('../HighSchool/tab1.page').then((m) => m.Tab1Page),
      },
      {
        path: 'tab2',
        loadComponent: () =>
          import('../ModalPaper/tab2.page').then((m) => m.Tab2Page),
      },
      {
        path: 'tab3',
        loadComponent: () =>
          import('../Jobs/tab3.page').then((m) => m.Tab3Page),
      },
      {
        path:'result',
        loadComponent:()=>
          import('../results/results.component').then((m) => m.ResultsComponent),
      },
      {
        path: '',
        redirectTo: 'tab/tabs/tab1',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: 'tab/tabs/tab1',
    pathMatch: 'full',
  },
];
