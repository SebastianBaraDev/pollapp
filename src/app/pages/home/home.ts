import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SurveyService } from '../../services/survey-service';
import { EndingSoon } from './components/ending-soon/ending-soon';
import { Hero } from './components/hero/hero';

/** Start page: hero section, ending soon surveys and the survey list. */
@Component({
  selector: 'app-home',
  imports: [RouterLink, Hero, EndingSoon],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly surveyService = inject(SurveyService);
}
