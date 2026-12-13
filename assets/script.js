/* =========================================================
   Selector de idioma.

   Cómo funciona: cada elemento traducible del HTML lleva un
   atributo data-i18n="clave". Aquí abajo, el objeto TEXTOS
   guarda la versión española y la inglesa de cada clave.
   Para cambiar un texto de la web, búscalo por su clave y
   edítalo en los dos idiomas. Se admite HTML dentro del
   texto (por ejemplo <i>Arabidopsis</i> o <b>8 cepas</b>).
   ========================================================= */

var TEXTOS = {
  es: {
    "meta.title": "Diego Ochoa Domínguez — Biología molecular de plantas y hongos",
    "meta.ogTitle": "Diego Ochoa Domínguez — Biología molecular de plantas y hongos",
    "meta.description": "Biólogo y M.Sc. en Agricultural Biosciences (TUM). Edición con CRISPR/Cas9 en hongos filamentosos y plantas, fisiología vegetal y análisis de datos. Madrid.",

    "nav.skip": "Saltar al contenido",
    "nav.about": "Sobre mí",
    "nav.research": "Investigación",
    "nav.skills": "Competencias",
    "nav.beyond": "Más allá del laboratorio",
    "nav.contact": "Contacto",

    "hero.eyebrow": "Madrid · España",
    "hero.lede": "Biólogo y M.Sc. en Agricultural Biosciences por la TUM. Trabajo en biología molecular de plantas y hongos —edición genética, fisiología y análisis de datos— y busco un doctorado o un puesto de I+D donde seguir haciéndolo.",
    "hero.ctaWork": "Ver experiencia",
    "hero.ctaCv": "Descargar CV",
    "social.email": "Correo",
    "social.emailLabel": "Correo",

    "about.title": "Sobre mí",
    "about.p1": "Estudié Biología en la Universidad de Córdoba y me fui a Múnich a hacer el máster en Agricultural Biosciences de la TUM, que terminé en 2025. Desde entonces vivo en Madrid.",
    "about.p2": "Mi trabajo ha ido de la ingeniería genética de hongos filamentosos a la fisiología de las raíces: edito genes con CRISPR/Cas9, clono y expreso proteínas, fenotipo plantas en placa, cámara, invernadero y campo, y analizo los datos en R y Python.",
    "about.p3": "Me interesa en particular cómo las plantas y los hongos mueven e interpretan los compuestos de su entorno: azúcares de la pared vegetal, hormonas, nutrientes del suelo. Las cinco entradas de abajo son los proyectos en los que he hecho ese trabajo.",
    "about.p4": "Fuera del laboratorio he enseñado y he debatido bastante, y eso se nota cuando toca explicar un resultado o defenderlo.",

    "work.title": "Experiencia investigadora",

    "work.tfm.title": "Ingeniería metabólica de <i>Aspergillus niger</i> — Trabajo Fin de Máster",
    "work.tfm.meta": "Fungal Biotechnology in Wood Science, TUM · Prof. J. Philipp Benz y Dra. Elisabeth Tamayo · jul 2024 – mar 2025",
    "work.tfm.problem": "<i>A. niger</i> convierte residuos agrícolas ricos en pectina en ácido D-galacturónico, pero no se sabía qué transportadores lo meten en la célula.",
    "work.tfm.r1": "Generé <b>8 cepas mutantes</b> con CRISPR/Cas9 —dobles y un triple mutante de los transportadores <i>gat</i>— diseñando 4 gRNAs nuevos y ensamblando unos 15 plásmidos por Golden Gate y Gibson.",
    "work.tfm.r2": "Reduje el ensayo de captación de azúcares <b>de varios días a 30–60 minutos</b>, en placa de 24 pocillos y con cuantificación por HPAEC-PAD.",
    "work.tfm.r3": "Interpreté los datos de RNA-seq hasta reducir <b>158 genes diferencialmente expresados a 2 transportadores MFS candidatos</b>, con modelado estructural en AlphaFold y Foldseek.",
    "work.tfm.r4": "Descubrí que la cepa base del grupo estaba <b>mal identificada</b>, lo que obligó a reinterpretar experimentos anteriores.",

    "work.hiwi.title": "Desarrollo radicular y señalización por karrikinas — Asistente de investigación",
    "work.hiwi.meta": "Plant Genetics, TUM · Prof. Caroline Gutjahr · may 2022 – mar 2023",
    "work.hiwi.problem": "Las karrikinas regulan el desarrollo de la raíz de <i>Arabidopsis</i>, y la pregunta era cómo se cruza esa vía con las de auxina y etileno en la formación de pelos radiculares.",
    "work.hiwi.r1": "Llevé un <b>proyecto propio</b> con los mutantes <i>kai2</i>, <i>max2</i> y <i>smax1 smxl2</i>, combinando tratamientos de karrikina, auxina y ACC con tres niveles de potasio, y cuantifiqué los fenotipos con microscopía confocal y Fiji.",
    "work.hiwi.r2": "Genotipé en placas de 96 pocillos y crucé líneas hasta obtener un <b>triple mutante</b> que el grupo necesitaba.",
    "work.hiwi.r3": "Di apoyo técnico en simbiosis micorrícica con <i>Lotus japonicus</i>: raíces pilosas transformadas con <i>A. rhizogenes</i>, inoculación, tinción y cuantificación de la colonización.",

    "work.root.title": "Estrés hídrico en maíz y girasol — Proyecto de investigación",
    "work.root.meta": "Root-Soil Interaction, TUM · Prof. Mutez A. Ahmed y Dr. Mohanned Abdalla · jul – sep 2022 · nota 1,3",
    "work.root.problem": "Maíz y girasol gestionan la sequía con estrategias distintas —isohídrica y anisohídrica—, y el proyecto medía esa diferencia en dos tipos de suelo.",
    "work.root.r1": "<b>Diseñé y ejecuté el ensayo entero yo solo</b>, de la preparación de sustratos a la cosecha del sistema radicular.",
    "work.root.r2": "Monitoricé el suelo con sensores TEROS 10 y TEROS 21 y la transpiración con balanzas de registro continuo, y seguí las plantas cada 48 h con cámara de Scholander, porómetro y SPAD.",
    "work.root.r3": "Limpié y analicé los datos en R, y escribí el informe.",

    "work.smart.title": "Altura de cubierta por dron como predictor de biomasa — Proyecto de investigación",
    "work.smart.meta": "Precision Agriculture, TUM · Prof. Kang Yu · feb – jun 2024 · nota 1,3",
    "work.smart.problem": "Si la altura de la cubierta medida desde un dron predice la biomasa, se puede fenotipar un campo entero sin cortarlo. Lo probamos en <b>216 parcelas</b> de trigo de invierno: 18 variedades por 3 dosis de nitrógeno.",
    "work.smart.r1": "Tomé datos de campo —altura, SPAD, clorofila con Dualex, biomasa fresca y seca, senescencia— en un equipo de cinco personas.",
    "work.smart.r2": "La altura estimada por dron se correlacionó con la medida en campo (r hasta 0,78) y el SPAD con la biomasa (r ≈ 0,90); <b>120 kg N/ha rindieron igual que 180</b>, es decir, un tercio menos de fertilizante.",
    "work.smart.r3": "Hice el análisis estadístico con el equipo y redacté los métodos y las conclusiones del informe.",

    "work.uco.title": "Expresión de una enzima del metabolismo del nitrógeno — Alumno Interno",
    "work.uco.meta": "Fisiología Vegetal, Universidad de Córdoba · Dr. Alfonso Muñoz · 2019 – 2020",
    "work.uco.problem": "Para estudiar una ruta alternativa del uso de ureidos en la planta hacía falta producir en <i>E. coli</i> la ureidoglicina aminohidrolasa de <i>Arabidopsis</i>.",
    "work.uco.r1": "Amplifiqué el gen desde cDNA de hoja y lo cloné por Gateway hasta un vector de expresión con cola de histidinas, verificando cada paso por PCR de colonia, digestión y secuenciación.",
    "work.uco.r2": "Induje la expresión con IPTG y detecté la proteína (37 kDa) por SDS-PAGE, Coomassie y Western blot anti-His.",
    "work.uco.r3": "La purificación y los ensayos de actividad quedaron diseñados, pero el cierre de los laboratorios por la COVID-19 impidió hacerlos; el TFG se reformuló como propuesta científico-técnica y obtuvo un 9,4.",

    "edu.title": "Formación",
    "edu.msc.title": "M.Sc. Agricultural Biosciences",
    "edu.msc.meta": "Technical University of Munich (TUM), Freising · 120 ECTS · nota media 1,8 (escala alemana, 1,0 = máximo) · impartido íntegramente en inglés",
    "edu.bsc.title": "Grado en Biología",
    "edu.bsc.meta": "Universidad de Córdoba · 240 ECTS · nota media 7,19/10 · Trabajo Fin de Grado sobre metabolismo del nitrógeno en plantas (9,4)",

    "skills.title": "Competencias",
    "skills.lab.title": "Laboratorio",
    "skills.lab.body": "CRISPR/Cas9 en hongos filamentosos y en plantas · diseño de gRNAs · clonaje Golden Gate, Gibson y Gateway · transformación de protoplastos con PEG, <i>E. coli</i>, <i>Agrobacterium tumefaciens</i> y <i>rhizogenes</i>, biolística y electroporación · expresión y detección de proteínas recombinantes (His-tag, SDS-PAGE, Western blot) · extracción de DNA y RNA y control de calidad · HPAEC-PAD · ensayos de inmunidad vegetal (calcio, ROS, etileno, MAP quinasas) · cultivo celular de mamífero",
    "skills.plants.title": "Plantas y fenotipado",
    "skills.plants.body": "<i>Arabidopsis</i>, <i>Lotus japonicus</i>, maíz, girasol y trigo · cultivo en placa, cámara, invernadero y campo · genotipado y cruzamientos · tinción y cuantificación de micorrizas · microscopía confocal · sensores de suelo TEROS, cámara de Scholander, porómetro, SPAD y Dualex",
    "skills.data.title": "Datos",
    "skills.data.body": "R (ANOVA, modelos lineales y mixtos, regresión) · Python · Fiji/ImageJ · interpretación de RNA-seq y expresión diferencial · Benchling, BLAST, AlphaFold, Foldseek · LaTeX",
    "skills.lang.title": "Idiomas",
    "skills.lang.body": "Español nativo · inglés C1 (IELTS Academic 7,0; máster y cuatro años de trabajo en inglés) · alemán A2 · chino A1",

    "beyond.title": "Más allá del laboratorio",
    "beyond.teach.title": "Docencia",
    "beyond.teach.body": "Apoyo docente en el <i>Practical Course of Fungal Genetics</i> de la TUM (2024): explicar técnicas a estudiantes de máster, acompañarlos en el laboratorio y analizar los resultados con ellos. Antes, cuatro años formando en debate y oratoria a universitarios, a alumnado de institutos de Córdoba y, como voluntario, en el centro penitenciario de la ciudad.",
    "beyond.debate.title": "Debate",
    "beyond.debate.body": "Subcampeón, con mi equipo, del VI Torneo Nacional de Debate «Séneca» (2017) y participante en el Campeonato Mundial Universitario de Debate en Español (2016). Alumno Colaborador del Aula de Debate de la UCO.",
    "beyond.rep.title": "Representación",
    "beyond.rep.body": "Presidente del Consejo de Estudiantes de la Facultad de Ciencias de la Universidad de Córdoba (2016/17), tras un año de vicepresidente: representación en Junta de Facultad, coordinación de los delegados y gestión del presupuesto.",
    "beyond.outreach.title": "Divulgación",
    "beyond.outreach.body": "Premio del concurso de monólogos de divulgación «La Tabla Periódica es mía» de la Facultad de Ciencias (2019) y alguna entrevista en radio sobre quimiofobia y sobre ciencia y debate.",

    "contact.title": "Contacto",
    "contact.body": "Estoy buscando un doctorado o un puesto de I+D en biología molecular de plantas y hongos, biotecnología o análisis de datos. Si encaja algo de lo que hay aquí con lo que tienes entre manos, escríbeme."
  },

  en: {
    "meta.title": "Diego Ochoa Domínguez — Molecular biology of plants and fungi",
    "meta.ogTitle": "Diego Ochoa Domínguez — Molecular biology of plants and fungi",
    "meta.description": "Biologist with an M.Sc. in Agricultural Biosciences (TUM). CRISPR/Cas9 editing in filamentous fungi and plants, plant physiology and data analysis. Based in Madrid.",

    "nav.skip": "Skip to content",
    "nav.about": "About",
    "nav.research": "Research",
    "nav.skills": "Skills",
    "nav.beyond": "Beyond the lab",
    "nav.contact": "Contact",

    "hero.eyebrow": "Madrid · Spain",
    "hero.lede": "Biologist with an M.Sc. in Agricultural Biosciences from TUM. I work on the molecular biology of plants and fungi — genome editing, physiology and data analysis — and I am looking for a PhD position or an R&amp;D role to carry on doing it.",
    "hero.ctaWork": "See my research",
    "hero.ctaCv": "Download CV",
    "social.email": "Email",
    "social.emailLabel": "Email",

    "about.title": "About me",
    "about.p1": "I read Biology at the University of Córdoba and then moved to Munich for the M.Sc. in Agricultural Biosciences at TUM, which I finished in 2025. I have lived in Madrid since.",
    "about.p2": "My work has ranged from the genetic engineering of filamentous fungi to root physiology: I edit genes with CRISPR/Cas9, clone and express proteins, phenotype plants on plates, in growth chambers, glasshouses and the field, and analyse the data in R and Python.",
    "about.p3": "What interests me most is how plants and fungi move and read the compounds around them: cell-wall sugars, hormones, soil nutrients. The five entries below are the projects where I have done that work.",
    "about.p4": "Outside the lab I have taught and debated a fair amount, and it shows when a result has to be explained or defended.",

    "work.title": "Research experience",

    "work.tfm.title": "Metabolic engineering of <i>Aspergillus niger</i> — Master's thesis",
    "work.tfm.meta": "Fungal Biotechnology in Wood Science, TUM · Prof. J. Philipp Benz and Dr Elisabeth Tamayo · Jul 2024 – Mar 2025",
    "work.tfm.problem": "<i>A. niger</i> turns pectin-rich agricultural waste into D-galacturonic acid, but which transporters carry it into the cell was unknown.",
    "work.tfm.r1": "Generated <b>8 mutant strains</b> by CRISPR/Cas9 — double mutants and a triple mutant of the <i>gat</i> transporters — designing 4 new gRNAs and assembling some 15 plasmids by Golden Gate and Gibson.",
    "work.tfm.r2": "Cut the sugar-uptake assay <b>from several days to 30–60 minutes</b>, in a 24-well plate format with HPAEC-PAD quantification.",
    "work.tfm.r3": "Interpreted the RNA-seq data down from <b>158 differentially expressed genes to 2 candidate MFS transporters</b>, with structural modelling in AlphaFold and Foldseek.",
    "work.tfm.r4": "Found that the group's base strain had been <b>misidentified</b>, which meant earlier experiments had to be reinterpreted.",

    "work.hiwi.title": "Root development and karrikin signalling — Research assistant",
    "work.hiwi.meta": "Plant Genetics, TUM · Prof. Caroline Gutjahr · May 2022 – Mar 2023",
    "work.hiwi.problem": "Karrikins shape root development in <i>Arabidopsis</i>; the question was how that pathway meets auxin and ethylene signalling in root-hair formation.",
    "work.hiwi.r1": "Ran a <b>project of my own</b> on the <i>kai2</i>, <i>max2</i> and <i>smax1 smxl2</i> mutants, combining karrikin, auxin and ACC treatments with three potassium levels, and quantified the phenotypes by confocal microscopy and Fiji.",
    "work.hiwi.r2": "Genotyped in 96-well plates and crossed lines to obtain a <b>triple mutant</b> the group needed.",
    "work.hiwi.r3": "Gave technical support on arbuscular mycorrhizal symbiosis in <i>Lotus japonicus</i>: hairy roots transformed with <i>A. rhizogenes</i>, inoculation, staining and quantification of colonisation.",

    "work.root.title": "Drought stress in maize and sunflower — Research project",
    "work.root.meta": "Root-Soil Interaction, TUM · Prof. Mutez A. Ahmed and Dr Mohanned Abdalla · Jul – Sep 2022 · grade 1.3",
    "work.root.problem": "Maize and sunflower handle drought with different strategies — isohydric and anisohydric — and the project measured that difference in two soil types.",
    "work.root.r1": "<b>Designed and ran the whole experiment on my own</b>, from preparing the substrates to harvesting the root systems.",
    "work.root.r2": "Monitored the soil with TEROS 10 and TEROS 21 sensors and transpiration with continuously logging balances, and followed the plants every 48 h with a Scholander chamber, a porometer and SPAD.",
    "work.root.r3": "Cleaned and analysed the data in R, and wrote the report.",

    "work.smart.title": "Drone-measured canopy height as a predictor of biomass — Research project",
    "work.smart.meta": "Precision Agriculture, TUM · Prof. Kang Yu · Feb – Jun 2024 · grade 1.3",
    "work.smart.problem": "If canopy height measured from a drone predicts biomass, a whole field can be phenotyped without cutting it. We tested this across <b>216 plots</b> of winter wheat: 18 varieties by 3 nitrogen rates.",
    "work.smart.r1": "Collected field data — height, SPAD, chlorophyll with Dualex, fresh and dry biomass, senescence — in a team of five.",
    "work.smart.r2": "Drone-estimated height correlated with the field measurement (r up to 0.78) and SPAD with biomass (r ≈ 0.90); <b>120 kg N/ha yielded as much as 180</b>, a third less fertiliser.",
    "work.smart.r3": "Did the statistical analysis with the team and wrote the methods and conclusions of the report.",

    "work.uco.title": "Expression of a nitrogen-metabolism enzyme — Undergraduate research student",
    "work.uco.meta": "Plant Physiology, University of Córdoba · Dr Alfonso Muñoz · 2019 – 2020",
    "work.uco.problem": "Studying an alternative route of ureide use in the plant meant producing <i>Arabidopsis</i> ureidoglycine aminohydrolase in <i>E. coli</i>.",
    "work.uco.r1": "Amplified the gene from leaf cDNA and cloned it by Gateway into a His-tagged expression vector, checking every step by colony PCR, restriction digest and sequencing.",
    "work.uco.r2": "Induced expression with IPTG and detected the protein (37 kDa) by SDS-PAGE, Coomassie staining and anti-His Western blot.",
    "work.uco.r3": "Purification and activity assays were designed but could not be run, as COVID-19 closed the labs; the thesis was reframed as a scientific-technical proposal and graded 9.4/10.",

    "edu.title": "Education",
    "edu.msc.title": "M.Sc. Agricultural Biosciences",
    "edu.msc.meta": "Technical University of Munich (TUM), Freising · 120 ECTS · grade 1.8 (German scale, 1.0 = best) · taught entirely in English",
    "edu.bsc.title": "B.Sc. Biology",
    "edu.bsc.meta": "University of Córdoba · 240 ECTS · grade 7.19/10 · final-year thesis on nitrogen metabolism in plants (9.4)",

    "skills.title": "Skills",
    "skills.lab.title": "Laboratory",
    "skills.lab.body": "CRISPR/Cas9 in filamentous fungi and in plants · gRNA design · Golden Gate, Gibson and Gateway cloning · PEG-mediated protoplast transformation, <i>E. coli</i>, <i>Agrobacterium tumefaciens</i> and <i>rhizogenes</i>, biolistics and electroporation · recombinant protein expression and detection (His-tag, SDS-PAGE, Western blot) · DNA and RNA extraction and quality control · HPAEC-PAD · plant immunity assays (calcium, ROS, ethylene, MAP kinases) · mammalian cell culture",
    "skills.plants.title": "Plants and phenotyping",
    "skills.plants.body": "<i>Arabidopsis</i>, <i>Lotus japonicus</i>, maize, sunflower and wheat · plates, growth chambers, glasshouses and field trials · genotyping and crossing · mycorrhizal staining and quantification · confocal microscopy · TEROS soil sensors, Scholander chamber, porometer, SPAD and Dualex",
    "skills.data.title": "Data",
    "skills.data.body": "R (ANOVA, linear and mixed models, regression) · Python · Fiji/ImageJ · RNA-seq and differential expression interpretation · Benchling, BLAST, AlphaFold, Foldseek · LaTeX",
    "skills.lang.title": "Languages",
    "skills.lang.body": "Spanish native · English C1 (IELTS Academic 7.0; master's degree and four years of work in English) · German A2 · Chinese A1",

    "beyond.title": "Beyond the lab",
    "beyond.teach.title": "Teaching",
    "beyond.teach.body": "Teaching assistant on TUM's <i>Practical Course of Fungal Genetics</i> (2024): explaining techniques to master's students, working alongside them at the bench and going through the results together. Before that, four years training university and secondary-school students in debate and public speaking in Córdoba, and volunteering to do the same at the city's prison.",
    "beyond.debate.title": "Debating",
    "beyond.debate.body": "Runner-up with my team at the 6th «Séneca» National Debating Tournament (2017) and a competitor at the World Universities Debating Championship in Spanish (2016). Student collaborator at the University of Córdoba's Debating Society.",
    "beyond.rep.title": "Student representation",
    "beyond.rep.body": "President of the Student Council of the Faculty of Sciences at the University of Córdoba (2016/17), after a year as vice-president: representing students on the Faculty Board, coordinating class representatives and managing the budget.",
    "beyond.outreach.title": "Science outreach",
    "beyond.outreach.body": "Winner of the Faculty of Sciences' «La Tabla Periódica es mía» science-monologue competition (2019), and the odd radio interview on chemophobia and on science and debating.",

    "contact.title": "Contact",
    "contact.body": "I am looking for a PhD position or an R&amp;D role in the molecular biology of plants and fungi, biotechnology or data analysis. If anything here fits what you are working on, do get in touch."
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
})();
