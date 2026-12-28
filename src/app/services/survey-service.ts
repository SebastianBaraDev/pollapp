import { Injectable, Signal, computed, signal } from '@angular/core';

import { MOCK_SURVEYS } from '../data/mock-surveys';
import { Survey } from '../models/survey';
import { compareByEndDate, isSurveyActive } from '../utils/survey-utils';

const ENDING_SOON_LIMIT = 3;

/**
 * Central place for all survey data.
 * Components only read the signals below – they never change the data directly.
 * Later the mock data will be replaced by Supabase without touching the components.
 */
@Injectable({ providedIn: 'root' })
export class SurveyService {
  private readonly surveys = signal<Survey[]>(MOCK_SURVEYS);

  /** All running surveys, earliest end date first. */
  readonly activeSurveys: Signal<Survey[]> = computed(() =>
    this.surveys().filter(isSurveyActive).sort(compareByEndDate),
  );

  /** All finished surveys, most recently ended first. */
  readonly pastSurveys: Signal<Survey[]> = computed(() =>
    this.surveys()
      .filter((survey) => !isSurveyActive(survey))
      .sort((a, b) => compareByEndDate(b, a)),
  );

  /** The next few running surveys that have an end date. */
  readonly endingSoonSurveys: Signal<Survey[]> = computed(() =>
    this.activeSurveys()
      .filter((survey) => survey.endDate !== null)
      .slice(0, ENDING_SOON_LIMIT),
  );

  /**
   * Finds a survey by its id.
   * @param id - The id from the URL, e.g. 's1'.
   * @returns The survey or undefined if it does not exist.
   */
  getSurveyById(id: string): Survey | undefined {
    return this.surveys().find((survey) => survey.id === id);
  }
}
