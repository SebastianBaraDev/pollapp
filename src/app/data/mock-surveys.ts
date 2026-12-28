import { AnswerOption, Question, Survey } from '../models/survey';
import { daysFromNow } from '../utils/survey-utils';

/** Answer text and number of votes, e.g. ['Office Costume Party', 4]. */
type AnswerSeed = [text: string, votes: number];

/**
 * Builds answer options with generated ids from a short list of seeds.
 * @param questionId - Id of the question the answers belong to.
 * @param seeds - Answer texts with their vote counts.
 */
function createAnswers(questionId: string, seeds: AnswerSeed[]): AnswerOption[] {
  return seeds.map(([text, votes], index) => ({
    id: `${questionId}-a${index + 1}`,
    text,
    votes,
  }));
}

/**
 * Builds a question with generated ids.
 * @param id - Id of the question, e.g. 's1-q1'.
 * @param text - The question itself.
 * @param allowMultipleAnswers - Whether more than one answer may be selected.
 * @param seeds - Answer texts with their vote counts.
 */
function createQuestion(id: string, text: string, allowMultipleAnswers: boolean, seeds: AnswerSeed[]): Question {
  return { id, text, allowMultipleAnswers, answers: createAnswers(id, seeds) };
}

/**
 * Placeholder data until Supabase is connected.
 * End dates are relative to today, so "ending soon" and "past" always stay testable.
 */
export const MOCK_SURVEYS: Survey[] = [
  {
    id: 's1',
    title: "Let's Plan the Next Team Event Together",
    description:
      'We want to create team activities that everyone will enjoy – share your preferences and ideas in our survey to help us plan better experiences together.',
    category: 'Team Activities',
    endDate: daysFromNow(1),
    createdAt: daysFromNow(-6),
    questions: [
      createQuestion('s1-q1', 'Which date would work best for you?', true, [
        ['19.09.2025, Friday', 10],
        ['10.10.2025, Friday', 12],
        ['11.10.2025, Saturday', 1],
        ['31.10.2025, Friday', 7],
      ]),
      createQuestion('s1-q2', 'Choose the activities you prefer', true, [
        ['Outdoor adventure like kayaking', 18],
        ['Office Costume Party', 0],
        ['Bowling, mini-golf, volleyball', 4],
        ['Beach party, Music & cocktails', 8],
        ['Escape room', 0],
      ]),
      createQuestion('s1-q3', "What's most important to you in a team event?", false, [
        ['Team bonding', 13],
        ['Food and drinks', 1],
        ['Trying something new', 8],
        ['Keeping it low-key and stress-free', 8],
      ]),
      createQuestion('s1-q4', 'How long would you prefer the event to last?', false, [
        ['Half a day', 4],
        ['Full day', 25],
        ['Evening only', 0],
      ]),
    ],
  },
  {
    id: 's2',
    title: 'Healthier future: Fit & wellness survey!',
    description: 'Help us find out which health offers would really make a difference in your daily routine.',
    category: 'Health & Wellness',
    endDate: daysFromNow(2),
    createdAt: daysFromNow(-10),
    questions: [
      createQuestion('s2-q1', 'How often do you exercise per week?', false, [
        ['Never', 3],
        ['1–2 times', 11],
        ['3–4 times', 7],
        ['5 times or more', 2],
      ]),
      createQuestion('s2-q2', 'Which offers would you use?', true, [
        ['Yoga classes', 9],
        ['Healthy lunch options', 14],
        ['Gym membership', 6],
      ]),
    ],
  },
  {
    id: 's3',
    title: 'Gaming habits and favorite games!',
    description: 'Tell us what you play and how often – we are planning a company gaming night.',
    category: 'Gaming & Entertainment',
    endDate: daysFromNow(3),
    createdAt: daysFromNow(-4),
    questions: [
      createQuestion('s3-q1', 'Which platform do you play on most?', false, [
        ['PC', 8],
        ['Console', 6],
        ['Mobile', 5],
        ['I do not play games', 2],
      ]),
      createQuestion('s3-q2', 'Which genres do you enjoy?', true, [
        ['Strategy', 4],
        ['Shooter', 7],
        ['Party games', 9],
        ['Puzzle', 3],
      ]),
    ],
  },
  {
    id: 's4',
    title: 'Which tools should we learn next?',
    description: null,
    category: 'Technology & Innovation',
    endDate: daysFromNow(12),
    createdAt: daysFromNow(-2),
    questions: [
      createQuestion('s4-q1', 'Which topic interests you most?', false, [
        ['Artificial intelligence', 12],
        ['Cloud services', 4],
        ['Cyber security', 6],
      ]),
    ],
  },
  {
    id: 's5',
    title: 'Lunch break preferences',
    description: 'No deadline – vote whenever you like.',
    category: 'Lifestyle & Preferences',
    endDate: null,
    createdAt: daysFromNow(-20),
    questions: [
      createQuestion('s5-q1', 'When do you prefer to have lunch?', false, [
        ['11:30', 3],
        ['12:00', 10],
        ['13:00', 6],
      ]),
    ],
  },
  {
    id: 's6',
    title: 'Feedback on our online workshops',
    description: 'Thank you for joining our workshop series last month.',
    category: 'Education & Learning',
    endDate: daysFromNow(-3),
    createdAt: daysFromNow(-30),
    questions: [
      createQuestion('s6-q1', 'How did you like the workshops?', false, [
        ['Very good', 15],
        ['Good', 9],
        ['Okay', 3],
        ['Not good', 1],
      ]),
    ],
  },
  {
    id: 's7',
    title: 'Summer party: food & music',
    description: null,
    category: 'Team Activities',
    endDate: daysFromNow(-14),
    createdAt: daysFromNow(-40),
    questions: [
      createQuestion('s7-q1', 'Which food should we serve?', true, [
        ['Barbecue', 20],
        ['Pizza', 11],
        ['Vegan buffet', 7],
      ]),
      createQuestion('s7-q2', 'Which music do you prefer?', false, [
        ['Live band', 13],
        ['DJ', 16],
      ]),
    ],
  },
  {
    id: 's8',
    title: 'Morning routine check',
    description: 'A short survey about how you start your day.',
    category: 'Health & Wellness',
    endDate: daysFromNow(-1),
    createdAt: daysFromNow(-15),
    questions: [
      createQuestion('s8-q1', 'What do you drink first in the morning?', false, [
        ['Coffee', 18],
        ['Tea', 6],
        ['Water', 9],
      ]),
    ],
  },
];
