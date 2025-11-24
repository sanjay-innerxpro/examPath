import { Routes } from '@angular/router';
import { UpBoardComponent } from './HighSchool/up-board/up-board.component';
import { CbscBoardComponent } from './HighSchool/cbsc-board/cbsc-board.component';
import { ProfileComponent } from './profile/profile.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { IntroComponent } from './intro/intro.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { JobDetailComponent } from './Jobs/job-detail/job-detail.component';
import { ResultDetailsComponent } from './results/result-details/result-details.component';

export const routes: Routes = [
  {
    path: 'tab',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path:'upBoard',
    component:UpBoardComponent
  },
  {
    path:'cbscBoard',
    component:CbscBoardComponent
  },
  {
    path:'profile',
    component:ProfileComponent
  },
  {
    path:'login',
    component:LoginComponent
  },
  {
    path:'register',
    component:RegisterComponent
  },{
    path:'intro',
    component:IntroComponent
  },
  {
    path:'forgotPassword',
    component:ForgotPasswordComponent
  },
  {
    path:'jobDetials',
    component:JobDetailComponent
  },{
    path:'resultDetail',
    component:ResultDetailsComponent
  }
];
