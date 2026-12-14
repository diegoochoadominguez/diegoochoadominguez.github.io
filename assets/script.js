/* =========================================================
   Selector de idioma.

   Cómo funciona: cada elemento traducible del HTML lleva un
   atributo data-i18n="clave". Aquí abajo, el objeto TEXTOS
   guarda la versión española y la inglesa de cada clave.
   Para cambiar un texto de la web, búscalo por su clave y
   edítalo en los dos idiomas. Se admite HTML dentro del
   texto (por ejemplo <i>Arabidopsis</i>).
   ========================================================= */

var TEXTOS = {
  es: {
    "meta.title": "Diego Ochoa Domínguez · Biología molecular de plantas y hongos",
    "meta.ogTitle": "Diego Ochoa Domínguez · Biología molecular de plantas y hongos",
    "meta.description": "Biólogo con el máster en Agricultural Biosciences de la TUM. Busco doctorado o un puesto de I+D en biología molecular de plantas u hongos. Madrid.",

    "nav.skip": "Saltar al contenido",
    "nav.about": "Sobre mí",
    "nav.research": "Investigación",
    "nav.skills": "Competencias",
    "nav.beyond": "Fuera del laboratorio",
    "nav.contact": "Contacto",

    "hero.eyebrow": "Madrid · España",
    "hero.lede": "Soy biólogo y tengo el máster en Agricultural Biosciences de la TUM, en Múnich. Ahora busco un doctorado o un puesto de I+D en biología molecular de plantas u hongos, preferentemente en Madrid.",
    "hero.ctaWork": "Mi investigación",
    "hero.ctaCv": "Descargar CV",
    "social.email": "Correo",
    "social.emailLabel": "Correo",

    "about.title": "Sobre mí",
    "about.p1": "Soy de Córdoba y estudié Biología en su universidad. En 2021 me fui a Múnich y viví allí cinco años. Hice el máster en Agricultural Biosciences de la TUM, que terminé en 2025, y me quedé hasta septiembre de 2026, cuando volví a España. Ahora vivo en Madrid.",
    "about.p2": "En Múnich pasé por cuatro grupos bastante distintos: biotecnología de hongos con Philipp Benz, genética de plantas con Caroline Gutjahr, interacción raíz-suelo con Mutez Ahmed y agricultura de precisión con Kang Yu. Así que he hecho un poco de todo: CRISPR y clonaje, fenotipado en placa, en invernadero y en campo, y bastante análisis de datos en R y Python.",
    "about.p3": "Lo que más me interesa es cómo plantas y hongos detectan y mueven las moléculas de su entorno: azúcares de la pared celular, hormonas, nutrientes del suelo. Casi todo lo que he hecho tiene que ver con eso de una forma u otra.",
    "about.p4": "Fuera del laboratorio me gustan el cine, el deporte y los videojuegos. Me encanta cocinar y me apunto a cualquier plan cultural.",

    "work.title": "Investigación",
    "work.more": "Más detalles",
    "work.photo": "Foto propia",

    "work.tfm.title": "Ingeniería metabólica de <i>Aspergillus niger</i> para producir ácido D-galacturónico a partir de residuos agrícolas",
    "work.tfm.meta": "Trabajo Fin de Máster · <a href=\"https://www.lse.ls.tum.de/en/fungbio/\" target=\"_blank\" rel=\"noopener\">Fungal Biotechnology in Wood Science</a>, TUM · con J. Philipp Benz y Elisabeth Tamayo · jul 2024 – mar 2025 · nota 1,6",
    "work.tfm.sum": "Para mi TFM hice ocho cepas mutantes de <i>Aspergillus niger</i> con CRISPR/Cas9 para averiguar qué transportadores meten el ácido D-galacturónico en la célula, y reduje el ensayo de captación de varios días a 30–60 minutos.",
    "work.tfm.fig": "<i>Aspergillus niger</i> esporulando en placa",
    "work.tfm.alt": "Aspergillus niger esporulando en una placa Petri",
    "work.tfm.p1": "<i>A. niger</i> puede aprovechar la pectina de los residuos agrícolas, pero no estaba claro qué transportadores meten el ácido D-galacturónico en la célula. Para averiguarlo hice ocho cepas mutantes con CRISPR/Cas9, entre ellas dobles mutantes y un triple mutante de los transportadores <i>gat</i>. Diseñé cuatro gRNAs nuevos, monté unos quince plásmidos por Golden Gate y Gibson, transformé protoplastos y usé contraselección con 5-FOA.",
    "work.tfm.p2": "Adapté el ensayo de captación de azúcares a placas de 24 pocillos con medida por HPAEC-PAD, y pasó de durar varios días a 30–60 minutos. También preparé las muestras de RNA-seq. El análisis bioinformático lo hizo una empresa, y a partir de sus resultados hice los gráficos y la interpretación: de 158 genes diferencialmente expresados llegué a dos transportadores MFS candidatos, cuya estructura modelé con AlphaFold y comparé con Foldseek. Además me di cuenta de que la cepa base del grupo estaba mal identificada (era ΔgatB y no ΔgatA), así que hubo que reinterpretar experimentos anteriores.",

    "work.hiwi.title": "Karrikinas y pelos radiculares en <i>Arabidopsis</i>",
    "work.hiwi.meta": "Asistente de investigación · Plant Genetics, TUM · con <a href=\"https://www.mpimp-golm.mpg.de/2728359/caroline-gutjahr\" target=\"_blank\" rel=\"noopener\">Caroline Gutjahr</a> · may 2022 – mar 2023",
    "work.hiwi.sum": "Llevé un proyecto propio sobre cómo interactúan las karrikinas con la auxina y el etileno en la formación de pelos radiculares de <i>Arabidopsis</i>, y crucé líneas hasta conseguir un triple mutante que el grupo necesitaba.",
    "work.hiwi.fig": "Raíz de <i>Lotus japonicus</i> inoculada con rizobios: en azul, la infección y los nódulos en formación",
    "work.hiwi.alt": "Raíz de Lotus japonicus inoculada con rizobios, vista al microscopio",
    "work.hiwi.p1": "Además del trabajo de apoyo en el laboratorio, llevé un proyecto propio sobre cómo se cruza la señalización por karrikinas con la de auxina y etileno en la formación de pelos radiculares. Trabajé con los mutantes <i>kai2</i>, <i>max2</i> y <i>smax1 smxl2</i>, con tratamientos de karrikina, auxina y ACC a tres niveles de potasio, y medí los fenotipos con microscopía confocal y Fiji.",
    "work.hiwi.p2": "También genotipé en placas de 96 pocillos, crucé líneas hasta conseguir un triple mutante que el grupo necesitaba y ayudé en los experimentos de micorrizas con <i>Lotus japonicus</i>: raíces pilosas con <i>A. rhizogenes</i>, inoculación, tinción y cuantificación de la colonización.",

    "work.root.title": "Sequía en maíz y girasol",
    "work.root.meta": "Proyecto de investigación · <a href=\"https://www.mls.ls.tum.de/en/rsi/\" target=\"_blank\" rel=\"noopener\">Root-Soil Interaction</a>, TUM · con Mutez A. Ahmed y Mohanned Abdalla · jul – sep 2022 · nota 1,3",
    "work.root.sum": "Diseñé y llevé yo solo un ensayo de sequía en maíz y girasol, dos especies que responden de forma distinta a la falta de agua, en dos tipos de suelo.",
    "work.root.fig": "Maíz y girasol sobre balanzas en la cámara de crecimiento",
    "work.root.alt": "Macetas de maíz y girasol sobre balanzas en una cámara de crecimiento",
    "work.root.p1": "El maíz y el girasol responden a la sequía de forma distinta (uno es isohídrico y el otro anisohídrico), y el proyecto comparaba esa respuesta en dos tipos de suelo. Diseñé y llevé el ensayo yo solo, desde preparar los sustratos hasta cosechar las raíces.",
    "work.root.p2": "Seguí la humedad del suelo con sensores TEROS 10 y TEROS 21 y la transpiración con balanzas de registro continuo, y cada 48 h medía las plantas con cámara de Scholander, porómetro y SPAD. También tomé muestras para medir ABA. Después limpié y analicé los datos en R y escribí el informe.",

    "work.smart.title": "Altura de cubierta con dron para estimar biomasa en trigo",
    "work.smart.meta": "Proyecto de investigación · <a href=\"https://www.lse.ls.tum.de/en/pag/\" target=\"_blank\" rel=\"noopener\">Precision Agriculture</a>, TUM · con Kang Yu · feb – jun 2024 · nota 1,3",
    "work.smart.sum": "En un equipo de cinco probamos en 216 parcelas de trigo si la altura de la cubierta medida con dron sirve para estimar la biomasa. Además vimos que 120 kg N/ha rendían igual que 180.",
    "work.smart.fig": "Parcelas de trigo del ensayo",
    "work.smart.alt": "Parcelas de trigo del ensayo en el campo",
    "work.smart.p1": "Si la altura de la cubierta medida con dron sirve para estimar la biomasa, se puede fenotipar un campo entero sin cortar plantas. Lo probamos en un equipo de cinco, en 216 parcelas de trigo de invierno (18 variedades y 3 dosis de nitrógeno). Yo tomé datos de campo: altura, SPAD, clorofila con Dualex, biomasa fresca y seca y senescencia.",
    "work.smart.p2": "La altura del dron se correlacionó con la medida en campo (r de hasta 0,78) y el SPAD con la biomasa (r ≈ 0,90). Además, 120 kg N/ha rindieron igual que 180, un tercio menos de fertilizante. Hice el análisis estadístico con el resto del equipo y escribí los métodos y las conclusiones del informe.",

    "work.uco.title": "Una enzima del metabolismo de ureidos en <i>E. coli</i>",
    "work.uco.meta": "Alumno interno y TFG · <a href=\"https://www.uco.es/botanica/\" target=\"_blank\" rel=\"noopener\">Fisiología Vegetal</a>, Universidad de Córdoba · con Alfonso Muñoz y G. Gálvez · 2019 – 2020",
    "work.uco.sum": "Cloné una enzima del metabolismo de ureidos de <i>Arabidopsis</i>, la expresé en <i>E. coli</i> y la detecté por Western blot. Cuando la COVID-19 cerró los laboratorios, el TFG acabó siendo una propuesta científico-técnica (9,4).",
    "work.uco.fig": "Montaje para el Western blot",
    "work.uco.alt": "Cubeta para el Western blot con los cables conectados",
    "work.uco.p1": "El grupo estudiaba una ruta alternativa de uso de los ureidos en la planta, y para eso hacía falta producir en <i>E. coli</i> la ureidoglicina aminohidrolasa de <i>Arabidopsis</i>. Amplifiqué el gen desde cDNA de hoja, lo cloné por Gateway en un vector de expresión con cola de histidinas (comprobando cada paso por PCR de colonia, digestión y secuenciación), induje la expresión con IPTG y detecté la proteína de 37 kDa por SDS-PAGE, Coomassie y Western blot anti-His.",
    "work.uco.p2": "Ya había diseñado la purificación y los ensayos de actividad cuando la COVID-19 cerró los laboratorios. El TFG, que hice con una beca de excelencia de la Fundación Torres Gutiérrez, acabó siendo una propuesta científico-técnica, y saqué un 9,4.",

    "edu.title": "Formación",
    "edu.msc.title": "<a href=\"https://www.tum.de/en/studies/degree-programs/detail/agricultural-biosciences-master-of-science-msc\" target=\"_blank\" rel=\"noopener\">M.Sc. Agricultural Biosciences</a>",
    "edu.msc.meta": "<a href=\"https://www.tum.de/en/\" target=\"_blank\" rel=\"noopener\">Technical University of Munich (TUM)</a>, Freising · 120 ECTS · nota media 1,8 (escala alemana, 1,0 es la mejor) · en inglés",
    "edu.bsc.title": "Grado en Biología",
    "edu.bsc.meta": "<a href=\"https://www.uco.es/\" target=\"_blank\" rel=\"noopener\">Universidad de Córdoba</a> · 240 ECTS · nota media 7,19/10 · TFG sobre metabolismo del nitrógeno en plantas (9,4) · beca de excelencia de la Fundación Torres Gutiérrez (2019/20), concedida por expediente y proyecto",

    "skills.title": "Competencias",
    "skills.lab.title": "Laboratorio",
    "skills.lab.body": "CRISPR/Cas9 en hongos filamentosos y en plantas · diseño de gRNAs · clonaje Golden Gate, Gibson y Gateway · transformación de protoplastos con PEG, <i>E. coli</i>, <i>Agrobacterium tumefaciens</i> y <i>rhizogenes</i>, biolística y electroporación · expresión y detección de proteínas recombinantes (His-tag, SDS-PAGE, Western blot) · extracción de DNA y RNA · HPAEC-PAD · ensayos de inmunidad vegetal (calcio, ROS, etileno, MAP quinasas) · cultivo celular de mamífero",
    "skills.plants.title": "Plantas y fenotipado",
    "skills.plants.body": "<i>Arabidopsis</i>, <i>Lotus japonicus</i>, maíz, girasol y trigo · cultivo en placa, cámara, invernadero y campo · genotipado y cruzamientos · tinción y cuantificación de micorrizas · microscopía confocal · sensores de suelo TEROS, cámara de Scholander, porómetro, SPAD y Dualex",
    "skills.data.title": "Datos",
    "skills.data.body": "R (ANOVA, modelos lineales y mixtos, regresión) · Python · Fiji/ImageJ · RNA-seq y expresión diferencial · Benchling, BLAST, AlphaFold, Foldseek · LaTeX",
    "skills.lang.title": "Idiomas",
    "skills.lang.body": "Español (nativo) · inglés C1 · alemán A2 · chino A1",

    "beyond.title": "Fuera del laboratorio",
    "beyond.teach.title": "Docencia",
    "beyond.teach.body": "En 2024 ayudé a dar el <i>Practical Course of Fungal Genetics</i> de la TUM: explicaba las técnicas a estudiantes de máster, los acompañaba en el laboratorio y repasábamos juntos los resultados. Antes pasé cuatro años formando en debate y oratoria a universitarios y a alumnos de institutos de Córdoba, y como voluntario en la prisión de la ciudad.",
    "beyond.debate.title": "Debate",
    "beyond.debate.body": "Con mi equipo quedamos subcampeones del VI Torneo Nacional de Debate «Séneca» (2017), y en 2016 competí en el Campeonato Mundial Universitario de Debate en Español. También fui alumno colaborador del Aula de Debate de la UCO.",
    "beyond.rep.title": "Representación estudiantil",
    "beyond.rep.body": "Fui presidente del Consejo de Estudiantes de la Facultad de Ciencias de la UCO en 2016/17, después de un año como vicepresidente.",
    "beyond.outreach.title": "Divulgación",
    "beyond.outreach.body": "En 2019 me llevé el premio de la categoría de Biología en «La Tabla Periódica es mía», el concurso de monólogos de divulgación de la Facultad de Ciencias. También he dado alguna entrevista en la Cadena SER y en Paradigma Radio sobre quimiofobia y sobre ciencia y debate.",

    "contact.title": "Contacto",
    "contact.body": "Busco un doctorado o un puesto de I+D en biología molecular de plantas u hongos, biotecnología o análisis de datos, preferentemente en Madrid. Me interesan sobre todo los proyectos con una aplicación práctica o industrial. Si tienes una plaza o un proyecto en el que pueda encajar, escríbeme."
  },

  en: {
    "meta.title": "Diego Ochoa Domínguez · Molecular biology of plants and fungi",
    "meta.ogTitle": "Diego Ochoa Domínguez · Molecular biology of plants and fungi",
    "meta.description": "Biologist with an M.Sc. in Agricultural Biosciences from TUM. Looking for a PhD position or an R&D job in plant or fungal molecular biology. Based in Madrid.",

    "nav.skip": "Skip to content",
    "nav.about": "About",
    "nav.research": "Research",
    "nav.skills": "Skills",
    "nav.beyond": "Outside the lab",
    "nav.contact": "Contact",

    "hero.eyebrow": "Madrid · Spain",
    "hero.lede": "I'm a biologist with an M.Sc. in Agricultural Biosciences from TUM in Munich. I'm looking for a PhD position or an R&amp;D job in plant or fungal molecular biology, ideally in Madrid.",
    "hero.ctaWork": "My research",
    "hero.ctaCv": "Download CV",
    "social.email": "Email",
    "social.emailLabel": "Email",

    "about.title": "About me",
    "about.p1": "I'm from Córdoba and studied Biology at the university there. In 2021 I moved to Munich and lived there for five years. I did the M.Sc. in Agricultural Biosciences at TUM, finishing in 2025, and stayed on until September 2026, when I came back to Spain. I now live in Madrid.",
    "about.p2": "In Munich I worked in four quite different groups: fungal biotechnology with Philipp Benz, plant genetics with Caroline Gutjahr, root-soil interaction with Mutez Ahmed and precision agriculture with Kang Yu. So I've done a bit of everything: CRISPR and cloning, phenotyping on plates, in the glasshouse and in the field, and a fair amount of data analysis in R and Python.",
    "about.p3": "What interests me most is how plants and fungi sense and take up compounds from their environment: cell-wall sugars, hormones, soil nutrients. Most of what I've done connects to that in one way or another.",
    "about.p4": "Outside the lab I like films, sport and video games. I love cooking and I'm always up for anything cultural.",

    "work.title": "Research",
    "work.more": "More details",
    "work.photo": "Photo: my own",

    "work.tfm.title": "Metabolic engineering of <i>Aspergillus niger</i> for D-galacturonic acid production from agricultural waste",
    "work.tfm.meta": "Master's thesis · <a href=\"https://www.lse.ls.tum.de/en/fungbio/\" target=\"_blank\" rel=\"noopener\">Fungal Biotechnology in Wood Science</a>, TUM · with J. Philipp Benz and Elisabeth Tamayo · Jul 2024 – Mar 2025 · grade 1.6",
    "work.tfm.sum": "For my master's thesis I made eight <i>Aspergillus niger</i> mutant strains with CRISPR/Cas9 to find out which transporters carry D-galacturonic acid into the cell, and cut the uptake assay from several days to 30–60 minutes.",
    "work.tfm.fig": "<i>Aspergillus niger</i> sporulating on a plate",
    "work.tfm.alt": "Aspergillus niger sporulating on a Petri dish",
    "work.tfm.p1": "<i>A. niger</i> can use the pectin in agricultural waste, but it wasn't clear which transporters carry D-galacturonic acid into the cell. To find out, I made eight mutant strains with CRISPR/Cas9, including double mutants and a triple mutant of the <i>gat</i> transporters. I designed four new gRNAs, assembled around fifteen plasmids by Golden Gate and Gibson, transformed protoplasts and used 5-FOA counterselection.",
    "work.tfm.p2": "I adapted the sugar-uptake assay to a 24-well format with HPAEC-PAD quantification, cutting it from several days to 30–60 minutes. I also prepared the RNA-seq samples. The bioinformatic analysis was done by a company; I made the plots and interpreted the results, narrowing 158 differentially expressed genes down to two candidate MFS transporters, whose structures I modelled with AlphaFold and compared with Foldseek. Along the way I realised that the group's base strain had been misidentified (it was ΔgatB, not ΔgatA), so earlier experiments had to be reinterpreted.",

    "work.hiwi.title": "Karrikins and root hairs in <i>Arabidopsis</i>",
    "work.hiwi.meta": "Research assistant · Plant Genetics, TUM · with <a href=\"https://www.mpimp-golm.mpg.de/2728359/caroline-gutjahr\" target=\"_blank\" rel=\"noopener\">Caroline Gutjahr</a> · May 2022 – Mar 2023",
    "work.hiwi.sum": "I ran my own project on how karrikin signalling interacts with auxin and ethylene in <i>Arabidopsis</i> root-hair formation, and crossed lines to get a triple mutant the group needed.",
    "work.hiwi.fig": "<i>Lotus japonicus</i> root inoculated with rhizobia: infection sites and developing nodules in blue",
    "work.hiwi.alt": "Lotus japonicus root inoculated with rhizobia, under the microscope",
    "work.hiwi.p1": "Alongside general lab support, I ran a project of my own on how karrikin signalling interacts with auxin and ethylene in root-hair formation. I worked with the <i>kai2</i>, <i>max2</i> and <i>smax1 smxl2</i> mutants under karrikin, auxin and ACC treatments at three potassium levels, and quantified the phenotypes with confocal microscopy and Fiji.",
    "work.hiwi.p2": "I also genotyped in 96-well plates, crossed lines to get a triple mutant the group needed, and helped with the mycorrhiza experiments in <i>Lotus japonicus</i>: hairy roots with <i>A. rhizogenes</i>, inoculation, staining and quantification of colonisation.",

    "work.root.title": "Drought in maize and sunflower",
    "work.root.meta": "Research project · <a href=\"https://www.mls.ls.tum.de/en/rsi/\" target=\"_blank\" rel=\"noopener\">Root-Soil Interaction</a>, TUM · with Mutez A. Ahmed and Mohanned Abdalla · Jul – Sep 2022 · grade 1.3",
    "work.root.sum": "I designed and ran, on my own, a drought experiment on maize and sunflower, two species that respond differently to water shortage, in two soil types.",
    "work.root.fig": "Maize and sunflower on balances in the growth chamber",
    "work.root.alt": "Maize and sunflower pots on balances in a growth chamber",
    "work.root.p1": "Maize and sunflower respond to drought differently (one is isohydric, the other anisohydric), and the project compared that response in two soil types. I designed and ran the experiment on my own, from preparing the substrates to harvesting the roots.",
    "work.root.p2": "I tracked soil moisture with TEROS 10 and TEROS 21 sensors and transpiration with continuously logging balances, and every 48 h measured the plants with a Scholander chamber, a porometer and SPAD. I also took samples for ABA analysis. Then I cleaned and analysed the data in R and wrote the report.",

    "work.smart.title": "Drone-measured canopy height as a proxy for wheat biomass",
    "work.smart.meta": "Research project · <a href=\"https://www.lse.ls.tum.de/en/pag/\" target=\"_blank\" rel=\"noopener\">Precision Agriculture</a>, TUM · with Kang Yu · Feb – Jun 2024 · grade 1.3",
    "work.smart.sum": "As a team of five, we tested on 216 wheat plots whether drone-measured canopy height can be used to estimate biomass. We also found that 120 kg N/ha gave the same yield as 180.",
    "work.smart.fig": "Wheat plots in the trial",
    "work.smart.alt": "Wheat plots in the field trial",
    "work.smart.p1": "If canopy height measured from a drone can predict biomass, a whole field can be phenotyped without cutting plants. We tested this as a team of five on 216 plots of winter wheat (18 varieties and 3 nitrogen rates). I collected field data: height, SPAD, chlorophyll with Dualex, fresh and dry biomass and senescence.",
    "work.smart.p2": "Drone-derived height correlated with height measured in the field (r up to 0.78), and SPAD with biomass (r ≈ 0.90). We also found that 120 kg N/ha gave the same yield as 180 kg N/ha, a third less fertiliser. I did the statistical analysis with the rest of the team and wrote the methods and conclusions of the report.",

    "work.uco.title": "A ureide-metabolism enzyme in <i>E. coli</i>",
    "work.uco.meta": "Undergraduate research student and final-year thesis · <a href=\"https://www.uco.es/botanica/\" target=\"_blank\" rel=\"noopener\">Plant Physiology</a>, University of Córdoba · with Alfonso Muñoz and G. Gálvez · 2019 – 2020",
    "work.uco.sum": "I cloned an <i>Arabidopsis</i> ureide-metabolism enzyme, expressed it in <i>E. coli</i> and detected it by Western blot. When COVID-19 closed the labs, the thesis became a scientific-technical proposal (9.4/10).",
    "work.uco.fig": "Western blot set-up",
    "work.uco.alt": "Western blot tank with the leads connected",
    "work.uco.p1": "The group was studying an alternative route for ureide use in plants, which required producing <i>Arabidopsis</i> ureidoglycine aminohydrolase in <i>E. coli</i>. I amplified the gene from leaf cDNA, cloned it by Gateway into a His-tagged expression vector (checking each step by colony PCR, restriction digest and sequencing), induced expression with IPTG and detected the 37 kDa protein by SDS-PAGE, Coomassie staining and anti-His Western blot.",
    "work.uco.p2": "I had already designed the purification and activity assays when COVID-19 closed the labs. The thesis, funded by a Fundación Torres Gutiérrez excellence grant, ended up as a scientific-technical proposal and was graded 9.4/10.",

    "edu.title": "Education",
    "edu.msc.title": "<a href=\"https://www.tum.de/en/studies/degree-programs/detail/agricultural-biosciences-master-of-science-msc\" target=\"_blank\" rel=\"noopener\">M.Sc. Agricultural Biosciences</a>",
    "edu.msc.meta": "<a href=\"https://www.tum.de/en/\" target=\"_blank\" rel=\"noopener\">Technical University of Munich (TUM)</a>, Freising · 120 ECTS · grade 1.8 (German scale, 1.0 is best) · taught in English",
    "edu.bsc.title": "B.Sc. Biology",
    "edu.bsc.meta": "<a href=\"https://www.uco.es/\" target=\"_blank\" rel=\"noopener\">University of Córdoba</a> · 240 ECTS · grade 7.19/10 · final-year thesis on nitrogen metabolism in plants (9.4) · Fundación Torres Gutiérrez excellence grant (2019/20), awarded on academic record and project",

    "skills.title": "Skills",
    "skills.lab.title": "Laboratory",
    "skills.lab.body": "CRISPR/Cas9 in filamentous fungi and in plants · gRNA design · Golden Gate, Gibson and Gateway cloning · PEG-mediated protoplast transformation, <i>E. coli</i>, <i>Agrobacterium tumefaciens</i> and <i>rhizogenes</i>, biolistics and electroporation · recombinant protein expression and detection (His-tag, SDS-PAGE, Western blot) · DNA and RNA extraction · HPAEC-PAD · plant immunity assays (calcium, ROS, ethylene, MAP kinases) · mammalian cell culture",
    "skills.plants.title": "Plants and phenotyping",
    "skills.plants.body": "<i>Arabidopsis</i>, <i>Lotus japonicus</i>, maize, sunflower and wheat · plates, growth chambers, glasshouses and field trials · genotyping and crossing · mycorrhizal staining and quantification · confocal microscopy · TEROS soil sensors, Scholander chamber, porometer, SPAD and Dualex",
    "skills.data.title": "Data",
    "skills.data.body": "R (ANOVA, linear and mixed models, regression) · Python · Fiji/ImageJ · RNA-seq and differential expression · Benchling, BLAST, AlphaFold, Foldseek · LaTeX",
    "skills.lang.title": "Languages",
    "skills.lang.body": "Spanish (native) · English C1 · German A2 · Chinese A1",

    "beyond.title": "Outside the lab",
    "beyond.teach.title": "Teaching",
    "beyond.teach.body": "In 2024 I helped teach TUM's <i>Practical Course of Fungal Genetics</i>: explaining techniques to master's students, working with them at the bench and going through the results together. Before that I spent four years coaching debate and public speaking for university and secondary-school students in Córdoba, and volunteered to do the same at the city's prison.",
    "beyond.debate.title": "Debating",
    "beyond.debate.body": "My team was runner-up at the 6th “Séneca” National Debating Tournament (2017), and in 2016 I competed at the World Universities Debating Championship in Spanish. I was also a student collaborator at the University of Córdoba's debating society.",
    "beyond.rep.title": "Student representation",
    "beyond.rep.body": "I was president of the Student Council of the Faculty of Sciences at the University of Córdoba in 2016/17, after a year as vice-president.",
    "beyond.outreach.title": "Science outreach",
    "beyond.outreach.body": "In 2019 I won the Biology prize at “La Tabla Periódica es mía”, the Faculty of Sciences' science-monologue competition. I've also given the occasional interview on Cadena SER and Paradigma Radio about chemophobia and about science and debating.",

    "contact.title": "Contact",
    "contact.body": "I'm looking for a PhD position or an R&amp;D job in plant or fungal molecular biology, biotechnology or data analysis, ideally in Madrid. I'm most interested in projects with a practical or industrial application. If you have a position or a project I might fit into, please get in touch."
  }
};

/* --------- Aplicar un idioma --------- */
function aplicarIdioma(lang){
  if (!TEXTOS[lang]) { lang = "es"; }
  var t = TEXTOS[lang];

  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-lang", lang);
  document.title = t["meta.title"];

  // Textos del cuerpo
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var clave = el.getAttribute("data-i18n");
    if (t[clave] !== undefined) { el.innerHTML = t[clave]; }
  });

  // Atributos title
  document.querySelectorAll("[data-i18n-title]").forEach(function(el){
    var clave = el.getAttribute("data-i18n-title");
    if (t[clave] !== undefined) { el.setAttribute("title", t[clave]); }
  });

  // Textos alternativos de las imágenes
  document.querySelectorAll("[data-i18n-alt]").forEach(function(el){
    var clave = el.getAttribute("data-i18n-alt");
    if (t[clave] !== undefined) { el.setAttribute("alt", t[clave]); }
  });

  // Etiquetas meta (descripción y Open Graph)
  document.querySelectorAll("[data-i18n-meta]").forEach(function(el){
    var clave = el.getAttribute("data-i18n-meta");
    if (t[clave] !== undefined) { el.setAttribute("content", t[clave]); }
  });

  // El CV cambia de archivo según el idioma
  var cv = lang === "en" ? "assets/CV_Diego_Ochoa_EN.pdf" : "assets/CV_Diego_Ochoa_ES.pdf";
  document.querySelectorAll("#cv-link, #cv-link-2").forEach(function(el){ el.href = cv; });

  // Botones del selector
  document.querySelectorAll("[data-set-lang]").forEach(function(btn){
    var activo = btn.getAttribute("data-set-lang") === lang;
    btn.classList.toggle("is-active", activo);
    btn.setAttribute("aria-pressed", activo ? "true" : "false");
  });

  try { localStorage.setItem("idioma", lang); } catch (e) {}
}

/* --------- Arranque --------- */
(function(){
  var guardado = null;
  try { guardado = localStorage.getItem("idioma"); } catch (e) {}

  var porDefecto = guardado
    || (navigator.language && navigator.language.toLowerCase().indexOf("es") === 0 ? "es" : "en");

  aplicarIdioma(porDefecto);

  document.querySelectorAll("[data-set-lang]").forEach(function(btn){
    btn.addEventListener("click", function(){
      aplicarIdioma(btn.getAttribute("data-set-lang"));
    });
  });

  // Al imprimir, se abren los desplegables de los proyectos
  window.addEventListener("beforeprint", function(){
    document.querySelectorAll(".card details").forEach(function(d){ d.open = true; });
  });
})();
