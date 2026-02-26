import type { Chapter } from '../../types';

const ch03History: Chapter = {
  id: 'ch03',
  number: 3,
  title: "Canada's History",
  icon: '\uD83C\uDFDB\uFE0F',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'ch03-s01',
      title: 'Aboriginal Peoples Before European Contact',
      content:
        'Aboriginal peoples lived in what is now Canada for thousands of years before Europeans arrived. They had diverse cultures, languages, and ways of life. Some were hunter-gatherers, others were farmers. The Huron-Wendat of the Great Lakes region farmed corn, beans, and squash. The peoples of the West Coast, such as the Haida and Salish, were expert fishers and built large cedar canoes and totem poles. The Cree and Dene of the Northwest lived by hunting caribou and moose. Aboriginal peoples had complex trade networks, governance systems, and spiritual traditions.',
      keyFacts: [
        {
          id: 'ch03-f01',
          type: 'definition',
          text: 'Aboriginal peoples lived in Canada for thousands of years before Europeans arrived, with diverse cultures and languages.',
          highlight: 'thousands of years before Europeans',
        },
        {
          id: 'ch03-f02',
          type: 'definition',
          text: 'The Huron-Wendat of the Great Lakes were farmers who grew corn, beans, and squash (the "three sisters").',
          highlight: 'Huron-Wendat, Great Lakes, farmers',
        },
        {
          id: 'ch03-f03',
          type: 'definition',
          text: 'West Coast peoples like the Haida were expert fishers and carvers who built large cedar canoes and totem poles.',
          highlight: 'Haida, West Coast, totem poles',
        },
        {
          id: 'ch03-f04',
          type: 'definition',
          text: 'The Cree and Dene of the Northwest were nomadic hunters who followed caribou and moose herds.',
          highlight: 'Cree, Dene, hunters',
        },
      ],
    },
    {
      id: 'ch03-s02',
      title: 'The Explorers',
      content:
        'The first Europeans to reach Canada were the Norse (Vikings), who briefly settled in Newfoundland around 1000 AD at a place called L\'Anse aux Meadows. In 1497, John Cabot, an Italian navigator sailing under the English flag, reached the Atlantic coast and claimed the land for England. In 1534, Jacques Cartier made the first of three voyages to Canada, claiming the land for France. He sailed into the St. Lawrence River and is credited with giving Canada its name, derived from the Iroquoian word "kanata" meaning village. In 1608, Samuel de Champlain founded Quebec City, establishing the first permanent French settlement in Canada. Champlain is known as the "Father of New France."',
      keyFacts: [
        {
          id: 'ch03-f05',
          type: 'date',
          text: 'The Norse (Vikings) briefly settled in Newfoundland around 1000 AD at L\'Anse aux Meadows, the earliest known European settlement in Canada.',
          highlight: 'Norse, 1000 AD, L\'Anse aux Meadows',
        },
        {
          id: 'ch03-f06',
          type: 'person',
          text: 'John Cabot, an Italian sailing for England, reached the Atlantic coast in 1497, claiming the land for the English Crown.',
          highlight: 'John Cabot, 1497, England',
        },
        {
          id: 'ch03-f07',
          type: 'person',
          text: 'Jacques Cartier claimed the land for France in 1534, sailing into the St. Lawrence. The name "Canada" comes from the Iroquoian word "kanata" (village).',
          highlight: 'Jacques Cartier, 1534, kanata means village',
        },
        {
          id: 'ch03-f08',
          type: 'person',
          text: 'Samuel de Champlain founded Quebec City in 1608, establishing the first permanent French settlement. He is called the "Father of New France."',
          highlight: 'Champlain, 1608, Quebec City, Father of New France',
        },
      ],
    },
    {
      id: 'ch03-s03',
      title: 'Royal New France',
      content:
        'New France was governed as a royal colony of France. The economy was based on the fur trade, especially beaver pelts, which were highly prized in Europe for making felt hats. French settlers and Aboriginal peoples developed trading partnerships and military alliances. The seigneurial system organized land ownership: the King granted large tracts of land (seigneuries) to landlords (seigneurs), who in turn rented farmland to tenants (habitants). The Roman Catholic Church played a central role in colonial life, running schools, hospitals, and charitable organizations. By the early 1700s, New France stretched from Hudson Bay to the Gulf of Mexico.',
      keyFacts: [
        {
          id: 'ch03-f09',
          type: 'definition',
          text: 'The economy of New France was built on the fur trade, especially beaver pelts prized in Europe for felt hats.',
          highlight: 'fur trade, beaver pelts',
        },
        {
          id: 'ch03-f10',
          type: 'definition',
          text: 'The seigneurial system: the King granted seigneuries (large tracts of land) to seigneurs (lords) who rented farmland to habitants (tenants).',
          highlight: 'seigneurial system, seigneurs, habitants',
        },
        {
          id: 'ch03-f11',
          type: 'definition',
          text: 'The Roman Catholic Church ran schools, hospitals, and charities in New France and was central to colonial life.',
          highlight: 'Catholic Church, schools, hospitals',
        },
        {
          id: 'ch03-f12',
          type: 'definition',
          text: 'At its height, New France stretched from Hudson Bay in the north to the Gulf of Mexico in the south.',
          highlight: 'Hudson Bay to Gulf of Mexico',
        },
      ],
    },
    {
      id: 'ch03-s04',
      title: 'The Struggle for a Continent',
      content:
        'Britain and France fought for control of North America throughout the 1700s. The decisive battle was the Battle of the Plains of Abraham in 1759, near Quebec City. British General James Wolfe defeated French General the Marquis de Montcalm. Both generals were killed in the battle. In 1763, France ceded New France to Britain under the Treaty of Paris, ending French colonial rule in mainland North America. The British acquired a colony with a large French-speaking, Catholic population, which posed governance challenges.',
      keyFacts: [
        {
          id: 'ch03-f13',
          type: 'event',
          text: 'The Battle of the Plains of Abraham (1759) near Quebec City was the decisive battle. Britain defeated France for control of Canada.',
          highlight: 'Plains of Abraham, 1759',
        },
        {
          id: 'ch03-f14',
          type: 'person',
          text: 'British General James Wolfe and French General the Marquis de Montcalm both died in the Battle of the Plains of Abraham.',
          highlight: 'Wolfe and Montcalm, both killed',
        },
        {
          id: 'ch03-f15',
          type: 'date',
          text: 'Under the Treaty of Paris (1763), France ceded New France to Britain, ending French colonial rule in mainland North America.',
          highlight: 'Treaty of Paris, 1763',
        },
      ],
    },
    {
      id: 'ch03-s05',
      title: 'Quebec Act and Constitutional Act',
      content:
        'The Quebec Act of 1774 was a key piece of legislation that allowed the French-speaking Catholic majority to practice their faith and use French civil law. It also restored French civil law for private matters while keeping British criminal law. The Constitutional Act of 1791 divided Quebec into Upper Canada (mainly English-speaking, modern-day Ontario) and Lower Canada (mainly French-speaking, modern-day Quebec), each with its own elected legislative assembly. This was an early move toward democratic self-governance in Canada.',
      keyFacts: [
        {
          id: 'ch03-f16',
          type: 'law',
          text: 'The Quebec Act of 1774 allowed French Catholics to practise their faith and use French civil law under British rule.',
          highlight: 'Quebec Act, 1774',
        },
        {
          id: 'ch03-f17',
          type: 'law',
          text: 'The Constitutional Act of 1791 divided Quebec into Upper Canada (Ontario, English) and Lower Canada (Quebec, French), each with an elected assembly.',
          highlight: 'Constitutional Act, 1791, Upper and Lower Canada',
        },
        {
          id: 'ch03-f18',
          type: 'definition',
          text: 'Upper Canada is modern-day Ontario (English-speaking). Lower Canada is modern-day Quebec (French-speaking).',
          highlight: 'Upper Canada = Ontario, Lower Canada = Quebec',
        },
      ],
    },
    {
      id: 'ch03-s06',
      title: 'United Empire Loyalists',
      content:
        'During and after the American Revolution (1775\u20131783), about 40,000 Loyalists \u2014 people loyal to the British Crown \u2014 fled the United States and settled in Canada. They settled in Nova Scotia, New Brunswick, and Quebec (especially the Eastern Townships and what became Upper Canada). The Loyalists included English, Scottish, Irish, Dutch, German, and Indigenous peoples, as well as about 3,000 Black Loyalists who had been promised freedom by the British. The Loyalist migration was one of the founding events of English-speaking Canada.',
      keyFacts: [
        {
          id: 'ch03-f19',
          type: 'event',
          text: 'About 40,000 United Empire Loyalists fled the American Revolution (1780s) and settled in Nova Scotia, New Brunswick, and Quebec.',
          highlight: '40,000 Loyalists, fled American Revolution',
        },
        {
          id: 'ch03-f20',
          type: 'definition',
          text: 'Loyalists included English, Scottish, Irish, Dutch, German, and Indigenous peoples, plus about 3,000 Black Loyalists.',
          highlight: '3,000 Black Loyalists',
        },
        {
          id: 'ch03-f21',
          type: 'event',
          text: 'The Loyalist migration was a founding event of English-speaking Canada, shaping the identity of Upper Canada.',
          highlight: 'founding event of English-speaking Canada',
        },
      ],
    },
    {
      id: 'ch03-s07',
      title: 'Abolition of Slavery',
      content:
        'Upper Canada, under Lieutenant Governor John Graves Simcoe, passed the first anti-slavery legislation in the British Empire in 1793, making it the first British colony to move toward abolishing slavery. The Act Against Slavery prohibited the importation of new slaves and freed children of slaves at age 25. Slavery was abolished throughout the British Empire in 1833. Thousands of slaves escaped from the United States via the Underground Railroad to freedom in Canada, particularly to Ontario and Nova Scotia.',
      keyFacts: [
        {
          id: 'ch03-f22',
          type: 'date',
          text: 'Upper Canada passed anti-slavery legislation in 1793, the first such law in the British Empire, under Lieutenant Governor John Graves Simcoe.',
          highlight: '1793, first in British Empire, Simcoe',
        },
        {
          id: 'ch03-f23',
          type: 'date',
          text: 'Slavery was abolished throughout the entire British Empire in 1833.',
          highlight: 'abolished throughout British Empire, 1833',
        },
        {
          id: 'ch03-f24',
          type: 'event',
          text: 'Thousands of slaves escaped from the United States via the Underground Railroad to freedom in Canada.',
          highlight: 'Underground Railroad',
        },
      ],
    },
    {
      id: 'ch03-s08',
      title: 'The War of 1812',
      content:
        'The War of 1812 was fought between the United States and British North America (Canada) from 1812 to 1814. American forces invaded Canada but were repelled by British soldiers, Canadian militia, and Indigenous allies. Major General Sir Isaac Brock was a British military hero who died leading a charge at the Battle of Queenston Heights in October 1812. Tecumseh, a Shawnee chief, was a key Indigenous ally of the British who died in the Battle of the Thames in 1813. Laura Secord warned the British of an American attack, contributing to the British victory at the Battle of Beaver Dams in 1813. The war\'s outcome confirmed Canada would remain separate from the United States.',
      keyFacts: [
        {
          id: 'ch03-f25',
          type: 'date',
          text: 'The War of 1812 (1812\u20131814) was fought between the United States and British North America. American invasions were repelled.',
          highlight: 'War of 1812, 1812\u20131814',
        },
        {
          id: 'ch03-f26',
          type: 'person',
          text: 'Sir Isaac Brock was a British hero who died leading a charge at the Battle of Queenston Heights (October 1812).',
          highlight: 'Sir Isaac Brock, Queenston Heights',
        },
        {
          id: 'ch03-f27',
          type: 'person',
          text: 'Tecumseh, a Shawnee chief, was a key Indigenous ally of the British. He died at the Battle of the Thames in 1813.',
          highlight: 'Tecumseh, Shawnee, Battle of the Thames',
        },
        {
          id: 'ch03-f28',
          type: 'person',
          text: 'Laura Secord warned the British of an American surprise attack, contributing to the victory at the Battle of Beaver Dams (1813).',
          highlight: 'Laura Secord, Beaver Dams',
        },
        {
          id: 'ch03-f29',
          type: 'event',
          text: 'The outcome of the War of 1812 confirmed that Canada would remain separate from the United States.',
          highlight: 'Canada remains separate from the US',
        },
      ],
    },
    {
      id: 'ch03-s09',
      title: 'Rebellions and Responsible Government',
      content:
        'In 1837\u20131838, rebellions broke out in both Upper and Lower Canada. Reformers demanded more democratic government and an end to colonial rule by small elites. In Lower Canada, Louis-Joseph Papineau led the Patriotes. In Upper Canada, William Lyon Mackenzie led the reformers. Both rebellions were put down, but they led to important changes. Lord Durham was sent from Britain to investigate. His 1839 report (Durham\'s Report) recommended uniting Upper and Lower Canada and granting responsible government. By 1848\u20131849, Nova Scotia and the Province of Canada achieved responsible government \u2014 meaning the government must answer to elected representatives, not the British governor.',
      keyFacts: [
        {
          id: 'ch03-f30',
          type: 'event',
          text: 'Rebellions broke out in Upper and Lower Canada in 1837\u20131838. Reformers demanded democratic self-governance.',
          highlight: 'Rebellions of 1837\u20131838',
        },
        {
          id: 'ch03-f31',
          type: 'person',
          text: 'Louis-Joseph Papineau led the Patriotes in the Lower Canada rebellion. William Lyon Mackenzie led the Upper Canada rebellion.',
          highlight: 'Papineau (Lower), Mackenzie (Upper)',
        },
        {
          id: 'ch03-f32',
          type: 'person',
          text: 'Lord Durham\'s Report (1839) recommended uniting the Canadas and granting responsible government.',
          highlight: 'Lord Durham, 1839',
        },
        {
          id: 'ch03-f33',
          type: 'date',
          text: 'Responsible government was achieved in 1848\u20131849 in Nova Scotia and the Province of Canada, meaning the executive must answer to the elected assembly.',
          highlight: 'responsible government, 1848\u20131849',
        },
      ],
    },
    {
      id: 'ch03-s10',
      title: 'Confederation',
      content:
        'On July 1, 1867, the British North America Act (now called the Constitution Act, 1867) united the Province of Canada (Ontario and Quebec), Nova Scotia, and New Brunswick into the Dominion of Canada. Sir John A. Macdonald, a Father of Confederation from Ontario, became the first Prime Minister of Canada. Sir George-\u00c9tienne Cartier was the key Quebec leader who championed Confederation. Confederation created a federal system with a central government in Ottawa and provincial governments. July 1 is celebrated as Canada Day, the national holiday.',
      keyFacts: [
        {
          id: 'ch03-f34',
          type: 'date',
          text: 'Confederation: On July 1, 1867, the BNA Act united Ontario, Quebec, Nova Scotia, and New Brunswick into the Dominion of Canada.',
          highlight: 'July 1, 1867, Confederation',
        },
        {
          id: 'ch03-f35',
          type: 'person',
          text: 'Sir John A. Macdonald was a Father of Confederation and became Canada\'s first Prime Minister.',
          highlight: 'Sir John A. Macdonald, first PM',
        },
        {
          id: 'ch03-f36',
          type: 'person',
          text: 'Sir George-\u00c9tienne Cartier was the key Quebec leader who championed Confederation alongside Macdonald.',
          highlight: 'Sir George-\u00c9tienne Cartier',
        },
        {
          id: 'ch03-f37',
          type: 'law',
          text: 'The British North America Act (now Constitution Act, 1867) created Canada\'s federal system with a central government in Ottawa.',
          highlight: 'BNA Act, Constitution Act 1867',
        },
        {
          id: 'ch03-f38',
          type: 'date',
          text: 'July 1 is celebrated as Canada Day, marking the anniversary of Confederation in 1867.',
          highlight: 'Canada Day, July 1',
        },
      ],
    },
    {
      id: 'ch03-s11',
      title: 'Expansion of the Dominion',
      content:
        'After Confederation, Canada expanded westward. Manitoba joined in 1870, partly due to the efforts of Louis Riel, a M\u00e9tis leader. British Columbia joined in 1871 after being promised a transcontinental railroad. Prince Edward Island joined in 1873. The Canadian Pacific Railway (CPR) was completed in 1885, linking the country from coast to coast. Saskatchewan and Alberta became provinces in 1905. Newfoundland and Labrador was the last province to join Confederation, in 1949. The Northwest Territories, Yukon, and Nunavut (created in 1999) are Canada\'s three territories.',
      keyFacts: [
        {
          id: 'ch03-f39',
          type: 'date',
          text: 'Manitoba joined Confederation in 1870. Louis Riel, a M\u00e9tis leader, played a key role in its creation.',
          highlight: 'Manitoba, 1870, Louis Riel',
        },
        {
          id: 'ch03-f40',
          type: 'date',
          text: 'British Columbia joined in 1871 (promised a railroad). Prince Edward Island joined in 1873.',
          highlight: 'BC 1871, PEI 1873',
        },
        {
          id: 'ch03-f41',
          type: 'date',
          text: 'The Canadian Pacific Railway was completed in 1885, linking Canada from coast to coast.',
          highlight: 'CPR, 1885, coast to coast',
        },
        {
          id: 'ch03-f42',
          type: 'date',
          text: 'Alberta and Saskatchewan became provinces in 1905. Newfoundland and Labrador joined in 1949, the last province.',
          highlight: 'AB/SK 1905, Newfoundland 1949',
        },
        {
          id: 'ch03-f43',
          type: 'date',
          text: 'Nunavut was created in 1999 as Canada\'s newest territory, carved from the Northwest Territories.',
          highlight: 'Nunavut, 1999',
        },
        {
          id: 'ch03-f44',
          type: 'person',
          text: 'Louis Riel led the M\u00e9tis in the Red River Resistance (1869\u201370) and the North-West Rebellion (1885). He was executed for treason but is now honoured as a hero by many Canadians.',
          highlight: 'Louis Riel, M\u00e9tis leader',
        },
      ],
    },
  ],
};

export default ch03History;
