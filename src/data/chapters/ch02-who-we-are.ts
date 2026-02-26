import type { Chapter } from '../../types';

const ch02WhoWeAre: Chapter = {
  id: 'ch02',
  number: 2,
  title: 'Who We Are',
  icon: '\uD83D\uDC65',
  estimatedMinutes: 18,
  sections: [
    {
      id: 'ch02-s01',
      title: 'Aboriginal Peoples',
      content:
        'The Aboriginal peoples were the first to inhabit Canada, long before European exploration. There are three distinct groups recognized in the Canadian Constitution: First Nations (often called "Indians"), Inuit, and M\u00e9tis. First Nations peoples live across Canada and include many diverse cultural groups, such as the Cree, Mohawk, Haida, Dene, and others. The Inuit live primarily in the Arctic regions of Canada (Nunavut, Northwest Territories, northern Quebec, and Labrador). The M\u00e9tis are people of mixed Indigenous and European ancestry who formed a distinct cultural identity, mainly in the Prairie provinces. About 65% of Aboriginal people are First Nations, while Inuit and M\u00e9tis make up the rest.',
      keyFacts: [
        {
          id: 'ch02-f01',
          type: 'definition',
          text: 'There are three distinct groups of Aboriginal peoples recognized in the Constitution: First Nations, Inuit, and M\u00e9tis.',
          highlight: 'First Nations, Inuit, M\u00e9tis',
        },
        {
          id: 'ch02-f02',
          type: 'definition',
          text: 'The Inuit live in the Arctic regions of Canada, including Nunavut, the Northwest Territories, northern Quebec, and Labrador.',
          highlight: 'Inuit, Arctic regions',
        },
        {
          id: 'ch02-f03',
          type: 'definition',
          text: 'The M\u00e9tis are people of mixed Indigenous and European ancestry who developed a distinct culture, mainly in the Prairies.',
          highlight: 'M\u00e9tis, mixed ancestry',
        },
        {
          id: 'ch02-f04',
          type: 'definition',
          text: 'First Nations peoples include many diverse groups such as Cree, Mohawk, Haida, Dene, and others across Canada.',
          highlight: 'Cree, Mohawk, Haida, Dene',
        },
        {
          id: 'ch02-f05',
          type: 'definition',
          text: 'About 65% of Aboriginal people identify as First Nations. The remaining are Inuit and M\u00e9tis.',
          highlight: '65% First Nations',
        },
      ],
    },
    {
      id: 'ch02-s02',
      title: 'English and French',
      content:
        'English and French are Canada\'s two official languages and are at the core of Canadian identity. The majority of Francophones (French speakers) live in Quebec, but there are significant French-speaking communities in Ontario, New Brunswick (the only officially bilingual province), and Manitoba. The Official Languages Act of 1969 gave English and French equal status in the federal government. New Brunswick is the only officially bilingual province in Canada. About 18 million Canadians speak English as a first language and about 7 million speak French as a first language.',
      keyFacts: [
        {
          id: 'ch02-f06',
          type: 'law',
          text: 'English and French are Canada\'s two official languages, with equal status in all federal government institutions.',
          highlight: 'English and French, official languages',
        },
        {
          id: 'ch02-f07',
          type: 'date',
          text: 'The Official Languages Act of 1969 confirmed English and French as equal official languages of the federal government.',
          highlight: 'Official Languages Act, 1969',
        },
        {
          id: 'ch02-f08',
          type: 'definition',
          text: 'New Brunswick is the only officially bilingual province in Canada.',
          highlight: 'New Brunswick, only bilingual province',
        },
        {
          id: 'ch02-f09',
          type: 'definition',
          text: 'The majority of Francophones live in Quebec, but French-speaking communities also exist in Ontario, New Brunswick, and Manitoba.',
          highlight: 'Quebec, Ontario, New Brunswick, Manitoba',
        },
      ],
    },
    {
      id: 'ch02-s03',
      title: 'Diversity in Canada',
      content:
        'Canada has welcomed immigrants from around the world for centuries, making it one of the most diverse countries on Earth. In 1971, Canada became the first country in the world to adopt an official multiculturalism policy, affirming the value and dignity of all Canadian citizens regardless of racial or ethnic origins, language, or religious affiliation. This was enshrined in law through the Canadian Multiculturalism Act of 1988. Today, about one-fifth of Canada\'s population was born outside Canada. Canadians celebrate their diversity through events such as cultural festivals, heritage celebrations, and community gatherings.',
      keyFacts: [
        {
          id: 'ch02-f10',
          type: 'date',
          text: 'In 1971, Canada became the first country in the world to adopt an official multiculturalism policy.',
          highlight: '1971, first country, multiculturalism policy',
        },
        {
          id: 'ch02-f11',
          type: 'law',
          text: 'The Canadian Multiculturalism Act of 1988 enshrined multiculturalism in law, protecting cultural diversity.',
          highlight: 'Multiculturalism Act, 1988',
        },
        {
          id: 'ch02-f12',
          type: 'definition',
          text: 'Canada is one of the most ethnically diverse countries in the world. About one-fifth of the population was born outside Canada.',
          highlight: 'one-fifth born outside Canada',
        },
        {
          id: 'ch02-f13',
          type: 'definition',
          text: 'Multiculturalism means that all citizens can keep their cultural identity while being full participants in Canadian society.',
          highlight: 'keep cultural identity',
        },
      ],
    },
    {
      id: 'ch02-s04',
      title: 'Canadian Identity and Values',
      content:
        'Canadian identity is shaped by values such as equality, respect for cultural differences, freedom, peace, and rule of law. Canada is often described as a mosaic rather than a melting pot, meaning cultural groups are encouraged to maintain their traditions and identities. Key Canadian symbols include the maple leaf, the beaver (official emblem of Canada\'s sovereignty), the Crown, the Canadian flag (adopted in 1965), and the national anthem "O Canada." Canadians take pride in their history of peacekeeping, universal health care, and social safety net.',
      keyFacts: [
        {
          id: 'ch02-f14',
          type: 'definition',
          text: 'Canada is described as a "mosaic" rather than a "melting pot" \u2014 cultural groups are encouraged to maintain their traditions.',
          highlight: 'mosaic, not melting pot',
        },
        {
          id: 'ch02-f15',
          type: 'definition',
          text: 'The beaver is an official emblem of Canada\u2019s sovereignty. The maple leaf is Canada\'s best-known symbol.',
          highlight: 'beaver, maple leaf',
        },
        {
          id: 'ch02-f16',
          type: 'date',
          text: 'The current Canadian flag (red and white with a red maple leaf) was adopted in 1965.',
          highlight: 'Canadian flag, 1965',
        },
      ],
    },
  ],
};

export default ch02WhoWeAre;
