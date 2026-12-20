/**
 * Skills, grouped as on the resume. `usedIn` is only filled where the resume
 * or a repository shows the skill in use; everything else stays empty rather
 * than guessed.
 */

export interface Skill {
  name: string;
  usedIn?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  command: string;
  summary: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    command: 'skills --group programming',
    summary: 'Languages and frameworks I build with.',
    skills: [
      { name: 'Java', usedIn: 'SeatsNow · CS 180' },
      { name: 'C', usedIn: 'CS 240' },
      { name: 'Python' },
      { name: 'SQL' },
      { name: 'TypeScript / JavaScript', usedIn: 'Undercut, this site' },
      { name: 'React', usedIn: 'Undercut, this site' },
      { name: 'HTML / CSS', usedIn: 'Undercut, this site' },
      { name: 'REST APIs', usedIn: 'Undercut (Jolpica, OpenF1, Open-Meteo)' },
    ],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    command: 'skills --group data',
    summary: 'Turning raw data into something you can reason about.',
    skills: [
      { name: 'Power BI' },
      { name: 'Excel' },
      { name: 'Data cleaning', usedIn: 'Undercut' },
      { name: 'Data visualization', usedIn: 'Undercut' },
      { name: 'Statistical modeling', usedIn: 'Undercut' },
    ],
  },
  {
    id: 'ai',
    label: 'AI-Assisted Development',
    command: 'skills --group ai',
    summary: 'Scoping the work, directing it and checking the output.',
    skills: [
      { name: 'Project scoping', usedIn: 'Undercut, this site' },
      { name: 'Prompt design' },
      { name: 'Evaluating AI output', usedIn: 'Undercut' },
      { name: 'Purdue GenAI Studio' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    command: 'skills --group tools',
    summary: 'The everyday toolchain.',
    skills: [
      { name: 'Git & GitHub', usedIn: 'every project' },
      { name: 'GitHub Actions', usedIn: 'Undercut, this site' },
      { name: 'VS Code' },
      { name: 'Linux / Unix command line' },
      { name: 'Microsoft Office' },
    ],
  },
];
