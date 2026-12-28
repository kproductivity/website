export type PublicationTopic =
  | 'Cultural Economics'
  | 'Operational Research'
  | 'Survey & Data'
  | 'Productivity & Strategy'
  | 'Policy & Economy';

export type PublicationType =
  | 'Journal Article'
  | 'Book Chapter'
  | 'Conference Paper'
  | 'Research Report'
  | 'Monograph / Book'
  | 'Working Paper';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  year: string;
  sortYear: number;
  venue: string;
  volume?: string;
  pages?: string;
  topic: PublicationTopic;
  type: PublicationType;
  featured?: boolean;
  summary?: string;
  apaCitation: string;
  bibtex: string;
  linkLabel: string;
  linkUrl: string;
}

function scholarSearchUrl(title: string): string {
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;
}

export const PUBLICATIONS: Publication[] = [
  {
    id: 'paluchowski2015united',
    title: 'United Kingdom: Recent Migration Suggests a Substantial Brain Gain',
    authors: 'Paluchowski, P., & Marco-Serrano, F.',
    year: '2015',
    sortYear: 2015.5,
    venue: 'Brain Drain – Brain Gain: European Labour Markets in Times of Crisis',
    pages: 'pp. 22–32',
    topic: 'Policy & Economy',
    type: 'Book Chapter',
    featured: true,
    summary:
      'Analyses UK migration flows following the financial crisis, showing evidence of net high-skilled immigration and substantial brain gain. Published by the Friedrich-Ebert-Stiftung, Bonn.',
    apaCitation:
      'Paluchowski, P., & Marco-Serrano, F. (2015). United Kingdom: Recent Migration Suggests a Substantial Brain Gain. In Brain Drain – Brain Gain: European Labour Markets in Times of Crisis (pp. 22–32). Friedrich-Ebert-Stiftung.',
    bibtex: String.raw`@incollection{paluchowski2015united,
  title={United Kingdom: Recent Migration Suggests a Substantial Brain Gain},
  author={Paluchowski, Pawel and Marco-Serrano, Francisco},
  booktitle={Brain Drain -- Brain Gain: European Labour Markets in Times of Crisis},
  pages={22--32},
  year={2015},
  publisher={Bonn: The Friedrich-Ebert-Stiftung}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'United Kingdom: Recent Migration Suggests a Substantial Brain Gain'
    ),
  },
  {
    id: 'marco2015making',
    title:
      'Making sense of social media ROI: A short guide focused on sales, marketing and strategy',
    authors: 'Marco-Serrano, F.',
    year: '2015',
    sortYear: 2015.1,
    venue: 'Digital Strategy Guide',
    topic: 'Productivity & Strategy',
    type: 'Monograph / Book',
    summary:
      'Practical guide outlining measurement frameworks for attributing sales, marketing, and strategic value to social media activity.',
    apaCitation:
      'Marco-Serrano, F. (2015). Making sense of social media ROI: A short guide focused on sales, marketing and strategy.',
    bibtex: String.raw`@misc{marco2015making,
  title={Making sense of social media ROI: A short guide focused on sales, marketing and strategy},
  author={Marco-Serrano, Francisco},
  year={2015}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Making sense of social media ROI: A short guide focused on sales, marketing and strategy'
    ),
  },
  {
    id: 'marco2014economic',
    title: 'Economic development and the creative industries: a tale of causality',
    authors: 'Marco-Serrano, F., Rausell-Köster, P., & Abeledo-Sanchis, R.',
    year: '2014',
    sortYear: 2014.8,
    venue: 'Creative Industries Journal',
    volume: 'Vol. 7, No. 2',
    pages: 'pp. 81–91',
    topic: 'Cultural Economics',
    type: 'Journal Article',
    featured: true,
    summary:
      'Builds an empirical framework using European regional data to test the bidirectional causality and feedback loops between regional GDP per capita and employment intensity in cultural and creative sectors.',
    apaCitation:
      'Marco-Serrano, F., Rausell-Köster, P., & Abeledo-Sanchis, R. (2014). Economic development and the creative industries: a tale of causality. Creative Industries Journal, 7(2), 81–91.',
    bibtex: String.raw`@article{marco2014economic,
  title={Economic development and the creative industries: a tale of causality},
  author={Marco-Serrano, Francisco and Rausell-Koster, Pau and Abeledo-Sanchis, Raul},
  journal={Creative Industries Journal},
  volume={7},
  number={2},
  pages={81--91},
  year={2014},
  publisher={Routledge}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Economic development and the creative industries: a tale of causality'
    ),
  },
  {
    id: 'marco2014conversion',
    title: 'Conversion connundrum',
    authors: 'Marco-Serrano, F.',
    year: '2014',
    sortYear: 2014.2,
    venue: 'Winning Edge / Institute of Sales & Marketing Management',
    volume: 'No. 140901',
    pages: 'p. 16',
    topic: 'Productivity & Strategy',
    type: 'Journal Article',
    apaCitation:
      'Marco-Serrano, F. (2014). Conversion connundrum. Winning Edge / Institute of Sales & Marketing Management, 140901, 16.',
    bibtex: String.raw`@article{marco2014conversion,
  title={Conversion connundrum},
  author={Marco-Serrano, Francisco},
  journal={Winning Edge/Institute of Sales \& Marketing Management},
  number={140901},
  pages={16},
  year={2014}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl('Conversion connundrum Marco-Serrano'),
  },
  {
    id: 'rausell2013impactrimonio',
    title:
      'Impactrimonio: tecnologías de la información aplicadas a la valoración del impacto económico de la cultura',
    authors:
      'Rausell-Köster, P., Coll-Serrano, V., Abeledo-Sanchis, R., & Marco-Serrano, F.',
    year: '2013',
    sortYear: 2013.8,
    venue: 'Profesional de la Información',
    volume: 'Vol. 22, No. 4',
    pages: 'pp. 309–314',
    topic: 'Survey & Data',
    type: 'Journal Article',
    featured: true,
    summary:
      'Introduces Impactrimonio, applying information technologies and quantitative valuation tools to measure the economic impact of cultural heritage.',
    apaCitation:
      'Rausell-Köster, P., Coll-Serrano, V., Abeledo-Sanchis, R., & Marco-Serrano, F. (2013). Impactrimonio: tecnologías de la información aplicadas a la valoración del impacto económico de la cultura. Profesional de la Información, 22(4), 309–314.',
    bibtex: String.raw`@article{rausell2013impactrimonio,
  title={Impactrimonio: tecnolog{\'i}as de la informaci{\'o}n aplicadas a la valoraci{\'o}n del impacto econ{\'o}mico de la cultura},
  author={Rausell-K{\"o}ster, Pau and Coll-Serrano, Vicente and Abeledo-Sanchis, Ra{\'u}l and Marco-Serrano, Francisco},
  journal={Profesional de la Informaci{\'o}n},
  volume={22},
  number={4},
  pages={309--314},
  year={2013}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Impactrimonio: tecnologías de la información aplicadas a la valoración del impacto económico de la cultura'
    ),
  },
  {
    id: 'rausell2013eficiencia',
    title: 'Eficiencia de las sociedades musicales de la Comunidad Valenciana',
    authors:
      'Rausell Köster, P., Coll Serrano, V., Abeledo Sanchis, R., & Marco Serrano, F.',
    year: '2013',
    sortYear: 2013.6,
    venue: 'Revista de métodos cuantitativos para la economía y la empresa',
    volume: 'No. 15',
    pages: 'pp. 117–132',
    topic: 'Operational Research',
    type: 'Journal Article',
    featured: true,
    apaCitation:
      'Rausell Köster, P., Coll Serrano, V., Abeledo Sanchis, R., & Marco Serrano, F. (2013). Eficiencia de las sociedades musicales de la Comunidad Valenciana. Revista de métodos cuantitativos para la economía y la empresa, 15, 117–132.',
    bibtex: String.raw`@article{rausell2013eficiencia,
  title={Eficiencia de las sociedades musicales de la Comunidad Valenciana},
  author={Rausell K{\"o}ster, Pau and Coll Serrano, Vicente and Abeledo Sanchis, Ra{\'u}l and Marco Serrano, Francisco},
  journal={Revista de m{\'e}todos cuantitativos para la econom{\'i}a y la empresa},
  number={15},
  pages={117--132},
  year={2013},
  publisher={Departamento de Econom{\'i}a}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Eficiencia de las sociedades musicales de la Comunidad Valenciana'
    ),
  },
  {
    id: 'rausell2013dimension',
    title:
      'Dimensión económica del sector no lucrativo cultural: las sociedades musicales de la Comunidad Valenciana',
    authors:
      'Rausell Köster, P., Coll Serrano, V., Marco-Serrano, F., & Abeledo Sanchís, R.',
    year: '2013',
    sortYear: 2013.5,
    venue:
      'CIRIEC-España, Revista de Economía Pública, Social y Cooperativa',
    volume: 'Vol. 77',
    pages: 'pp. 213–236',
    topic: 'Cultural Economics',
    type: 'Journal Article',
    featured: true,
    apaCitation:
      'Rausell Köster, P., Coll Serrano, V., Marco-Serrano, F., & Abeledo Sanchís, R. (2013). Dimensión económica del sector no lucrativo cultural: las sociedades musicales de la Comunidad Valenciana. CIRIEC-España, Revista de Economía Pública, Social y Cooperativa, 77, 213–236.',
    bibtex: String.raw`@article{rausell2013dimension,
  title={Dimensi{\'o}n econ{\'o}mica del sector no lucrativo cultural: las sociedades musicales de la Comunidad Valenciana},
  author={Rausell K{\"o}ster, Pau and Coll Serrano, Vicente and Marco-Serrano, Francisco and Abeledo Sanch{\'i}s, Ra{\'u}l},
  journal={CIRIEC-Espa{\~n}a, Revista de Econom{\'i}a P{\'u}blica, Social y Cooperativa},
  volume={77},
  pages={213--236},
  year={2013}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Dimensión económica del sector no lucrativo cultural: las sociedades musicales'
    ),
  },
  {
    id: 'montagut2013recuperacion',
    title:
      'La recuperación del patrimonio como estrategia de desarrollo local: la experiencia de "la luz de las imágenes a partir de Camins d\'Art"',
    authors: 'Montagut Carrera, J. D., Rausell Köster, P., & Marco Serrano, F.',
    year: '2013',
    sortYear: 2013.3,
    venue:
      "Turisme cultural, desenvolupament local i sostenibilitat: 1r Congrés Universitat de València-Instituts d'Estudis Comarcals",
    pages: 'pp. 367–376',
    topic: 'Cultural Economics',
    type: 'Conference Paper',
    apaCitation:
      "Montagut Carrera, J. D., Rausell Köster, P., & Marco Serrano, F. (2013). La recuperación del patrimonio como estrategia de desarrollo local: la experiencia de \"la luz de las imágenes a partir de Camins d'Art\". In Turisme cultural, desenvolupament local i sostenibilitat (pp. 367–376). Servei de Publicacions.",
    bibtex: String.raw`@inproceedings{montagut2013recuperacion,
  title={La recuperaci{\'o}n del patrimonio como estrategia de desarrollo local: la experiencia de "la luz de las im{\'a}genes a partir de Camins d'Art"},
  author={Montagut Carrera, Julio David and Rausell K{\"o}ster, Pau and Marco Serrano, Francisco},
  booktitle={Turisme cultural, desenvolupament local i sostenibilitat: 1r Congr{\'e}s Universitat de Val{\`e}ncia-Instituts d'Estudis Comarcals},
  pages={367--376},
  year={2013},
  organization={Servei de Publicacions}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'La recuperación del patrimonio como estrategia de desarrollo local'
    ),
  },
  {
    id: 'marco2013nuevas',
    title: 'Nuevas Tecnologías y Opinión Social',
    authors: 'Marco-Serrano, F., & Rausell-Köster, P.',
    year: '2013',
    sortYear: 2013.1,
    venue: 'Research Monograph',
    topic: 'Survey & Data',
    type: 'Monograph / Book',
    apaCitation:
      'Marco-Serrano, F., & Rausell-Köster, P. (2013). Nuevas Tecnologías y Opinión Social.',
    bibtex: String.raw`@misc{marco2013nuevas,
  title={Nuevas Tecnolog{\'i}as y Opini{\'o}n Social},
  author={Marco-Serrano, Francisco and Rausell-Koster, Pau},
  year={2013}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl('Nuevas Tecnologías y Opinión Social Marco-Serrano'),
  },
  {
    id: 'rausell2012culture',
    title: 'Culture as a factor of economic and social innovation',
    authors:
      'Rausell, P., Abeledo, R., Boix, R., De Miguel, B., Hervás, J. L., Marco, F., Pérez, D., Pérez, P., Sorribes, J., & Vila, L.',
    year: '2012',
    sortYear: 2012.8,
    venue: 'SOSTENUTO Final Report · EU Programme',
    topic: 'Cultural Economics',
    type: 'Research Report',
    featured: true,
    summary:
      'Final research report of the European Union SOSTENUTO project examining how culture drives socio-economic innovation and regional welfare.',
    apaCitation:
      'Rausell, P., Abeledo, R., Boix, R., De Miguel, B., Hervás, J. L., Marco, F., Pérez, D., Pérez, P., Sorribes, J., & Vila, L. (2012). Culture as a factor of economic and social innovation. SOSTENUTO final report.',
    bibtex: String.raw`@article{rausell2012culture,
  title={Culture as a factor of economic and social innovation},
  author={Rausell, P and Abeledo, R and Boix, R and De Miguel, B and Herv{\'a}s, JL and Marco, F and P{\'e}rez, D and P{\'e}rez, P and Sorribes, J and Vila, L},
  journal={SOSTENUTO final report},
  year={2012}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Culture as a factor of economic and social innovation'
    ),
  },
  {
    id: 'garcia2012cultura',
    title:
      'Cultura, políticas y prácticas de responsabilidad de las empresas del IBEX 35. Informe 2011',
    authors:
      'Garcia-Perdiguero, T., Garcia-Reche, A., Fuentes Prosper, V., Martí Peña, M., Marco Serrano, F., & Cuevas Meiriño, C.',
    year: '2012',
    sortYear: 2012.4,
    venue: 'Research Report',
    topic: 'Policy & Economy',
    type: 'Research Report',
    apaCitation:
      'Garcia-Perdiguero, T., Garcia-Reche, A., Fuentes Prosper, V., Martí Peña, M., Marco Serrano, F., & Cuevas Meiriño, C. (2012). Cultura, políticas y prácticas de responsabilidad de las empresas del IBEX 35. Informe 2011.',
    bibtex: String.raw`@article{garcia2012cultura,
  title={Cultura, pol{\'i}ticas y pr{\'a}cticas de responsabilidad de las empresas del IBEX 35. Informe 2011},
  author={Garcia-Perdiguero, T. and Garcia-Reche, A. and Fuentes Prosper, V. and Mart{\'i} Pe{\~n}a, M. and Marco Serrano, F. and Cuevas Meiri{\~n}o, C.},
  year={2012}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Cultura, políticas y prácticas de responsabilidad de las empresas del IBEX 35 Informe 2011'
    ),
  },
  {
    id: 'gonzalez2012sectores',
    title: 'Sectores de la Nueva Economía 20+20. Reset Economy.',
    authors:
      'Gonzalez Diaz, A., Antunano Maruri, I., Marco-Serrano, F., & Coll-Serrano, V.',
    year: '2012',
    sortYear: 2012.2,
    venue: 'Fundación EOI',
    topic: 'Policy & Economy',
    type: 'Research Report',
    apaCitation:
      'Gonzalez Diaz, A., Antunano Maruri, I., Marco-Serrano, F., & Coll-Serrano, V. (2012). Sectores de la Nueva Economía 20+20. Reset Economy. Fundación EOI.',
    bibtex: String.raw`@misc{gonzalez2012sectores,
  title={Sectores de la Nueva Economia 20+20. Reset Economy.},
  author={Gonzalez Diaz, Agustin and Antunano Maruri, Isidro and Marco-Serrano, Francisco and Coll-Serrano, Vicente},
  year={2012},
  publisher={Fundacion EOI}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl('Sectores de la Nueva Economia 20+20 Reset Economy'),
  },
  {
    id: 'pavia2011encuestas',
    title: 'Encuestas electorales online: nuevos retos, viejos problemas',
    authors: 'Pavía, J. M., Rausell, P., Marco-Serrano, F., & Coll, V.',
    year: '2011',
    sortYear: 2011.9,
    venue: 'Revista Española de Investigaciones Sociológicas (REIS)',
    volume: 'No. 135',
    pages: 'pp. 107–121',
    topic: 'Survey & Data',
    type: 'Journal Article',
    featured: true,
    summary:
      'Examines methodological challenges, non-response bias, and calibration/post-stratification techniques using Spain’s first scientific online electoral poll (2010 University of Valencia chancellor elections).',
    apaCitation:
      'Pavía, J. M., Rausell, P., Marco-Serrano, F., & Coll, V. (2011). Encuestas electorales online: nuevos retos, viejos problemas. Revista Española de Investigaciones Sociológicas, 135, 107–121.',
    bibtex: String.raw`@article{pavia2011encuestas,
  title={Encuestas electorales online: nuevos retos, viejos problemas},
  author={Pav{\'i}a, Jose M and Rausell, Pau and Marco-Serrano, Francisco and Coll, Vicente},
  journal={Revista Espa{\~n}ola de Investigaciones Sociol{\'o}gicas},
  volume={135},
  number={-1},
  pages={107--121},
  year={2011},
  publisher={REIS}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Encuestas electorales online: nuevos retos, viejos problemas'
    ),
  },
  {
    id: 'rausell2011ekonomiaz',
    title:
      'Sector cultural y creativo y riqueza de las regiones: en busca de causalidades',
    authors:
      'Rausell-Köster, P., Marco-Serrano, F., Abeledo Sanchís, R., et al.',
    year: '2011',
    sortYear: 2011.8,
    venue: 'EKONOMIAZ. Revista vasca de Economía',
    volume: 'Vol. 78, No. 03',
    pages: 'pp. 66–89',
    topic: 'Cultural Economics',
    type: 'Journal Article',
    featured: true,
    apaCitation:
      'Rausell-Köster, P., Marco-Serrano, F., Abeledo Sanchís, R., et al. (2011). Sector cultural y creativo y riqueza de las regiones: en busca de causalidades. EKONOMIAZ. Revista vasca de Economía, 78(03), 66–89.',
    bibtex: String.raw`@article{rausell2011sector,
  title={Sector cultural y creativo y riqueza de las regiones: en busca de causalidades},
  author={Rausell-K{\"o}ster, Pau and Marco-Serrano, Francisco and Sanch{\'i}s, Ra{\'u}l Abeledo and others},
  journal={EKONOMIAZ. Revista vasca de Econom{\'i}a},
  volume={78},
  number={03},
  pages={66--89},
  year={2011},
  publisher={Gobierno Vasco/Eusko Jaurlaritza/Basque Government}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Sector cultural y creativo y riqueza de las regiones: en busca de causalidades'
    ),
  },
  {
    id: 'pavia2011nuevas',
    title:
      'Las nuevas tecnologías como instrumento de prospectiva electoral. Las elecciones a rector 2010 de la Universitat de València.',
    authors: 'Pavía, J. M., Rausell, P., Marco-Serrano, F., & Coll Serrano, V.',
    year: '2011',
    sortYear: 2011.7,
    venue: 'Metodología de Encuestas',
    volume: 'Vol. 13, No. 1',
    pages: 'pp. 71–96',
    topic: 'Survey & Data',
    type: 'Journal Article',
    apaCitation:
      'Pavía, J. M., Rausell, P., Marco-Serrano, F., & Coll Serrano, V. (2011). Las nuevas tecnologías como instrumento de prospectiva electoral. Las elecciones a rector 2010 de la Universitat de València. Metodología de Encuestas, 13(1), 71–96.',
    bibtex: String.raw`@article{pavia2011nuevas,
  title={Las nuevas tecnolog{\'i}as como instrumento de prospectiva electoral. Las elecciones a rector 2010 de la Universitat de Val{\`e}ncia.},
  author={Pav{\'i}a, Jos{\'e} M and Rausell, Pau and Marco-Serrano, Francisco and Serrano, Vicente Coll},
  journal={Metodolog{\'i}a de Encuestas},
  volume={13},
  number={1},
  pages={71--96},
  year={2011}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Las nuevas tecnologías como instrumento de prospectiva electoral'
    ),
  },
  {
    id: 'rausell2011impacto',
    title:
      'Impacto económico del Museo Nacional de Cerámica y Artes Suntuarias "González Martí"',
    authors: 'Rausell Köster, P., Marco Serrano, F., & Montagut Marqués, J.',
    year: '2011',
    sortYear: 2011.6,
    venue:
      'Museos.es: Revista de la Subdirección General de Museos Estatales',
    volume: 'No. 7',
    pages: 'pp. 232–253',
    topic: 'Cultural Economics',
    type: 'Journal Article',
    apaCitation:
      'Rausell Köster, P., Marco Serrano, F., & Montagut Marqués, J. (2011). Impacto económico del Museo Nacional de Cerámica y Artes Suntuarias "González Martí". Museos.es, 7, 232–253.',
    bibtex: String.raw`@article{rausell2011impacto,
  title={Impacto econ{\'o}mico del Museo Nacional de Cer{\'a}mica y Artes Suntuarias "Gonz{\'a}lez Mart{\'i}"},
  author={Rausell K{\"o}ster, Pau and Marco Serrano, Francisco and Montagut Marqu{\'e}s, Julio},
  journal={Museos. es: Revista de la Subdirecci{\'o}n General de Museos Estatales},
  number={7},
  pages={232--253},
  year={2011},
  publisher={Subdirecci{\'o}n General de Documentaci{\'o}n y Publicaciones}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Impacto económico del Museo Nacional de Cerámica y Artes Suntuarias'
    ),
  },
  {
    id: 'rausell2011sector_book',
    title:
      'El sector de la cultura como sector estratégico en el cambio del modelo productivo. Análisis de la productividad.',
    authors: 'Rausell-Köster, P., & Marco-Serrano, F.',
    year: '2011',
    sortYear: 2011.5,
    venue: 'Economía y empleo en la cultura (Instituto Andaluz de las Artes y la Letras)',
    pages: 'pp. 83–109',
    topic: 'Cultural Economics',
    type: 'Book Chapter',
    apaCitation:
      'Rausell-Köster, P., & Marco-Serrano, F. (2011). El sector de la cultura como sector estratégico en el cambio del modelo productivo. Análisis de la productividad. In Economía y empleo en la cultura (pp. 83–109). Instituto Andaluz de las Artes y la Letras.',
    bibtex: String.raw`@incollection{rausell2011sector,
  title={El sector de la cultura como sector estrat{\'e}gico en el cambio del modelo productivo. An{\'a}lisis de la productividad.},
  author={Rausell-K{\"o}ster, Pau and Marco-Serrano, Francisco},
  booktitle={Econom{\'i}a y empleo en la cultura.},
  pages={83--109},
  year={2011},
  publisher={Instituto Andaluz de las Artes y la Letras.}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'El sector de la cultura como sector estratégico en el cambio del modelo productivo'
    ),
  },
  {
    id: 'carrasco2011evaluar',
    title:
      'Cómo evaluar intervenciones de cultura y desarrollo II: Propuesta de Sistema de Indicadores',
    authors:
      'Carrasco Arroyo, S., Blasco Blasco, O., Coll Serrano, V., Marco Serrano, F., Rausell Köster, P., & Vila Lladosa, L.',
    year: '2011',
    sortYear: 2011.4,
    venue:
      'Agencia Española de Cooperación Internacional para el Desarrollo (AECID)',
    topic: 'Cultural Economics',
    type: 'Research Report',
    apaCitation:
      'Carrasco Arroyo, S., Blasco Blasco, O., Coll Serrano, V., Marco Serrano, F., Rausell Köster, P., & Vila Lladosa, L. (2011). Cómo evaluar intervenciones de cultura y desarrollo II: Propuesta de Sistema de Indicadores. AECID.',
    bibtex: String.raw`@article{carrasco2011evaluar,
  title={Como evaluar intervenciones de cultura y desarrollo II: Propuesta de Sistema de Indicadores},
  author={Carrasco Arroyo, Salvador and Blasco Blasco, Olga and Coll Serrano, Vicente and Marco Serrano, Francisco and Rausell K{\"o}ster, Pau and Vila Lladosa, Luis},
  journal={Madrid, Espa{\~n}a, Agencia Espa{\~n}ola de Cooperaci{\'o}n Internacional para el Desarrollo},
  year={2011}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Como evaluar intervenciones de cultura y desarrollo II'
    ),
  },
  {
    id: 'monzon2011codigo',
    title:
      'Código Ético de las entidades de la Economía Social socialmente responsables',
    authors:
      'Monzón Campos, J. L., Antuñano Maruri, I., Chaves Ávila, R., & Marco Serrano, F.',
    year: '2011',
    sortYear: 2011.3,
    venue: 'CIRIEC-España',
    topic: 'Policy & Economy',
    type: 'Research Report',
    apaCitation:
      'Monzón Campos, J. L., Antuñano Maruri, I., Chaves Ávila, R., & Marco Serrano, F. (2011). Código Ético de las entidades de la Economía Social socialmente responsables. CIRIEC-España.',
    bibtex: String.raw`@article{monzon2011codigo,
  title={C{\'o}digo {\'E}tico de las entidades de la Econom{\'i}a Social socialmente responsables},
  author={Monz{\'o}n Campos, J.L. and Antu{\~n}ano Maruri, I. and Chaves {\'A}vila, R. and Marco Serrano, F.},
  year={2011},
  publisher={CIRIEC-Espa{\~n}a}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Código Ético de las entidades de la Economía Social'
    ),
  },
  {
    id: 'garcia2011cultura',
    title:
      'Cultura, políticas y prácticas de responsabilidad de las empresas del IBEX 35: estudio 2010',
    authors:
      'Garcia-Perdiguero, T., Garcia-Reche, A., Fuentes Prosper, V., Martí Peña, M., Marco Serrano, F., & Cuevas Meiriño, C.',
    year: '2011',
    sortYear: 2011.2,
    venue: 'Observatorio RSE-UGT',
    topic: 'Policy & Economy',
    type: 'Research Report',
    apaCitation:
      'Garcia-Perdiguero, T., Garcia-Reche, A., Fuentes Prosper, V., Martí Peña, M., Marco Serrano, F., & Cuevas Meiriño, C. (2011). Cultura, políticas y prácticas de responsabilidad de las empresas del IBEX 35: estudio 2010. Observatorio RSE-UGT.',
    bibtex: String.raw`@misc{garcia2011cultura,
  title={Cultura, pol{\'i}ticas y pr{\'a}cticas de responsabilidad de las empresas del IBEX 35: estudio 2010},
  author={Garcia-Perdiguero, T. and Garcia-Reche, A. and Fuentes Prosper, V. and Mart{\'i} Pe{\~n}a, M. and Marco Serrano, F. and Cuevas Meiri{\~n}o, C.},
  year={2011},
  publisher={Observatorio RSE-UGT}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Cultura, políticas y prácticas de responsabilidad de las empresas del IBEX 35 estudio 2010'
    ),
  },
  {
    id: 'marco2011area',
    title:
      'Área de tecnologías de la información: aplicaciones de mercado, diseño e implantación del sistema de información',
    authors: 'Marco-Serrano, F., & Costa-Bernat, E.',
    year: '2011',
    sortYear: 2011.1,
    venue: 'Technical Monograph',
    topic: 'Survey & Data',
    type: 'Monograph / Book',
    apaCitation:
      'Marco-Serrano, F., & Costa-Bernat, E. (2011). Área de tecnologías de la información: aplicaciones de mercado, diseño e implantación del sistema de información.',
    bibtex: String.raw`@misc{marco2011area,
  title={{\'A}rea de tecnolog{\'i}as de la informaci{\'o}n : aplicaciones de mercado, dise{\~n}o e implantaci{\'o}n del sistema de informaci{\'o}n},
  author={Marco-Serrano, Francisco and Costa-Bernat, Elisabet},
  year={2011}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Área de tecnologías de la información aplicaciones de mercado Marco-Serrano'
    ),
  },
  {
    id: 'garcia2010puertos',
    title:
      'Los Puertos Deportivos en España: Estructura, Modelos de Gestión y Resultados Económico-financieros',
    authors: 'García-Reche, A., Marco-Serrano, F., & Nieto Corredera, D.',
    year: '2010',
    sortYear: 2010.6,
    venue: 'Research Report',
    topic: 'Policy & Economy',
    type: 'Research Report',
    apaCitation:
      'García-Reche, A., Marco-Serrano, F., & Nieto Corredera, D. (2010). Los Puertos Deportivos en España: Estructura, Modelos de Gestión y Resultados Económico-financieros.',
    bibtex: String.raw`@misc{garcia2010puertos,
  title={Los Puertos Deportivos en Espa{\~n}a: Estructura, Modelos de Gesti{\'o}n y Resultados Econ{\'o}mico-financieros},
  author={Garc{\'i}a-Reche, Andr{\'e}s and Marco-Serrano, Francisco and Nieto Corredera, Daniel},
  year={2010}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl('Los Puertos Deportivos en España Marco-Serrano'),
  },
  {
    id: 'monzon2010sectores',
    title: 'Sectores de la nueva economía 20+20. Economía social.',
    authors: 'Monzón Campos, J. L., Antuñano Maruri, I., & Marco Serrano, F.',
    year: '2010',
    sortYear: 2010.3,
    venue: 'Fundación EOI',
    topic: 'Policy & Economy',
    type: 'Research Report',
    apaCitation:
      'Monzón Campos, J. L., Antuñano Maruri, I., & Marco Serrano, F. (2010). Sectores de la nueva economía 20+20. Economía social. Fundación EOI.',
    bibtex: String.raw`@misc{monzon2010sectores,
  title={Sectores de la nueva econom{\'i}a 20+20. Economia social.},
  author={Monz{\'o}n Campos, Jos{\'e} L and Antu{\~n}ano Maruri, Isidro and Marco Serrano, Francisco},
  year={2010},
  publisher={Fundacion EOI}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Sectores de la nueva economía 20+20 Economía social'
    ),
  },
  {
    id: 'rausell2009sector',
    title:
      'El sector profesional de la cultura en la Región de Murcia. Características de la gestión cultural y la detección de las necesidades formativas',
    authors: 'Rausell Köster, P., Cabañés Martínez, F., & Abeledo Sanchis, R.',
    year: '2009',
    sortYear: 2009,
    venue: 'Research Report',
    topic: 'Cultural Economics',
    type: 'Research Report',
    apaCitation:
      'Rausell Köster, P., Cabañés Martínez, F., & Abeledo Sanchis, R. (2009). El sector profesional de la cultura en la Región de Murcia. Características de la gestión cultural y la detección de las necesidades formativas.',
    bibtex: String.raw`@article{rausell2009sector,
  title={El sector profesional de la cultura en la Regi{\'o}n de Murcia. Caracter{\'i}sticas de la gesti{\'o}n cultural y la detecci{\'o}n de las necesidades formativas},
  author={Rausell K{\"o}ster, Pau and Caba{\~n}{\'e}s Mart{\'i}nez, Francesc and Abeledo Sanchis, Ra{\"u}l},
  year={2009}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'El sector profesional de la cultura en la Región de Murcia'
    ),
  },
  {
    id: 'rausell2008estadistica',
    title: 'Estadística Aplicada a la Investigación en Cultura',
    authors:
      'Rausell Köster, P., Marco Serrano, F., Vila Lladosa, L., Carrasco Arroyo, S., & Coll Serrano, V.',
    year: '2008',
    sortYear: 2008.7,
    venue: 'Universitat Oberta de Catalunya (UOC)',
    topic: 'Survey & Data',
    type: 'Monograph / Book',
    featured: true,
    summary:
      'Applied statistics textbook and methodological guide for cultural research published by the Universitat Oberta de Catalunya.',
    apaCitation:
      'Rausell Köster, P., Marco Serrano, F., Vila Lladosa, L., Carrasco Arroyo, S., & Coll Serrano, V. (2008). Estadística Aplicada a la Investigación en Cultura. Universitat Oberta de Catalunya.',
    bibtex: String.raw`@article{rausell2008estadistica,
  title={Estad{\'i}stica Aplicada a la Investigaci{\'o}n en Cultura},
  author={Rausell K{\"o}ster, P. and Marco Serrano, F. and Vila Lladosa, L. and Carrasco Arroyo, S. and Coll Serrano, V.},
  year={2008},
  publisher={Universitat Oberta de Catalunya}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Estadística Aplicada a la Investigación en Cultura'
    ),
  },
  {
    id: 'rausell2008diagnostico',
    title:
      'Diagnóstico y propuestas sobre el modelo de competitividad de las actividades de los artesanos artistas falleros de Valencia',
    authors: 'Rausell Köster, P., Abeledo Sanchís, R., & Marco Serrano, F.',
    year: '2008',
    sortYear: 2008.3,
    venue: 'Research Report',
    topic: 'Cultural Economics',
    type: 'Research Report',
    apaCitation:
      'Rausell Köster, P., Abeledo Sanchís, R., & Marco Serrano, F. (2008). Diagnóstico y propuestas sobre el modelo de competitividad de las actividades de los artesanos artistas falleros de Valencia.',
    bibtex: String.raw`@article{rausell2008diagnostico,
  title={Diagn{\'o}stico y propuestas sobre el modelo de competitividad de las actividades de los artesanos artistas falleros de Valencia},
  author={Rausell K{\"o}ster, Pau and Abeledo Sanch{\'i}s, Ra{\'u}l and Marco Serrano, Francisco},
  year={2008}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'artesanos artistas falleros de Valencia Rausell'
    ),
  },
  {
    id: 'marco2007analisis',
    title:
      'Análisis conceptual de la eficiencia del proceso de aprovisionamiento: propuesta para una herramienta de monitorización gerencial',
    authors: 'Marco-Serrano, F.',
    year: '2007',
    sortYear: 2007,
    venue:
      'Boletín económico de ICE, Información Comercial Española',
    volume: 'No. 2911',
    pages: 'pp. 37–50',
    topic: 'Productivity & Strategy',
    type: 'Journal Article',
    summary:
      'Proposes a conceptual framework and management monitoring tool for evaluating procurement process efficiency and total cost of ownership.',
    apaCitation:
      'Marco-Serrano, F. (2007). Análisis conceptual de la eficiencia del proceso de aprovisionamiento: propuesta para una herramienta de monitorización gerencial. Boletín económico de ICE, Información Comercial Española, 2911, 37–50.',
    bibtex: String.raw`@article{marco2007analisis,
  title={An{\'a}lisis conceptual de la eficiencia del proceso de aprovisionamiento: propuesta para una herramienta de monitorizaci{\'o}n gerencial},
  author={Marco Serrano, Francisco},
  journal={Bolet{\'i}n econ{\'o}mico de ICE, Informaci{\'o}n Comercial Espa{\~n}ola},
  number={2911},
  pages={37--50},
  year={2007}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Análisis conceptual de la eficiencia del proceso de aprovisionamiento'
    ),
  },
  {
    id: 'marco2006monitoring',
    title:
      'Monitoring managerial efficiency in the performing arts: A regional theatres network perspective',
    authors: 'Marco-Serrano, F.',
    year: '2006',
    sortYear: 2006.9,
    venue: 'Annals of Operations Research',
    volume: 'Vol. 145, No. 1',
    pages: 'pp. 167–181',
    topic: 'Operational Research',
    type: 'Journal Article',
    featured: true,
    summary:
      'Applies Data Envelopment Analysis (DEA) frameworks to evaluate technical and managerial efficiency over time within the regional theatre network Circuït Teatral Valencià.',
    apaCitation:
      'Marco-Serrano, F. (2006). Monitoring managerial efficiency in the performing arts: A regional theatres network perspective. Annals of Operations Research, 145(1), 167–181.',
    bibtex: String.raw`@article{marco2006monitoring,
  title={Monitoring managerial efficiency in the performing arts: A regional theatres network perspective},
  author={Marco-Serrano, Francisco},
  journal={Annals of operations research},
  volume={145},
  number={1},
  pages={167--181},
  year={2006},
  publisher={Springer US, Boston}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Monitoring managerial efficiency in the performing arts'
    ),
  },
  {
    id: 'marco2006analisis',
    title:
      'Análisis de la productividad en el sector de la cultura y el ocio español: una perspectiva regional',
    authors: 'Marco-Serrano, F., & Rausell Köster, P.',
    year: '2006',
    sortYear: 2006.5,
    venue: 'Estudios de economía aplicada',
    volume: 'Vol. 24, No. 2',
    pages: 'pp. 635–636',
    topic: 'Cultural Economics',
    type: 'Journal Article',
    featured: true,
    apaCitation:
      'Marco-Serrano, F., & Rausell Köster, P. (2006). Análisis de la productividad en el sector de la cultura y el ocio español: una perspectiva regional. Estudios de economía aplicada, 24(2), 635–636.',
    bibtex: String.raw`@article{marco2006analisis,
  title={An{\'a}lisis de la productividad en el sector de la cultura y el ocio espa{\~n}ol: una perspectiva regional},
  author={Marco-Serrano, Francisco and Rausell K{\"o}ster, Pau},
  journal={Estudios de econom{\'i}a aplicada},
  volume={24},
  number={2},
  pages={635--636},
  year={2006}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Análisis de la productividad en el sector de la cultura y el ocio español'
    ),
  },
  {
    id: 'rausell2006aproximacion',
    title:
      'Una aproximación al turismo urbano. El valor de la ciudad empaquetada en el caso de Valencia',
    authors: 'Rausell, P., & Marco, F.',
    year: '2006',
    sortYear: 2006.2,
    venue: 'Revista de economía, sociedad, turismo y medio ambiente',
    volume: 'Vol. 2',
    pages: 'pp. 10–25',
    topic: 'Policy & Economy',
    type: 'Journal Article',
    apaCitation:
      'Rausell, P., & Marco, F. (2006). Una aproximación al turismo urbano. El valor de la ciudad empaquetada en el caso de Valencia. Revista de economía, sociedad, turismo y medio ambiente, 2, 10–25.',
    bibtex: String.raw`@article{rausell2006aproximacion,
  title={Una aproximaci{\'o}n al turismo urbano. El valor de la ciudad empaquetada en el caso de Valencia},
  author={Rausell, Pau and Marco, F},
  journal={Revista de econom{\'i}a, sociedad, turismo y medio ambiente},
  volume={2},
  pages={10--25},
  year={2006}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Una aproximación al turismo urbano. El valor de la ciudad empaquetada'
    ),
  },
  {
    id: 'marco2002analysis',
    title:
      "Analysis of the authors' rights collection frontier using PCA-MDEA: an application to the Valencia region",
    authors: 'Marco-Serrano, F., Rausell-Köster, P., & Carrasco-Arroyo, S.',
    year: '2002',
    sortYear: 2002.8,
    venue: 'Pesquisa Operacional',
    volume: 'Vol. 22, No. 2',
    pages: 'pp. 147–164',
    topic: 'Operational Research',
    type: 'Journal Article',
    featured: true,
    summary:
      "Integrates Principal Component Analysis with multidimensional Data Envelopment Analysis (PCA-MDEA) to model the collection efficiency frontier for authors' rights across the Valencia region.",
    apaCitation:
      "Marco-Serrano, F., Rausell-Köster, P., & Carrasco-Arroyo, S. (2002). Analysis of the authors' rights collection frontier using PCA-MDEA: an application to the Valencia region. Pesquisa Operacional, 22(2), 147–164.",
    bibtex: String.raw`@article{marco2002analysis,
  title={Analysis of the authors' rights collection frontier using PCA-MDEA: an application to the Valencia region},
  author={Marco-Serrano, Francisco and Rausell-K{\"o}ster, Pau and Carrasco-Arroyo, Salvador},
  journal={Pesquisa Operacional},
  volume={22},
  number={2},
  pages={147--164},
  year={2002}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl: scholarSearchUrl(
      "Analysis of the authors' rights collection frontier using PCA-MDEA"
    ),
  },
  {
    id: 'rausell2002els',
    title:
      'Els Sectors Culturals com Estratègia de Desenvolupament Territorial a les Comarques Centrals Valencianes',
    authors:
      'Rausell Köster, P., Carrasco Arroyo, S., Marco Serrano, F., Miñana, J. T., & Fombuena i Borràs, E.',
    year: '2002',
    sortYear: 2002.3,
    venue: 'Regional Development Report',
    topic: 'Cultural Economics',
    type: 'Research Report',
    apaCitation:
      'Rausell Köster, P., Carrasco Arroyo, S., Marco Serrano, F., Miñana, J. T., & Fombuena i Borràs, E. (2002). Els Sectors Culturals com Estratègia de Desenvolupament Territorial a les Comarques Centrals Valencianes.',
    bibtex: String.raw`@misc{rausell2002els,
  title={Els Sectors Culturals com Estrat{\`e}gia de Desenvolupament Territorial a les Comarques Centrals Valencianes},
  author={Rausell K{\"o}ster, Pau and Carrasco Arroyo, Salvador and Marco Serrano, Francisco and Mi{\~n}ana, Josep Tom{\`a}s and Fombuena i Borr{\`a}s, Enric},
  year={2002}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Els Sectors Culturals com Estratègia de Desenvolupament Territorial'
    ),
  },
  {
    id: 'marco2001analisis',
    title:
      "Análisis de la Eficiencia en el Sector de las Artes Escénicas: El Caso del 'Circuït Teatral Valencià' (1995–1999)",
    authors: 'Marco-Serrano, F.',
    year: '2001',
    sortYear: 2001.8,
    venue: 'EconWPA Working Papers',
    topic: 'Operational Research',
    type: 'Working Paper',
    apaCitation:
      "Marco-Serrano, F. (2001). Análisis de la Eficiencia en el Sector de las Artes Escénicas: El Caso del 'Circuït Teatral Valencià' (1995–1999). EconWPA.",
    bibtex: String.raw`@article{marco2001analisis,
  title={An{\'a}lisis de la Eficiencia en el Sector de las Artes Esc{\'e}nicas: El Caso del 'Circu{\"i}t Teatral Valenci{\`a}' (1995-1999)},
  author={Marco-Serrano, Francisco},
  journal={Others},
  year={2001},
  publisher={EconWPA}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Análisis de la Eficiencia en el Sector de las Artes Escénicas Circuït Teatral'
    ),
  },
  {
    id: 'rausell2001don',
    title:
      'Why don’t we do what we want? Non-consumers and the public dilemma in cultural promotion.',
    authors: 'Rausell-Köster, P., & Marco-Serrano, F.',
    year: '2001',
    sortYear: 2001.5,
    venue: 'Working Paper',
    topic: 'Cultural Economics',
    type: 'Working Paper',
    apaCitation:
      'Rausell-Köster, P., & Marco-Serrano, F. (2001). Why don’t we do what we want? Non-consumers and the public dilemma in cultural promotion.',
    bibtex: String.raw`@article{rausell2001don,
  title={Why don't we do what we want? Non-consumers and the public dilemma in cultural promotion.},
  author={Rausell-K{\"o}ster, Pau and Marco-Serrano, Francisco},
  year={2001}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Non-consumers and the public dilemma in cultural promotion'
    ),
  },
  {
    id: 'marco2001cultural',
    title:
      'Cultural Goods and Willingness-to-Pay: An Experiment Design (Bienes Culturales y Willingness-to-Pay: Una Perspectiva de Diseño Experimental)',
    authors: 'Marco-Serrano, F.',
    year: '2001',
    sortYear: 2001.2,
    venue: 'Working Paper',
    topic: 'Cultural Economics',
    type: 'Working Paper',
    apaCitation:
      'Marco-Serrano, F. (2001). Cultural Goods and Willingness-to-Pay: An Experiment Design.',
    bibtex: String.raw`@article{marco2001cultural,
  title={Cultural Goods and Willingness-to-Pay: An Experiment Design.(Bienes Culturales y Willingness-to-Pay: Una Perspectiva de Diseno Experimental)},
  author={Marco-Serrano, Francisco},
  year={2001}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Cultural Goods and Willingness-to-Pay: An Experiment Design'
    ),
  },
  {
    id: 'rausell2000consumers',
    title: 'Consumers, non-consumers, cultural agents and cultural policies',
    authors: 'Rausell-Köster, P., & Marco-Serrano, F.',
    year: '2000',
    sortYear: 2000,
    venue: 'Fokus / ACEI Symposium',
    topic: 'Cultural Economics',
    type: 'Conference Paper',
    apaCitation:
      'Rausell-Köster, P., & Marco-Serrano, F. (2000). Consumers, non-consumers, cultural agents and cultural policies. Fokus/ACEI Symposium.',
    bibtex: String.raw`@inproceedings{rausell2000consumers,
  title={Consumers, non-consumers, cultural agents and cultural policies},
  author={Rausell-K{\"o}ster, Pau and Marco-Serrano, Francisco},
  booktitle={Paper para el Fokus/ACEI Symposium},
  year={2000}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Consumers, non-consumers, cultural agents and cultural policies'
    ),
  },
  {
    id: 'marcostrategic',
    title:
      'Strategic Efficiency. An Example using Data Envelopment Analysis in the Spanish Ceramic Tiles Industry.',
    authors: 'Marco-Serrano, F.',
    year: 'n.d.',
    sortYear: 0,
    venue: 'Working Paper · Applied Efficiency & Industrial Economics',
    topic: 'Productivity & Strategy',
    type: 'Working Paper',
    summary:
      'Applies non-parametric frontier techniques (DEA) to assess strategic efficiency, productivity, and shareholder value creation across firms in the Spanish ceramic tiles manufacturing cluster.',
    apaCitation:
      'Marco-Serrano, F. Strategic Efficiency. An Example using Data Envelopment Analysis in the Spanish Ceramic Tiles Industry.',
    bibtex: String.raw`@article{marcostrategic,
  title={Strategic Efficiency. An Example using Data Envelopment Analysis in the Spanish Ceramic Tiles Industry.},
  author={Marco-Serrano, Francisco}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl: scholarSearchUrl(
      'Strategic Efficiency Data Envelopment Analysis Spanish Ceramic Tiles Industry'
    ),
  },
];

export const ALL_BIBTEX_EXPORT = PUBLICATIONS.map((p) => p.bibtex).join('\n\n');
