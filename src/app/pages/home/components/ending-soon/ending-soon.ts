import { Component, inject } from '@angular/core';

import { SurveyService } from '../../../../services/survey-service';
import { HighlightCard } from '../highlight-card/highlight-card';

/** Shows the running surveys with the nearest end dates as highlighted cards. */
@Component({
  selector: 'app-ending-soon',
  imports: [HighlightCard],
  templateUrl: './ending-soon.html',
  styleUrl: './ending-soon.scss',
})
export class EndingSoon {
  protected readonly surveys = inject(SurveyService).endingSoonSurveys;
}
