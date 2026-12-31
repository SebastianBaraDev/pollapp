import { Component, Signal, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Survey } from '../../../../models/survey';
import { getDeadlineLabel } from '../../../../utils/survey-utils';

/** Light card that highlights a single survey and links to its detail page. */
@Component({
  selector: 'app-highlight-card',
  imports: [RouterLink],
  templateUrl: './highlight-card.html',
  styleUrl: './highlight-card.scss',
})
export class HighlightCard {
  /** The survey to show, passed in by the parent component. */
  readonly survey = input.required<Survey>();

  /** Text of the deadline badge, e.g. "Ends in 2 Days". */
  protected readonly deadlineLabel: Signal<string> = computed(() =>
    getDeadlineLabel(this.survey().endDate),
  );
}
