import { Component, Signal, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Survey } from '../../models/survey';
import { SurveyService } from '../../services/survey-service';

/** Detail page of a single survey: questions on the left, live results on the right. */
@Component({
  selector: 'app-survey-detail',
  imports: [RouterLink],
  templateUrl: './survey-detail.html',
  styleUrl: './survey-detail.scss',
})
export class SurveyDetail {
  private readonly surveyService = inject(SurveyService);

  /** The id from the URL /survey/:id (filled automatically by the router). */
  readonly id = input.required<string>();

  /** The survey that belongs to the id, or undefined if the id is unknown. */
  protected readonly survey: Signal<Survey | undefined> = computed(() =>
    this.surveyService.getSurveyById(this.id()),
  );
}
