import type { Chapter } from '../../types';

const ch04Modern: Chapter = {
  id: 'ch04',
  number: 4,
  title: 'Modern Canada',
  icon: '\uD83C\uDF0D',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch04-s01',
      title: 'The First World War (1914\u20131918)',
      content:
        'Canada entered World War I in 1914 as part of the British Empire. Over 600,000 Canadians served in the war, and more than 60,000 were killed. The Battle of Vimy Ridge (April 1917) was a defining moment: all four divisions of the Canadian Corps fought together for the first time and captured the heavily fortified ridge in France. It is often said that "Canada became a nation on the battlefields of Europe." Canadians also fought at Ypres (1915), where they endured the first large-scale use of chemical gas warfare, and at Passchendaele (1917). Remembrance Day (November 11) commemorates the Armistice of 1918.',
      keyFacts: [
        {
          id: 'ch04-f01',
          type: 'date',
          text: 'World War I: 1914\u20131918. Over 600,000 Canadians served; more than 60,000 were killed.',
          highlight: 'WWI 1914\u20131918, 600,000 served, 60,000 killed',
        },
        {
          id: 'ch04-f02',
          type: 'event',
          text: 'The Battle of Vimy Ridge (April 1917) was a defining moment for Canada. All four Canadian divisions fought together for the first time.',
          highlight: 'Vimy Ridge, April 1917',
        },
        {
          id: 'ch04-f03',
          type: 'event',
          text: 'At the Battle of Ypres (1915), Canadians endured the first large-scale use of chemical (poison gas) warfare.',
          highlight: 'Ypres, 1915, poison gas',
        },
        {
          id: 'ch04-f04',
          type: 'definition',
          text: '"Canada became a nation on the battlefields of Europe" \u2014 the war forged a strong sense of Canadian national identity.',
          highlight: 'nation on the battlefields of Europe',
        },
      ],
    },
    {
      id: 'ch04-s02',
      title: "Women's Suffrage",
      content:
        'The struggle for women\'s right to vote was a major social movement. In 1916, Manitoba became the first province to grant women the right to vote in provincial elections. In 1917, women who were close relatives of soldiers gained the right to vote federally through the Military Voters Act and the Wartime Elections Act. In 1918, the federal government granted all women over 21 the right to vote in federal elections. Most provinces granted women the vote by 1919. Quebec was the last province to do so, in 1940. In 1921, Agnes Macphail became the first woman elected to the House of Commons.',
      keyFacts: [
        {
          id: 'ch04-f05',
          type: 'date',
          text: 'Manitoba was the first province to grant women the right to vote in provincial elections (1916).',
          highlight: 'Manitoba, 1916, first province',
        },
        {
          id: 'ch04-f06',
          type: 'date',
          text: 'In 1918, the federal government granted all women over 21 the right to vote in federal elections.',
          highlight: '1918, women federal vote',
        },
        {
          id: 'ch04-f07',
          type: 'person',
          text: 'Agnes Macphail became the first woman elected to the House of Commons in 1921.',
          highlight: 'Agnes Macphail, 1921, first woman MP',
        },
        {
          id: 'ch04-f08',
          type: 'date',
          text: 'Quebec was the last province to grant women the provincial vote, in 1940.',
          highlight: 'Quebec, 1940, last province',
        },
      ],
    },
    {
      id: 'ch04-s03',
      title: 'Between the Wars',
      content:
        'The period between the wars saw significant Canadian achievements. In 1921, Sir Frederick Banting and Charles Best discovered insulin at the University of Toronto, saving millions of lives worldwide. Banting received the Nobel Prize in Medicine in 1923. The Bluenose, a famous racing schooner from Nova Scotia, was launched in 1921 and became a symbol of the Maritimes (it appears on the Canadian dime). The Great Depression of the 1930s hit Canada hard, with high unemployment and economic hardship, leading to the creation of new social programs.',
      keyFacts: [
        {
          id: 'ch04-f09',
          type: 'person',
          text: 'Sir Frederick Banting and Charles Best discovered insulin at the University of Toronto in 1921, saving millions of lives.',
          highlight: 'Banting and Best, insulin, 1921',
        },
        {
          id: 'ch04-f10',
          type: 'date',
          text: 'Banting received the Nobel Prize in Medicine in 1923 for the discovery of insulin.',
          highlight: 'Nobel Prize, 1923',
        },
        {
          id: 'ch04-f11',
          type: 'definition',
          text: 'The Bluenose, a famous Nova Scotia racing schooner launched in 1921, appears on the Canadian dime.',
          highlight: 'Bluenose, Canadian dime',
        },
        {
          id: 'ch04-f12',
          type: 'event',
          text: 'The Great Depression of the 1930s caused high unemployment and hardship, leading to the creation of social programs in Canada.',
          highlight: 'Great Depression, 1930s',
        },
      ],
    },
    {
      id: 'ch04-s04',
      title: 'The Second World War (1939\u20131945)',
      content:
        'Canada entered World War II in September 1939, one week after Britain. More than one million Canadians and Newfoundlanders served in the armed forces, and over 44,000 were killed. On D-Day (June 6, 1944), Canadian forces stormed Juno Beach in Normandy as part of the Allied invasion of Europe. The Royal Canadian Navy played a vital role in the Battle of the Atlantic, protecting convoys of merchant ships crossing from North America to Britain. Canada also liberated the Netherlands in 1944\u20131945, for which the Dutch are still deeply grateful. The war effort dramatically expanded Canadian industry and accelerated social change.',
      keyFacts: [
        {
          id: 'ch04-f13',
          type: 'date',
          text: 'World War II: 1939\u20131945. Over 1 million Canadians served; more than 44,000 were killed.',
          highlight: 'WWII, 1 million served, 44,000 killed',
        },
        {
          id: 'ch04-f14',
          type: 'event',
          text: 'On D-Day (June 6, 1944), Canadian forces stormed Juno Beach in Normandy, France, as part of the Allied invasion of Europe.',
          highlight: 'D-Day, June 6 1944, Juno Beach',
        },
        {
          id: 'ch04-f15',
          type: 'event',
          text: 'The Royal Canadian Navy played a key role in the Battle of the Atlantic, protecting convoys from North America to Britain.',
          highlight: 'Battle of the Atlantic',
        },
        {
          id: 'ch04-f16',
          type: 'event',
          text: 'Canada liberated the Netherlands in 1944\u20131945. The Dutch remain deeply grateful and send tulips to Ottawa each year.',
          highlight: 'liberated Netherlands, tulips',
        },
      ],
    },
    {
      id: 'ch04-s05',
      title: 'The Post-War Era',
      content:
        'After WWII, Canada experienced a baby boom, economic growth, and a wave of immigration. Canada was a founding member of NATO (North Atlantic Treaty Organization) in 1949 and joined the United Nations. Canadian troops fought in the Korean War (1950\u20131953) under the UN flag. During the Suez Crisis (1956), Canadian diplomat Lester B. Pearson proposed the creation of the first United Nations peacekeeping force. He was awarded the Nobel Peace Prize in 1957 and later became Prime Minister (1963\u20131968). Under Pearson, Canada adopted the new maple leaf flag (1965), established universal public health insurance, and created the Canada Pension Plan.',
      keyFacts: [
        {
          id: 'ch04-f17',
          type: 'date',
          text: 'Canada was a founding member of NATO in 1949 and joined the United Nations.',
          highlight: 'NATO, 1949',
        },
        {
          id: 'ch04-f18',
          type: 'event',
          text: 'Canadian troops fought in the Korean War (1950\u20131953) under the United Nations flag.',
          highlight: 'Korean War, 1950\u20131953',
        },
        {
          id: 'ch04-f19',
          type: 'person',
          text: 'Lester B. Pearson proposed the first UN peacekeeping force during the Suez Crisis (1956) and won the Nobel Peace Prize in 1957.',
          highlight: 'Lester B. Pearson, Nobel Peace Prize, 1957',
        },
        {
          id: 'ch04-f20',
          type: 'person',
          text: 'As PM (1963\u20131968), Pearson introduced the new maple leaf flag (1965), universal health insurance, and the Canada Pension Plan.',
          highlight: 'Pearson PM, flag, health insurance, CPP',
        },
      ],
    },
    {
      id: 'ch04-s06',
      title: 'Modern Diversity and Immigration',
      content:
        'Since the 1960s, Canada has shifted its immigration policy from one based on country of origin to one based on skills and family reunification. The Immigration Act of 1967 introduced the points system, evaluating immigrants based on education, language ability, and work experience rather than ethnicity or nationality. This transformed Canada into one of the most multicultural nations in the world. Today, Canada accepts approximately 250,000\u2013400,000 immigrants per year. Major source countries include India, China, the Philippines, and Nigeria.',
      keyFacts: [
        {
          id: 'ch04-f21',
          type: 'date',
          text: 'In 1967, Canada introduced the points system for immigration, evaluating applicants on skills rather than ethnicity or national origin.',
          highlight: 'points system, 1967',
        },
        {
          id: 'ch04-f22',
          type: 'definition',
          text: 'The points system evaluates immigrants on education, language ability, work experience, and other factors.',
          highlight: 'education, language, work experience',
        },
        {
          id: 'ch04-f23',
          type: 'definition',
          text: 'Canada accepts approximately 250,000\u2013400,000 immigrants per year, making it one of the most multicultural nations on Earth.',
          highlight: '250,000\u2013400,000 immigrants per year',
        },
      ],
    },
    {
      id: 'ch04-s07',
      title: 'The Constitution Act, 1982',
      content:
        'Before 1982, Canada\u2019s constitution could only be amended by the British Parliament. Prime Minister Pierre Elliott Trudeau led the effort to patriate (bring home) the Constitution. The Constitution Act, 1982 included the Canadian Charter of Rights and Freedoms, which guarantees fundamental freedoms, democratic rights, mobility rights, legal rights, equality rights, and language rights. Queen Elizabeth II proclaimed the new Constitution on April 17, 1982 in Ottawa. The Charter is the most significant addition, enshrining individual rights and freedoms in Canada\u2019s highest law.',
      keyFacts: [
        {
          id: 'ch04-f24',
          type: 'person',
          text: 'Prime Minister Pierre Elliott Trudeau led the patriation of the Constitution in 1982, bringing it under full Canadian control.',
          highlight: 'Pierre Trudeau, patriation, 1982',
        },
        {
          id: 'ch04-f25',
          type: 'law',
          text: 'The Constitution Act, 1982 includes the Canadian Charter of Rights and Freedoms, guaranteeing fundamental rights.',
          highlight: 'Constitution Act 1982, Charter',
        },
        {
          id: 'ch04-f26',
          type: 'date',
          text: 'Queen Elizabeth II proclaimed the Constitution Act, 1982 on April 17, 1982 in Ottawa.',
          highlight: 'April 17, 1982, Queen Elizabeth II',
        },
        {
          id: 'ch04-f27',
          type: 'definition',
          text: 'Patriation means bringing the Constitution under Canadian control so it no longer required the British Parliament to amend it.',
          highlight: 'patriation',
        },
      ],
    },
    {
      id: 'ch04-s08',
      title: 'Canada Today',
      content:
        'Canada is a member of the G7 (Group of Seven leading industrialized nations), NATO, the United Nations, the Commonwealth, and La Francophonie. Canada has free trade agreements, most notably the Canada-United States-Mexico Agreement (CUSMA, formerly NAFTA). Canada has the third-largest proven oil reserves in the world (mainly in the oil sands of Alberta). Canada is the second-largest country in the world by total area. The Canadian economy is diverse, encompassing natural resources, manufacturing, services, and technology. Bilingualism and multiculturalism continue to be central to Canadian identity.',
      keyFacts: [
        {
          id: 'ch04-f28',
          type: 'definition',
          text: 'Canada is a member of the G7, NATO, the United Nations, the Commonwealth, and La Francophonie.',
          highlight: 'G7, NATO, UN, Commonwealth, Francophonie',
        },
        {
          id: 'ch04-f29',
          type: 'definition',
          text: 'CUSMA (formerly NAFTA) is Canada\u2019s free trade agreement with the United States and Mexico.',
          highlight: 'CUSMA, formerly NAFTA',
        },
        {
          id: 'ch04-f30',
          type: 'definition',
          text: 'Canada has the third-largest proven oil reserves in the world, mainly in the oil sands of Alberta.',
          highlight: 'third-largest oil reserves, Alberta',
        },
        {
          id: 'ch04-f31',
          type: 'definition',
          text: 'Canada is the second-largest country in the world by total area.',
          highlight: 'second-largest country by area',
        },
      ],
    },
  ],
};

export default ch04Modern;
