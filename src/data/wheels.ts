export interface WheelItem {
  id: string;
  label: string;
  weight: number;
  color?: string;
}

export interface WheelConfig {
  slug: string;
  category: 'decision' | 'food' | 'classroom' | 'party' | 'utility';
  palette: string[];
}

export interface WheelPreset {
  label: string;
  items: string[];
}

export interface WheelRichContent {
  useCases: Array<{ title: string; body: string }>;
  proTips: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const DEFAULT_PALETTE = [
  '#EF4444', '#F59E0B', '#10B981', '#3B82F6',
  '#8B5CF6', '#EC4899', '#14B8A6', '#F97316',
];

export const WHEELS: WheelConfig[] = [
  { slug: 'yes-or-no', category: 'decision', palette: ['#10B981', '#EF4444'] },
  { slug: 'yes-no-maybe', category: 'decision', palette: ['#10B981', '#EF4444', '#F59E0B'] },
  { slug: 'what-to-eat', category: 'food', palette: DEFAULT_PALETTE },
  { slug: 'classroom-name-picker', category: 'classroom', palette: DEFAULT_PALETTE },
  { slug: 'random-team-generator', category: 'classroom', palette: DEFAULT_PALETTE },
  { slug: 'giveaway-winner-picker', category: 'utility', palette: DEFAULT_PALETTE },
  { slug: 'truth-or-dare', category: 'party', palette: ['#EC4899', '#8B5CF6', '#3B82F6', '#F59E0B'] },
  { slug: 'random-number-1-100', category: 'utility', palette: DEFAULT_PALETTE },
  { slug: 'random-number-1-10', category: 'utility', palette: DEFAULT_PALETTE },
  { slug: 'prize-wheel', category: 'party', palette: DEFAULT_PALETTE },
  { slug: 'decision-wheel', category: 'decision', palette: DEFAULT_PALETTE },
  { slug: 'movie-picker', category: 'party', palette: DEFAULT_PALETTE },
  { slug: 'chore-wheel', category: 'decision', palette: DEFAULT_PALETTE },
  { slug: 'random-letter-picker', category: 'classroom', palette: DEFAULT_PALETTE },
  { slug: 'workout-picker', category: 'utility', palette: DEFAULT_PALETTE },
  { slug: 'spin-the-wheel-game', category: 'party', palette: ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'] },
  { slug: 'spin-winner-game', category: 'utility', palette: ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#14B8A6'] },
  { slug: 'spin-wheel-online', category: 'utility', palette: ['#F97316', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444', '#F59E0B'] },

];

export const WHEEL_PRESETS: Record<string, WheelPreset[]> = {
  'yes-or-no': [
    { label: 'Classic (Yes/No)', items: ['Yes', 'No', 'Yes', 'No'] },
    { label: 'Best of 3', items: ['Yes', 'No', 'Yes', 'No', 'Yes', 'No'] },
    { label: 'Coin Flip', items: ['Heads', 'Tails', 'Heads', 'Tails'] },
    { label: 'Magic 8-Ball', items: ['Yes Definitely', 'Ask Again', 'No Way', 'Most Likely', 'Doubtful', 'Without a Doubt'] },
  ],
  'yes-no-maybe': [
    { label: 'Balanced (1:1:1)', items: ['Yes', 'No', 'Maybe'] },
    { label: 'Optimistic', items: ['Yes', 'Yes', 'Maybe', 'No'] },
    { label: 'Cautious', items: ['Yes', 'Maybe', 'Maybe', 'No', 'No'] },
    { label: 'Try Later', items: ['Yes Now', 'Wait a Week', 'Ask Later', 'No'] },
  ],
  'what-to-eat': [
    { label: 'Fast Food', items: ['Pizza', 'Burger', 'Tacos', 'Fried Chicken', 'Fries & Wrap', 'Sandwich'] },
    { label: 'Healthy & Light', items: ['Fresh Salad', 'Grilled Bowl', 'Fruit Smoothie', 'Soup & Bread', 'Oats', 'Stir-Fry Veggies'] },
    { label: 'Indian & Asian', items: ['Biryani', 'Masala Dosa', 'Nasi Goreng', 'Pad Thai', 'Pho', 'Ramen'] },
    { label: 'Quick 15-Min', items: ['Pasta', 'Omelette', 'Noodles', 'Toastie', 'Rice Bowl', 'Quesadilla'] },
  ],
  'classroom-name-picker': [
    { label: 'Sample Class (12)', items: ['Aarav', 'Maya', 'Liam', 'Sofia', 'Noah', 'Zara', 'Lucas', 'Ananya', 'Ethan', 'Chloe', 'Rohan', 'Emma'] },
    { label: 'Table Groups 1-6', items: ['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5', 'Table 6'] },
    { label: 'Classroom Jobs', items: ['Line Leader', 'Board Helper', 'Paper Passer', 'Tech Captain', 'Clean-Up Crew', 'Attendance'] },
    { label: 'Icebreakers', items: ['Favorite Movie?', 'Dream Vacation?', 'Superpower?', 'Best Snack?', 'Hidden Talent?', 'Favorite Book?'] },
  ],
  'random-team-generator': [
    { label: '2 Teams', items: ['Team Red', 'Team Blue'] },
    { label: '4 Squads', items: ['Alpha', 'Bravo', 'Charlie', 'Delta'] },
    { label: '6 Houses', items: ['Lions', 'Eagles', 'Wolves', 'Sharks', 'Falcons', 'Tigers'] },
    { label: 'Project Roles', items: ['Team Lead', 'Designer', 'Researcher', 'Presenter', 'Editor', 'Timekeeper'] },
  ],
  'giveaway-winner-picker': [
    { label: 'Sample Raffle (10)', items: ['@alex_win', '@priya_k', '@rahul_dev', '@sara_art', '@leo_plays', '@maya_m', '@sam_gg', '@zara_x', '@noah_99', '@chloe_t'] },
    { label: 'Prize Tiers', items: ['Grand Prize', '2nd Place', '3rd Place', 'Runner Up', 'Mystery Box', 'Try Again'] },
    { label: 'Ticket 1-10', items: ['Ticket #1', 'Ticket #2', 'Ticket #3', 'Ticket #4', 'Ticket #5', 'Ticket #6', 'Ticket #7', 'Ticket #8', 'Ticket #9', 'Ticket #10'] },
  ],
  'truth-or-dare': [
    { label: 'Classic Mix', items: ['Truth', 'Dare', 'Truth', 'Dare', 'Truth', 'Dare'] },
    { label: 'Kids Friendly', items: ['Funny Truth', 'Silly Dance', 'Animal Sound', 'Tell a Joke', 'Hop 10 Times', 'Favorite Memory'] },
    { label: 'Party Challenge', items: ['Truth', 'Dare', 'Double Dare', 'Tell a Secret', 'Impression', 'Skip Turn'] },
  ],
  'random-number-1-100': [
    { label: '1 to 20', items: Array.from({ length: 20 }, (_, i) => String(i + 1)) },
    { label: 'Multiples of 5', items: Array.from({ length: 20 }, (_, i) => String((i + 1) * 5)) },
    { label: 'Tens (10-100)', items: Array.from({ length: 10 }, (_, i) => String((i + 1) * 10)) },
  ],
  'random-number-1-10': [
    { label: '1 to 10', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
    { label: '1 to 6 (Dice)', items: ['1', '2', '3', '4', '5', '6'] },
    { label: '1 to 5 Rating', items: ['1', '2', '3', '4', '5'] },
    { label: '0 to 9', items: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] },
  ],
  'prize-wheel': [
    { label: 'Store Discounts', items: ['10% OFF', 'Free Shipping', '20% OFF', 'Spin Again', '5% OFF', '50% JACKPOT'] },
    { label: 'Classroom Rewards', items: ['Homework Pass', '5 Min Free Time', 'Sticker', 'Line Leader', 'Pick a Game', 'Extra Credit'] },
    { label: 'Stream Perks', items: ['VIP Badge', 'Song Request', 'Shoutout', 'Emote Only', 'Choose Next Map', 'Mod for 10m'] },
  ],
  'decision-wheel': [
    { label: 'Weekend Plans', items: ['Watch a Movie', 'Go for a Walk', 'Cook Something New', 'Call a Friend', 'Read a Book', 'Take a Nap'] },
    { label: 'Next Task', items: ['Deep Work 25m', 'Reply to Emails', 'Clean Desk', 'Coffee Break', 'Plan Tomorrow'] },
    { label: 'Who Pays?', items: ['Split 50/50', 'Person A Pays', 'Person B Pays', 'Rock Paper Scissors', 'Next Time'] },
  ],
  'movie-picker': [
    { label: 'Genres', items: ['Action', 'Comedy', 'Sci-Fi', 'Thriller', 'Animated', 'Documentary'] },
    { label: '90-Min Quick', items: ['Short Comedy', 'Animated Film', 'Indie Drama', 'Stand-Up Special', 'Action Thriller'] },
    { label: 'Family Night', items: ['Pixar / Disney', 'Adventure', 'Musical', 'Nature Doc', 'Classic Comedy'] },
  ],
  'chore-wheel': [
    { label: 'Daily Chores', items: ['Wash Dishes', 'Take Out Trash', 'Wipe Counters', 'Sweep Floor', 'Tidy Living Room', 'Water Plants'] },
    { label: 'Weekend Deep Clean', items: ['Vacuum Carpets', 'Clean Bathroom', 'Change Bedsheets', 'Do Laundry', 'Organize Fridge', 'Mop Floors'] },
    { label: 'Kids Chores', items: ['Make Bed', 'Put Toys Away', 'Feed Pet', 'Pack School Bag', 'Set Dinner Table'] },
  ],
  'random-letter-picker': [
    { label: 'Vowels Only', items: ['A', 'E', 'I', 'O', 'U'] },
    { label: 'No Hard Letters', items: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Y'] },
    { label: 'Phonics Starter', items: ['S', 'A', 'T', 'P', 'I', 'N', 'M', 'D'] },
  ],
  'workout-picker': [
    { label: '10-Min Home', items: ['20 Jumping Jacks', '15 Push-Ups', '30s Plank', '20 Squats', '15 Lunges', '30s High Knees'] },
    { label: 'Core Focus', items: ['30s Plank', '20 Crunches', '15 Leg Raises', '20 Russian Twists', '30s Mountain Climbers', '20s Side Plank'] },
    { label: 'Desk Break', items: ['Neck Stretch', 'Shoulder Rolls', '10 Desk Push-Ups', 'Walk 2 Mins', '15 Calf Raises', 'Deep Breathing'] },
  ],
  'spin-the-wheel-game': [
    { label: 'Party Arcade', items: ['Mystery Box', 'Double Points', 'Tell a Joke', 'Bonus Spin', 'Skip Turn', 'Wild Challenge'] },
    { label: 'Quick Dare', items: ['Do 10 Jumping Jacks', 'Sing 1 Line', 'Funny Accent', 'Compliment Someone', 'Safe Pass'] },
  ],
  'spin-winner-game': [
    { label: '8 Players', items: ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8'] },
    { label: 'Top 3 Podium', items: ['1st Prize', '2nd Prize', '3rd Prize', 'Bonus Gift', 'Try Again'] },
  ],
  'spin-wheel-online': [
    { label: 'Quick 6', items: ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5', 'Option 6'] },
    { label: 'Yes / No', items: ['Yes', 'No', 'Yes', 'No'] },
  ],
  
};

export const WHEEL_RELATED: Record<string, string[]> = {
  'yes-or-no': ['yes-no-maybe', 'decision-wheel', 'random-number-1-10', 'truth-or-dare'],
  'yes-no-maybe': ['yes-or-no', 'decision-wheel', 'what-to-eat', 'classroom-name-picker'],
  'what-to-eat': ['movie-picker', 'decision-wheel', 'chore-wheel', 'yes-or-no'],
  'classroom-name-picker': ['random-team-generator', 'random-letter-picker', 'prize-wheel', 'random-number-1-10'],
  'random-team-generator': ['classroom-name-picker', 'workout-picker', 'giveaway-winner-picker', 'prize-wheel'],
  'giveaway-winner-picker': ['prize-wheel', 'random-number-1-100', 'classroom-name-picker', 'yes-or-no'],
  'truth-or-dare': ['decision-wheel', 'movie-picker', 'prize-wheel', 'yes-or-no'],
  'random-number-1-100': ['random-number-1-10', 'giveaway-winner-picker', 'classroom-name-picker', 'prize-wheel'],
  'random-number-1-10': ['random-number-1-100', 'random-letter-picker', 'classroom-name-picker', 'yes-or-no'],
  'prize-wheel': ['giveaway-winner-picker', 'classroom-name-picker', 'truth-or-dare', 'decision-wheel'],
  'decision-wheel': ['yes-or-no', 'yes-no-maybe', 'what-to-eat', 'movie-picker'],
  'movie-picker': ['what-to-eat', 'decision-wheel', 'truth-or-dare', 'chore-wheel'],
  'chore-wheel': ['decision-wheel', 'classroom-name-picker', 'random-team-generator', 'prize-wheel'],
  'random-letter-picker': ['classroom-name-picker', 'random-number-1-10', 'random-team-generator', 'workout-picker'],
  'workout-picker': ['random-team-generator', 'chore-wheel', 'decision-wheel', 'random-number-1-10'],
  'spin-the-wheel-game': ['truth-or-dare', 'spin-winner-game', 'prize-wheel', 'yes-or-no'],
  'spin-winner-game': ['giveaway-winner-picker', 'prize-wheel', 'spin-the-wheel-game', 'random-team-generator'],
  'spin-wheel-online': ['decision-wheel', 'spin-the-wheel-game', 'yes-or-no', 'classroom-name-picker'],
 
};

export const WHEEL_RICH_EN: Record<string, WheelRichContent> = {
  'yes-or-no': {
    useCases: [
      { title: 'Instant Everyday Tie-Breakers', body: 'Stop overthinking small choices like whether to go out, buy an item, or start a task right now—one spin gives an immediate, unbiased answer.' },
      { title: 'Classroom & Group Polls', body: 'Teachers and hosts can project the Yes or No wheel on screen to settle quick class votes or bonus-question rounds fairly.' },
      { title: 'Party Games & Challenges', body: 'Use the Best of 3 or Coin Flip preset during board games, friendly bets, and Discord calls when nobody has a physical coin.' },
    ],
    proTips: [
      'Try the "Best of 3" preset if a single spin feels too sudden, or watch your gut reaction—if you secretly hope for Yes while the wheel slows down, you already know your answer.',
      'Enable Sound Effects below the wheel for crisp audio feedback during live streams or classroom smartboard sessions.',
    ],
    faqs: [
      { q: 'Is the Yes or No wheel truly 50/50 fair?', a: 'Yes. WheelTara uses window.crypto.getRandomValues() for cryptographic randomness, giving Yes and No equal angular slices and exact 50% probability.' },
      { q: 'Can I turn it into a Coin Flip or Magic 8-Ball?', a: 'Yes—click the Coin Flip or Magic 8-Ball 1-click preset chips right above the entry box to switch options instantly.' },
      { q: 'Does WheelTara store my spins or decisions?', a: 'Never. Everything runs 100% locally inside your browser with zero accounts, zero tracking of your entries, and zero server storage.' },
    ],
  },
  'yes-no-maybe': {
    useCases: [
      { title: 'Preventing Decision Paralysis', body: 'When a strict Yes or No feels too final, adding a Maybe slice lets you pause, gather more info, or revisit the choice later.' },
      { title: 'Group & Family Compromises', body: 'Great for deciding weekend plans or purchases where "Wait / Ask Later" is a realistic third outcome.' },
      { title: 'Weighted Confidence Checks', body: 'Use the Optimistic or Cautious 1-click presets to tilt the wheel toward action or caution depending on your situation.' },
    ],
    proTips: [
      'You can replace "Maybe" in the text box with any custom third option such as "Ask Tomorrow" or "Flip Again".',
      'Use Share to generate a private link with your exact custom slices preloaded for friends.',
    ],
    faqs: [
      { q: 'When should I use Yes/No/Maybe instead of Yes/No?', a: 'Use Yes/No/Maybe when you want a middle-ground buffer for big decisions, group negotiations, or playful party rounds.' },
      { q: 'Can I change the odds so Maybe appears less often?', a: 'Yes. Either use the Optimistic preset or add multiple Yes/No lines in the entry box to adjust slice ratios.' },
      { q: 'Can I embed this wheel on my blog or Notion page?', a: 'Yes, click the Share / Embed button below the wheel to copy a clean responsive iframe snippet.' },
    ],
  },
  'what-to-eat': {
    useCases: [
      { title: 'Ending Dinner Indecision', body: 'Couples and roommates can paste their 5–8 favorite local spots or cuisines and let one spin end the "What should we eat?" debate.' },
      { title: 'Diet & Meal-Prep Variety', body: 'Switch to the Healthy & Light or Quick 15-Min presets to rotate lunches without falling into boring routines.' },
      { title: 'Discovering Regional Favorites', body: 'Try the Indian & Asian preset for Biryani, Dosa, Nasi Goreng, Pad Thai, or Ramen—or type your own neighborhood restaurants.' },
    ],
    proTips: [
      'Turn on Elimination Mode ("Remove Winner") to veto options round by round until only your final dinner choice remains.',
      'Bookmark your shared wheel URL after typing your local restaurants so you never have to re-type them.',
    ],
    faqs: [
      { q: 'How can couples use Elimination Mode for dinner?', a: 'Add 6 food ideas, turn on Elimination Mode, and take turns spinning to eliminate options—the last remaining slice is tonight’s meal.' },
      { q: 'Can I save my custom restaurant list?', a: 'Yes! Click Share to copy a URL that stores your exact list inside the link—bookmark it for instant reuse anytime.' },
      { q: 'Does WheelTara share my food list with third parties?', a: 'No. Your custom list stays strictly inside your own browser and URL.' },
    ],
  },
  'classroom-name-picker': {
    useCases: [
      { title: 'Fair Cold-Calling in Class', body: 'Replace popsicle sticks with a visual spinner on your projector or smartboard so every student gets called evenly.' },
      { title: 'Classroom Jobs & Helpers', body: 'Load the Classroom Jobs preset at the start of the week to assign Line Leader, Board Helper, or Tech Captain without complaints.' },
      { title: 'Icebreakers & Speaking Prompts', body: 'Use the Icebreakers preset during morning meetings or ESL warm-ups to get quiet students engaged.' },
    ],
    proTips: [
      'Always keep Elimination Mode checked during a lesson so the same student is never picked twice before everyone has had a turn.',
      'Click Fullscreen below the wheel for a distraction-free smartboard view—and remember student names never leave your computer.',
    ],
    faqs: [
      { q: 'Are student names uploaded to WheelTara servers?', a: 'Never. WheelTara is 100% client-side with no database, making it privacy-friendly for classrooms (FERPA/COPPA safe).' },
      { q: 'How do I avoid picking the same student twice?', a: 'Check Elimination Mode below the entry box and click Remove Winner after each spin until the whole class has participated.' },
      { q: 'Does it work on classroom smartboards and iPads?', a: 'Yes. The wheel scales cleanly on touchscreens, Chromebooks, iPads, and projectors with one-tap Fullscreen mode.' },
    ],
  },
  'random-team-generator': {
    useCases: [
      { title: 'Classroom Group Projects', body: 'Quickly assign students into 4 Squads or 6 Houses, or spin the Project Roles preset for Lead, Designer, and Presenter.' },
      { title: 'PE Sports & Esports Matches', body: 'Spin live on screen so players see transparent team or map assignments in real time.' },
      { title: 'Office Workshops & Standups', body: 'Break large meetings into smaller breakout groups or pick who presents first without awkward volunteering.' },
    ],
    proTips: [
      'Paste all player names, turn on Elimination Mode, and alternate assigning each spun winner to Team A and Team B for balanced squads.',
      'Use Shuffle before spinning to randomize the visual order of names on the wheel.',
    ],
    faqs: [
      { q: 'How do I split a list of names into 2 fair teams?', a: 'Paste all names, turn on Elimination Mode, and spin repeatedly—assign spin #1 to Team A, spin #2 to Team B, and repeat.' },
      { q: 'Why use a live wheel instead of a silent list randomizer?', a: 'A live spinning wheel builds excitement in classrooms, sports, and Discord streams while proving the draw was unscripted.' },
      { q: 'Is there a limit to how many names I can paste?', a: 'You can paste dozens of names one per line; the wheel automatically adjusts slice sizes and text scaling.' },
    ],
  },
  'giveaway-winner-picker': {
    useCases: [
      { title: 'YouTube, Instagram & TikTok Raffles', body: 'Paste participant usernames one per line and screen-record your spin so followers see a transparent, unedited winner selection.' },
      { title: 'Twitch & Kick Live Stream Draws', body: 'Use the Embed link as an OBS Browser Source or Fullscreen mode during subscriber giveaways.' },
      { title: 'Multi-Winner Prize Tiers', body: 'Pick 1st, 2nd, and 3rd place winners cleanly without accidentally drawing the same username twice.' },
    ],
    proTips: [
      'Enable Elimination Mode for multi-winner giveaways so each winner is removed before spinning for the next prize.',
      'To give VIPs or supporters bonus entries, list their handle twice or enable Weighted Odds in your setup.',
    ],
    faqs: [
      { q: 'How can viewers verify my giveaway wasn’t rigged?', a: 'Screen-record the entire spin from pasting the list to the winner popup. WheelTara uses cryptographic randomness (crypto.getRandomValues) with zero server manipulation.' },
      { q: 'How do I pick 3 winners without duplicates?', a: 'Turn on Elimination Mode below the entry box and click Remove Winner after each draw.' },
      { q: 'Can I use this for Twitch or YouTube streams?', a: 'Yes! Use Fullscreen mode or copy the Embed URL from Share to display the wheel directly in OBS.' },
    ],
  },
  'truth-or-dare': {
    useCases: [
      { title: 'Sleepovers & House Parties', body: 'Put down the plastic bottle and spin a colorful Truth or Dare wheel on your phone or TV.' },
      { title: 'Family & Kids Game Night', body: 'Click the Kids Friendly preset for wholesome challenges like Silly Dance, Animal Sound, and Tell a Joke.' },
      { title: 'Online Discord & Zoom Hangouts', body: 'Share your screen with sound effects enabled so remote friends can play together in real time.' },
    ],
    proTips: [
      'Type specific custom dares (one per line) and turn on Elimination Mode so no dare gets repeated during the party.',
      'Use the Spin History tab to review which truths and dares have already been completed.',
    ],
    faqs: [
      { q: 'Can I customize the wheel with our own dares?', a: 'Yes! Simply replace the text in the Entries box with your own Truths and Dares, one per line.' },
      { q: 'Is there a kid-safe version?', a: 'Yes—click the "Kids Friendly" 1-click preset chip above the entry box for family-safe prompts.' },
      { q: 'How do we avoid repeating the same dare?', a: 'Check Elimination Mode and remove each completed prompt after spinning.' },
    ],
  },
  'random-number-1-100': {
    useCases: [
      { title: 'Raffles & 100-Square Boards', body: 'Draw winning ticket numbers from 1 to 100 with visual suspense instead of a plain text generator.' },
      { title: 'Classroom Math & Bingo Warm-Ups', body: 'Use the Multiples of 5 or Tens presets for quick mental math drills and number games.' },
      { title: 'Giveaway & Seating Assignments', body: 'Assign numbered tickets or seats and spin to pick who goes first or wins a door prize.' },
    ],
    proTips: [
      'Turn on Elimination Mode to draw multiple unique numbers without repeats—just like a physical bingo cage.',
      'Use the 1 to 20 or Multiples of 5 presets if 100 slices look too crowded on a small phone screen.',
    ],
    faqs: [
      { q: 'How does WheelTara generate random numbers?', a: 'Every spin uses window.crypto.getRandomValues() mapped directly to the wheel’s angle, ensuring uniform cryptographic fairness.' },
      { q: 'Can I exclude numbers that were already drawn?', a: 'Yes. Turn on Elimination Mode and click Remove Winner after each spin.' },
      { q: 'Can I customize the range to 1–50 or only even numbers?', a: 'Yes, paste any custom number list one per line or pick a preset chip.' },
    ],
  },
  'random-number-1-10': {
    useCases: [
      { title: 'Quick Top-10 & Ranked Picks', body: 'Pick a random item from a 1–10 list, playlist, or menu without counting out loud.' },
      { title: 'Digital 1–6 Dice Replacement', body: 'Click the "1 to 6 (Dice)" preset whenever you need a fair virtual die for board games.' },
      { title: 'Classroom Points & Quick Quizzes', body: 'Teachers can spin for bonus points (1–5 Rating preset) or random question numbers.' },
    ],
    proTips: [
      'With 10 large slices, numbers remain super readable even in Fullscreen or mobile view.',
      'Check the Spin History tab to track your last several rolls or draws with timestamps.',
    ],
    faqs: [
      { q: 'Does every number from 1 to 10 have an exact 10% chance?', a: 'Yes. Each number occupies an identical 36-degree slice and is selected using cryptographic randomness.' },
      { q: 'Can I use it as a 6-sided dice roller?', a: 'Yes! Click the "1 to 6 (Dice)" preset chip to switch to 6 slices in one tap.' },
      { q: 'Does it work without internet once loaded?', a: 'Yes, all spin physics and randomness run locally in your browser.' },
    ],
  },
  'prize-wheel': {
    useCases: [
      { title: 'Events, Booths & Pop-Up Shops', body: 'Run WheelTara in Fullscreen mode on an iPad or laptop at trade shows and school carnivals.' },
      { title: 'Store Promos & Customer Rewards', body: 'Load the Store Discounts preset (10% OFF, Free Shipping, Spin Again) for fun checkout or booth giveaways.' },
      { title: 'Classroom & Stream Incentives', body: 'Switch to Classroom Rewards or Stream Perks presets in one click to reward students or subscribers.' },
    ],
    proTips: [
      'To make a Grand Prize rarer than smaller prizes, add extra lines for smaller rewards (e.g., three "5% OFF" lines and one "50% JACKPOT" line).',
      'Embed the wheel directly onto your event or promo page using the Share / Embed button.',
    ],
    faqs: [
      { q: 'How do I make the Grand Prize slice rarer?', a: 'Repeat common prizes multiple times in the entry box so the Grand Prize takes up a smaller share of the wheel.' },
      { q: 'Can I embed this prize wheel on WordPress or Shopify?', a: 'Yes! Click Share, copy the responsive iframe embed code, and paste it into any HTML block.' },
      { q: 'Is Fullscreen mode available for iPad booths?', a: 'Yes, tap Fullscreen below the wheel for a clean kiosk-style presentation.' },
    ],
  },
  'decision-wheel': {
    useCases: [
      { title: 'Beating Decision Fatigue', body: 'Offload low-stakes daily choices—what to do this weekend, which hobby to start, or which chore comes first.' },
      { title: 'Productivity & Pomodoro Breaks', body: 'Use the Next Task preset (Deep Work 25m, Reply to Emails, Clean Desk) when you feel stuck procrastinating.' },
      { title: 'Friend Group Consensus', body: 'Let everyone add one idea into the entry box and spin once to agree peacefully.' },
    ],
    proTips: [
      'Use the "gut-check trick": if the wheel lands on Option A and you immediately wish it had landed on Option B, go with Option B—the wheel revealed your true preference.',
      'Click Shuffle anytime to mix up the order of slices before spinning.',
    ],
    faqs: [
      { q: 'Why does a spinning wheel help with decision fatigue?', a: 'Small choices drain mental energy; delegating them to a fair spinner removes hesitation and gets you moving.' },
      { q: 'Can I share my custom decision wheel with friends?', a: 'Yes. Click Share to copy a direct link that opens with your exact options loaded.' },
      { q: 'Does WheelTara track what decisions I enter?', a: 'No. Your entries never leave your device.' },
    ],
  },
  'movie-picker': {
    useCases: [
      { title: 'Ending Netflix Scroll Fatigue', body: 'Stop spending 40 minutes browsing trailers—type 5 candidate movies and let one spin start movie night.' },
      { title: 'Picking a Genre First', body: 'Use the Genres or Family Night presets to narrow down the mood before picking a specific title.' },
      { title: 'Watch-Party Veto Rounds', body: 'Turn on Elimination Mode so everyone gets to spin out their least-favorite pick until one winner survives.' },
    ],
    proTips: [
      'Combine WheelTara with your watchlist: paste 6–8 movie titles one per line and bookmark the Share link for next Friday.',
      'Use the 90-Min Quick preset on weeknights when you want something short before bed.',
    ],
    faqs: [
      { q: 'How do we run a veto round for movie night?', a: 'Paste your top 5–6 movies, enable Elimination Mode, and spin to eliminate options one by one until the final movie remains.' },
      { q: 'Can I paste my own Netflix or Letterboxd watchlist?', a: 'Yes, paste any list of movie titles (one per line) directly into the Entries box.' },
      { q: 'Is this free for unlimited spins?', a: 'Yes, 100% free with no login or daily spin limits.' },
    ],
  },
  'chore-wheel': {
    useCases: [
      { title: 'Fair Roommate Chore Splits', body: 'Use the Daily Chores or Weekend Deep Clean presets so nobody gets stuck washing dishes every single week.' },
      { title: 'Gamifying Kids’ Chores', body: 'Load the Kids Chores preset and add one fun "15 Min Screen Bonus" or "Pick Dinner" slice to keep kids excited.' },
      { title: 'Quick 15-Minute Tidy Sessions', body: 'Spin once after work, complete whatever single task lands, and enjoy the rest of your evening.' },
    ],
    proTips: [
      'Turn on Elimination Mode at the start of the weekend so roommates can draft chores fairly one by one.',
      'Check the Spin History tab to keep track of who landed on which chore.',
    ],
    faqs: [
      { q: 'How can roommates draft chores fairly with this wheel?', a: 'Enable Elimination Mode and have each roommate spin once—each drawn chore is removed so tasks are split evenly.' },
      { q: 'Can I add reward slices for kids?', a: 'Yes! Mix chores with fun rewards like "Extra Playtime" or "Pick Dessert" right in the text box.' },
      { q: 'Can I save our household chore list?', a: 'Click Share and bookmark the generated URL so your exact household list is always one click away.' },
    ],
  },
  'random-letter-picker': {
    useCases: [
      { title: 'Scattergories & Word Games', body: 'Use the "No Hard Letters" preset (removes Q, X, Z) for smooth family word games without physical letter dice.' },
      { title: 'Phonics & ESL Classroom Drills', body: 'Load the Phonics Starter or Vowels Only presets to practice letter sounds, vocabulary, and spelling.' },
      { title: 'Name, Place, Animal, Thing', body: 'Spin a random starting letter for classic pen-and-paper party rounds.' },
    ],
    proTips: [
      'Enable Elimination Mode during multi-round word games so the same letter never comes up twice in one session.',
      'Use Fullscreen mode on a classroom screen so every student can clearly see the winning letter.',
    ],
    faqs: [
      { q: 'How do I remove hard letters like Q, X, and Z?', a: 'Click the "No Hard Letters" 1-click preset chip above the entry box.' },
      { q: 'Is this good for ESL and phonics teaching?', a: 'Yes! Use the Vowels Only or Phonics Starter presets, or type your own target sound list.' },
      { q: 'Can we avoid repeating letters in a game?', a: 'Turn on Elimination Mode and click Remove Winner after each round.' },
    ],
  },
  'workout-picker': {
    useCases: [
      { title: 'No-Equipment Home Circuits', body: 'Click the 10-Min Home preset for instant bodyweight moves like Jumping Jacks, Push-Ups, Plank, and Squats.' },
      { title: 'Core & Ab Finishers', body: 'Spin the Core Focus preset 4–5 times at the end of a workout for a randomized ab routine.' },
      { title: 'Remote Work Desk Breaks', body: 'Use the Desk Break preset between study or coding sessions for quick stretches and posture resets.' },
    ],
    proTips: [
      'Include reps or duration right in each line (e.g., "30s Plank" or "15 Squats") so you know the exact target as soon as the wheel stops.',
      'Enable Elimination Mode to run a full 6-exercise circuit without repeating the same move back-to-back.',
    ],
    faqs: [
      { q: 'How do I build a 10-minute HIIT circuit with the wheel?', a: 'Select the 10-Min Home preset, turn on Elimination Mode, and spin once every 45 seconds until all 6 exercises are complete.' },
      { q: 'Can I customize reps and times?', a: 'Yes—edit any line in the Entries box (for example, change "15 Push-Ups" to "25 Push-Ups").' },
      { q: 'How do I avoid doing the same exercise twice in a row?', a: 'Turn on Elimination Mode so each completed exercise is removed from the wheel.' },
    ],
  },
  'spin-the-wheel-game': {
    useCases: [
      { title: 'Party & Family Game Nights', body: 'Turn any living room hangout into an instant game show with Mystery Box, Double Points, and Bonus Spin slices.' },
      { title: 'Classroom Review Games', body: 'Teachers can load quiz rewards or bonus points onto the wheel to keep students engaged during Friday reviews.' },
      { title: 'Live Stream Challenges', body: 'Streamers on YouTube, Twitch, and Kick use the Spin the Wheel game for viewer-driven challenges and forfeits.' },
    ],
    proTips: [
      'Turn on Sound Effects below the wheel for arcade-style tick and celebration chimes.',
      'Use Elimination Mode so completed challenges are removed automatically during a multi-round game.',
    ],
    faqs: [
      { q: 'Can I customize the Spin the Wheel game slices?', a: 'Yes! Edit any line in the Entries box or click a 1-click preset chip to load a new game board instantly.' },
      { q: 'Does the Spin the Wheel game work on phones?', a: 'Yes, it works smoothly in any mobile or desktop browser with zero app download.' },
      { q: 'Are spins truly random?', a: 'Yes, every spin uses window.crypto.getRandomValues() locally in your browser.' },
    ],
  },
  'spin-winner-game': {
    useCases: [
      { title: 'Live Giveaways & Raffles', body: 'Paste contestant names or handles and run a transparent Spin Winner draw on screen for your audience.' },
      { title: 'Classroom & Event Door Prizes', body: 'Pick 1st, 2nd, and 3rd place winners fairly at school events, workshops, and office parties.' },
      { title: 'Tournament Bracket Draws', body: 'Seed players or teams randomly in front of everyone without bias.' },
    ],
    proTips: [
      'Keep Elimination Mode checked when picking multiple winners so no participant can be drawn twice.',
      'Use Fullscreen mode when projecting the draw at a live event or recording a Shorts video.',
    ],
    faqs: [
      { q: 'How do I remove a winner after they win?', a: 'Enable Elimination Mode and click Remove Winner in the celebration popup.' },
      { q: 'Does WheelTara store participant names?', a: 'Never. All names stay strictly in your browser memory.' },
      { q: 'Can I view past winners?', a: 'Yes, open the Spin History tab next to Entries to see every winner and timestamp.' },
    ],
  },
  'spin-wheel-online': {
    useCases: [
      { title: 'Instant Browser Decisions', body: 'Open Spin Wheel Online on any device, type your options, and get a fair answer in under 5 seconds.' },
      { title: 'No-Download Office & School Tool', body: 'Works on restricted school Chromebooks and work laptops where installing apps is blocked.' },
      { title: 'Shareable & Embeddable Wheels', body: 'Generate a shareable link for WhatsApp or embed the wheel onto Notion, WordPress, or Google Sites.' },
    ],
    proTips: [
      'Click Share Wheel after adding your list to bookmark a permanent URL with your choices saved inside.',
      'Use Shuffle before spinning to randomize the slice order.',
    ],
    faqs: [
      { q: 'Is Spin Wheel Online completely free?', a: 'Yes, 100% free with unlimited spins and zero registration.' },
      { q: 'Can I use it offline after loading?', a: 'Yes, all spin physics and randomness run locally inside your browser.' },
      { q: 'Can I embed this wheel on my website?', a: 'Yes, click Embed Widget to copy the responsive iframe code.' },
    ],
  },
  
  
};