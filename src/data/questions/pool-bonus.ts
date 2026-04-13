import type { Question } from '../../types';

// ---------------------------------------------------------------------------
// Bonus question pool — 80 questions targeting identified coverage gaps
// These supplement the main 420-question pool and are used in Quiz 22-25.
// ---------------------------------------------------------------------------

export const poolBonus: Question[] = [
  // =========================================================================
  // Ch01 — Magna Carta, Aboriginal constitutional rights, press freedom (8 Qs)
  // =========================================================================
  {
    id: 'q-bonus-001',
    chapterId: 'ch01',
    text: 'What is the Magna Carta, and why is it significant to Canadian law?',
    options: [
      'A French treaty that established Quebec\'s legal system',
      'A British document from 1215 that established principles of the rule of law and individual rights that influenced Canadian law',
      'The original Canadian constitution signed in 1867',
      'A United Nations declaration on human rights adopted by Canada in 1948'
    ],
    correctIndex: 1,
    explanation: 'The Magna Carta (Great Charter of Freedoms) was signed in 1215 in England. It established that no one, including the King, is above the law. Its principles of rule of law and individual liberties directly influenced the development of Canadian constitutional law.'
  },
  {
    id: 'q-bonus-002',
    chapterId: 'ch01',
    text: 'In what year was the Magna Carta originally signed?',
    options: [
      '1066',
      '1215',
      '1497',
      '1867'
    ],
    correctIndex: 1,
    explanation: 'The Magna Carta was signed in 1215 by King John of England. It is one of the earliest documents to establish limits on the power of the monarch and has been an enduring symbol of the rule of law.'
  },
  {
    id: 'q-bonus-003',
    chapterId: 'ch01',
    text: 'What does the Canadian Charter of Rights and Freedoms say about freedom of the press?',
    options: [
      'It is not mentioned in the Charter',
      'Freedom of the press is protected under Section 2(b) as part of freedom of thought, belief, opinion, and expression, including freedom of the press and other media of communication',
      'Only government-approved media have press freedom',
      'Press freedom applies only during federal elections'
    ],
    correctIndex: 1,
    explanation: 'Section 2(b) of the Canadian Charter of Rights and Freedoms specifically protects "freedom of thought, belief, opinion and expression, including freedom of the press and other media of communication." This is one of the fundamental freedoms guaranteed to everyone in Canada.'
  },
  {
    id: 'q-bonus-004',
    chapterId: 'ch01',
    text: 'What are Aboriginal peoples\' rights as recognized in the Constitution Act, 1982?',
    options: [
      'Aboriginal peoples have no specific constitutional protections',
      'Section 35 recognizes and affirms the existing Aboriginal and treaty rights of the Aboriginal peoples of Canada',
      'Aboriginal peoples are only protected under provincial laws',
      'The Constitution only recognizes First Nations rights, not Inuit or Métis'
    ],
    correctIndex: 1,
    explanation: 'Section 35 of the Constitution Act, 1982 recognizes and affirms the existing Aboriginal and treaty rights of the Aboriginal peoples of Canada, including First Nations, Inuit, and Métis peoples. This was a landmark constitutional protection.'
  },
  {
    id: 'q-bonus-005',
    chapterId: 'ch01',
    text: 'What is a "treaty right" in the Canadian context?',
    options: [
      'The right of any Canadian to sign international treaties',
      'Rights held by Aboriginal peoples that arise from historical treaties signed between Aboriginal groups and the Crown',
      'Rights granted to immigrants upon receiving citizenship',
      'Rights established by the United Nations for all indigenous peoples worldwide'
    ],
    correctIndex: 1,
    explanation: 'Treaty rights are rights held by Aboriginal peoples that arise from the historical treaties signed between Aboriginal groups and the British or Canadian Crown. These treaties addressed matters such as land, hunting, fishing, and other rights and were recognized constitutionally in 1982.'
  },
  {
    id: 'q-bonus-006',
    chapterId: 'ch01',
    text: 'What is habeas corpus, and what is its origin?',
    options: [
      'A French legal concept meaning "right to vote"',
      'The right not to be held without a trial, rooted in English common law and linked to the principles of the Magna Carta',
      'A Latin term for "freedom of religion" first used in Canada',
      'A United Nations law requiring all countries to hold fair elections'
    ],
    correctIndex: 1,
    explanation: 'Habeas corpus, meaning "you must have the body" in Latin, is the right not to be held in custody without being charged or brought before a court. It is rooted in English common law, connected to the Magna Carta\'s principles, and is a fundamental safeguard in Canadian law.'
  },
  {
    id: 'q-bonus-007',
    chapterId: 'ch01',
    text: 'Which section of the Canadian Charter of Rights and Freedoms guarantees equality rights?',
    options: [
      'Section 1',
      'Section 7',
      'Section 15',
      'Section 35'
    ],
    correctIndex: 2,
    explanation: 'Section 15 of the Canadian Charter of Rights and Freedoms guarantees equality rights. It states that every individual is equal before and under the law and has the right to equal protection and benefit of the law without discrimination.'
  },
  {
    id: 'q-bonus-008',
    chapterId: 'ch01',
    text: 'What is the significance of the "rule of law" in Canadian governance?',
    options: [
      'It means the Prime Minister can override any law',
      'It means that no person or group is above the law — everyone, including government officials, must follow the law',
      'It applies only to criminal cases',
      'It means Parliament can never change existing laws'
    ],
    correctIndex: 1,
    explanation: 'The rule of law is a foundational principle of Canadian democracy, meaning no person or group is above the law. Everyone, from ordinary citizens to the Prime Minister and the sovereign, must obey the law. This principle traces back to the Magna Carta of 1215.'
  },

  // =========================================================================
  // Ch02 — Treaty rights, Indigenous governance pre-contact (6 Qs)
  // =========================================================================
  {
    id: 'q-bonus-009',
    chapterId: 'ch02',
    text: 'Which three groups make up the Aboriginal peoples of Canada as defined in the Constitution?',
    options: [
      'Cree, Ojibwa, and Mohawk',
      'First Nations, Inuit, and Métis',
      'English, French, and Indigenous',
      'Eastern, Western, and Northern peoples'
    ],
    correctIndex: 1,
    explanation: 'The Constitution Act, 1982 recognizes three groups of Aboriginal peoples: First Nations (sometimes called Indians), Inuit (who live mainly in the Arctic), and Métis (people of mixed Indigenous and European ancestry). Each has distinct histories, languages, and cultures.'
  },
  {
    id: 'q-bonus-010',
    chapterId: 'ch02',
    text: 'What form of government did many First Nations, such as the Iroquois Confederacy, practice before European contact?',
    options: [
      'They had no form of government',
      'A military dictatorship led by war chiefs',
      'Sophisticated forms of self-governance including councils and confederacies with democratic principles',
      'A monarchy system identical to European kingdoms'
    ],
    correctIndex: 2,
    explanation: 'Before European contact, many First Nations had sophisticated forms of self-governance. The Iroquois Confederacy (Haudenosaunee), for example, had a council-based system with democratic principles including consensus decision-making. Some historians believe it influenced early democratic ideas in North America.'
  },
  {
    id: 'q-bonus-011',
    chapterId: 'ch02',
    text: 'What were the "numbered treaties" signed between 1871 and 1921?',
    options: [
      'Trade agreements between Canada and the United States',
      'Treaties between the Crown and First Nations peoples covering land, reserves, annuities, and certain rights across large areas of Canada',
      'Tax agreements between provinces',
      'Immigration agreements with European countries'
    ],
    correctIndex: 1,
    explanation: 'The numbered treaties (Treaties 1 through 11) were signed between 1871 and 1921 between the Crown and various First Nations peoples. They covered vast areas of land from Ontario to British Columbia and included provisions for reserves, annuities, hunting and fishing rights, and other matters.'
  },
  {
    id: 'q-bonus-012',
    chapterId: 'ch02',
    text: 'Where do the Inuit primarily live in Canada?',
    options: [
      'The Prairie provinces',
      'Southern Ontario',
      'The Arctic region, including parts of the Northwest Territories, Nunavut, northern Quebec (Nunavik), and Labrador',
      'British Columbia\'s coastal areas'
    ],
    correctIndex: 2,
    explanation: 'The Inuit live primarily in the Arctic region of Canada, in areas including Nunavut (created in 1999), the Northwest Territories, northern Quebec (known as Nunavik), and northern Labrador (Nunatsiavut). They have a distinct culture, language (Inuktitut), and way of life adapted to the Arctic environment.'
  },
  {
    id: 'q-bonus-013',
    chapterId: 'ch02',
    text: 'Who are the Métis people?',
    options: [
      'French-speaking Canadians from Quebec',
      'People of mixed Indigenous and European (mainly French) ancestry with their own distinct culture and identity',
      'Immigrants from Northern Europe',
      'Aboriginal peoples of the Pacific coast'
    ],
    correctIndex: 1,
    explanation: 'The Métis are people of mixed Indigenous and European ancestry, primarily French, who developed a distinct culture, language (Michif), and identity in the Canadian West. They played a significant role in the fur trade and the history of Western Canada. Louis Riel is their most famous leader.'
  },
  {
    id: 'q-bonus-014',
    chapterId: 'ch02',
    text: 'What is the significance of the Royal Proclamation of 1763 for Aboriginal peoples?',
    options: [
      'It banned Aboriginal peoples from owning land',
      'It recognized Aboriginal title to land and established that only the Crown could purchase Aboriginal lands through treaties',
      'It forced all Aboriginal peoples onto reserves',
      'It granted citizenship to all Aboriginal peoples'
    ],
    correctIndex: 1,
    explanation: 'The Royal Proclamation of 1763, issued by King George III after the British conquest of New France, recognized Aboriginal title to land and established that only the Crown could purchase Aboriginal lands — and only through formal treaty agreements. It is sometimes called the "Indian Magna Carta."'
  },

  // =========================================================================
  // Ch03 — Hudson's Bay Company, seigneurial system, New France governance (10 Qs)
  // =========================================================================
  {
    id: 'q-bonus-015',
    chapterId: 'ch03',
    text: 'When was the Hudson\'s Bay Company founded, and what was its primary purpose?',
    options: [
      '1497, to explore the Atlantic coast',
      '1670, to control the fur trade in the vast territory called Rupert\'s Land',
      '1759, to govern Quebec after the British conquest',
      '1867, to build the transcontinental railway'
    ],
    correctIndex: 1,
    explanation: 'The Hudson\'s Bay Company (HBC) was founded in 1670 by royal charter from King Charles II. It was granted control over the vast territory draining into Hudson Bay, known as Rupert\'s Land. The fur trade, especially beaver pelts, was its primary business and drove much of early Canadian economic development.'
  },
  {
    id: 'q-bonus-016',
    chapterId: 'ch03',
    text: 'What was Rupert\'s Land?',
    options: [
      'The Maritime provinces',
      'A vast territory covering much of present-day Western and Northern Canada, granted to the Hudson\'s Bay Company in 1670',
      'The name for Quebec before Confederation',
      'A small island in the St. Lawrence River'
    ],
    correctIndex: 1,
    explanation: 'Rupert\'s Land was the enormous territory encompassing the entire Hudson Bay drainage basin — covering much of present-day Manitoba, Saskatchewan, Alberta, the Northwest Territories, Nunavut, Ontario, and Quebec. It was granted to the Hudson\'s Bay Company by King Charles II in 1670 and was transferred to Canada in 1870.'
  },
  {
    id: 'q-bonus-017',
    chapterId: 'ch03',
    text: 'What was the seigneurial system in New France?',
    options: [
      'A military system for defending the colony',
      'A land-holding system where the King granted large estates (seigneuries) to lords (seigneurs) who then granted plots to tenant farmers (habitants)',
      'A system of elected government councils',
      'A fur trading network between French and Aboriginal peoples'
    ],
    correctIndex: 1,
    explanation: 'The seigneurial system was the land-holding system of New France. The King granted large estates (seigneuries) along the St. Lawrence River to seigneurs (lords), who in turn granted plots to tenant farmers called habitants. The habitants owed the seigneur certain duties such as rent and labour. This system shaped Quebec\'s landscape and society until it was abolished in 1854.'
  },
  {
    id: 'q-bonus-018',
    chapterId: 'ch03',
    text: 'What role did the "coureurs des bois" play in New France?',
    options: [
      'They were the colony\'s governors',
      'Independent French-Canadian fur traders who travelled deep into the wilderness to trade directly with Aboriginal peoples',
      'Priests who established Catholic missions',
      'Soldiers who defended the colony against the British'
    ],
    correctIndex: 1,
    explanation: 'The coureurs des bois ("runners of the woods") were independent French-Canadian traders who ventured deep into the wilderness to trade furs directly with Aboriginal peoples. They played a crucial role in the fur trade economy and in exploring the interior of North America, though they often operated without official licences.'
  },
  {
    id: 'q-bonus-019',
    chapterId: 'ch03',
    text: 'Who was the first Governor of New France, and what colony did he establish?',
    options: [
      'Jacques Cartier, who established Montreal',
      'Samuel de Champlain, who founded Quebec City in 1608 and is known as the "Father of New France"',
      'Count Frontenac, who founded Toronto',
      'Jean Talon, who established Halifax'
    ],
    correctIndex: 1,
    explanation: 'Samuel de Champlain founded Quebec City in 1608 and is known as the "Father of New France." He was the first effective Governor of the colony, established alliances with Algonquin and Huron-Wendat peoples, and laid the foundations for French settlement in North America.'
  },
  {
    id: 'q-bonus-020',
    chapterId: 'ch03',
    text: 'What was the role of Jean Talon in New France?',
    options: [
      'He was a military commander who fought the British',
      'He was the first Intendant of New France who greatly increased the colony\'s population and diversified its economy',
      'He was a missionary who converted Aboriginal peoples',
      'He was the last Governor of New France before the British conquest'
    ],
    correctIndex: 1,
    explanation: 'Jean Talon was the first Intendant (chief administrator) of New France, appointed in 1665. He implemented policies to increase immigration, encouraged soldiers to settle, promoted industries like brewing, tanning, and shipbuilding, and conducted the first census in 1666. He dramatically strengthened the colony\'s population and economy.'
  },
  {
    id: 'q-bonus-021',
    chapterId: 'ch03',
    text: 'Who were the "Filles du Roi" (King\'s Daughters)?',
    options: [
      'Daughters of the French King who visited New France',
      'Young women sponsored by the King of France to come to New France to marry settlers and help populate the colony',
      'Female soldiers who defended the colony',
      'Nuns who ran hospitals in New France'
    ],
    correctIndex: 1,
    explanation: 'The Filles du Roi (King\'s Daughters) were approximately 800 young women sponsored by King Louis XIV between 1663 and 1673 to immigrate to New France and marry male settlers. The colony had a severe gender imbalance, and this program helped the population grow rapidly. Many French Canadians today are descended from them.'
  },
  {
    id: 'q-bonus-022',
    chapterId: 'ch03',
    text: 'What was the significance of the Battle of the Plains of Abraham in 1759?',
    options: [
      'It was a battle between Aboriginal peoples and French settlers',
      'It was the decisive battle where British forces under General Wolfe defeated the French under General Montcalm at Quebec City, leading to British control of New France',
      'It was a battle during the American Revolution',
      'It was the first battle of the War of 1812'
    ],
    correctIndex: 1,
    explanation: 'The Battle of the Plains of Abraham (1759) was the pivotal battle of the Seven Years\' War in North America. British General James Wolfe defeated French General Marquis de Montcalm outside Quebec City. Both generals were killed. This battle led to the fall of New France and British control over Canada, confirmed by the Treaty of Paris in 1763.'
  },
  {
    id: 'q-bonus-023',
    chapterId: 'ch03',
    text: 'What was the Quebec Act of 1774, and why was it important?',
    options: [
      'It created the province of Quebec as part of Confederation',
      'It allowed French Canadians to practise the Catholic faith and use French civil law, helping secure their loyalty to the British Crown',
      'It gave Quebec independence from Britain',
      'It banned the French language in government'
    ],
    correctIndex: 1,
    explanation: 'The Quebec Act of 1774 was a British law that granted religious freedom to Roman Catholics in Quebec, restored French civil law for private matters, and expanded Quebec\'s territory. It helped secure French-Canadian loyalty to Britain during the American Revolution and is considered a landmark in protecting minority rights.'
  },
  {
    id: 'q-bonus-024',
    chapterId: 'ch03',
    text: 'What was the Great Migration of the early 1800s to Canada?',
    options: [
      'The movement of Aboriginal peoples from east to west',
      'A major wave of immigration from the British Isles to Canada, bringing hundreds of thousands of English, Scottish, Irish, and Welsh settlers',
      'The migration of Loyalists from the United States',
      'French settlers moving from Quebec to the Prairies'
    ],
    correctIndex: 1,
    explanation: 'The Great Migration (roughly 1815-1850) brought hundreds of thousands of immigrants from the British Isles to Canada, including many displaced by the Irish famine, Scottish Highland clearances, and economic hardship in England and Wales. This wave of immigration dramatically increased Canada\'s population and shaped its demographics.'
  },

  // =========================================================================
  // Ch04 — Korean War, Cold War, Great Depression, Statute of Westminster (10 Qs)
  // =========================================================================
  {
    id: 'q-bonus-025',
    chapterId: 'ch04',
    text: 'What was Canada\'s role in the Korean War (1950-1953)?',
    options: [
      'Canada did not participate in the Korean War',
      'Canada sent over 26,000 troops to fight as part of the United Nations force defending South Korea against Communist invasion',
      'Canada sent only medical teams, not soldiers',
      'Canada supported North Korea in the conflict'
    ],
    correctIndex: 1,
    explanation: 'Canada sent over 26,000 troops to Korea between 1950 and 1953 as part of the United Nations force. 516 Canadians died in the Korean War. The Battle of Kapyong (1951) was a notable Canadian engagement where Canadian forces helped prevent a major Communist breakthrough.'
  },
  {
    id: 'q-bonus-026',
    chapterId: 'ch04',
    text: 'What was the significance of the Battle of Kapyong in 1951?',
    options: [
      'It was a World War II battle in Europe',
      'It was a Korean War battle where the 2nd Battalion, Princess Patricia\'s Canadian Light Infantry, helped stop a major Chinese advance, earning a U.S. Presidential Unit Citation',
      'It was a naval battle in the Pacific',
      'It was a training exercise in Canada'
    ],
    correctIndex: 1,
    explanation: 'At the Battle of Kapyong in April 1951, the 2nd Battalion, Princess Patricia\'s Canadian Light Infantry (PPCLI), helped stop a massive Chinese offensive in Korea. Their courageous stand earned them the U.S. Presidential Unit Citation — one of the most distinguished military honours given by the United States.'
  },
  {
    id: 'q-bonus-027',
    chapterId: 'ch04',
    text: 'What was the Cold War, and how did Canada participate?',
    options: [
      'A war fought in the Arctic between Canada and Russia',
      'A decades-long geopolitical tension between Western democracies (led by the USA) and Communist states (led by the USSR), during which Canada was a founding member of NATO',
      'A trade war between Canada and the United States',
      'A civil war within Canada between English and French populations'
    ],
    correctIndex: 1,
    explanation: 'The Cold War (roughly 1947-1991) was a period of geopolitical tension between Western democracies and Communist states. Canada was a founding member of NATO (North Atlantic Treaty Organization) in 1949 and participated in NORAD (North American Aerospace Defence Command) with the United States to defend against potential Soviet threats.'
  },
  {
    id: 'q-bonus-028',
    chapterId: 'ch04',
    text: 'When was NATO founded, and was Canada a founding member?',
    options: [
      '1939, and Canada joined later in 1945',
      '1949, and yes, Canada was one of the 12 founding members',
      '1957, and Canada joined in 1960',
      '1991, after the end of the Cold War'
    ],
    correctIndex: 1,
    explanation: 'NATO (North Atlantic Treaty Organization) was founded on April 4, 1949. Canada was one of the 12 original founding members. NATO was created as a collective defence alliance to counter the threat of Soviet expansion in Europe during the Cold War.'
  },
  {
    id: 'q-bonus-029',
    chapterId: 'ch04',
    text: 'What was NORAD, and what is its purpose?',
    options: [
      'A Canadian railway company',
      'The North American Aerospace Defence Command — a joint Canadian-American organization for continental air defence',
      'A United Nations peacekeeping organization',
      'A trade agreement between Canada and Mexico'
    ],
    correctIndex: 1,
    explanation: 'NORAD (North American Aerospace Defence Command) is a joint Canadian-American organization established in 1958 to provide aerospace warning and defence for North America. It monitors air and space activity and defends against potential threats, including ballistic missiles. It represents the close defence partnership between Canada and the United States.'
  },
  {
    id: 'q-bonus-030',
    chapterId: 'ch04',
    text: 'What was the Statute of Westminster (1931)?',
    options: [
      'A British law establishing the Church of England in Canada',
      'A British law that granted Canada and other Dominions full legislative independence, making Canadian laws paramount within Canada',
      'The document that created the Canadian Senate',
      'A treaty between Canada and the United States'
    ],
    correctIndex: 1,
    explanation: 'The Statute of Westminster, passed by the British Parliament in 1931, granted Canada and other Dominions full legislative independence. This meant that British laws no longer automatically applied to Canada, and Canada could now pass laws that contradicted British ones. It was a major step toward full Canadian sovereignty.'
  },
  {
    id: 'q-bonus-031',
    chapterId: 'ch04',
    text: 'How did the Great Depression affect Canada in the 1930s?',
    options: [
      'Canada was not affected by the Great Depression',
      'Widespread unemployment, poverty, and economic hardship — prairie drought compounded the crisis, especially in Saskatchewan and Alberta',
      'The Depression only affected Eastern Canada',
      'Canada\'s economy actually grew during the 1930s'
    ],
    correctIndex: 1,
    explanation: 'The Great Depression (1929-1939) devastated Canada\'s economy. Unemployment reached nearly 30%. The Prairie provinces were hit especially hard, as severe drought (the "Dust Bowl") combined with falling wheat prices caused extreme hardship. Relief camps were established for unemployed men, and new political movements like Social Credit emerged in response.'
  },
  {
    id: 'q-bonus-032',
    chapterId: 'ch04',
    text: 'What was the Suez Crisis of 1956, and what role did Canada play?',
    options: [
      'Canada sent troops to fight in Egypt',
      'Canadian External Affairs Minister Lester B. Pearson proposed the creation of a United Nations peacekeeping force, earning the Nobel Peace Prize',
      'Canada boycotted the Suez Canal',
      'Canada supported the British invasion of Egypt'
    ],
    correctIndex: 1,
    explanation: 'During the Suez Crisis of 1956, Lester B. Pearson (then Canada\'s Secretary of State for External Affairs) proposed the first-ever United Nations Emergency Force (UNEF) — a peacekeeping force to resolve the conflict. This innovation earned him the Nobel Peace Prize in 1957 and established Canada\'s reputation as a leading peacekeeping nation.'
  },
  {
    id: 'q-bonus-033',
    chapterId: 'ch04',
    text: 'What significant change did the Canadian Citizenship Act of 1947 introduce?',
    options: [
      'It required all Canadians to pass a citizenship test',
      'It created the status of "Canadian citizen" for the first time — before this, Canadians were legally British subjects',
      'It allowed dual citizenship for the first time',
      'It restricted immigration to Commonwealth countries'
    ],
    correctIndex: 1,
    explanation: 'The Canadian Citizenship Act of 1947 created the legal status of "Canadian citizen" for the first time. Before this, people born in Canada were considered British subjects. The act came into effect on January 1, 1947, and was a major milestone in Canadian identity and sovereignty.'
  },
  {
    id: 'q-bonus-034',
    chapterId: 'ch04',
    text: 'What was the Quiet Revolution in Quebec during the 1960s?',
    options: [
      'An armed uprising against the federal government',
      'A period of rapid social, political, and cultural change in Quebec that modernized the province and strengthened French-Canadian identity',
      'A referendum on Quebec independence',
      'A religious revival movement'
    ],
    correctIndex: 1,
    explanation: 'The Quiet Revolution (Révolution tranquille) was a period in the 1960s when Quebec underwent rapid modernization. The provincial government took control of education and health care from the Catholic Church, nationalized hydroelectricity (Hydro-Québec), and promoted secular French-Canadian nationalism. It profoundly transformed Quebec society.'
  },

  // =========================================================================
  // Ch05 — Specific federal responsibilities, Crown lands, Indigenous affairs (8 Qs)
  // =========================================================================
  {
    id: 'q-bonus-035',
    chapterId: 'ch05',
    text: 'Which level of government is responsible for "Indians and Indian reserves" under the Constitution?',
    options: [
      'Provincial governments',
      'Municipal governments',
      'The federal government',
      'Aboriginal self-governments exclusively'
    ],
    correctIndex: 2,
    explanation: 'Under Section 91(24) of the Constitution Act, 1867, the federal government has exclusive jurisdiction over "Indians, and Lands reserved for the Indians." This means First Nations reserves, the Indian Act, and most Indigenous affairs are federal responsibilities.'
  },
  {
    id: 'q-bonus-036',
    chapterId: 'ch05',
    text: 'What are Crown lands in Canada?',
    options: [
      'Lands owned personally by the King',
      'Public lands owned by the federal or provincial governments on behalf of the Crown — they make up about 89% of Canada\'s land area',
      'Privately owned farmland',
      'Only national parks and military bases'
    ],
    correctIndex: 1,
    explanation: 'Crown lands are public lands owned by the federal or provincial governments on behalf of the Crown. Approximately 89% of Canada\'s total land area is Crown land. Federal Crown lands include national parks, military bases, and the territories, while provincial Crown lands include forests, lakes, and other resources.'
  },
  {
    id: 'q-bonus-037',
    chapterId: 'ch05',
    text: 'Which of the following is exclusively a federal government responsibility?',
    options: [
      'Education',
      'Hospitals',
      'National defence and foreign affairs',
      'Issuing driver\'s licences'
    ],
    correctIndex: 2,
    explanation: 'National defence and foreign affairs are exclusive federal responsibilities under the Constitution Act, 1867. Education and hospitals are provincial responsibilities, while driver\'s licences are issued by provincial governments.'
  },
  {
    id: 'q-bonus-038',
    chapterId: 'ch05',
    text: 'Which level of government manages Canada\'s banking system and currency?',
    options: [
      'Provincial governments',
      'Municipal governments',
      'The federal government',
      'The Bank of Canada, which is independent of all government'
    ],
    correctIndex: 2,
    explanation: 'Banking, currency, and monetary policy are federal responsibilities. While the Bank of Canada operates with some independence, it is a federal Crown corporation. The federal government also regulates interprovincial and international trade, bankruptcy, and intellectual property.'
  },
  {
    id: 'q-bonus-039',
    chapterId: 'ch05',
    text: 'What is the role of the Governor General in Canada\'s government?',
    options: [
      'They are the head of the Canadian military and can declare war',
      'They represent the sovereign (King) in Canada, perform ceremonial duties, and give Royal Assent to bills passed by Parliament',
      'They lead the opposition party in Parliament',
      'They serve as Chief Justice of the Supreme Court'
    ],
    correctIndex: 1,
    explanation: 'The Governor General represents the Canadian sovereign (currently King Charles III) at the federal level. Key duties include giving Royal Assent to bills, opening and dissolving Parliament, swearing in the Prime Minister and Cabinet, and serving as Commander-in-Chief of the Canadian Armed Forces. The role is largely ceremonial.'
  },
  {
    id: 'q-bonus-040',
    chapterId: 'ch05',
    text: 'What is the role of a Lieutenant Governor?',
    options: [
      'They govern a territory',
      'They represent the sovereign in a province, performing the same role at the provincial level as the Governor General does federally',
      'They are elected by provincial voters',
      'They command the provincial police force'
    ],
    correctIndex: 1,
    explanation: 'Each province has a Lieutenant Governor who represents the Canadian sovereign (King) at the provincial level. Like the Governor General federally, the Lieutenant Governor gives Royal Assent to provincial bills, opens the provincial legislature, and performs ceremonial duties. They are appointed by the Governor General on the advice of the Prime Minister.'
  },
  {
    id: 'q-bonus-041',
    chapterId: 'ch05',
    text: 'What is the "division of powers" in Canada\'s federal system?',
    options: [
      'The way power is split between the Prime Minister and the King',
      'The constitutional separation of responsibilities between the federal government and provincial governments, outlined in the Constitution Act, 1867',
      'The division of the military into Army, Navy, and Air Force',
      'The separation between the House of Commons and the Senate'
    ],
    correctIndex: 1,
    explanation: 'The division of powers refers to the constitutional separation of legislative responsibilities between the federal and provincial governments, as outlined in Sections 91 and 92 of the Constitution Act, 1867. Federal powers include defence, trade, and criminal law; provincial powers include education, health, and property rights.'
  },
  {
    id: 'q-bonus-042',
    chapterId: 'ch05',
    text: 'What is the role of the Senate in Canada\'s Parliament?',
    options: [
      'It proposes the federal budget',
      'It reviews and revises legislation passed by the House of Commons, providing regional representation and a "chamber of sober second thought"',
      'It elects the Prime Minister',
      'It serves as Canada\'s highest court'
    ],
    correctIndex: 1,
    explanation: 'The Senate is the upper house of Canada\'s Parliament. Senators review, revise, and can delay or reject legislation passed by the House of Commons. The Senate provides regional representation and is sometimes called the "chamber of sober second thought." Senators are appointed by the Governor General on the advice of the Prime Minister.'
  },

  // =========================================================================
  // Ch06 — Minimal gaps, reinforce key concepts (4 Qs)
  // =========================================================================
  {
    id: 'q-bonus-043',
    chapterId: 'ch06',
    text: 'What is the role of Elections Canada?',
    options: [
      'It is a political party that runs candidates in elections',
      'An independent, non-partisan agency responsible for conducting federal elections and referendums',
      'A provincial agency that manages municipal elections',
      'A parliamentary committee that reviews election results'
    ],
    correctIndex: 1,
    explanation: 'Elections Canada is an independent, non-partisan agency that reports directly to Parliament. It is responsible for administering federal elections and referendums, maintaining the National Register of Electors, and ensuring that elections are conducted fairly and in accordance with the Canada Elections Act.'
  },
  {
    id: 'q-bonus-044',
    chapterId: 'ch06',
    text: 'What is a "riding" in Canadian politics?',
    options: [
      'A political party\'s campaign strategy',
      'Another name for an electoral district (constituency) — each riding elects one Member of Parliament',
      'The process of counting votes on election night',
      'A region governed by a Senator'
    ],
    correctIndex: 1,
    explanation: 'A riding is another name for an electoral district or constituency in Canada. There are currently 338 federal ridings across Canada, and each one elects a single Member of Parliament (MP) to the House of Commons using the first-past-the-post system.'
  },
  {
    id: 'q-bonus-045',
    chapterId: 'ch06',
    text: 'What happens if no party wins a majority of seats in a federal election?',
    options: [
      'The election is automatically held again',
      'A minority government is formed — the party with the most seats forms government but needs support from other parties to pass legislation',
      'The Governor General appoints a Prime Minister from the Senate',
      'The two largest parties must form a coalition'
    ],
    correctIndex: 1,
    explanation: 'When no party wins a majority of seats (170 out of 338), a minority government is formed. The party with the most seats typically forms the government, but must negotiate with other parties to pass legislation and survive confidence votes. If the government loses a confidence vote, a new election may be called.'
  },
  {
    id: 'q-bonus-046',
    chapterId: 'ch06',
    text: 'Who has the right to vote in Canadian federal elections?',
    options: [
      'Any person living in Canada',
      'Canadian citizens who are 18 years of age or older on election day',
      'All permanent residents and citizens over 16',
      'Only citizens who have lived in Canada for at least 5 years'
    ],
    correctIndex: 1,
    explanation: 'To vote in a federal election, you must be a Canadian citizen and at least 18 years of age on election day. Permanent residents, foreign nationals, and those under 18 cannot vote in federal elections. Voting is a right and responsibility of citizenship.'
  },

  // =========================================================================
  // Ch07 — Minimal gaps, reinforce key concepts (4 Qs)
  // =========================================================================
  {
    id: 'q-bonus-047',
    chapterId: 'ch07',
    text: 'What is the presumption of innocence in Canadian law?',
    options: [
      'A person is considered guilty until they can prove their innocence',
      'Everyone charged with a crime is presumed innocent until proven guilty in a court of law',
      'Only Canadian citizens are presumed innocent',
      'The presumption of innocence applies only to minor offences'
    ],
    correctIndex: 1,
    explanation: 'The presumption of innocence is a cornerstone of Canadian criminal law. Under Section 11(d) of the Charter, any person charged with an offence is presumed innocent until proven guilty according to law in a fair and public hearing by an independent and impartial tribunal. The burden of proof lies with the prosecution.'
  },
  {
    id: 'q-bonus-048',
    chapterId: 'ch07',
    text: 'What is the Supreme Court of Canada\'s role?',
    options: [
      'It conducts criminal trials for serious offences',
      'It is the highest court of appeal in Canada and has the final say on legal questions, including constitutional matters',
      'It only hears cases involving the federal government',
      'It advises the Prime Minister on legislation'
    ],
    correctIndex: 1,
    explanation: 'The Supreme Court of Canada is the highest court in the country. It is the final court of appeal for all legal matters, including constitutional questions, criminal appeals, and civil cases. It consists of nine justices, including the Chief Justice, appointed by the Governor General on the advice of the Prime Minister.'
  },
  {
    id: 'q-bonus-049',
    chapterId: 'ch07',
    text: 'What are the two main types of law in Canada?',
    options: [
      'Federal law and provincial law',
      'Criminal law (based on federal Criminal Code) and civil law (governing private disputes, with common law in most provinces and the Civil Code in Quebec)',
      'Written law and spoken law',
      'Indigenous law and colonial law'
    ],
    correctIndex: 1,
    explanation: 'Canada has two main types of law: criminal law (governed by the federal Criminal Code, applied uniformly across Canada) and civil law (governing private disputes like contracts and property). Nine provinces use English common law for civil matters, while Quebec uses its own Civil Code based on the French civil law tradition.'
  },
  {
    id: 'q-bonus-050',
    chapterId: 'ch07',
    text: 'What is the RCMP, and what roles does it serve?',
    options: [
      'A military unit that defends Canada\'s borders',
      'The Royal Canadian Mounted Police — Canada\'s national police service that also serves as the provincial police in most provinces and territories',
      'A provincial police force operating only in Ontario',
      'A private security company contracted by the government'
    ],
    correctIndex: 1,
    explanation: 'The Royal Canadian Mounted Police (RCMP) is Canada\'s national police service. It enforces federal laws across the country and also serves as the provincial and territorial police in all provinces except Ontario and Quebec (which have their own provincial forces) and all three territories. The RCMP is an iconic Canadian institution, symbolized by the red serge uniform.'
  },

  // =========================================================================
  // Ch08 — Minimal gaps, reinforce key concepts (4 Qs)
  // =========================================================================
  {
    id: 'q-bonus-051',
    chapterId: 'ch08',
    text: 'What is the Victoria Cross (V.C.)?',
    options: [
      'An award for outstanding community service',
      'The highest military honour available to Canadians, awarded for the most conspicuous bravery or devotion to duty in the presence of the enemy',
      'A medal given to all veterans',
      'An award for excellence in sports'
    ],
    correctIndex: 1,
    explanation: 'The Victoria Cross (V.C.) is the highest military decoration in the Canadian honours system. It is awarded for the most conspicuous bravery, a daring or pre-eminent act of valour, self-sacrifice, or extreme devotion to duty in the presence of the enemy. It was first created in 1856 and has been awarded to 96 Canadians.'
  },
  {
    id: 'q-bonus-052',
    chapterId: 'ch08',
    text: 'What are Canada\'s two official sports?',
    options: [
      'Hockey and baseball',
      'Lacrosse (national summer sport) and ice hockey (national winter sport)',
      'Curling and skiing',
      'Soccer and basketball'
    ],
    correctIndex: 1,
    explanation: 'Canada has two official national sports, as declared by the National Sports of Canada Act (1994). Lacrosse is Canada\'s official summer sport — it originated with Indigenous peoples. Ice hockey is Canada\'s official winter sport and is deeply embedded in Canadian culture and identity.'
  },
  {
    id: 'q-bonus-053',
    chapterId: 'ch08',
    text: 'What does the Canadian coat of arms symbolize?',
    options: [
      'Only the British connection to Canada',
      'It features symbols of England, France, Scotland, and Ireland, along with Canadian symbols like the maple leaves, reflecting Canada\'s heritage from founding nations',
      'It represents only the ten provinces',
      'It was designed by Aboriginal peoples to represent the land'
    ],
    correctIndex: 1,
    explanation: 'The Royal Coat of Arms of Canada features symbols from England (three lions), Scotland (lion rampant), France (fleur-de-lis), and Ireland (harp), alongside distinctly Canadian elements including three maple leaves. The motto "A Mari Usque Ad Mare" (From Sea to Sea) reflects Canada\'s geographic extent. It symbolizes Canada\'s heritage from its founding nations.'
  },
  {
    id: 'q-bonus-054',
    chapterId: 'ch08',
    text: 'What is the motto of Canada, and what does it mean?',
    options: [
      '"True North Strong and Free" — from the national anthem',
      '"A Mari Usque Ad Mare" — Latin for "From Sea to Sea," reflecting Canada\'s extent from the Atlantic to the Pacific Ocean',
      '"In God We Trust" — adopted from the British tradition',
      '"Unity in Diversity" — reflecting multiculturalism'
    ],
    correctIndex: 1,
    explanation: 'Canada\'s official motto is "A Mari Usque Ad Mare," Latin for "From Sea to Sea." It is derived from Psalm 72:8 and reflects the geographical extent of Canada from the Atlantic Ocean to the Pacific Ocean. The motto appears on the Coat of Arms of Canada.'
  },

  // =========================================================================
  // Ch09 — Mining commodities, Bombardier, Waterloo tech, trade partners (12 Qs)
  // =========================================================================
  {
    id: 'q-bonus-055',
    chapterId: 'ch09',
    text: 'Canada is a major global producer of which minerals?',
    options: [
      'Only diamonds and gold',
      'Nickel, zinc, copper, uranium, gold, lead, and diamonds — making it one of the world\'s leading mining nations',
      'Only iron ore and coal',
      'Canada has minimal mining output'
    ],
    correctIndex: 1,
    explanation: 'Canada is one of the world\'s leading mining nations, producing significant quantities of nickel, zinc, copper, uranium, gold, lead, and diamonds. Canada is the world\'s third-largest diamond producer. The mining sector is a key part of the economy, particularly in Ontario, Quebec, British Columbia, and the territories.'
  },
  {
    id: 'q-bonus-056',
    chapterId: 'ch09',
    text: 'What is the significance of Saskatchewan\'s potash industry?',
    options: [
      'Saskatchewan produces a small amount of potash for local use',
      'Saskatchewan holds the world\'s largest potash reserves and is a leading global exporter — potash is essential for fertilizer production',
      'Potash is mined only in Alberta',
      'Canada imports all its potash from other countries'
    ],
    correctIndex: 1,
    explanation: 'Saskatchewan holds approximately half of the world\'s known potash reserves. Potash is a key ingredient in fertilizer and is essential for global agriculture. Saskatchewan\'s potash industry makes Canada one of the world\'s top exporters, contributing significantly to the provincial and national economy.'
  },
  {
    id: 'q-bonus-057',
    chapterId: 'ch09',
    text: 'What is Bombardier, and what is its significance to Canada\'s economy?',
    options: [
      'A Canadian fast-food chain',
      'A Canadian multinational aerospace and transportation company that manufactures aircraft and rail equipment, headquartered in Montreal',
      'A telecommunications company based in Toronto',
      'A Canadian mining corporation'
    ],
    correctIndex: 1,
    explanation: 'Bombardier is a Canadian multinational company headquartered in Montreal, Quebec. It is one of the world\'s leading manufacturers of business aircraft. Historically, it also manufactured rail vehicles and commercial aircraft (the C Series, now the Airbus A220). Bombardier is a symbol of Canadian innovation in aerospace and transportation.'
  },
  {
    id: 'q-bonus-058',
    chapterId: 'ch09',
    text: 'Why is Canada sometimes called an "energy superpower"?',
    options: [
      'Canada uses more energy per person than any other country',
      'Canada is one of the world\'s largest producers of hydroelectricity, oil, natural gas, and uranium — and a major energy exporter',
      'Canada has nuclear weapons',
      'Canada controls all energy production in North America'
    ],
    correctIndex: 1,
    explanation: 'Canada is called an "energy superpower" because it is among the world\'s top producers and exporters of multiple energy sources: hydroelectricity, petroleum (from the oil sands and conventional sources), natural gas, and uranium for nuclear energy. The energy sector is one of the most important industries in Canada\'s economy.'
  },
  {
    id: 'q-bonus-059',
    chapterId: 'ch09',
    text: 'What are the Alberta oil sands, and why are they economically significant?',
    options: [
      'A small oil deposit near Calgary',
      'One of the world\'s largest petroleum reserves, located primarily in northern Alberta, making Canada a top global oil producer',
      'An oil refinery complex in Edmonton',
      'A depleted oil field that is no longer productive'
    ],
    correctIndex: 1,
    explanation: 'The Alberta oil sands (also called tar sands) are one of the largest petroleum reserves in the world, containing an estimated 170 billion barrels of recoverable oil. Located primarily in the Athabasca, Peace River, and Cold Lake regions of northern Alberta, they make Canada one of the top oil-producing nations globally.'
  },
  {
    id: 'q-bonus-060',
    chapterId: 'ch09',
    text: 'What role does the Waterloo Region play in Canada\'s technology sector?',
    options: [
      'It is primarily a farming region with no technology industry',
      'It is a major technology hub, home to the University of Waterloo, BlackBerry (formerly Research In Motion), and many tech startups — sometimes called "Canada\'s Silicon Valley"',
      'It is known only for automobile manufacturing',
      'It is the location of Canada\'s space agency'
    ],
    correctIndex: 1,
    explanation: 'The Waterloo Region in Ontario is one of Canada\'s most important technology hubs. It is home to the University of Waterloo (renowned for engineering and computer science), BlackBerry (which pioneered the smartphone industry), and a thriving ecosystem of tech startups. It is often referred to as "Canada\'s Silicon Valley."'
  },
  {
    id: 'q-bonus-061',
    chapterId: 'ch09',
    text: 'Who is Canada\'s largest trading partner?',
    options: [
      'China',
      'The United Kingdom',
      'The United States',
      'Japan'
    ],
    correctIndex: 2,
    explanation: 'The United States is by far Canada\'s largest trading partner. Approximately 75% of Canada\'s exports go to the United States, and about 50% of Canada\'s imports come from the US. The two countries share the world\'s largest bilateral trade relationship, governed by agreements like CUSMA (formerly NAFTA).'
  },
  {
    id: 'q-bonus-062',
    chapterId: 'ch09',
    text: 'What is CUSMA (formerly NAFTA)?',
    options: [
      'A Canadian military alliance',
      'The Canada-United States-Mexico Agreement — a free trade agreement between the three North American countries that replaced NAFTA in 2020',
      'A United Nations economic program',
      'A Canadian banking regulation'
    ],
    correctIndex: 1,
    explanation: 'CUSMA (Canada-United States-Mexico Agreement), also known as USMCA, replaced NAFTA (North American Free Trade Agreement) in 2020. It governs trade between Canada, the United States, and Mexico, reducing trade barriers and establishing rules for commerce across North America.'
  },
  {
    id: 'q-bonus-063',
    chapterId: 'ch09',
    text: 'Which countries are among Canada\'s other major trading partners besides the United States?',
    options: [
      'Only Australia and New Zealand',
      'China, the United Kingdom, Japan, and the European Union',
      'Only Mexico and Brazil',
      'Russia and India exclusively'
    ],
    correctIndex: 1,
    explanation: 'While the United States dominates Canadian trade, other major partners include China (Canada\'s second-largest trading partner), the United Kingdom, Japan, Mexico, and the European Union. Canada signed the Comprehensive Economic and Trade Agreement (CETA) with the EU in 2017 to strengthen trade ties.'
  },
  {
    id: 'q-bonus-064',
    chapterId: 'ch09',
    text: 'What is the significance of the St. Lawrence Seaway to Canada\'s economy?',
    options: [
      'It is a scenic tourist route with no economic importance',
      'A system of canals and locks connecting the Great Lakes to the Atlantic Ocean, enabling ocean-going vessels to reach the industrial heartland of North America',
      'A railway line running from Montreal to Toronto',
      'A pipeline carrying oil from Alberta to Quebec'
    ],
    correctIndex: 1,
    explanation: 'The St. Lawrence Seaway is a system of canals, locks, and channels that connects the Great Lakes to the Atlantic Ocean. Opened in 1959, it allows ocean-going ships to travel over 3,700 km inland. It is vital for transporting grain, iron ore, coal, and other goods, making it crucial to the economies of both Canada and the United States.'
  },
  {
    id: 'q-bonus-065',
    chapterId: 'ch09',
    text: 'What are Canada\'s three main types of industries?',
    options: [
      'Only manufacturing and retail',
      'Service industries, manufacturing industries, and natural resources industries (including agriculture, forestry, fishing, mining, and energy)',
      'Only technology and banking',
      'Government, military, and education'
    ],
    correctIndex: 1,
    explanation: 'Canada\'s economy is built on three main types of industries: service industries (the largest sector, including banking, communications, retail, and tourism), manufacturing industries (especially in Ontario and Quebec), and natural resources industries (forestry, fishing, agriculture, mining, and energy). Together they create one of the world\'s most diversified economies.'
  },
  {
    id: 'q-bonus-066',
    chapterId: 'ch09',
    text: 'What is the forestry industry\'s importance to Canada?',
    options: [
      'Forestry is no longer important to Canada\'s economy',
      'Canada has about 10% of the world\'s forests, and the forestry sector produces lumber, pulp, paper, and other wood products that are major exports',
      'Forestry only exists in British Columbia',
      'Canada imports most of its wood products'
    ],
    correctIndex: 1,
    explanation: 'Canada has approximately 10% of the world\'s forests, making forestry a significant industry. The sector produces lumber, pulp, paper, newsprint, and other wood products. British Columbia, Quebec, and Ontario are the largest forestry provinces. Canada is one of the world\'s leading exporters of forest products.'
  },

  // =========================================================================
  // Ch10 — Vancouver film, regional tourism/culture (8 Qs)
  // =========================================================================
  {
    id: 'q-bonus-067',
    chapterId: 'ch10',
    text: 'Why is Vancouver sometimes called "Hollywood North"?',
    options: [
      'Because Hollywood celebrities live there',
      'Because Vancouver is one of North America\'s largest film and television production centres, attracting major studios and productions',
      'Because it has a replica of the Hollywood sign',
      'Because it hosts the Canadian equivalent of the Academy Awards'
    ],
    correctIndex: 1,
    explanation: 'Vancouver is called "Hollywood North" because it is one of the largest film and television production centres in North America, after Los Angeles and New York. Its diverse landscapes, favourable exchange rates, and skilled workforce attract major Hollywood productions. The film industry contributes billions to British Columbia\'s economy.'
  },
  {
    id: 'q-bonus-068',
    chapterId: 'ch10',
    text: 'What makes the Bay of Fundy a notable natural feature?',
    options: [
      'It is Canada\'s deepest lake',
      'It has the highest tides in the world, with water levels rising and falling up to 16 metres',
      'It is an active volcano',
      'It is the warmest body of water in Canada'
    ],
    correctIndex: 1,
    explanation: 'The Bay of Fundy, between New Brunswick and Nova Scotia, is famous for having the highest tides in the world. The water level can rise and fall as much as 16 metres (53 feet) — equivalent to a five-storey building. This extraordinary natural phenomenon attracts tourists from around the world and generates tidal energy.'
  },
  {
    id: 'q-bonus-069',
    chapterId: 'ch10',
    text: 'What is Niagara Falls\' significance to Canada?',
    options: [
      'It is Canada\'s only source of drinking water',
      'It is one of the world\'s most famous waterfalls, a major tourist attraction, and a significant source of hydroelectric power shared between Canada and the United States',
      'It is entirely within Canadian territory',
      'It was created artificially for power generation'
    ],
    correctIndex: 1,
    explanation: 'Niagara Falls is one of the world\'s most famous natural wonders, straddling the border between Ontario (Horseshoe Falls) and New York State (American Falls). It attracts millions of tourists annually and has been a major source of hydroelectric power since the late 1800s. The falls are about 57 metres high.'
  },
  {
    id: 'q-bonus-070',
    chapterId: 'ch10',
    text: 'Which province is known as "Canada\'s Ocean Playground"?',
    options: [
      'Prince Edward Island',
      'Nova Scotia',
      'British Columbia',
      'Newfoundland and Labrador'
    ],
    correctIndex: 1,
    explanation: 'Nova Scotia\'s licence plates bear the motto "Canada\'s Ocean Playground." The province is nearly surrounded by the Atlantic Ocean, with a rich maritime heritage, extensive coastline, and tourism based on its beaches, fishing villages, and seafaring culture. Halifax, its capital, is a major Atlantic port.'
  },
  {
    id: 'q-bonus-071',
    chapterId: 'ch10',
    text: 'What is the significance of the Canadian Rockies?',
    options: [
      'They are a small chain of hills in Ontario',
      'A major mountain range in Western Canada known for spectacular scenery, national parks like Banff and Jasper, and tourism that contributes significantly to Alberta and British Columbia\'s economies',
      'They are located exclusively in British Columbia',
      'They were formed by volcanic activity'
    ],
    correctIndex: 1,
    explanation: 'The Canadian Rockies are a major mountain range extending through British Columbia and Alberta. They include world-famous national parks like Banff (Canada\'s first national park, est. 1885) and Jasper. The Rockies are a UNESCO World Heritage Site and a major tourism destination, attracting millions of visitors for skiing, hiking, and wildlife viewing.'
  },
  {
    id: 'q-bonus-072',
    chapterId: 'ch10',
    text: 'What is the National Capital Region?',
    options: [
      'The entire province of Ontario',
      'The area around Ottawa (Ontario) and Gatineau (Quebec) that serves as Canada\'s capital region, containing Parliament and many national institutions',
      'Only the city of Ottawa',
      'The area around Toronto where most government offices are located'
    ],
    correctIndex: 1,
    explanation: 'The National Capital Region includes the city of Ottawa in Ontario and the city of Gatineau in Quebec. It is the political heart of Canada, home to Parliament Hill, the Supreme Court, national museums, the Governor General\'s residence (Rideau Hall), and many federal government offices. It reflects Canada\'s bilingual character by straddling both English and French-speaking provinces.'
  },
  {
    id: 'q-bonus-073',
    chapterId: 'ch10',
    text: 'What is unique about Prince Edward Island (PEI)?',
    options: [
      'It is Canada\'s largest province',
      'It is Canada\'s smallest province, known for red soil, potato farming, the Confederation Bridge, and as the birthplace of Confederation',
      'It is an Arctic territory',
      'It is the most populated province in Canada'
    ],
    correctIndex: 1,
    explanation: 'Prince Edward Island is Canada\'s smallest province in both area and population. It is known for its distinctive red soil, potato farming (producing about 25% of Canada\'s potatoes), beautiful beaches, and as the "Birthplace of Confederation" — the 1864 Charlottetown Conference that led to Confederation was held there. It is connected to New Brunswick by the Confederation Bridge.'
  },
  {
    id: 'q-bonus-074',
    chapterId: 'ch10',
    text: 'What is the significance of Nunavut?',
    options: [
      'It is Canada\'s smallest territory',
      'Created in 1999, it is Canada\'s newest and largest territory, with a majority Inuit population and a government that operates through consensus',
      'It is a province, not a territory',
      'It was created in 1867 at Confederation'
    ],
    correctIndex: 1,
    explanation: 'Nunavut ("Our Land" in Inuktitut) was created on April 1, 1999, carved from the eastern part of the Northwest Territories. It is Canada\'s newest and largest territory, covering about 20% of Canada\'s land mass. It has a majority Inuit population, and its government operates through consensus rather than party politics.'
  },

  // =========================================================================
  // Additional gap-fillers to reach 80 (6 more — spread across weak chapters)
  // =========================================================================
  {
    id: 'q-bonus-075',
    chapterId: 'ch03',
    text: 'Who was Count Frontenac?',
    options: [
      'The first French explorer to reach Canada',
      'A famous Governor of New France who built forts and expanded French influence, known for his defiant refusal to surrender Quebec to the English in 1690',
      'The architect of the Parliament Buildings',
      'The first Prime Minister of Canada'
    ],
    correctIndex: 1,
    explanation: 'Count Frontenac (Louis de Buade) was Governor of New France twice (1672-1682 and 1689-1698). He is famous for building Fort Frontenac, expanding the fur trade, and his defiant response when the English demanded Quebec\'s surrender in 1690: "I have no reply to make to your general other than from the mouths of my cannon and muskets."'
  },
  {
    id: 'q-bonus-076',
    chapterId: 'ch04',
    text: 'What was the Official Languages Act of 1969?',
    options: [
      'A law requiring all Canadians to speak both English and French',
      'A federal law that established English and French as Canada\'s two official languages with equal status in all federal government institutions',
      'A law making French the only official language of Quebec',
      'A law banning other languages in schools'
    ],
    correctIndex: 1,
    explanation: 'The Official Languages Act of 1969, introduced by Prime Minister Pierre Elliott Trudeau, established English and French as the two official languages of Canada with equal status in all federal government institutions. Canadians have the right to receive federal services in either official language.'
  },
  {
    id: 'q-bonus-077',
    chapterId: 'ch02',
    text: 'What is the Canadian Multiculturalism Act?',
    options: [
      'A law that requires immigrants to abandon their cultural heritage',
      'A 1988 federal law that recognizes and promotes the understanding that multiculturalism reflects the cultural and racial diversity of Canadian society',
      'A law that established English and French as official languages',
      'A provincial law that applies only in Ontario'
    ],
    correctIndex: 1,
    explanation: 'The Canadian Multiculturalism Act of 1988 recognizes and promotes the understanding that multiculturalism reflects the cultural and racial diversity of Canadian society. Canada was the first country in the world to adopt an official multiculturalism policy (in 1971) and enshrine it in law. It affirms the right of all Canadians to preserve and share their cultural heritage.'
  },
  {
    id: 'q-bonus-078',
    chapterId: 'ch05',
    text: 'How many provinces and territories make up Canada?',
    options: [
      '10 provinces and 2 territories',
      '10 provinces and 3 territories',
      '12 provinces and 1 territory',
      '13 provinces and no territories'
    ],
    correctIndex: 1,
    explanation: 'Canada is made up of 10 provinces and 3 territories. The provinces are British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec, New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland and Labrador. The three territories are Yukon, Northwest Territories, and Nunavut.'
  },
  {
    id: 'q-bonus-079',
    chapterId: 'ch09',
    text: 'What is the significance of the Atlantic fishery to Canada?',
    options: [
      'Fishing is no longer practised on the Atlantic coast',
      'The Atlantic fishery was historically one of the world\'s richest, centred on cod, and remains important for lobster, crab, shrimp, and other species despite the 1992 cod moratorium',
      'Atlantic fishing is only recreational',
      'The fishery only operates in Newfoundland'
    ],
    correctIndex: 1,
    explanation: 'The Atlantic fishery was historically one of the richest in the world, drawing European fishermen to the Grand Banks for cod since the 1500s. After overfishing led to the collapse of cod stocks and a moratorium in 1992, the industry shifted toward shellfish (lobster, crab, shrimp). The fishery remains vital to the economy of Atlantic Canada.'
  },
  {
    id: 'q-bonus-080',
    chapterId: 'ch10',
    text: 'What is the Calgary Stampede?',
    options: [
      'A hockey tournament held in Calgary',
      'An annual rodeo, exhibition, and festival in Calgary, Alberta — known as "The Greatest Outdoor Show on Earth," celebrating Western heritage and culture',
      'A political convention held every summer',
      'A music festival in the Canadian Rockies'
    ],
    correctIndex: 1,
    explanation: 'The Calgary Stampede is an annual rodeo, exhibition, and festival held in Calgary, Alberta, every July. Known as "The Greatest Outdoor Show on Earth," it features rodeo competitions, chuckwagon races, agricultural exhibitions, and concerts. It celebrates Western Canadian and cowboy culture and attracts over a million visitors each year.'
  },
];
