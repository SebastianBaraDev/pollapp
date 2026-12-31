import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { SurveyService } from '../../services/survey-service';
import { Hero } from './components/hero/hero';

/** Start page: hero section, ending soon surveys and the survey list. */
@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePipe, Hero],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly surveyService = inject(SurveyService);
}
