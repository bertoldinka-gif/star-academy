export type CEFR = 'Pre-A1' | 'A1' | 'A2' | 'B1' | 'B2'

export type BlockRole = 'subject' | 'modal' | 'action' | 'object'

export type CommanderId =
  | 'astronaut'
  | 'inventor'
  | 'pilot-cat'
  | 'mechanic-raccoon'
  | 'alien'
  | 'star-owl'

export type MentorId =
  | 'robot-pip'
  | 'captain-finn'
  | 'owl-nova'
  | 'prof-orion'
  | 'keeper-lyra'

export type StageId = 'lesson' | 'walkie' | 'duel' | 'exam'

export type SceneKey =
  | 'star'
  | 'forest'
  | 'battery'
  | 'robot'
  | 'rock-wings'
  | 'robot-low'
  | 'robot-help'
  | 'rock'
  | 'lamp'
  | 'blue-box'
  | 'coral'
  | 'fish'
  | 'shell'
  | 'wave'
  | 'treasure'

export interface WordBlock {
  text: string
  role: BlockRole
}

export interface DiscoveryCard {
  id: string
  word: string
  audioText: string
  scene: SceneKey
}

export interface BuildQuestion {
  id: string
  kind: 'build'
  prompt: string
  audioText: string
  scene: SceneKey
  blocks: WordBlock[]
}

export interface QuickMatchQuestion {
  id: string
  kind: 'quick_match'
  prompt: string
  audioText: string
  scene?: SceneKey
  options: { id: string; text: string }[]
  answerId: string
}

export interface FixBugQuestion {
  id: string
  kind: 'fix_bug'
  prompt: string
  audioText: string
  blocks: { id: string; text: string; role: BlockRole; broken?: boolean }[]
  brokenId: string
  fixOptions: { id: string; text: string; correct?: boolean }[]
}

export interface DialogueReplyQuestion {
  id: string
  kind: 'dialogue_reply'
  prompt: string
  mentorLine: string
  options: { id: string; text: string }[]
  answerId: string
}

export type Question =
  | QuickMatchQuestion
  | FixBugQuestion
  | DialogueReplyQuestion
  | BuildQuestion

export interface WalkieItem {
  id: string
  label: string
  scene: SceneKey
}

export interface WalkieStep {
  id: string
  audioText: string
  targetItemId: string
}

export interface WalkieMission {
  title: string
  items: WalkieItem[]
  steps: WalkieStep[]
}

export interface ExamData {
  questions: Question[]
  passCount: number
  hearts: number
}

export interface ModuleData {
  id: string
  level: CEFR
  chapter: number
  title: string
  mentor: MentorId
  discovery: DiscoveryCard[]
  builder: BuildQuestion[]
  sprint: QuickMatchQuestion[]
  walkie: WalkieMission
  duel: Question[]
  exam: ExamData
}

export interface LevelReward {
  mentor: MentorId
  mechanicName: string
  mechanicDescription: string
}

export interface LevelConfig {
  id: CEFR
  title: string
  blurb: string
  mentor: MentorId
  reward?: LevelReward
}

export interface CommanderMeta {
  id: CommanderId
  name: string
  shortName: string
  tagline: string
}

export interface MentorMeta {
  id: MentorId
  name: string
  role: string
}

export interface GrammarFormula {
  id: string
  caption: string
  blocks: WordBlock[]
}

export const LEVEL_ORDER: CEFR[] = ['Pre-A1', 'A1', 'A2', 'B1', 'B2']

export const COMMANDERS: CommanderMeta[] = [
  { id: 'astronaut', name: 'Space Astronaut', shortName: 'Astronaut', tagline: 'Calm under every star.' },
  { id: 'inventor', name: 'Kid Inventor', shortName: 'Inventor', tagline: 'Builds gadgets from stardust.' },
  { id: 'pilot-cat', name: 'Pilot Cat', shortName: 'Pilot Cat', tagline: 'Flies by whisker and instinct.' },
  { id: 'mechanic-raccoon', name: 'Mechanic Raccoon', shortName: 'Mechanic', tagline: 'Fixes anything with a bolt.' },
  { id: 'alien', name: 'Friendly Alien', shortName: 'Alien', tagline: 'Speaks in giggles and light.' },
  { id: 'star-owl', name: 'Star Owl', shortName: 'Star Owl', tagline: 'Sees every secret in the sky.' },
]

export const MENTORS: Record<MentorId, MentorMeta> = {
  'robot-pip': { id: 'robot-pip', name: 'Robot Pip', role: 'Scout Unit 07' },
  'captain-finn': { id: 'captain-finn', name: 'Captain Finn', role: 'Reef Captain' },
  'owl-nova': { id: 'owl-nova', name: 'Owl Nova', role: 'Night Navigator' },
  'prof-orion': { id: 'prof-orion', name: 'Prof. Orion', role: 'Star Historian' },
  'keeper-lyra': { id: 'keeper-lyra', name: 'Keeper Lyra', role: 'Guardian of the Star Library' },
}

export const STAGE_LABELS: Record<StageId, string> = {
  lesson: 'Micro-Lesson',
  walkie: 'Walkie Mission',
  duel: 'Adaptive Duel',
  exam: 'Final Exam',
}

export const LEVEL_CONFIGS: Record<CEFR, LevelConfig> = {
  'Pre-A1': {
    id: 'Pre-A1',
    title: 'Forest Signal',
    blurb: 'Wake up a lost scout robot in a glowing forest.',
    mentor: 'robot-pip',
  },
  A1: {
    id: 'A1',
    title: 'Coral Reef',
    blurb: 'Dive under the waves with a cheerful dolphin captain.',
    mentor: 'captain-finn',
    reward: {
      mentor: 'captain-finn',
      mechanicName: 'Dialogue Reply',
      mechanicDescription:
        'A mentor talks to you first. Read the bubble, listen carefully, then tap the best reply to keep the conversation going.',
    },
  },
  A2: {
    id: 'A2',
    title: 'Crystal Canyons',
    blurb: 'Chart the night sky from the crystal canyons.',
    mentor: 'owl-nova',
    reward: {
      mentor: 'owl-nova',
      mechanicName: 'Story Sequencer',
      mechanicDescription:
        'Picture panels arrive out of order. Listen, then drag the panels to rebuild the story from start to finish.',
    },
  },
  B1: {
    id: 'B1',
    title: 'Orbit Station',
    blurb: 'Debate big ideas aboard a floating observatory.',
    mentor: 'prof-orion',
    reward: {
      mentor: 'prof-orion',
      mechanicName: 'Grammar Forge',
      mechanicDescription:
        'Swap and re-roll clause blocks to forge longer, richer sentences from simple pieces.',
    },
  },
  B2: {
    id: 'B2',
    title: 'Star Library',
    blurb: 'Guard the stories at the edge of the galaxy.',
    mentor: 'keeper-lyra',
    reward: {
      mentor: 'keeper-lyra',
      mechanicName: 'Timed Newsroom',
      mechanicDescription:
        'Big stories drop on your desk. Write sharp headlines fast while the clock counts down.',
    },
  },
}

const module01: ModuleData = {
  id: 'module01',
  level: 'Pre-A1',
  chapter: 1,
  title: 'Forest Signal',
  mentor: 'robot-pip',
  discovery: [
    { id: 'm01-discover-star', word: 'Star', audioText: 'Star.', scene: 'star' },
    { id: 'm01-discover-robot', word: 'Robot', audioText: 'Robot.', scene: 'robot' },
    { id: 'm01-discover-battery', word: 'Battery', audioText: 'Battery.', scene: 'battery' },
    { id: 'm01-discover-forest', word: 'Forest', audioText: 'Forest.', scene: 'forest' },
    { id: 'm01-discover-rock', word: 'Rock', audioText: 'Rock.', scene: 'rock' },
    { id: 'm01-discover-lamp', word: 'Lamp', audioText: 'Lamp.', scene: 'lamp' },
    { id: 'm01-discover-box', word: 'Blue Box', audioText: 'Blue box.', scene: 'blue-box' },
  ],
  builder: [
    {
      id: 'm01-build-1',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'This is a rock.',
      scene: 'rock',
      blocks: [
        { text: 'This', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'a rock', role: 'object' },
      ],
    },
    {
      id: 'm01-build-2',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'I am a robot.',
      scene: 'robot',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'am', role: 'action' },
        { text: 'a robot', role: 'object' },
      ],
    },
    {
      id: 'm01-build-3',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'I can help.',
      scene: 'robot-help',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'can', role: 'modal' },
        { text: 'help', role: 'action' },
      ],
    },
    {
      id: 'm01-build-4',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'A rock cannot fly.',
      scene: 'rock-wings',
      blocks: [
        { text: 'A rock', role: 'subject' },
        { text: 'cannot', role: 'modal' },
        { text: 'fly', role: 'action' },
      ],
    },
    {
      id: 'm01-build-5',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'This is a lamp.',
      scene: 'lamp',
      blocks: [
        { text: 'This', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'a lamp', role: 'object' },
      ],
    },
    {
      id: 'm01-build-6',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'The box is blue.',
      scene: 'blue-box',
      blocks: [
        { text: 'The box', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'blue', role: 'object' },
      ],
    },
  ],
  sprint: [
    {
      id: 'm01-sprint-1',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'This is a star.',
      scene: 'star',
      options: [
        { id: 'a', text: 'This is a robot.' },
        { id: 'b', text: 'This is a star.' },
        { id: 'c', text: 'This is a forest.' },
      ],
      answerId: 'b',
    },
    {
      id: 'm01-sprint-2',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'This is a forest.',
      scene: 'forest',
      options: [
        { id: 'a', text: 'I can help.' },
        { id: 'b', text: 'This is a battery.' },
        { id: 'c', text: 'This is a forest.' },
      ],
      answerId: 'c',
    },
    {
      id: 'm01-sprint-3',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'The battery is low.',
      scene: 'battery',
      options: [
        { id: 'a', text: 'The battery is low.' },
        { id: 'b', text: 'The battery is a robot.' },
        { id: 'c', text: 'I am a star.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm01-sprint-4',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'I am a robot.',
      scene: 'robot',
      options: [
        { id: 'a', text: 'I can help.' },
        { id: 'b', text: 'This is a robot.' },
        { id: 'c', text: 'I am a robot.' },
      ],
      answerId: 'c',
    },
    {
      id: 'm01-sprint-5',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'This is a lamp.',
      scene: 'lamp',
      options: [
        { id: 'a', text: 'This is a lamp.' },
        { id: 'b', text: 'This is a rock.' },
        { id: 'c', text: 'The box is blue.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm01-sprint-6',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'The box is blue.',
      scene: 'blue-box',
      options: [
        { id: 'a', text: 'I can help.' },
        { id: 'b', text: 'The box is blue.' },
        { id: 'c', text: 'A rock cannot fly.' },
      ],
      answerId: 'b',
    },
    {
      id: 'm01-sprint-7',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'A rock cannot fly.',
      scene: 'rock-wings',
      options: [
        { id: 'a', text: 'A rock cannot fly.' },
        { id: 'b', text: 'This is a star.' },
        { id: 'c', text: 'I am a robot.' },
      ],
      answerId: 'a',
    },
  ],
  walkie: {
    title: 'Operation: Lost Key',
    items: [
      { id: 'rock', label: 'Rock', scene: 'rock' },
      { id: 'lamp', label: 'Lamp', scene: 'lamp' },
      { id: 'blue-box', label: 'Blue Box', scene: 'blue-box' },
      { id: 'star', label: 'Star', scene: 'star' },
    ],
    steps: [
      {
        id: 'm01-walkie-1',
        audioText: 'Commander, it is dark in the forest! I cannot see. Turn on the lamp! Tap the lamp!',
        targetItemId: 'lamp',
      },
      {
        id: 'm01-walkie-2',
        audioText: 'Thank you! Now I can see! Look near the big rock. Tap the rock!',
        targetItemId: 'rock',
      },
      {
        id: 'm01-walkie-3',
        audioText: 'The key is not under the rock. Look under the blue box! Tap the blue box!',
        targetItemId: 'blue-box',
      },
      {
        id: 'm01-walkie-4',
        audioText: 'Yes! We found the key! Now look up at the bright star! Tap the star!',
        targetItemId: 'star',
      },
    ],
  },
  duel: [
    {
      id: 'm01-duel-1',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'I am a robot.',
      blocks: [
        { id: 'b1', text: 'I', role: 'subject' },
        { id: 'b2', text: 'is', role: 'action', broken: true },
        { id: 'b3', text: 'a robot', role: 'object' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'am', correct: true },
        { id: 'f2', text: 'are' },
        { id: 'f3', text: 'be' },
      ],
    },
    {
      id: 'm01-duel-2',
      kind: 'quick_match',
      prompt: 'Listen. Tap the sentence you hear.',
      audioText: 'This is a forest.',
      scene: 'forest',
      options: [
        { id: 'a', text: 'This is a rock.' },
        { id: 'b', text: 'This is a forest.' },
        { id: 'c', text: 'I can help.' },
      ],
      answerId: 'b',
    },
    {
      id: 'm01-duel-3',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'The box is blue.',
      blocks: [
        { id: 'b1', text: 'The box', role: 'subject' },
        { id: 'b2', text: 'am', role: 'action', broken: true },
        { id: 'b3', text: 'blue', role: 'object' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'is', correct: true },
        { id: 'f2', text: 'are' },
        { id: 'f3', text: 'can' },
      ],
    },
    {
      id: 'm01-duel-4',
      kind: 'quick_match',
      prompt: 'Listen. Tap the sentence you hear.',
      audioText: 'I can help.',
      scene: 'robot-help',
      options: [
        { id: 'a', text: 'I am a robot.' },
        { id: 'b', text: 'The battery is low.' },
        { id: 'c', text: 'I can help.' },
      ],
      answerId: 'c',
    },
    {
      id: 'm01-duel-5',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'A rock cannot fly.',
      blocks: [
        { id: 'b1', text: 'A rock', role: 'subject' },
        { id: 'b2', text: 'can', role: 'modal', broken: true },
        { id: 'b3', text: 'fly', role: 'action' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'cannot', correct: true },
        { id: 'f2', text: 'is' },
        { id: 'f3', text: 'am' },
      ],
    },
    {
      id: 'm01-duel-6',
      kind: 'quick_match',
      prompt: 'Listen. Tap the sentence you hear.',
      audioText: 'This is a lamp.',
      scene: 'lamp',
      options: [
        { id: 'a', text: 'This is a lamp.' },
        { id: 'b', text: 'This is a rock.' },
        { id: 'c', text: 'I am a star.' },
      ],
      answerId: 'a',
    },
  ],
    exam: {
    passCount: 2,
    hearts: 3,
    questions: [],
  },
  }
  const module01_2: ModuleData = {
  id: 'module01-2',
  level: 'Pre-A1',
  chapter: 2,
  title: 'Night Clearing',
  mentor: 'robot-pip',
  discovery: [
    { id: 'm01-2-disc-1', word: 'Lamp', audioText: 'This is a lamp.', scene: 'lamp' },
    { id: 'm01-2-disc-2', word: 'Blue Box', audioText: 'This is a blue box.', scene: 'blue-box' },
    { id: 'm01-2-disc-3', word: 'Rock', audioText: 'This is a rock.', scene: 'rock' },
  ],
  builder: [
    {
      id: 'm01-2-build-1',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'This is a lamp.',
      scene: 'lamp',
      blocks: [
        { text: 'This', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'a lamp', role: 'object' },
      ],
    },
    {
      id: 'm01-2-build-2',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'The box is blue.',
      scene: 'blue-box',
      blocks: [
        { text: 'The box', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'blue', role: 'object' },
      ],
    },
  ],
  sprint: [
    {
      id: 'm01-2-sprint-1',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'This is a lamp.',
      scene: 'lamp',
      options: [
        { id: 'a', text: 'This is a lamp.' },
        { id: 'b', text: 'This is a star.' },
        { id: 'c', text: 'I am a robot.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm01-2-sprint-2',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'The box is blue.',
      scene: 'blue-box',
      options: [
        { id: 'a', text: 'The battery is low.' },
        { id: 'b', text: 'The box is blue.' },
        { id: 'c', text: 'I can help.' },
      ],
      answerId: 'b',
    },
  ],
  walkie: {
    title: 'Operation: Dark Path',
    items: [
      { id: 'lamp', label: 'Lamp', scene: 'lamp' },
      { id: 'rock', label: 'Rock', scene: 'rock' },
      { id: 'blue-box', label: 'Blue Box', scene: 'blue-box' },
    ],
    steps: [
      {
        id: 'm01-2-walkie-1',
        audioText: 'Commander! It is dark here. I cannot see the path. Tap the lamp!',
        targetItemId: 'lamp',
      },
      {
        id: 'm01-2-walkie-2',
        audioText: 'Now I see a blue box near the trees! Tap the blue box!',
        targetItemId: 'blue-box',
      },
    ],
  },
  duel: [
    {
      id: 'm01-2-duel-1',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'This is a lamp.',
      blocks: [
        { id: 'b1', text: 'This', role: 'subject' },
        { id: 'b2', text: 'am', role: 'action', broken: true },
        { id: 'b3', text: 'a lamp', role: 'object' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'is', correct: true },
        { id: 'f2', text: 'are' },
        { id: 'f3', text: 'can' },
      ],
    },
    {
      id: 'm01-2-duel-2',
      kind: 'quick_match',
      prompt: 'Listen. Tap the sentence you hear.',
      audioText: 'The box is blue.',
      scene: 'blue-box',
      options: [
        { id: 'a', text: 'The box is blue.' },
        { id: 'b', text: 'This is a forest.' },
        { id: 'c', text: 'I can help.' },
      ],
      answerId: 'a',
    },
  ],
  exam: {
    passCount: 2,
    hearts: 3,
    questions: [],
  },
}

const module01_3: ModuleData = {
  id: 'module01-3',
  level: 'Pre-A1',
  chapter: 3,
  title: 'Hidden Signal',
  mentor: 'robot-pip',
  discovery: [
    { id: 'm01-3-disc-1', word: 'Low Battery', audioText: 'The battery is low.', scene: 'robot-low' },
    { id: 'm01-3-disc-2', word: 'Cannot Fly', audioText: 'A rock cannot fly.', scene: 'rock-wings' },
    { id: 'm01-3-disc-3', word: 'Can Help', audioText: 'I can help.', scene: 'robot-help' },
  ],
  builder: [
    {
      id: 'm01-3-build-1',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'A rock cannot fly.',
      scene: 'rock-wings',
      blocks: [
        { text: 'A rock', role: 'subject' },
        { text: 'cannot', role: 'modal' },
        { text: 'fly', role: 'action' },
      ],
    },
    {
      id: 'm01-3-build-2',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'The battery is low.',
      scene: 'battery',
      blocks: [
        { text: 'The battery', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'low', role: 'object' },
      ],
    },
  ],
  sprint: [
    {
      id: 'm01-3-sprint-1',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'A rock cannot fly.',
      scene: 'rock-wings',
      options: [
        { id: 'a', text: 'A rock cannot fly.' },
        { id: 'b', text: 'This is a lamp.' },
        { id: 'c', text: 'I am a star.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm01-3-sprint-2',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'I can help.',
      scene: 'robot-help',
      options: [
        { id: 'a', text: 'The box is blue.' },
        { id: 'b', text: 'I can help.' },
        { id: 'c', text: 'This is a rock.' },
      ],
      answerId: 'b',
    },
  ],
  walkie: {
    title: 'Operation: Energy Charge',
    items: [
      { id: 'battery', label: 'Battery', scene: 'battery' },
      { id: 'lamp', label: 'Lamp', scene: 'lamp' },
      { id: 'forest', label: 'Forest', scene: 'forest' },
    ],
    steps: [
      {
        id: 'm01-3-walkie-1',
        audioText: 'Beep-boop! My energy is at twenty percent! I need power! Tap the battery!',
        targetItemId: 'battery',
      },
      {
        id: 'm01-3-walkie-2',
        audioText: 'Power restored! Now scan the trees around us! Tap the forest!',
        targetItemId: 'forest',
      },
    ],
  },
  duel: [
    {
      id: 'm01-3-duel-1',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'A rock cannot fly.',
      blocks: [
        { id: 'b1', text: 'A rock', role: 'subject' },
        { id: 'b2', text: 'can', role: 'modal', broken: true },
        { id: 'b3', text: 'fly', role: 'action' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'cannot', correct: true },
        { id: 'f2', text: 'is' },
        { id: 'f3', text: 'am' },
      ],
    },
    {
      id: 'm01-3-duel-2',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'The battery is low.',
      blocks: [
        { id: 'b1', text: 'The battery', role: 'subject' },
        { id: 'b2', text: 'am', role: 'action', broken: true },
        { id: 'b3', text: 'low', role: 'object' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'is', correct: true },
        { id: 'f2', text: 'are' },
        { id: 'f3', text: 'can' },
      ],
    },
  ],
  exam: {
    passCount: 2,
    hearts: 3,
    questions: [],
  },
}

const module01_4: ModuleData = {
  id: 'module01-4',
  level: 'Pre-A1',
  chapter: 4,
  title: 'Star Launch',
  mentor: 'robot-pip',
  discovery: [
    { id: 'm01-4-disc-1', word: 'Star', audioText: 'This is a star.', scene: 'star' },
    { id: 'm01-4-disc-2', word: 'Robot', audioText: 'I am a robot.', scene: 'robot' },
    { id: 'm01-4-disc-3', word: 'Forest', audioText: 'This is a forest.', scene: 'forest' },
  ],
  builder: [
    {
      id: 'm01-4-build-1',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'This is a star.',
      scene: 'star',
      blocks: [
        { text: 'This', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'a star', role: 'object' },
      ],
    },
    {
      id: 'm01-4-build-2',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'I can help.',
      scene: 'robot-help',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'can', role: 'modal' },
        { text: 'help', role: 'action' },
      ],
    },
  ],
  sprint: [
    {
      id: 'm01-4-sprint-1',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'I am a robot.',
      scene: 'robot',
      options: [
        { id: 'a', text: 'I am a robot.' },
        { id: 'b', text: 'This is a rock.' },
        { id: 'c', text: 'The box is blue.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm01-4-sprint-2',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'This is a star.',
      scene: 'star',
      options: [
        { id: 'a', text: 'This is a lamp.' },
        { id: 'b', text: 'This is a star.' },
        { id: 'c', text: 'The battery is low.' },
      ],
      answerId: 'b',
    },
  ],
  walkie: {
    title: 'Operation: Final Launch',
    items: [
      { id: 'blue-box', label: 'Blue Box', scene: 'blue-box' },
      { id: 'lamp', label: 'Lamp', scene: 'lamp' },
      { id: 'star', label: 'Star', scene: 'star' },
    ],
    steps: [
      {
        id: 'm01-4-walkie-1',
        audioText: 'Commander! Take the star map from the blue box! Tap the blue box!',
        targetItemId: 'blue-box',
      },
      {
        id: 'm01-4-walkie-2',
        audioText: 'Ready for launch! Look at the bright star! Tap the star!',
        targetItemId: 'star',
      },
    ],
  },
  duel: [
    {
      id: 'm01-4-duel-1',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'I am a robot.',
      blocks: [
        { id: 'b1', text: 'I', role: 'subject' },
        { id: 'b2', text: 'are', role: 'action', broken: true },
        { id: 'b3', text: 'a robot', role: 'object' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'am', correct: true },
        { id: 'f2', text: 'is' },
        { id: 'f3', text: 'be' },
      ],
    },
    {
      id: 'm01-4-duel-2',
      kind: 'fix_bug',
      prompt: "Fix Pip's bug!",
      audioText: 'I can help.',
      blocks: [
        { id: 'b1', text: 'I', role: 'subject' },
{ id: 'b2', text: 'can', role: 'modal' },
{ id: 'b3', text: 'helps', role: 'action', broken: true },
],
brokenId: 'b3',
fixOptions: [
{ id: 'f1', text: 'help', correct: true },
{ id: 'f2', text: 'helping' },
{ id: 'f3', text: 'is' },
],
},
],
exam: {
passCount: 4,
hearts: 3,
questions: [
{
id: 'm01-exam-1',
kind: 'quick_match',
prompt: 'Listen. Tap the sentence you hear.',
audioText: 'This is a star.',
scene: 'star',
options: [
{ id: 'a', text: 'The battery is low.' },
{ id: 'b', text: 'This is a rock.' },
{ id: 'c', text: 'This is a star.' },
],
answerId: 'c',
},
{
id: 'm01-exam-2',
kind: 'fix_bug',
prompt: "Fix Pip's bug!",
audioText: 'The battery is low.',
blocks: [
{ id: 'b1', text: 'The battery', role: 'subject' },
{ id: 'b2', text: 'are', role: 'action', broken: true },
{ id: 'b3', text: 'low', role: 'object' },
],
brokenId: 'b2',
fixOptions: [
{ id: 'f1', text: 'is', correct: true },
{ id: 'f2', text: 'am' },
{ id: 'f3', text: 'be' },
],
},
{
id: 'm01-exam-3',
kind: 'quick_match',
prompt: 'Listen. Tap the sentence you hear.',
audioText: 'I am a robot.',
scene: 'robot',
options: [
{ id: 'a', text: 'I am a robot.' },
{ id: 'b', text: 'I am a forest.' },
{ id: 'c', text: 'I can help.' },
],
answerId: 'a',
},
{
id: 'm01-exam-4',
kind: 'fix_bug',
prompt: "Fix Pip's bug!",
audioText: 'I can help.',
blocks: [
{ id: 'b1', text: 'I', role: 'subject' },
{ id: 'b2', text: 'can', role: 'modal' },
{ id: 'b3', text: 'helps', role: 'action', broken: true },
],
brokenId: 'b3',
fixOptions: [
{ id: 'f1', text: 'help', correct: true },
{ id: 'f2', text: 'helping' },
{ id: 'f3', text: 'helped' },
],
},
{
id: 'm01-exam-5',
kind: 'quick_match',
prompt: 'Listen. Tap the sentence you hear.',
audioText: 'The box is blue.',
scene: 'blue-box',
options: [
{ id: 'a', text: 'The box is blue.' },
{ id: 'b', text: 'This is a lamp.' },
{ id: 'c', text: 'A rock cannot fly.' },
],
answerId: 'a',
},
],
},
}
const module02: ModuleData = {
  id: 'module02',
  level: 'A1',
  chapter: 1,
  title: 'Coral Reef',
  mentor: 'captain-finn',
  discovery: [
    { id: 'm02-discover-coral', word: 'Coral', audioText: 'Coral.', scene: 'coral' },
    { id: 'm02-discover-fish', word: 'Fish', audioText: 'Fish.', scene: 'fish' },
    { id: 'm02-discover-shell', word: 'Shell', audioText: 'Shell.', scene: 'shell' },
  ],
  builder: [
    {
      id: 'm02-build-1',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'I see the coral.',
      scene: 'coral',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'see', role: 'action' },
        { text: 'the coral', role: 'object' },
      ],
    },
    {
      id: 'm02-build-2',
      kind: 'build',
      prompt: 'Listen. Build the sentence.',
      audioText: 'The shell is pink.',
      scene: 'shell',
      blocks: [
        { text: 'The shell', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'pink', role: 'object' },
      ],
    },
  ],
  sprint: [
    {
      id: 'm02-sprint-1',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'I see a fish.',
      scene: 'fish',
      options: [
        { id: 'a', text: 'I see a fish.' },
        { id: 'b', text: 'I see a shell.' },
        { id: 'c', text: 'The wave is big.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm02-sprint-2',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'This is a shell.',
      scene: 'shell',
      options: [
        { id: 'a', text: 'This is a coral.' },
        { id: 'b', text: 'This is a shell.' },
        { id: 'c', text: 'I can swim.' },
      ],
      answerId: 'b',
    },
    {
      id: 'm02-sprint-3',
      kind: 'quick_match',
      prompt: 'Tap the sentence you hear.',
      audioText: 'The wave is big.',
      scene: 'wave',
      options: [
        { id: 'a', text: 'The wave is big.' },
        { id: 'b', text: 'The wave is low.' },
        { id: 'c', text: 'I see the coral.' },
      ],
      answerId: 'a',
    },
  ],
  walkie: {
    title: 'Operation: Sunken Chest',
    items: [
      { id: 'shell', label: 'Shell', scene: 'shell' },
      { id: 'coral', label: 'Coral', scene: 'coral' },
      { id: 'treasure', label: 'Treasure', scene: 'treasure' },
    ],
    steps: [
      {
        id: 'm02-walkie-1',
        audioText: 'Ahoy, Commander! I see something shiny on the sand. Tap the shell!',
        targetItemId: 'shell',
      },
      {
        id: 'm02-walkie-2',
        audioText: 'Yo-ho! The chest is open! Gold and stars inside! Tap the treasure!',
        targetItemId: 'treasure',
      },
    ],
  },
  duel: [
    {
      id: 'm02-duel-1',
      kind: 'fix_bug',
      prompt: "Fix Captain Finn's bug!",
      audioText: 'The fish is fast.',
      blocks: [
        { id: 'b1', text: 'The fish', role: 'subject' },
        { id: 'b2', text: 'are', role: 'action', broken: true },
        { id: 'b3', text: 'fast', role: 'object' },
      ],
      brokenId: 'b2',
      fixOptions: [
        { id: 'f1', text: 'is', correct: true },
        { id: 'f2', text: 'am' },
        { id: 'f3', text: 'were' },
      ],
    },
    {
      id: 'm02-duel-2',
      kind: 'quick_match',
      prompt: 'Listen. Tap the sentence you hear.',
      audioText: 'I see the coral.',
      scene: 'coral',
      options: [
        { id: 'a', text: 'I see the coral.' },
        { id: 'b', text: 'I see the shell.' },
        { id: 'c', text: 'The fish is fast.' },
      ],
      answerId: 'a',
    },
    {
      id: 'm02-duel-3',
      kind: 'dialogue_reply',
      prompt: 'Captain Finn is talking to you. Tap the best reply.',
      mentorLine: 'Hello! I am Captain Finn. What is your name?',
      options: [
        { id: 'a', text: 'My name is Nova.' },
        { id: 'b', text: 'I am fine.' },
        { id: 'c', text: 'It is a fish.' },
      ],
      answerId: 'a',
    },
  ],
  exam: {
    passCount: 2,
    hearts: 3,
    questions: [
      {
        id: 'm02-exam-1',
        kind: 'quick_match',
        prompt: 'Listen. Tap the sentence you hear.',
        audioText: 'The wave is big.',
        scene: 'wave',
        options: [
          { id: 'a', text: 'The wave is big.' },
          { id: 'b', text: 'The wave is a shell.' },
          { id: 'c', text: 'I see a fish.' },
        ],
        answerId: 'a',
      },
      {
        id: 'm02-exam-2',
        kind: 'fix_bug',
        prompt: "Fix Captain Finn's bug!",
        audioText: 'I see a fish.',
        blocks: [
          { id: 'b1', text: 'I', role: 'subject' },
          { id: 'b2', text: 'sees', role: 'action', broken: true },
          { id: 'b3', text: 'a fish', role: 'object' },
        ],
        brokenId: 'b2',
        fixOptions: [
          { id: 'f1', text: 'see', correct: true },
          { id: 'f2', text: 'seeing' },
          { id: 'f3', text: 'saw' },
        ],
      },
      {
        id: 'm02-exam-3',
        kind: 'dialogue_reply',
        prompt: 'Captain Finn is talking to you. Tap the best reply.',
        mentorLine: 'Do you like the ocean?',
        options: [
          { id: 'a', text: 'Yes, I do!' },
          { id: 'b', text: 'Yes, I am.' },
          { id: 'c', text: 'No, I a fish.' },
        ],
        answerId: 'a',
      },
    ],
  },
}

export const MODULES: ModuleData[] = [module01, module01_2, module01_3, module01_4, module02]

export const GRAMMAR_FORMULAS: Record<CEFR, GrammarFormula[]> = {
  'Pre-A1': [
    {
      id: 'g-pre-1',
      caption: 'Name a thing you can see.',
      blocks: [
        { text: 'This', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'a rock', role: 'object' },
      ],
    },
    {
      id: 'g-pre-2',
      caption: 'Say who or what you are.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'am', role: 'action' },
        { text: 'a robot', role: 'object' },
      ],
    },
    {
      id: 'g-pre-3',
      caption: 'Show what you are able to do.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'can', role: 'modal' },
        { text: 'help', role: 'action' },
      ],
    },
    {
      id: 'g-pre-4',
      caption: 'Describe something with a detail.',
      blocks: [
        { text: 'The battery', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'low', role: 'object' },
      ],
    },
  ],
  A1: [
    {
      id: 'g-a1-1',
      caption: 'Say what you see around you.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'see', role: 'action' },
        { text: 'the coral', role: 'object' },
      ],
    },
    {
      id: 'g-a1-2',
      caption: 'Describe a thing with a colour.',
      blocks: [
        { text: 'The shell', role: 'subject' },
        { text: 'is', role: 'action' },
        { text: 'pink', role: 'object' },
      ],
    },
    {
      id: 'g-a1-3',
      caption: 'Add a modal to show ability.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'can', role: 'modal' },
        { text: 'swim', role: 'action' },
      ],
    },
  ],
  A2: [
    {
      id: 'g-a2-1',
      caption: 'Talk about the past with was / were.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'was', role: 'modal' },
        { text: 'watching', role: 'action' },
        { text: 'the stars', role: 'object' },
      ],
    },
    {
      id: 'g-a2-2',
      caption: 'Plan ahead with going to.',
      blocks: [
        { text: 'We', role: 'subject' },
        { text: 'are going to', role: 'modal' },
        { text: 'climb', role: 'action' },
        { text: 'the canyon', role: 'object' },
      ],
    },
  ],
  B1: [
    {
      id: 'g-b1-1',
      caption: 'Add possibility with might.',
      blocks: [
        { text: 'The signal', role: 'subject' },
        { text: 'might', role: 'modal' },
        { text: 'reach', role: 'action' },
        { text: 'the base', role: 'object' },
      ],
    },
    {
      id: 'g-b1-2',
      caption: 'Connect a reason with because.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'will', role: 'modal' },
        { text: 'help', role: 'action' },
        { text: 'because I can', role: 'object' },
      ],
    },
  ],
  B2: [
    {
      id: 'g-b2-1',
      caption: 'Make a confident prediction.',
      blocks: [
        { text: 'The keeper', role: 'subject' },
        { text: 'will', role: 'modal' },
        { text: 'tell', role: 'action' },
        { text: 'the old story', role: 'object' },
      ],
    },
    {
      id: 'g-b2-2',
      caption: 'Soften a statement with would.',
      blocks: [
        { text: 'I', role: 'subject' },
        { text: 'would', role: 'modal' },
        { text: 'keep', role: 'action' },
        { text: 'that secret', role: 'object' },
      ],
    },
  ],
}

export type { ModuleData as GameModule }
