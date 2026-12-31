import { Survey } from '../models/survey';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Returns a date that lies the given number of days in the future (or past, if negative).
 * @param days - Number of days relative to today.
 */
export function daysFromNow(days: number): Date {
  return new Date(Date.now() + days * MS_PER_DAY);
}

/**
 * Checks whether a survey is still running. Surveys without end date never expire.
 * @param survey - The survey to check.
 */
export function isSurveyActive(survey: Survey): boolean {
  if (survey.endDate === null) {
    return true;
  }
  return survey.endDate.getTime() > Date.now();
}

/**
 * Returns the number of full days until the end date, rounded up (e.g. 1.2 days -> 2).
 * @param endDate - The end date of the survey.
 */
export function getDaysLeft(endDate: Date): number {
  return Math.ceil((endDate.getTime() - Date.now()) / MS_PER_DAY);
}

/**
 * Compare function for Array.sort(): earliest end date first, surveys without end date last.
 * @param a - First survey.
 * @param b - Second survey.
 */
export function compareByEndDate(a: Survey, b: Survey): number {
  const endA = a.endDate?.getTime() ?? Number.POSITIVE_INFINITY;
  const endB = b.endDate?.getTime() ?? Number.POSITIVE_INFINITY;
  return endA - endB;
}

/**
 * Returns the text for the deadline badge, e.g. "Ends in 1 Day" or "Ends in 3 Days".
 * @param endDate - The end date of the survey or null if it never ends.
 */
export function getDeadlineLabel(endDate: Date | null): string {
  if (endDate === null) {
    return 'No deadline';
  }
  const daysLeft = getDaysLeft(endDate);
  if (daysLeft <= 0) {
    return 'Ended';
  }
  return `Ends in ${daysLeft} ${daysLeft === 1 ? 'Day' : 'Days'}`;
}
