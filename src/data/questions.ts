import { ExamSection, Question } from '../types/exam';

export const EXAM_SECTIONS: ExamSection[] = [
  {
    id: 'cho',
    partLabel: 'Part 1',
    title: 'CHO Metabolism and Chemistry',
    shortTitle: 'CHO Metabolism',
    questionCount: 15,
    startQuestion: 1,
    endQuestion: 15,
  },
  {
    id: 'lipid',
    partLabel: 'Part 2',
    title: 'Lipid Metabolism and Chemistry',
    shortTitle: 'Lipid Metabolism',
    questionCount: 15,
    startQuestion: 16,
    endQuestion: 30,
  },
  {
    id: 'protein',
    partLabel: 'Part 3',
    title: 'Protein Metabolism and Chemistry',
    shortTitle: 'Protein Metabolism',
    questionCount: 15,
    startQuestion: 31,
    endQuestion: 45,
  },
  {
    id: 'vitamins',
    partLabel: 'Part 4',
    title: 'Vitamins, Enzymes and Genetics',
    shortTitle: 'Vitamins & Genetics',
    questionCount: 15,
    startQuestion: 46,
    endQuestion: 60,
  },
];

export const EXAM_QUESTIONS: Question[] = [
  // Part 1 – CHO Metabolism and Chemistry (Q1–Q15)
  {
    id: 1,
    sectionId: 'cho',
    prompt: 'Which enzyme catalyzes the rate-limiting step of glycolysis?',
    options: [
      { key: 'A', text: 'Hexokinase' },
      { key: 'B', text: 'Phosphofructokinase-1' },
      { key: 'C', text: 'Aldolase' },
      { key: 'D', text: 'Pyruvate kinase' },
    ],
    correctOption: 'B',
    explanation:
      'Phosphofructokinase-1 (PFK-1) catalyzes the committed, rate-limiting phosphorylation of fructose-6-phosphate to fructose-1,6-bisphosphate, tightly regulated by ATP, AMP, citrate, and fructose-2,6-bisphosphate.',
  },
  {
    id: 2,
    sectionId: 'cho',
    prompt: 'The major product of the pentose phosphate pathway required for fatty acid synthesis is:',
    options: [
      { key: 'A', text: 'ATP' },
      { key: 'B', text: 'NADPH' },
      { key: 'C', text: 'FADH₂' },
      { key: 'D', text: 'Acetyl-CoA' },
    ],
    correctOption: 'B',
    explanation:
      'The oxidative phase of the pentose phosphate pathway generates cytosolic NADPH, which provides the reducing equivalents necessary for reductive biosynthesis such as fatty acid and cholesterol synthesis.',
  },
  {
    id: 3,
    sectionId: 'cho',
    prompt: 'Which enzyme converts pyruvate into oxaloacetate?',
    options: [
      { key: 'A', text: 'Pyruvate kinase' },
      { key: 'B', text: 'Pyruvate carboxylase' },
      { key: 'C', text: 'PEP carboxykinase' },
      { key: 'D', text: 'Lactate dehydrogenase' },
    ],
    correctOption: 'B',
    explanation:
      'Pyruvate carboxylase is a biotin-dependent mitochondrial enzyme that carboxylates pyruvate to oxaloacetate using ATP and CO₂, serving both gluconeogenesis and anaplerosis of the TCA cycle.',
  },
  {
    id: 4,
    sectionId: 'cho',
    prompt: 'Which of the following is a non-reducing sugar?',
    options: [
      { key: 'A', text: 'Maltose' },
      { key: 'B', text: 'Lactose' },
      { key: 'C', text: 'Sucrose' },
      { key: 'D', text: 'Glucose' },
    ],
    correctOption: 'C',
    explanation:
      'Sucrose is a disaccharide linked via an α(1→2)β glycosidic bond between both anomeric carbons of glucose and fructose, leaving no free hemiacetal/hemiketal group to act as a reducing agent.',
  },
  {
    id: 5,
    sectionId: 'cho',
    prompt: 'The major site of glycogen storage in the body is:',
    options: [
      { key: 'A', text: 'Liver and skeletal muscle' },
      { key: 'B', text: 'Kidney and brain' },
      { key: 'C', text: 'Heart and lungs' },
      { key: 'D', text: 'Pancreas and spleen' },
    ],
    correctOption: 'A',
    explanation:
      'Skeletal muscle holds the largest total mass of glycogen (for local contraction energy), while the liver has the highest glycogen concentration by weight (to maintain blood glucose homeostasis).',
  },
  {
    id: 6,
    sectionId: 'cho',
    prompt: 'Which enzyme is deficient in von Gierke disease?',
    options: [
      { key: 'A', text: 'Glucose-6-phosphatase' },
      { key: 'B', text: 'Muscle phosphorylase' },
      { key: 'C', text: 'Debranching enzyme' },
      { key: 'D', text: 'Branching enzyme' },
    ],
    correctOption: 'A',
    explanation:
      'von Gierke disease (Glycogen Storage Disease Type Ia) is caused by glucose-6-phosphatase deficiency, preventing free glucose release from both glycogenolysis and gluconeogenesis in the liver.',
  },
  {
    id: 7,
    sectionId: 'cho',
    prompt: 'The end product of anaerobic glycolysis in red blood cells is:',
    options: [
      { key: 'A', text: 'Acetyl-CoA' },
      { key: 'B', text: 'Lactate' },
      { key: 'C', text: 'Citrate' },
      { key: 'D', text: 'Oxaloacetate' },
    ],
    correctOption: 'B',
    explanation:
      'Mature erythrocytes lack mitochondria and rely entirely on anaerobic glycolysis; pyruvate is reduced to lactate by lactate dehydrogenase to regenerate NAD⁺ needed to sustain GAPDH.',
  },
  {
    id: 8,
    sectionId: 'cho',
    prompt: 'Which hormone promotes hepatic gluconeogenesis?',
    options: [
      { key: 'A', text: 'Insulin' },
      { key: 'B', text: 'Glucagon' },
      { key: 'C', text: 'Calcitonin' },
      { key: 'D', text: 'Oxytocin' },
    ],
    correctOption: 'B',
    explanation:
      'Glucagon increases hepatic cAMP and activates PKA, lowering fructose-2,6-bisphosphate and inducing gluconeogenic enzymes such as PEPCK and glucose-6-phosphatase during fasting.',
  },
  {
    id: 9,
    sectionId: 'cho',
    prompt: 'Fructose metabolism in the liver initially involves:',
    options: [
      { key: 'A', text: 'Hexokinase only' },
      { key: 'B', text: 'Fructokinase' },
      { key: 'C', text: 'Glucokinase' },
      { key: 'D', text: 'Lactase' },
    ],
    correctOption: 'B',
    explanation:
      'Hepatic fructokinase (ketohexokinase) rapidly phosphorylates fructose to fructose-1-phosphate, which is subsequently cleaved by aldolase B into DHAP and glyceraldehyde.',
  },
  {
    id: 10,
    sectionId: 'cho',
    prompt: 'Which enzyme converts galactose-1-phosphate to glucose-1-phosphate through the Leloir pathway?',
    options: [
      { key: 'A', text: 'Galactose-1-phosphate uridyltransferase' },
      { key: 'B', text: 'Galactokinase' },
      { key: 'C', text: 'Aldolase B' },
      { key: 'D', text: 'Hexokinase' },
    ],
    correctOption: 'A',
    explanation:
      'Galactose-1-phosphate uridyltransferase (GALT) exchanges galactose-1-phosphate with UDP-glucose to produce glucose-1-phosphate and UDP-galactose; GALT deficiency causes classic galactosemia.',
  },
  {
    id: 11,
    sectionId: 'cho',
    prompt: 'The Cori cycle transports which metabolite from muscle to liver?',
    options: [
      { key: 'A', text: 'Acetyl-CoA' },
      { key: 'B', text: 'Lactate' },
      { key: 'C', text: 'Glycogen' },
      { key: 'D', text: 'Citrate' },
    ],
    correctOption: 'B',
    explanation:
      'In the Cori cycle, lactate generated by anaerobic glycolysis in exercising skeletal muscle travels via the bloodstream to the liver, where gluconeogenesis converts it back to glucose.',
  },
  {
    id: 12,
    sectionId: 'cho',
    prompt: 'Which transporter is insulin-dependent in skeletal muscle?',
    options: [
      { key: 'A', text: 'GLUT1' },
      { key: 'B', text: 'GLUT2' },
      { key: 'C', text: 'GLUT3' },
      { key: 'D', text: 'GLUT4' },
    ],
    correctOption: 'D',
    explanation:
      'GLUT4 is stored in intracellular vesicles in skeletal muscle and adipose tissue and translocates to the plasma membrane in response to insulin signaling (or muscle contraction).',
  },
  {
    id: 13,
    sectionId: 'cho',
    prompt: 'The main function of the oxidative phase of the pentose phosphate pathway is production of:',
    options: [
      { key: 'A', text: 'NADPH' },
      { key: 'B', text: 'ATP' },
      { key: 'C', text: 'Lactate' },
      { key: 'D', text: 'Glycogen' },
    ],
    correctOption: 'A',
    explanation:
      'The irreversible oxidative reactions (G6PD and 6-phosphogluconate dehydrogenase) generate 2 molecules of NADPH per glucose-6-phosphate along with ribulose-5-phosphate.',
  },
  {
    id: 14,
    sectionId: 'cho',
    prompt: 'Which enzyme converts glycogen-derived glucose-1-phosphate to glucose-6-phosphate?',
    options: [
      { key: 'A', text: 'Phosphoglucomutase' },
      { key: 'B', text: 'Glycogen synthase' },
      { key: 'C', text: 'Hexokinase' },
      { key: 'D', text: 'Glucose-6-phosphatase' },
    ],
    correctOption: 'A',
    explanation:
      'Phosphoglucomutase catalyzes the reversible isomerization between glucose-1-phosphate (from glycogen phosphorylase) and glucose-6-phosphate via a glucose-1,6-bisphosphate intermediate.',
  },
  {
    id: 15,
    sectionId: 'cho',
    prompt: 'Which enzyme bypasses the PFK-1 step during gluconeogenesis?',
    options: [
      { key: 'A', text: 'Fructose-1,6-bisphosphatase' },
      { key: 'B', text: 'Pyruvate kinase' },
      { key: 'C', text: 'Hexokinase' },
      { key: 'D', text: 'Aldolase' },
    ],
    correctOption: 'A',
    explanation:
      'Fructose-1,6-bisphosphatase (FBPase-1) hydrolyzes fructose-1,6-bisphosphate to fructose-6-phosphate, bypassing the irreversible PFK-1 step of glycolysis.',
  },

  // Part 2 – Lipid Metabolism and Chemistry (Q16–Q30)
  {
    id: 16,
    sectionId: 'lipid',
    prompt: 'The rate-limiting enzyme of cholesterol synthesis is:',
    options: [
      { key: 'A', text: 'HMG-CoA reductase' },
      { key: 'B', text: 'Lipase' },
      { key: 'C', text: 'Acetyl-CoA carboxylase' },
      { key: 'D', text: 'Lecithinase' },
    ],
    correctOption: 'A',
    explanation:
      'HMG-CoA reductase converts HMG-CoA to mevalonate using 2 NADPH in the smooth ER, serving as the primary regulated and rate-limiting step of de novo cholesterol biosynthesis.',
  },
  {
    id: 17,
    sectionId: 'lipid',
    prompt: 'The rate-limiting enzyme of fatty acid synthesis is:',
    options: [
      { key: 'A', text: 'Fatty acid synthase' },
      { key: 'B', text: 'Acetyl-CoA carboxylase' },
      { key: 'C', text: 'Hormone-sensitive lipase' },
      { key: 'D', text: 'Carnitine acyltransferase I' },
    ],
    correctOption: 'B',
    explanation:
      'Acetyl-CoA carboxylase (ACC) is a biotin-dependent enzyme that converts acetyl-CoA to malonyl-CoA; it is activated by citrate/insulin and inhibited by palmitoyl-CoA/AMPK.',
  },
  {
    id: 18,
    sectionId: 'lipid',
    prompt: 'Which lipoprotein transports dietary triacylglycerol?',
    options: [
      { key: 'A', text: 'LDL' },
      { key: 'B', text: 'HDL' },
      { key: 'C', text: 'Chylomicrons' },
      { key: 'D', text: 'VLDL' },
    ],
    correctOption: 'C',
    explanation:
      'Chylomicrons are assembled in intestinal enterocytes (with ApoB-48) to package and transport absorbed dietary triacylglycerols and fat-soluble vitamins through lymph into circulation.',
  },
  {
    id: 19,
    sectionId: 'lipid',
    prompt: 'Which lipoprotein is primarily responsible for reverse cholesterol transport?',
    options: [
      { key: 'A', text: 'LDL' },
      { key: 'B', text: 'HDL' },
      { key: 'C', text: 'VLDL' },
      { key: 'D', text: 'Chylomicrons' },
    ],
    correctOption: 'B',
    explanation:
      'High-density lipoprotein (HDL) collects excess unesterified cholesterol from peripheral tissues, esterifies it via LCAT (activated by ApoA-I), and returns it to the liver for excretion.',
  },
  {
    id: 20,
    sectionId: 'lipid',
    prompt: 'Beta-oxidation of fatty acids mainly occurs in the:',
    options: [
      { key: 'A', text: 'Cytoplasm' },
      { key: 'B', text: 'Mitochondrial matrix' },
      { key: 'C', text: 'Nucleus' },
      { key: 'D', text: 'Golgi apparatus' },
    ],
    correctOption: 'B',
    explanation:
      'While fatty acid activation occurs on the outer mitochondrial membrane/cytosol, the four recurring steps of β-oxidation take place within the mitochondrial matrix.',
  },
  {
    id: 21,
    sectionId: 'lipid',
    prompt: 'Carnitine is required for transport of:',
    options: [
      { key: 'A', text: 'Short-chain fatty acids' },
      { key: 'B', text: 'Long-chain fatty acyl groups' },
      { key: 'C', text: 'Glucose' },
      { key: 'D', text: 'Cholesterol' },
    ],
    correctOption: 'B',
    explanation:
      'Long-chain fatty acyl-CoAs cannot cross the inner mitochondrial membrane directly and must be converted to acylcarnitine by CPT-I for translocation via the carnitine shuttle.',
  },
  {
    id: 22,
    sectionId: 'lipid',
    prompt: 'Which enzyme releases fatty acids from triacylglycerol in adipose tissue?',
    options: [
      { key: 'A', text: 'Hormone-sensitive lipase' },
      { key: 'B', text: 'Pancreatic amylase' },
      { key: 'C', text: 'HMG-CoA reductase' },
      { key: 'D', text: 'Lipoprotein lipase' },
    ],
    correctOption: 'A',
    explanation:
      'Hormone-sensitive lipase (HSL) inside adipocytes is phosphorylated and activated by PKA in response to glucagon/epinephrine to mobilize stored triacylglycerols into free fatty acids and glycerol.',
  },
  {
    id: 23,
    sectionId: 'lipid',
    prompt: 'Ketone bodies are primarily synthesized in the:',
    options: [
      { key: 'A', text: 'Brain' },
      { key: 'B', text: 'Liver mitochondria' },
      { key: 'C', text: 'Skeletal muscle' },
      { key: 'D', text: 'Adipose cytoplasm' },
    ],
    correctOption: 'B',
    explanation:
      'Ketogenesis occurs exclusively in hepatocyte mitochondria from excess acetyl-CoA generated during high rates of β-oxidation; the liver exports ketone bodies because it lacks thiophorase.',
  },
  {
    id: 24,
    sectionId: 'lipid',
    prompt: 'Which of the following is a ketone body?',
    options: [
      { key: 'A', text: 'Acetoacetate' },
      { key: 'B', text: 'Palmitate' },
      { key: 'C', text: 'Cholesterol' },
      { key: 'D', text: 'Glycerol' },
    ],
    correctOption: 'A',
    explanation:
      'The three physiological ketone bodies are acetoacetate, D-β-hydroxybutyrate, and acetone (a spontaneous decarboxylation product of acetoacetate).',
  },
  {
    id: 25,
    sectionId: 'lipid',
    prompt: 'Lipoprotein lipase is activated by:',
    options: [
      { key: 'A', text: 'ApoC-II' },
      { key: 'B', text: 'ApoB-100' },
      { key: 'C', text: 'ApoA-I' },
      { key: 'D', text: 'ApoE' },
    ],
    correctOption: 'A',
    explanation:
      'ApoC-II (transferred to chylomicrons and VLDL from HDL) acts as an essential cofactor activating capillary endothelial lipoprotein lipase (LPL) to hydrolyze circulating triacylglycerols.',
  },
  {
    id: 26,
    sectionId: 'lipid',
    prompt: 'Which apoprotein is essential for LDL receptor recognition?',
    options: [
      { key: 'A', text: 'ApoB-100' },
      { key: 'B', text: 'ApoC-II' },
      { key: 'C', text: 'ApoA-I' },
      { key: 'D', text: 'ApoB-48' },
    ],
    correctOption: 'A',
    explanation:
      'LDL particles retain a single copy of ApoB-100, which contains the receptor-binding domain recognized by cellular LDL receptors for receptor-mediated endocytosis.',
  },
  {
    id: 27,
    sectionId: 'lipid',
    prompt: 'Essential fatty acids include:',
    options: [
      { key: 'A', text: 'Palmitic acid and stearic acid' },
      { key: 'B', text: 'Linoleic acid and alpha-linolenic acid' },
      { key: 'C', text: 'Oleic acid and palmitic acid' },
      { key: 'D', text: 'Arachidic acid and stearic acid' },
    ],
    correctOption: 'B',
    explanation:
      'Humans lack Δ12 and Δ15 desaturases and therefore cannot introduce double bonds beyond carbon 9, making ω-6 linoleic acid and ω-3 α-linolenic acid nutritionally essential.',
  },
  {
    id: 28,
    sectionId: 'lipid',
    prompt: 'The major product of fatty acid synthase is:',
    options: [
      { key: 'A', text: 'Palmitate' },
      { key: 'B', text: 'Cholesterol' },
      { key: 'C', text: 'Acetoacetate' },
      { key: 'D', text: 'Glycerol' },
    ],
    correctOption: 'A',
    explanation:
      'Cytosolic fatty acid synthase elongates an acetyl-CoA primer using seven malonyl-CoA units and 14 NADPH to release 16-carbon saturated palmitate (C16:0).',
  },
  {
    id: 29,
    sectionId: 'lipid',
    prompt: 'Which substance inhibits HMG-CoA reductase?',
    options: [
      { key: 'A', text: 'Statins' },
      { key: 'B', text: 'Glucagon' },
      { key: 'C', text: 'Bile salts only' },
      { key: 'D', text: 'Insulin' },
    ],
    correctOption: 'A',
    explanation:
      'Statins (e.g., atorvastatin, simvastatin) are competitive structural analogs of the HMG-CoA transition state that potently inhibit HMG-CoA reductase and lower serum LDL cholesterol.',
  },
  {
    id: 30,
    sectionId: 'lipid',
    prompt: 'A deficiency of carnitine transport can impair:',
    options: [
      { key: 'A', text: 'Fatty acid oxidation' },
      { key: 'B', text: 'Glycolysis' },
      { key: 'C', text: 'Protein translation' },
      { key: 'D', text: 'DNA replication' },
    ],
    correctOption: 'A',
    explanation:
      'Impaired carnitine transport blocks entry of long-chain fatty acids into the mitochondrial matrix, reducing β-oxidation and leading to hypoketotic hypoglycemia and lipid accumulation.',
  },

  // Part 3 – Protein Metabolism and Chemistry (Q31–Q45)
  {
    id: 31,
    sectionId: 'protein',
    prompt: 'The bond linking amino acids in proteins is:',
    options: [
      { key: 'A', text: 'Glycosidic bond' },
      { key: 'B', text: 'Peptide bond' },
      { key: 'C', text: 'Ester bond' },
      { key: 'D', text: 'Phosphodiester bond' },
    ],
    correctOption: 'B',
    explanation:
      'A peptide bond is a covalent amide linkage formed between the α-carboxyl group of one amino acid and the α-amino group of the next with partial double-bond character.',
  },
  {
    id: 32,
    sectionId: 'protein',
    prompt: 'Which amino acid contains sulfur?',
    options: [
      { key: 'A', text: 'Alanine' },
      { key: 'B', text: 'Methionine' },
      { key: 'C', text: 'Glycine' },
      { key: 'D', text: 'Valine' },
    ],
    correctOption: 'B',
    explanation:
      'Methionine (thioether side chain) and cysteine (thiol/sulfhydryl side chain) are the two standard proteinogenic sulfur-containing amino acids.',
  },
  {
    id: 33,
    sectionId: 'protein',
    prompt: 'The amino acid with an imidazole side chain is:',
    options: [
      { key: 'A', text: 'Histidine' },
      { key: 'B', text: 'Lysine' },
      { key: 'C', text: 'Arginine' },
      { key: 'D', text: 'Tryptophan' },
    ],
    correctOption: 'A',
    explanation:
      'Histidine contains an imidazole ring with a side-chain pKa near 6.0, allowing it to act effectively as a physiological buffer and general acid-base catalyst in enzyme active sites.',
  },
  {
    id: 34,
    sectionId: 'protein',
    prompt: 'Transamination reactions require which coenzyme?',
    options: [
      { key: 'A', text: 'Biotin' },
      { key: 'B', text: 'Pyridoxal phosphate' },
      { key: 'C', text: 'Thiamine' },
      { key: 'D', text: 'Folate' },
    ],
    correctOption: 'B',
    explanation:
      'Aminotransferases (transaminases) require pyridoxal-5′-phosphate (PLP, derived from vitamin B6) to form a Schiff-base intermediate that transfers α-amino groups to α-keto acids.',
  },
  {
    id: 35,
    sectionId: 'protein',
    prompt: 'The major site of urea synthesis is:',
    options: [
      { key: 'A', text: 'Kidney' },
      { key: 'B', text: 'Liver' },
      { key: 'C', text: 'Skeletal muscle' },
      { key: 'D', text: 'Brain' },
    ],
    correctOption: 'B',
    explanation:
      'The complete urea cycle operates primarily in hepatocytes, converting toxic free ammonia into water-soluble, non-toxic urea for renal excretion.',
  },
  {
    id: 36,
    sectionId: 'protein',
    prompt: 'The first step of the urea cycle occurs in the:',
    options: [
      { key: 'A', text: 'Cytoplasm' },
      { key: 'B', text: 'Mitochondria' },
      { key: 'C', text: 'Nucleus' },
      { key: 'D', text: 'Lysosome' },
    ],
    correctOption: 'B',
    explanation:
      'The first two steps of the urea cycle—carbamoyl phosphate synthesis (CPS-I) and citrulline formation (OTC)—occur inside the hepatocyte mitochondrial matrix; the remaining three occur in the cytosol.',
  },
  {
    id: 37,
    sectionId: 'protein',
    prompt: 'Which enzyme converts ammonia and bicarbonate into carbamoyl phosphate?',
    options: [
      { key: 'A', text: 'Carbamoyl phosphate synthetase I' },
      { key: 'B', text: 'Arginase' },
      { key: 'C', text: 'Argininosuccinate lyase' },
      { key: 'D', text: 'Ornithine transcarbamylase' },
    ],
    correctOption: 'A',
    explanation:
      'Carbamoyl phosphate synthetase I (CPS-I) catalyzes the committed, rate-limiting step of the urea cycle using 2 ATP and requires N-acetylglutamate as an obligatory allosteric activator.',
  },
  {
    id: 38,
    sectionId: 'protein',
    prompt: 'Which amino acid is exclusively ketogenic?',
    options: [
      { key: 'A', text: 'Alanine' },
      { key: 'B', text: 'Leucine' },
      { key: 'C', text: 'Aspartate' },
      { key: 'D', text: 'Glutamate' },
    ],
    correctOption: 'B',
    explanation:
      'Leucine and lysine are the only two strictly ketogenic amino acids; their carbon skeletons degrade solely to acetyl-CoA and acetoacetate without yielding net glucose.',
  },
  {
    id: 39,
    sectionId: 'protein',
    prompt: 'Phenylketonuria is commonly caused by deficiency of:',
    options: [
      { key: 'A', text: 'Phenylalanine hydroxylase' },
      { key: 'B', text: 'Tyrosinase' },
      { key: 'C', text: 'Arginase' },
      { key: 'D', text: 'Homogentisate oxidase' },
    ],
    correctOption: 'A',
    explanation:
      'Classic PKU results from deficiency of phenylalanine hydroxylase (or rarely its cofactor tetrahydrobiopterin), causing phenylalanine accumulation and making tyrosine nutritionally essential.',
  },
  {
    id: 40,
    sectionId: 'protein',
    prompt: 'Which amino acid is a precursor of serotonin?',
    options: [
      { key: 'A', text: 'Tyrosine' },
      { key: 'B', text: 'Tryptophan' },
      { key: 'C', text: 'Glycine' },
      { key: 'D', text: 'Methionine' },
    ],
    correctOption: 'B',
    explanation:
      'Tryptophan undergoes 5-hydroxylation (via BH4-dependent tryptophan hydroxylase) and PLP-dependent decarboxylation to yield serotonin (5-HT), which can further form melatonin.',
  },
  {
    id: 41,
    sectionId: 'protein',
    prompt: 'The major nitrogen transport form from muscle to liver is:',
    options: [
      { key: 'A', text: 'Glutamine only' },
      { key: 'B', text: 'Alanine' },
      { key: 'C', text: 'Urea' },
      { key: 'D', text: 'Creatinine' },
    ],
    correctOption: 'B',
    explanation:
      'Through the glucose–alanine (Cahill) cycle, skeletal muscle transfers amino nitrogen onto pyruvate to form alanine, safely transporting nitrogen to the liver for the urea cycle and gluconeogenesis.',
  },
  {
    id: 42,
    sectionId: 'protein',
    prompt: 'Which amino acid is a precursor of catecholamines?',
    options: [
      { key: 'A', text: 'Tyrosine' },
      { key: 'B', text: 'Valine' },
      { key: 'C', text: 'Leucine' },
      { key: 'D', text: 'Serine' },
    ],
    correctOption: 'A',
    explanation:
      'Tyrosine is hydroxylated to L-DOPA by tyrosine hydroxylase and subsequently converted into dopamine, norepinephrine, and epinephrine (catecholamines).',
  },
  {
    id: 43,
    sectionId: 'protein',
    prompt: 'Protein denaturation generally disrupts:',
    options: [
      { key: 'A', text: 'Primary structure' },
      { key: 'B', text: 'Secondary and tertiary structures' },
      { key: 'C', text: 'Peptide bonds necessarily' },
      { key: 'D', text: 'Amino acid sequence' },
    ],
    correctOption: 'B',
    explanation:
      'Denaturation unfolds higher-order structures (secondary, tertiary, and quaternary) by breaking non-covalent interactions (and sometimes disulfide bonds) without hydrolyzing primary peptide bonds.',
  },
  {
    id: 44,
    sectionId: 'protein',
    prompt: 'Which enzyme begins protein digestion in the stomach?',
    options: [
      { key: 'A', text: 'Trypsin' },
      { key: 'B', text: 'Pepsin' },
      { key: 'C', text: 'Chymotrypsin' },
      { key: 'D', text: 'Carboxypeptidase' },
    ],
    correctOption: 'B',
    explanation:
      'Chief cells secrete pepsinogen, which is activated by gastric HCl (and autocatalytically) to pepsin, an acid-stable endopeptidase initiating protein proteolysis in the stomach.',
  },
  {
    id: 45,
    sectionId: 'protein',
    prompt: 'Branched-chain amino acids are primarily metabolized in:',
    options: [
      { key: 'A', text: 'Liver only' },
      { key: 'B', text: 'Extrahepatic tissues, especially muscle' },
      { key: 'C', text: 'Red blood cells' },
      { key: 'D', text: 'Stomach' },
    ],
    correctOption: 'B',
    explanation:
      'Unlike most amino acids degraded in the liver, branched-chain amino acids (leucine, isoleucine, valine) are predominantly transaminated and oxidized in extrahepatic tissues such as skeletal muscle.',
  },

  // Part 4 – Vitamins, Enzymes and Genetics (Q46–Q60)
  {
    id: 46,
    sectionId: 'vitamins',
    prompt: 'Deficiency of vitamin B1 causes:',
    options: [
      { key: 'A', text: 'Beriberi' },
      { key: 'B', text: 'Scurvy' },
      { key: 'C', text: 'Rickets' },
      { key: 'D', text: 'Pellagra' },
    ],
    correctOption: 'A',
    explanation:
      'Thiamine (vitamin B1) is converted to TPP, a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, and transketolase; deficiency impairs ATP production and causes beriberi or Wernicke-Korsakoff syndrome.',
  },
  {
    id: 47,
    sectionId: 'vitamins',
    prompt: 'Vitamin C is essential for:',
    options: [
      { key: 'A', text: 'Collagen hydroxylation' },
      { key: 'B', text: 'Blood clotting' },
      { key: 'C', text: 'Vision' },
      { key: 'D', text: 'Calcium absorption' },
    ],
    correctOption: 'A',
    explanation:
      'Ascorbic acid maintains iron in its reduced Fe²⁺ state for prolyl and lysyl hydroxylases, enabling stable collagen triple-helix cross-linking; deficiency produces scurvy.',
  },
  {
    id: 48,
    sectionId: 'vitamins',
    prompt: 'Which vitamin is required for gamma-carboxylation of clotting factors?',
    options: [
      { key: 'A', text: 'Vitamin A' },
      { key: 'B', text: 'Vitamin K' },
      { key: 'C', text: 'Vitamin C' },
      { key: 'D', text: 'Vitamin B12' },
    ],
    correctOption: 'B',
    explanation:
      'Reduced vitamin K (hydroquinone) serves as a cofactor for γ-glutamyl carboxylase, adding carboxylate groups to glutamate residues on clotting factors II, VII, IX, X, and proteins C and S for Ca²⁺ binding.',
  },
  {
    id: 49,
    sectionId: 'vitamins',
    prompt: 'Vitamin D deficiency in children causes:',
    options: [
      { key: 'A', text: 'Scurvy' },
      { key: 'B', text: 'Rickets' },
      { key: 'C', text: 'Pellagra' },
      { key: 'D', text: 'Beriberi' },
    ],
    correctOption: 'B',
    explanation:
      'Deficient calcitriol impairs intestinal calcium and phosphate absorption, leading to defective mineralization of growing epiphyseal plates and bones in children (rickets).',
  },
  {
    id: 50,
    sectionId: 'vitamins',
    prompt: 'The active coenzyme form of vitamin B6 is:',
    options: [
      { key: 'A', text: 'Pyridoxal phosphate' },
      { key: 'B', text: 'NAD⁺' },
      { key: 'C', text: 'FAD' },
      { key: 'D', text: 'THF' },
    ],
    correctOption: 'A',
    explanation:
      'Pyridoxal-5′-phosphate (PLP) is the biologically active form of vitamin B6, participating in transamination, amino acid decarboxylation, heme synthesis (ALA synthase), and glycogen phosphorylase.',
  },
  {
    id: 51,
    sectionId: 'vitamins',
    prompt: 'Which vitamin deficiency causes megaloblastic anemia and neurological problems?',
    options: [
      { key: 'A', text: 'Vitamin B12' },
      { key: 'B', text: 'Vitamin C' },
      { key: 'C', text: 'Vitamin K' },
      { key: 'D', text: 'Vitamin A' },
    ],
    correctOption: 'A',
    explanation:
      'Vitamin B12 deficiency impairs both methionine synthase (causing a "folate trap" and megaloblastic anemia) and methylmalonyl-CoA mutase (accumulating methylmalonic acid that causes subacute combined degeneration).',
  },
  {
    id: 52,
    sectionId: 'vitamins',
    prompt: 'NAD⁺ is derived from:',
    options: [
      { key: 'A', text: 'Niacin' },
      { key: 'B', text: 'Riboflavin' },
      { key: 'C', text: 'Biotin' },
      { key: 'D', text: 'Vitamin C' },
    ],
    correctOption: 'A',
    explanation:
      'Niacin (vitamin B3, nicotinic acid/nicotinamide) is the precursor for the nicotinamide ring of NAD⁺ and NADP⁺; riboflavin forms FAD/FMN.',
  },
  {
    id: 53,
    sectionId: 'vitamins',
    prompt: 'Biotin functions mainly as a coenzyme in:',
    options: [
      { key: 'A', text: 'Carboxylation reactions' },
      { key: 'B', text: 'Transamination' },
      { key: 'C', text: 'Oxidation of aldehydes' },
      { key: 'D', text: 'Peptide bond formation' },
    ],
    correctOption: 'A',
    explanation:
      'Biotin (vitamin B7) carries activated CO₂ in ATP-dependent carboxylation enzymes, including pyruvate carboxylase, acetyl-CoA carboxylase, and propionyl-CoA carboxylase.',
  },
  {
    id: 54,
    sectionId: 'vitamins',
    prompt: 'An enzyme lowers the activation energy of a reaction without changing its:',
    options: [
      { key: 'A', text: 'Equilibrium constant' },
      { key: 'B', text: 'Reaction rate' },
      { key: 'C', text: 'Substrate concentration' },
      { key: 'D', text: 'Activation energy' },
    ],
    correctOption: 'A',
    explanation:
      'Enzymes accelerate the rate at which equilibrium is reached by stabilizing the transition state (lowering ΔG‡), without altering the overall free energy change (ΔG) or equilibrium constant (Keq).',
  },
  {
    id: 55,
    sectionId: 'vitamins',
    prompt: 'The protein part of an enzyme without its cofactor is called:',
    options: [
      { key: 'A', text: 'Holoenzyme' },
      { key: 'B', text: 'Apoenzyme' },
      { key: 'C', text: 'Coenzyme' },
      { key: 'D', text: 'Isoenzyme' },
    ],
    correctOption: 'B',
    explanation:
      'An apoenzyme is the catalytically inactive protein moiety alone; binding its required cofactor or prosthetic group forms the active holoenzyme.',
  },
  {
    id: 56,
    sectionId: 'vitamins',
    prompt: 'Competitive enzyme inhibition generally causes:',
    options: [
      { key: 'A', text: 'Increased Km with unchanged Vmax' },
      { key: 'B', text: 'Decreased Km and Vmax' },
      { key: 'C', text: 'Increased Vmax' },
      { key: 'D', text: 'Unchanged Km and decreased Vmax' },
    ],
    correctOption: 'A',
    explanation:
      'A competitive inhibitor binds reversibly to the active site, raising the apparent Km (more substrate is required to reach half-maximal velocity), while high [S] can outcompete the inhibitor to restore Vmax.',
  },
  {
    id: 57,
    sectionId: 'vitamins',
    prompt: 'Which enzyme class catalyzes transfer of functional groups?',
    options: [
      { key: 'A', text: 'Transferases' },
      { key: 'B', text: 'Hydrolases' },
      { key: 'C', text: 'Ligases' },
      { key: 'D', text: 'Isomerases' },
    ],
    correctOption: 'A',
    explanation:
      'In the IUBMB EC classification, EC 2 Transferases catalyze the transfer of functional groups (such as phosphate, methyl, acyl, or amino groups) from a donor to an acceptor.',
  },
  {
    id: 58,
    sectionId: 'vitamins',
    prompt: 'DNA replication is described as:',
    options: [
      { key: 'A', text: 'Conservative' },
      { key: 'B', text: 'Semiconservative' },
      { key: 'C', text: 'Dispersive only' },
      { key: 'D', text: 'Random' },
    ],
    correctOption: 'B',
    explanation:
      'As demonstrated by the Meselson–Stahl experiment, each daughter DNA duplex consists of one original parental template strand paired with one newly synthesized complementary strand.',
  },
  {
    id: 59,
    sectionId: 'vitamins',
    prompt: 'Which enzyme synthesizes RNA from a DNA template?',
    options: [
      { key: 'A', text: 'DNA polymerase' },
      { key: 'B', text: 'RNA polymerase' },
      { key: 'C', text: 'Ligase' },
      { key: 'D', text: 'Helicase' },
    ],
    correctOption: 'B',
    explanation:
      'DNA-dependent RNA polymerase transcribes RNA in the 5′→3′ direction using a 3′→5′ DNA template strand without requiring a primer.',
  },
  {
    id: 60,
    sectionId: 'vitamins',
    prompt: 'A mutation that changes a codon into a stop codon is called:',
    options: [
      { key: 'A', text: 'Silent mutation' },
      { key: 'B', text: 'Missense mutation' },
      { key: 'C', text: 'Nonsense mutation' },
      { key: 'D', text: 'Frameshift mutation' },
    ],
    correctOption: 'C',
    explanation:
      'A nonsense mutation converts a sense (amino-acid coding) codon into a premature termination codon (UAA, UAG, or UGA), producing a truncated polypeptide.',
  },
];
