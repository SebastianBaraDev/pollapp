import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { SurveyDetail } from './pages/survey-detail/survey-detail';

/** All pages of the app. The "create survey" form is a modal, so it has no route. */
export const routes: Routes = [
  { path: '', component: Home, title: 'Poll App' },
  { path: 'survey/:id', component: SurveyDetail, title: 'Survey | Poll App' },
  { path: '**', redirectTo: '' },
];
