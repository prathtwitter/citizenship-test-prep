import type { Chapter } from '../../types';

const ch11Timeline: Chapter = {
  id: 'ch11',
  number: 11,
  title: 'Key Dates Timeline',
  icon: '📅',
  estimatedMinutes: 15,
  sections: [
    // ── Pre-Contact & Early Exploration ─────────────────────────────────
    {
      id: 'ch11-s01',
      title: 'Pre-Contact & Early Exploration (1000–1600s)',
      content:
        '• ~1000 — Norse Vikings briefly settle at L\'Anse aux Meadows, Newfoundland — the first known European contact with North America\n\n• 1215 — Magna Carta signed in England — establishes the rule of law and individual rights that later shape Canadian law\n\n• 1497 — John Cabot reaches the Atlantic coast and claims the land for England\n\n• 1534 — Jacques Cartier explores the St. Lawrence River, claims the Gaspé Peninsula for France, and first hears the word "kanata" (village)\n\n• 1604 — First French settlement established at Île Ste-Croix (later moved to Port-Royal, in present-day Nova Scotia)\n\n• 1608 — Samuel de Champlain founds Quebec City — the first permanent French settlement and the beginning of New France',
      keyFacts: [
        { id: 'ch11-f01', type: 'date', text: 'Norse (Viking) settlement at L\'Anse aux Meadows — first European contact with North America.', highlight: '~1000' },
        { id: 'ch11-f02', type: 'date', text: 'Magna Carta signed — foundation of rule of law in Canadian legal tradition.', highlight: '1215' },
        { id: 'ch11-f03', type: 'date', text: 'John Cabot reaches the Atlantic coast, claims land for England.', highlight: '1497' },
        { id: 'ch11-f04', type: 'date', text: 'Jacques Cartier explores the St. Lawrence, claims Gaspé for France.', highlight: '1534' },
        { id: 'ch11-f05', type: 'date', text: 'Champlain founds Quebec City — "Father of New France."', highlight: '1608' },
      ],
    },

    // ── New France & Colonial Era ───────────────────────────────────────
    {
      id: 'ch11-s02',
      title: 'New France & the Colonial Era (1600s–1700s)',
      content:
        '• 1663–1673 — Filles du Roi (King\'s Daughters) — ~800 women sponsored by Louis XIV to settle in New France\n\n• 1665 — Jean Talon appointed first Intendant of New France; conducts first census in 1666\n\n• 1670 — Hudson\'s Bay Company founded by royal charter of King Charles II — controls the fur trade across Rupert\'s Land\n\n• 1690 — Count Frontenac defends Quebec against the English: "I have no reply… other than from the mouths of my cannon"\n\n• 1701 — Great Peace of Montreal — peace treaty between New France and 40 Indigenous nations\n\n• 1745 — British conquer Fortress Louisbourg in Nova Scotia\n\n• 1755 — Great Upheaval — deportation of the Acadians by the British from the Maritime colonies\n\n• 1759 — Battle of the Plains of Abraham — British under Wolfe defeat French under Montcalm at Quebec City; both generals killed\n\n• 1763 — Treaty of Paris — France cedes New France to Britain; Royal Proclamation issued, recognizing Aboriginal land title\n\n• 1774 — Quebec Act — allows Catholics to practise their faith and preserves French civil law under British rule',
      keyFacts: [
        { id: 'ch11-f06', type: 'date', text: 'Hudson\'s Bay Company founded — controls fur trade in Rupert\'s Land.', highlight: '1670' },
        { id: 'ch11-f07', type: 'date', text: 'Count Frontenac defends Quebec against the English.', highlight: '1690' },
        { id: 'ch11-f08', type: 'date', text: 'Great Peace of Montreal — treaty between France and 40 Indigenous nations.', highlight: '1701' },
        { id: 'ch11-f09', type: 'date', text: 'Great Upheaval — deportation of the Acadians.', highlight: '1755' },
        { id: 'ch11-f10', type: 'date', text: 'Battle of the Plains of Abraham — British defeat French, end of New France.', highlight: '1759' },
        { id: 'ch11-f11', type: 'date', text: 'Treaty of Paris / Royal Proclamation — France cedes New France; Aboriginal land title recognized.', highlight: '1763' },
        { id: 'ch11-f12', type: 'date', text: 'Quebec Act — religious freedom for Catholics, French civil law preserved.', highlight: '1774' },
      ],
    },

    // ── Road to Confederation ──────────────────────────────────────────
    {
      id: 'ch11-s03',
      title: 'Road to Confederation (1776–1867)',
      content:
        '• 1776–1783 — American Revolution — thousands of Loyalists flee to British North America\n\n• 1791 — Constitutional Act divides Quebec into Upper Canada (Ontario) and Lower Canada (Quebec)\n\n• 1793 — Upper Canada under Lt. Governor John Graves Simcoe passes legislation to limit and eventually end slavery — first in the British Empire\n\n• 1812–1814 — War of 1812 — United States invades British North America; Canadians, British, and Indigenous allies defend the border\n\n• 1813 — Battle of the Thames — Shawnee Chief Tecumseh killed defending Canada\n\n• 1832 — First woman to vote in Lower Canada (women later lose this right until suffrage movement)\n\n• 1833 — Slavery abolished throughout the British Empire\n\n• 1837–1838 — Rebellions in Upper and Lower Canada demanding responsible government\n\n• 1839 — Lord Durham\'s Report recommends responsible government and union of the Canadas\n\n• 1840 — Act of Union merges Upper and Lower Canada into the Province of Canada\n\n• 1848–1849 — Responsible government achieved in Nova Scotia (1848) and Province of Canada (1849)\n\n• 1851 — Three Penny Beaver stamp — Canada\'s first postage stamp\n\n• 1857 — Queen Victoria chooses Ottawa as the capital of the Province of Canada\n\n• 1864 — Charlottetown Conference — "Birthplace of Confederation"',
      keyFacts: [
        { id: 'ch11-f13', type: 'date', text: 'Constitutional Act — divides Quebec into Upper Canada and Lower Canada.', highlight: '1791' },
        { id: 'ch11-f14', type: 'date', text: 'Upper Canada passes anti-slavery legislation — first in British Empire.', highlight: '1793' },
        { id: 'ch11-f15', type: 'date', text: 'War of 1812 — defence of British North America against U.S. invasion.', highlight: '1812–1814' },
        { id: 'ch11-f16', type: 'date', text: 'Slavery abolished throughout the British Empire.', highlight: '1833' },
        { id: 'ch11-f17', type: 'date', text: 'Rebellions in Upper and Lower Canada — demand for responsible government.', highlight: '1837–1838' },
        { id: 'ch11-f18', type: 'date', text: 'Act of Union merges Upper and Lower Canada.', highlight: '1840' },
        { id: 'ch11-f19', type: 'date', text: 'Responsible government achieved in Nova Scotia and Province of Canada.', highlight: '1848–1849' },
        { id: 'ch11-f20', type: 'date', text: 'Charlottetown Conference — "Birthplace of Confederation."', highlight: '1864' },
      ],
    },

    // ── Confederation & Expansion ──────────────────────────────────────
    {
      id: 'ch11-s04',
      title: 'Confederation & National Expansion (1867–1914)',
      content:
        '• 1867, July 1 — Confederation: British North America Act (now Constitution Act, 1867) unites Ontario, Quebec, Nova Scotia, and New Brunswick as the Dominion of Canada. Sir John A. Macdonald becomes first Prime Minister\n\n• 1868 — Maple leaf first appears on the coats of arms of Ontario and Quebec\n\n• 1869–1870 — Red River Resistance led by Louis Riel\n\n• 1870 — Manitoba joins Confederation (5th province)\n\n• 1871 — British Columbia joins Confederation (6th province), promised a transcontinental railway\n\n• 1871–1921 — Numbered Treaties (Treaties 1–11) signed between the Crown and First Nations across western and northern Canada\n\n• 1873 — Prince Edward Island joins Confederation (7th province); North West Mounted Police (NWMP) established\n\n• 1874 — Secret ballot introduced in Canadian elections\n\n• 1880 — "O Canada" first performed in French on June 24 (Saint-Jean-Baptiste Day)\n\n• 1880 — Transfer of Arctic Islands from Britain to Canada\n\n• 1885 — Canadian Pacific Railway completed (last spike at Craigellachie, BC); Northwest Rebellion; Louis Riel executed\n\n• 1896–1914 — Immigration boom — settlers from around the world pour into the Prairies\n\n• 1898 — Yukon Territory created during the Klondike Gold Rush\n\n• 1905 — Alberta and Saskatchewan become provinces (8th and 9th)',
      keyFacts: [
        { id: 'ch11-f21', type: 'date', text: 'Confederation — four provinces unite as the Dominion of Canada.', highlight: '1867, July 1' },
        { id: 'ch11-f22', type: 'date', text: 'Manitoba joins Confederation after Red River Resistance.', highlight: '1870' },
        { id: 'ch11-f23', type: 'date', text: 'British Columbia joins Confederation.', highlight: '1871' },
        { id: 'ch11-f24', type: 'date', text: 'Prince Edward Island joins Confederation; NWMP (later RCMP) founded.', highlight: '1873' },
        { id: 'ch11-f25', type: 'date', text: 'CPR completed — transcontinental railway links east to west; Northwest Rebellion.', highlight: '1885' },
        { id: 'ch11-f26', type: 'date', text: 'Yukon Territory created during Klondike Gold Rush.', highlight: '1898' },
        { id: 'ch11-f27', type: 'date', text: 'Alberta and Saskatchewan become provinces.', highlight: '1905' },
      ],
    },

    // ── World War I & the Interwar Period ──────────────────────────────
    {
      id: 'ch11-s05',
      title: 'World War I & the Interwar Period (1914–1939)',
      content:
        '• 1914–1918 — World War I — over 600,000 Canadians serve; more than 60,000 killed\n\n• 1915 — Second Battle of Ypres — first large-scale chemical gas attack; John McCrae writes "In Flanders Fields"\n\n• 1916 — Manitoba becomes first province to grant women the right to vote in provincial elections\n\n• 1917, April — Battle of Vimy Ridge — all four Canadian divisions fight together for the first time; defining moment of nationhood\n\n• 1917 — Women who are close relatives of soldiers gain federal voting rights (Military Voters Act / Wartime Elections Act)\n\n• 1918, November 11 — Armistice ending WWI (now Remembrance Day)\n\n• 1918 — All women over 21 granted federal voting rights\n\n• 1919 — Winnipeg General Strike — landmark labour dispute\n\n• 1920 — Universal suffrage achieved — all citizens 21+ can vote federally\n\n• 1921 — Agnes Macphail becomes first woman elected to the House of Commons\n\n• 1921 — Bluenose launched — legendary racing schooner from Nova Scotia (appears on the dime)\n\n• 1921 — Frederick Banting and Charles Best discover insulin in Toronto\n\n• 1921 — King George V proclaims red and white as Canada\'s official colours; maple leaf incorporated into Royal Coat of Arms\n\n• 1923 — Sir Frederick Banting receives the Nobel Prize in Medicine (for insulin)\n\n• 1929 — "Persons" case: Privy Council rules women are "persons" eligible for the Senate\n\n• 1929–1939 — Great Depression — widespread unemployment, poverty, Prairie drought\n\n• 1931 — Statute of Westminster — grants Canada full legislative independence from Britain',
      keyFacts: [
        { id: 'ch11-f28', type: 'date', text: 'World War I — 600,000+ Canadians serve; 60,000+ killed.', highlight: '1914–1918' },
        { id: 'ch11-f29', type: 'date', text: 'Battle of Vimy Ridge — defining moment of Canadian nationhood.', highlight: '1917, April' },
        { id: 'ch11-f30', type: 'date', text: 'Manitoba grants women provincial voting rights — first province.', highlight: '1916' },
        { id: 'ch11-f31', type: 'date', text: 'Armistice Day — now Remembrance Day (November 11).', highlight: '1918' },
        { id: 'ch11-f32', type: 'date', text: 'Agnes Macphail — first woman elected to the House of Commons.', highlight: '1921' },
        { id: 'ch11-f33', type: 'date', text: '"Persons" case — women ruled eligible for the Senate.', highlight: '1929' },
        { id: 'ch11-f34', type: 'date', text: 'Statute of Westminster — Canada gains full legislative independence.', highlight: '1931' },
      ],
    },

    // ── World War II & Post-War ────────────────────────────────────────
    {
      id: 'ch11-s06',
      title: 'World War II & the Post-War Era (1939–1960s)',
      content:
        '• 1939–1945 — World War II — over 1 million Canadians serve; more than 44,000 killed\n\n• 1942 — Dieppe Raid — costly Allied assault on German-occupied France; 907 Canadians killed\n\n• 1944, June 6 — D-Day: Canadians storm Juno Beach at Normandy\n\n• 1944–1945 — Canadians liberate the Netherlands\n\n• 1947 — Canadian Citizenship Act — creates "Canadian citizen" as a legal status for the first time (previously British subjects)\n\n• 1949 — Canada becomes a founding member of NATO (North Atlantic Treaty Organization)\n\n• 1949 — Newfoundland and Labrador joins Confederation (10th and final province)\n\n• 1950–1953 — Korean War — 26,000+ Canadians serve under UN command; Battle of Kapyong (1951)\n\n• 1956 — Suez Crisis — Lester B. Pearson proposes the first UN peacekeeping force\n\n• 1957 — Lester B. Pearson wins the Nobel Peace Prize for his peacekeeping innovation\n\n• 1958 — NORAD (North American Aerospace Defence Command) established with the United States\n\n• 1960 — Canadian Bill of Rights introduced by PM John Diefenbaker\n\n• 1960s — Quiet Revolution in Quebec — rapid modernization, secularization, rise of French-Canadian nationalism',
      keyFacts: [
        { id: 'ch11-f35', type: 'date', text: 'World War II — 1 million+ Canadians serve; 44,000+ killed.', highlight: '1939–1945' },
        { id: 'ch11-f36', type: 'date', text: 'D-Day — Canadians storm Juno Beach at Normandy.', highlight: '1944, June 6' },
        { id: 'ch11-f37', type: 'date', text: 'Canadian Citizenship Act — "Canadian citizen" created for the first time.', highlight: '1947' },
        { id: 'ch11-f38', type: 'date', text: 'NATO founded — Canada is a founding member; Newfoundland joins Confederation.', highlight: '1949' },
        { id: 'ch11-f39', type: 'date', text: 'Korean War — 26,000+ Canadians serve; Battle of Kapyong 1951.', highlight: '1950–1953' },
        { id: 'ch11-f40', type: 'date', text: 'Lester B. Pearson wins Nobel Peace Prize for UN peacekeeping.', highlight: '1957' },
      ],
    },

    // ── Modern Canada ──────────────────────────────────────────────────
    {
      id: 'ch11-s07',
      title: 'Modern Canada (1960s–Present)',
      content:
        '• 1963–1968 — Lester B. Pearson serves as Prime Minister — introduces new flag, medicare, and Official Languages Act\n\n• 1965, February 15 — New red-and-white maple leaf flag adopted as Canada\'s national flag\n\n• 1967 — Order of Canada created; Immigration Act introduces points-based system; Centennial celebrations\n\n• 1969 — Official Languages Act — English and French become equal official languages in federal institutions\n\n• 1970 — October Crisis — FLQ kidnappings in Quebec; War Measures Act invoked\n\n• 1971 — Canada becomes the first country to adopt an official multiculturalism policy\n\n• 1975 — Beaver officially designated as a national emblem of Canada\n\n• 1980 — Quebec referendum on sovereignty — "No" side wins\n\n• 1980, July 1 — "O Canada" officially adopted as Canada\'s national anthem\n\n• 1980 — Terry Fox begins the Marathon of Hope\n\n• 1982, April 17 — Constitution Act, 1982 proclaimed — patriation of the Constitution; Canadian Charter of Rights and Freedoms enacted\n\n• 1988 — Canadian Multiculturalism Act passed into law\n\n• 1993 — Canadian Victoria Cross created\n\n• 1994 — NAFTA (North American Free Trade Agreement) takes effect; National Sports of Canada Act declares lacrosse (summer) and ice hockey (winter) as official sports\n\n• 1995 — Second Quebec referendum — "No" wins by razor-thin margin (50.58% to 49.42%)\n\n• 1999, April 1 — Nunavut created — Canada\'s newest and largest territory, with a majority Inuit population\n\n• 2008 — Government of Canada formally apologizes for the residential school system\n\n• 2020 — CUSMA (Canada-United States-Mexico Agreement) replaces NAFTA',
      keyFacts: [
        { id: 'ch11-f41', type: 'date', text: 'Canada\'s new maple leaf flag adopted.', highlight: '1965, February 15' },
        { id: 'ch11-f42', type: 'date', text: 'Official Languages Act — English and French made equal in federal institutions.', highlight: '1969' },
        { id: 'ch11-f43', type: 'date', text: 'Canada adopts official multiculturalism policy — first country in the world.', highlight: '1971' },
        { id: 'ch11-f44', type: 'date', text: '"O Canada" officially adopted as national anthem.', highlight: '1980, July 1' },
        { id: 'ch11-f45', type: 'date', text: 'Constitution patriated; Canadian Charter of Rights and Freedoms enacted.', highlight: '1982, April 17' },
        { id: 'ch11-f46', type: 'date', text: 'Canadian Multiculturalism Act passed into law.', highlight: '1988' },
        { id: 'ch11-f47', type: 'date', text: 'Nunavut created — Canada\'s newest and largest territory.', highlight: '1999, April 1' },
      ],
    },
  ],
};

export default ch11Timeline;
