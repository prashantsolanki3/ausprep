// data/facts.js
// Quick-reference fact tables, flashcard deck, and interview guide.
// All factual content sourced from Our Common Bond (testable section)
// and the Department of Home Affairs citizenship pages.

window.FACTS = {

  // ------------------------------------------------------------
  // Quick reference sheets — tap-to-expand groups on /facts
  // ------------------------------------------------------------
  quickReference: [
    {
      section: 'Numbers you must know',
      items: [
        { label: 'Senators (total)', value: '76', detail: '12 per state + 2 for ACT + 2 for NT. All states equally represented regardless of size.' },
        { label: 'Members of the House of Representatives', value: '150+', detail: 'Numbers per state/territory based on population.' },
        { label: 'States', value: '6', detail: 'New South Wales, Victoria, Queensland, Western Australia, South Australia, Tasmania.' },
        { label: 'Mainland territories', value: '2', detail: 'Australian Capital Territory and Northern Territory.' },
        { label: 'Levels of government', value: '3', detail: 'Federal / State / Local.' },
        { label: 'Houses of the Australian Parliament', value: '2', detail: 'House of Representatives (lower) + Senate (upper).' },
        { label: 'Separation of powers', value: '3 branches', detail: 'Legislative (Parliament) / Executive (PM, ministers, Governor-General) / Judicial (judges & courts).' },
        { label: 'Australian Constitution came into effect', value: '1 January 1901', detail: 'Commonwealth of Australia Constitution Act 1900 took effect.' },
        { label: 'Referendum to change the Constitution', value: 'Double majority', detail: 'Majority of voters nationally AND majority of voters in a majority of states.' },
        { label: 'Points on the Commonwealth Star (Australian flag)', value: '7', detail: '6 for the states + 1 for the territories.' },
        { label: 'Points of the white star (Torres Strait Islander flag)', value: '5', detail: 'Represents the five main island groups; white = peace.' },
        { label: 'Age to vote / do jury service', value: '18', detail: 'Citizens 18+ must enrol and vote; can be called to jury.' },
        { label: 'Mock test format', value: '20 + 5', detail: '20 random general questions + 5 mandatory Australian-values questions.' },
        { label: 'Pass mark', value: '75% and 5/5', detail: '15 of 20 general correct AND all 5 values questions correct.' },
        { label: 'Real test time limit', value: '45 minutes', detail: 'Computer-based, multiple choice, in English.' },
      ],
    },
    {
      section: 'Key dates',
      items: [
        { label: 'First Fleet arrives from Britain', value: '26 January 1788', detail: '11 convict ships, led by Captain Arthur Phillip. Australia Day marks this anniversary.' },
        { label: 'Gold rush begins', value: '1851', detail: 'Gold found in NSW and Victoria; population more than doubled in 10 years.' },
        { label: 'Federation — Commonwealth of Australia', value: '1 January 1901', detail: 'Six self-governing colonies united into a federation.' },
        { label: 'Anzac Day — Gallipoli landing', value: '25 April 1915', detail: 'Australian and New Zealand Army Corps landed in Türkiye during WWI.' },
        { label: 'Referendum — Aboriginal peoples counted in Census', value: '1967', detail: 'More than 90% voted “Yes”.' },
      ],
    },
    {
      section: 'States and capitals',
      items: [
        { label: 'New South Wales', value: 'Sydney', detail: 'First colony. Icons: Sydney Opera House, Harbour Bridge. Largest city nation-wide.' },
        { label: 'Victoria', value: 'Melbourne', detail: 'Smallest mainland state. Icons: MCG, 12 Apostles, Royal Exhibition Building.' },
        { label: 'Queensland', value: 'Brisbane', detail: 'Second largest state. Icons: Torres Strait Islands, Great Barrier Reef.' },
        { label: 'Western Australia', value: 'Perth', detail: 'Largest state. Icons: Ningaloo Coast, Margaret River, Kimberley.' },
        { label: 'South Australia', value: 'Adelaide', detail: 'Icons: Barossa Valley, Flinders Ranges.' },
        { label: 'Tasmania', value: 'Hobart', detail: 'Smallest state, separated by Bass Strait. Icons: Cradle Mountain, Port Arthur, Bay of Fires.' },
        { label: 'Australian Capital Territory', value: 'Canberra', detail: 'National capital. Home to Parliament House and High Court of Australia.' },
        { label: 'Northern Territory', value: 'Darwin', detail: 'Icons: Uluru, Kata Tjuta, Kings Canyon.' },
      ],
    },
    {
      section: 'National symbols',
      items: [
        { label: 'National flower', value: 'Golden wattle', detail: 'Grows mainly in south-eastern Australia; bright green leaves, golden yellow flowers in spring.' },
        { label: 'National colours', value: 'Green and gold', detail: 'Colours of the golden wattle. Worn by national sports teams.' },
        { label: 'National gemstone', value: 'Opal', detail: 'Aboriginal legend: a rainbow touched the earth and created its colours.' },
        { label: 'National anthem', value: 'Advance Australia Fair', detail: 'Sung at citizenship ceremonies and major sporting events.' },
        { label: 'Coat of Arms supporters', value: 'Kangaroo and emu', detail: 'Both native Australian animals. Shield shows the six states; golden wattle background.' },
        { label: 'Australian National Flag', value: 'Blue, white and red', detail: 'Union Jack (British heritage), Commonwealth Star (7 points), Southern Cross on right.' },
        { label: 'Aboriginal Flag', value: 'Black / red / yellow', detail: 'Black = Aboriginal peoples; red = earth (ceremonial); yellow circle = sun.' },
        { label: 'Torres Strait Islander Flag', value: 'Green / blue / black / white', detail: 'Green stripes = land; blue centre = sea; black lines = TSI people; white headdress = all TSI; white star = islands + peace.' },
      ],
    },
    {
      section: 'People and titles',
      items: [
        { label: 'Head of State', value: 'King Charles III', detail: 'The King of Australia. Does not have a day-to-day role.' },
        { label: 'King’s representative in Australia', value: 'Governor-General', detail: 'Appointed by the King on the Prime Minister’s advice. Acts independently of parties.' },
        { label: 'King’s representative in each state', value: 'Governor', detail: 'Similar role to the Governor-General at state level.' },
        { label: 'Northern Territory', value: 'Administrator', detail: 'Appointed by the Governor-General. Role similar to a state Governor.' },
        { label: 'Leader of the Australian Government', value: 'Prime Minister', detail: 'Leader of the party (or coalition) with a majority in the House of Representatives.' },
        { label: 'Leader of a state government', value: 'Premier', detail: 'One per state.' },
        { label: 'Leader of a territory government', value: 'Chief Minister', detail: 'One per self-governing territory.' },
        { label: 'Leader of a local government', value: 'Mayor / Shire President', detail: 'Elected members of local councils are called Councillors.' },
      ],
    },
    {
      section: 'Parliament & lawmaking',
      items: [
        { label: 'Lower House', value: 'House of Representatives', detail: 'Also known as the “People’s House”. Represents electorates based on population.' },
        { label: 'Upper House', value: 'Senate', detail: 'Also known as the “House of Review” or “States’ House”. 76 senators in total.' },
        { label: 'Proposal for a new law', value: 'Bill', detail: 'Must pass both Houses, then go to the Governor-General.' },
        { label: 'Governor-General signs a Bill into law', value: 'Royal Assent', detail: 'The final step that turns a Bill into an Act of Parliament.' },
        { label: 'Key decision-making body', value: 'Cabinet', detail: 'Ministers with the most important portfolios.' },
        { label: 'Opposition', value: 'Second-largest group in the House of Representatives', detail: 'Its leader is the Leader of the Opposition.' },
        { label: 'Major parties', value: 'Liberal, Labor, Nationals, Greens', detail: 'Members who are not in a party are called Independents.' },
      ],
    },
    {
      section: 'Responsibilities vs privileges',
      items: [
        { label: 'Responsibilities (what you give Australia)', value: '4 things', detail: 'Obey Australian laws; vote in federal/state/territory elections & referenda; defend Australia if needed; serve on a jury if called.' },
        { label: 'Privileges (what Australia gives you)', value: '6 things', detail: 'Vote; apply for overseas-born children as citizens by descent; apply for APS/ADF jobs; seek election to parliament; apply for an Australian passport & re-enter freely; get consular help overseas.' },
        { label: 'Voting', value: 'Compulsory', detail: 'For federal, state and territory elections. Secret ballot. AEC runs federal elections and is independent of government.' },
        { label: 'Dual citizenship', value: 'Allowed', detail: 'Provided the other country allows it. Dual citizens cannot seek election to the Australian Parliament.' },
      ],
    },
    {
      section: 'Australian values (the 5 mandatory ones)',
      items: [
        { label: '1. Rule of Law', value: 'No one is above the law', detail: 'All Australians, including the government, religious leaders and police, must obey Australian law.' },
        { label: '2. Parliamentary democracy', value: 'Power comes from the people', detail: 'Voters elect representatives who must answer to the people through elections.' },
        { label: '3. Freedom', value: 'Speech, expression, association, religion', detail: 'Always within the law. Peaceful protest is allowed; promoting violence is not.' },
        { label: '4. Equality of all people under the law', value: 'Regardless of background', detail: 'Gender, sexual orientation, age, disability, religion, race, national or ethnic origin.' },
        { label: '5. Mutual respect, tolerance & fair go', value: 'Equality of opportunity', detail: 'Success through talent and hard work, not wealth or ethnicity. Racism has no place.' },
      ],
    },
  ],

  // ------------------------------------------------------------
  // Flashcards — quick swipe deck, term → answer
  // ------------------------------------------------------------
  flashcards: [
    // Part 1
    { front: 'When did the First Fleet arrive?', back: '26 January 1788 (11 convict ships, Captain Arthur Phillip)', tag: 'Part 1 · history' },
    { front: 'When was Federation?', back: '1 January 1901 — the six colonies united into the Commonwealth of Australia', tag: 'Part 1 · history' },
    { front: 'When was the Aboriginal-peoples referendum?', back: '1967 — more than 90% voted Yes', tag: 'Part 1 · history' },
    { front: 'When was the Gallipoli landing?', back: '25 April 1915 (Anzac Day)', tag: 'Part 1 · national days' },
    { front: 'Australia Day marks what?', back: 'Anniversary of the First Fleet arriving on 26 January 1788', tag: 'Part 1 · national days' },
    { front: 'How many states?', back: '6 — NSW, Vic, Qld, WA, SA, Tas', tag: 'Part 1 · states' },
    { front: 'How many mainland territories?', back: '2 — ACT and NT', tag: 'Part 1 · states' },
    { front: 'Capital of Australia', back: 'Canberra (Australian Capital Territory)', tag: 'Part 1 · capitals' },
    { front: 'Capital of NSW', back: 'Sydney', tag: 'Part 1 · capitals' },
    { front: 'Capital of Victoria', back: 'Melbourne', tag: 'Part 1 · capitals' },
    { front: 'Capital of Queensland', back: 'Brisbane', tag: 'Part 1 · capitals' },
    { front: 'Capital of Western Australia', back: 'Perth', tag: 'Part 1 · capitals' },
    { front: 'Capital of South Australia', back: 'Adelaide', tag: 'Part 1 · capitals' },
    { front: 'Capital of Tasmania', back: 'Hobart', tag: 'Part 1 · capitals' },
    { front: 'Capital of ACT', back: 'Canberra', tag: 'Part 1 · capitals' },
    { front: 'Capital of Northern Territory', back: 'Darwin', tag: 'Part 1 · capitals' },
    { front: 'National flower', back: 'Golden wattle', tag: 'Part 1 · symbols' },
    { front: 'National colours', back: 'Green and gold (colours of the wattle)', tag: 'Part 1 · symbols' },
    { front: 'National gemstone', back: 'Opal', tag: 'Part 1 · symbols' },
    { front: 'National anthem', back: 'Advance Australia Fair', tag: 'Part 1 · symbols' },
    { front: 'Commonwealth Coat of Arms supporters', back: 'Kangaroo and emu', tag: 'Part 1 · symbols' },
    { front: 'Points on the Commonwealth Star (flag)', back: '7 — six states + one for the territories', tag: 'Part 1 · flags' },
    { front: 'What does the Union Jack on the flag represent?', back: 'British settlement and the laws/institutions we inherited', tag: 'Part 1 · flags' },
    { front: 'Aboriginal Flag colours — meaning', back: 'Black = people, red = earth, yellow = sun', tag: 'Part 1 · flags' },
    { front: 'Torres Strait Islander Flag centre', back: 'White headdress = all TSI people; white star = islands and peace', tag: 'Part 1 · flags' },
    { front: 'Who performs a Welcome to Country?', back: 'An Aboriginal or Torres Strait Islander custodian of the local region', tag: 'Part 1 · indigenous' },
    { front: 'Who can give an Acknowledgement of Country?', back: 'Anyone — usually the chair or MC', tag: 'Part 1 · indigenous' },
    { front: 'Where are Torres Strait Islander peoples from?', back: 'Islands between the northern tip of Queensland and Papua New Guinea', tag: 'Part 1 · indigenous' },
    { front: 'Oldest continuous cultures in the world', back: 'Aboriginal and Torres Strait Islander cultures', tag: 'Part 1 · indigenous' },
    { front: 'First large non-European migrant group', back: 'Chinese, during the 1851 gold rush', tag: 'Part 1 · history' },
    { front: 'National language', back: 'English', tag: 'Part 1 · symbols' },

    // Part 2
    { front: 'Australia’s system of government', back: 'Parliamentary democracy', tag: 'Part 2 · democracy' },
    { front: 'Rule of Law means…', back: 'No person, group or religious rule is above the law — everyone must obey Australian law', tag: 'Part 2 · rule-of-law' },
    { front: 'Can you criticise the government in Australia?', back: 'Yes — within the law (freedom of speech)', tag: 'Part 2 · freedoms' },
    { front: 'Freedom of association means…', back: 'Right to join or leave any legal group voluntarily; you cannot be forced to join or leave', tag: 'Part 2 · freedoms' },
    { front: 'Freedom of religion — limits', back: 'You are free to follow any or none. Religious practices must not break Australian law.', tag: 'Part 2 · freedoms' },
    { front: 'Citizen responsibilities (4)', back: 'Obey the laws; vote; defend Australia if needed; serve on a jury if called', tag: 'Part 2 · responsibilities' },
    { front: 'Citizen privileges (6)', back: 'Vote; apply for kids by descent; APS/ADF jobs; seek election to parliament; passport & free re-entry; consular help', tag: 'Part 2 · privileges' },
    { front: 'Minimum voting age', back: '18 years', tag: 'Part 2 · responsibilities' },
    { front: 'Is voting compulsory?', back: 'Yes — for federal and state/territory elections, and referenda', tag: 'Part 2 · responsibilities' },
    { front: '“Fair go” means…', back: 'Equality of opportunity — achievement by talent and effort, not wealth or background', tag: 'Part 2 · equalities' },

    // Part 3
    { front: 'Bill → law process', back: 'Both Houses debate & pass → Governor-General signs (Royal Assent) → law', tag: 'Part 3 · lawmaking' },
    { front: 'Double majority means…', back: 'Majority of voters nationally AND majority of voters in a majority of states', tag: 'Part 3 · constitution' },
    { front: 'Head of State of Australia', back: 'King Charles III', tag: 'Part 3 · govt' },
    { front: 'Who is the King’s representative in Australia?', back: 'The Governor-General (appointed by the King on the PM’s advice)', tag: 'Part 3 · govt' },
    { front: 'Who represents the King in each state?', back: 'The state Governor', tag: 'Part 3 · govt' },
    { front: 'Leader of the Australian Government', back: 'The Prime Minister', tag: 'Part 3 · govt' },
    { front: 'Leader of a state government', back: 'The Premier', tag: 'Part 3 · govt' },
    { front: 'Leader of a territory government', back: 'The Chief Minister', tag: 'Part 3 · govt' },
    { front: 'Number of senators', back: '76 total — 12 per state, 2 each for ACT and NT', tag: 'Part 3 · parliament' },
    { front: 'MPs in the House of Representatives', back: 'More than 150 (based on state/territory population)', tag: 'Part 3 · parliament' },
    { front: 'Three levels of government', back: 'Federal / State & Territory / Local', tag: 'Part 3 · levels-of-govt' },
    { front: 'Federal responsibilities (examples)', back: 'Immigration, defence, foreign affairs, tax, social security, airports', tag: 'Part 3 · levels-of-govt' },
    { front: 'State / territory responsibilities (examples)', back: 'Hospitals, schools, roads & railways, police, public transport', tag: 'Part 3 · levels-of-govt' },
    { front: 'Local responsibilities (examples)', back: 'Rubbish collection, local roads, parks, libraries, building permits', tag: 'Part 3 · levels-of-govt' },
    { front: 'Main political parties', back: 'Liberal, Labor, Nationals, Greens (Independents = no party)', tag: 'Part 3 · political-parties' },
    { front: 'Who runs federal elections?', back: 'The Australian Electoral Commission (AEC) — independent of government', tag: 'Part 3 · elections' },
    { front: 'Who decides guilt in a criminal trial?', back: 'The jury — then the judge decides the penalty if guilty', tag: 'Part 3 · courts' },
    { front: 'National police force', back: 'Australian Federal Police (AFP) — federal crimes + ACT general policing', tag: 'Part 3 · courts' },
    { front: 'Age of sexual consent', back: '16 or 17 — depending on the state or territory', tag: 'Part 3 · law' },

    // Part 4 — values
    { front: 'Is polygamy legal in Australia?', back: 'No — being married to more than one person is illegal', tag: 'Part 4 · values-religion' },
    { front: 'Is forced marriage legal in Australia?', back: 'No — and it can lead to imprisonment', tag: 'Part 4 · values-religion' },
    { front: 'Can a woman apply for divorce alone?', back: 'Yes — either spouse may apply, even if the other wishes to continue the marriage', tag: 'Part 4 · values-equality' },
    { front: 'Same-sex marriage in Australia', back: 'Legal — two people can marry, including two men or two women', tag: 'Part 4 · values-equality' },
    { front: 'Physical violence against a spouse', back: 'A criminal offence — whether committed by a man or a woman', tag: 'Part 4 · values-equality' },
    { front: 'What is Australia’s official religion?', back: 'None — the government is secular and treats all citizens equally', tag: 'Part 4 · values-religion' },
    { front: 'When does Australian law override religious law?', back: 'Always — where there is a conflict, Australian law prevails', tag: 'Part 4 · values-religion' },
    { front: 'Can you protest in Australia?', back: 'Yes — peacefully, within the law, without injury or damage', tag: 'Part 4 · values-association' },
    { front: 'Is racism acceptable in Australia?', back: 'No — including online, in publications, at sporting events or in public', tag: 'Part 4 · values-respect' },
    { front: 'Best-qualified person for a job', back: 'The law supports hiring based on skills and experience, not gender, wealth or ethnicity', tag: 'Part 4 · values-equality' },
    { front: '“Mateship” means…', back: 'Helping each other — especially in difficult times', tag: 'Part 4 · values-community' },
    { front: 'Can you bribe the police?', back: 'No — it is a serious crime, even to offer a bribe', tag: 'Part 4 · values-rol' },
    { front: 'Who must obey Australian law?', back: 'Everyone in Australia, regardless of background or culture', tag: 'Part 4 · values-rol' },
  ],

  // ------------------------------------------------------------
  // Interview guide — separate from the multiple-choice test
  // ------------------------------------------------------------
  interview: {
    overview: 'After you submit a citizenship by conferral application, the Department of Home Affairs invites you to an appointment at one of their offices. The appointment usually has two parts: an identity check and interview, followed by the citizenship test on the same day. The interview itself is a straightforward verification, not a knowledge quiz — the knowledge questions come during the test.',

    sections: [
      {
        heading: 'What happens on the day',
        points: [
          'You arrive at the Home Affairs office at the scheduled time (check your appointment letter for location and time).',
          'An officer confirms your identity face-to-face and checks your original documents.',
          'The officer runs through your application, confirming your answers and noting anything that has changed since you applied.',
          'The officer may gently assess your spoken English during the conversation.',
          'If there are no issues, you move on to the computer-based citizenship test on the same visit.',
        ],
      },
      {
        heading: 'Originals you must bring',
        points: [
          'Your appointment letter (printed or digital).',
          'Your passport (the one you used on the application and any older passports covering your residency).',
          'Your Australian driver’s licence, if you have one.',
          'Your birth certificate (if it was part of your application).',
          'Any name-change documents if your current name differs from the one on the above documents (e.g. marriage certificate, change-of-name certificate).',
          'Any other original documents you uploaded with your application.',
          'Photocopies and notarised copies are NOT accepted — everything must be the original.',
        ],
      },
      {
        heading: 'Questions the officer may ask',
        points: [
          'Confirmation of your full name and date of birth.',
          'Confirmation of your current address and contact details.',
          'Any changes to your family situation, employment, or travel since you applied.',
          'Understanding of Australian values, community and your responsibilities as a citizen.',
          'Understanding of the pledge and what it means to you.',
        ],
      },
      {
        heading: 'Support people and exemptions',
        points: [
          'You can bring a parent, guardian, family member or friend if you are under 18, over 60, have an impairment, or need an interpreter.',
          'If you are over 60 or have a long-term physical or mental impairment, you may be exempt from sitting the test — you still attend the interview.',
          'Interpreters must be booked in advance through the office that sent your appointment letter.',
        ],
      },
      {
        heading: 'What to do if you don’t pass the test',
        points: [
          'You can re-sit the test. Home Affairs gives you up to three attempts inside your application period.',
          'If you fail the values questions, all five must be correct — review Part 4 of Our Common Bond and the Values drill in this app.',
          'If you fail three times, your application may be refused — you would then need to lodge a new application.',
        ],
      },
      {
        heading: 'Practical tips',
        points: [
          'Arrive at least 15 minutes early — late arrivals can be rescheduled.',
          'Dress neatly. It is a formal government appointment.',
          'Answer truthfully. The officer can see everything you wrote in your application.',
          'If you don’t understand a question, it’s fine to ask the officer to repeat or rephrase.',
          'Silence your phone before you enter the room.',
          'After you pass, your citizenship isn’t finalised until the ceremony (usually within 6 months, where you make the pledge).',
        ],
      },
    ],

    pledge: 'From this time forward, under God, I pledge my loyalty to Australia and its people, whose democratic beliefs I share, whose rights and liberties I respect, and whose laws I will uphold and obey.',
    pledgeNote: 'The words “under God” are optional. You can say the pledge holding a religious text, or no text at all.',
  },
};
// END
