import { Chapter } from '../../types';

const ch06: Chapter = {
  id: 'ch06',
  number: 6,
  title: 'Federal Elections',
  icon: '\uD83D\uDDF3\uFE0F',
  estimatedMinutes: 15,
  sections: [
    {
      id: 'ch06-s01',
      title: 'How Elections Work',
      content:
        'Canada uses a parliamentary system where federal elections are held after the Governor General dissolves Parliament, usually on the advice of the Prime Minister. The PM may request an election at any time, or one is triggered when the government loses a confidence vote in the House of Commons. Once Parliament is dissolved, writs of election are issued and an election campaign begins. By law, federal elections must occur at least every five years, though they often happen sooner. Fixed election date legislation sets the third Monday in October every four years, but the Governor General retains the power to dissolve Parliament earlier.',
      keyFacts: [
        {
          id: 'ch06-s01-f01',
          type: 'event',
          text: 'Federal elections are called when the Governor General dissolves Parliament on the advice of the Prime Minister.',
          highlight: 'Governor General dissolves Parliament',
        },
        {
          id: 'ch06-s01-f02',
          type: 'law',
          text: 'By law, a federal election must be held at least every five years.',
          highlight: 'at least every five years',
        },
        {
          id: 'ch06-s01-f03',
          type: 'definition',
          text: 'Writs of election are official documents ordering an election in each electoral district.',
          highlight: 'writs of election',
        },
        {
          id: 'ch06-s01-f04',
          type: 'event',
          text: 'An election can also be triggered when the government loses a confidence vote in the House of Commons.',
          highlight: 'confidence vote',
        },
      ],
    },
    {
      id: 'ch06-s02',
      title: 'The Voting Process',
      content:
        'Canadians vote by secret ballot. On election day, voters go to their assigned polling station and mark their ballot in private. Each polling station is overseen by a returning officer appointed by Elections Canada, the independent agency responsible for administering federal elections. Voters may also vote by special ballot or at advance polls held before election day. The secret ballot ensures that no one can watch you vote or force you to reveal your choice. This principle has been a cornerstone of Canadian democracy since 1874.',
      keyFacts: [
        {
          id: 'ch06-s02-f01',
          type: 'definition',
          text: 'Canadians vote by secret ballot, meaning nobody can watch you vote and no one can make you tell how you voted.',
          highlight: 'secret ballot',
        },
        {
          id: 'ch06-s02-f02',
          type: 'date',
          text: 'The secret ballot was introduced in Canada in 1874.',
          highlight: '1874',
        },
        {
          id: 'ch06-s02-f03',
          type: 'definition',
          text: 'Elections Canada is an independent, non-partisan agency responsible for administering federal elections and referendums.',
          highlight: 'Elections Canada',
        },
        {
          id: 'ch06-s02-f04',
          type: 'person',
          text: 'A returning officer is appointed in each electoral district to oversee the election process locally.',
          highlight: 'returning officer',
        },
      ],
    },
    {
      id: 'ch06-s03',
      title: 'Who Can Vote',
      content:
        'Every Canadian citizen aged 18 or older on election day has the right to vote in federal elections. You must be on the National Register of Electors or register at your polling station. Voting is a right and a responsibility of citizenship. It is important to exercise this right, as it is the most basic way citizens participate in democracy. Canadian permanent residents and foreign nationals cannot vote in federal elections.',
      keyFacts: [
        {
          id: 'ch06-s03-f01',
          type: 'law',
          text: 'Canadian citizens who are 18 years or older on election day can vote in a federal election.',
          highlight: 'citizens 18 years or older',
        },
        {
          id: 'ch06-s03-f02',
          type: 'definition',
          text: 'The National Register of Electors is the permanent database of Canadians who are qualified to vote in federal elections.',
          highlight: 'National Register of Electors',
        },
        {
          id: 'ch06-s03-f03',
          type: 'law',
          text: 'Permanent residents and foreign nationals cannot vote in federal elections -- only Canadian citizens can vote.',
          highlight: 'only Canadian citizens',
        },
      ],
    },
    {
      id: 'ch06-s04',
      title: 'Who Can Run for Office',
      content:
        'Any Canadian citizen who is at least 18 years old can run for office in a federal election. Candidates usually represent a political party, but they can also run as independents. To appear on the ballot, candidates must file nomination papers and collect a required number of signatures from electors in their riding.',
      keyFacts: [
        {
          id: 'ch06-s04-f01',
          type: 'law',
          text: 'Any Canadian citizen who is at least 18 years old can run as a candidate in a federal election.',
          highlight: 'citizen, 18 years old',
        },
        {
          id: 'ch06-s04-f02',
          type: 'definition',
          text: 'Candidates can run as representatives of a political party or as independents.',
          highlight: 'party or independents',
        },
        {
          id: 'ch06-s04-f03',
          type: 'event',
          text: 'Candidates must file nomination papers and collect signatures from electors in their riding to appear on the ballot.',
          highlight: 'nomination papers',
        },
      ],
    },
    {
      id: 'ch06-s05',
      title: 'Electoral Districts and Ridings',
      content:
        'Canada is divided into 338 electoral districts, also known as ridings or constituencies. Each riding elects one Member of Parliament (MP) to the House of Commons using the first-past-the-post system, where the candidate with the most votes wins. The boundaries of electoral districts are reviewed after each census by independent commissions to reflect population changes.',
      keyFacts: [
        {
          id: 'ch06-s05-f01',
          type: 'definition',
          text: 'Canada is divided into 338 electoral districts, also called ridings or constituencies.',
          highlight: '338 electoral districts',
        },
        {
          id: 'ch06-s05-f02',
          type: 'definition',
          text: 'Each riding elects one Member of Parliament (MP) to the House of Commons.',
          highlight: 'one MP per riding',
        },
        {
          id: 'ch06-s05-f03',
          type: 'definition',
          text: 'Canada uses a first-past-the-post system: the candidate with the most votes in each riding wins the seat.',
          highlight: 'first-past-the-post',
        },
        {
          id: 'ch06-s05-f04',
          type: 'event',
          text: 'Electoral district boundaries are reviewed after each national census by independent commissions.',
          highlight: 'reviewed after each census',
        },
      ],
    },
    {
      id: 'ch06-s06',
      title: 'After an Election',
      content:
        'After a federal election, the political party that wins the most seats in the House of Commons usually forms the government. The leader of that party becomes the Prime Minister. The Prime Minister and Cabinet must retain the confidence of the House of Commons to remain in power. If no party wins a clear majority of seats, the result is called a minority government.',
      keyFacts: [
        {
          id: 'ch06-s06-f01',
          type: 'event',
          text: 'The party that wins the most seats in the House of Commons usually forms the government, and its leader becomes Prime Minister.',
          highlight: 'most seats forms government',
        },
        {
          id: 'ch06-s06-f02',
          type: 'definition',
          text: 'The Prime Minister and Cabinet must have the confidence of the House of Commons to govern.',
          highlight: 'confidence of the House',
        },
        {
          id: 'ch06-s06-f03',
          type: 'definition',
          text: 'The party with the second most seats is called the Official Opposition, and its leader is the Leader of the Opposition.',
          highlight: 'Official Opposition',
        },
      ],
    },
    {
      id: 'ch06-s07',
      title: 'Minority vs. Majority Government',
      content:
        'A majority government is formed when the governing party holds more than half of the seats in the House of Commons (at least 170 of 338 seats). A minority government is formed when the governing party has the most seats but fewer than half. A minority government must cooperate with other parties to pass legislation and can be defeated on a confidence vote, which triggers a new election or a change of government. Minority governments are less stable but are a regular feature of Canadian parliamentary democracy.',
      keyFacts: [
        {
          id: 'ch06-s07-f01',
          type: 'definition',
          text: 'A majority government holds more than half the seats in the House of Commons (at least 170 of 338).',
          highlight: 'majority: more than half the seats',
        },
        {
          id: 'ch06-s07-f02',
          type: 'definition',
          text: 'A minority government has the most seats but fewer than half, and must rely on support from other parties to pass laws.',
          highlight: 'minority: most seats but fewer than half',
        },
        {
          id: 'ch06-s07-f03',
          type: 'event',
          text: 'If a minority government loses a confidence vote, it can trigger a new election or a different party may be asked to form government.',
          highlight: 'confidence vote triggers election',
        },
      ],
    },
  ],
};

export default ch06;
