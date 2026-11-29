/* OpenMed Academy · Year 1 topic study kits
   For each Year 1 topic: curated Read / Watch links, a 10-question quiz and a saved retrieval note.
   Quiz format: [question, [correct, distractor, distractor, distractor], explanation]
   The correct option is always listed first here; options are shuffled when shown. */
(function(){
const OS='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
const BIO='https://openstax.org/books/biology-2e/pages/';
const TMA='https://teachmeanatomy.info/';
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);

const Y1={
/* ---------------- ANATOMY ---------------- */
"Anatomical terminology and planes":{
read:[["OpenStax 1.6 · Anatomical Terminology",OS+"1-6-anatomical-terminology"],["TeachMeAnatomy · Anatomical planes",TMA+"the-basics/anatomical-terminology/planes/"],["TeachMeAnatomy · Terms of location",TMA+"the-basics/anatomical-terminology/terms-of-location/"],["TeachMeAnatomy · Terms of movement",TMA+"the-basics/anatomical-terminology/terms-of-movement/"],["Kenhub · Planes, directions & regions","https://www.kenhub.com/en/library/anatomy/anatomical-terminology"]],
watch:[["Anatomical planes & directional terms",yt("anatomical planes and directional terms lecture")]],
quiz:[
["A sagittal plane divides the body into:",["Left and right parts","Anterior and posterior parts","Superior and inferior parts","Proximal and distal parts"],"Sagittal planes run vertically front-to-back; the midsagittal (median) plane gives equal left and right halves."],
["A coronal (frontal) plane divides the body into:",["Anterior and posterior parts","Left and right parts","Superior and inferior parts","Superficial and deep parts"],"The coronal plane runs side-to-side vertically, separating front from back."],
["A transverse (axial) plane divides the body into:",["Superior and inferior parts","Left and right parts","Anterior and posterior parts","Medial and lateral parts"],"Transverse planes are horizontal; CT and MRI axial slices are transverse sections."],
["In the anatomical position, the palms face:",["Anteriorly","Posteriorly","Medially","Laterally"],"Anatomical position: standing upright, facing forward, arms at the sides, palms facing forward."],
["In the anatomical position, the thumb is ____ to the little finger.",["Lateral","Medial","Proximal","Deep"],"With palms forward, the thumb lies farther from the midline, so it is lateral."],
["The elbow is ____ to the wrist.",["Proximal","Distal","Lateral","Inferior and medial"],"Proximal means closer to the limb's attachment to the trunk."],
["The sternum is ____ to the vertebral column.",["Anterior (ventral)","Posterior (dorsal)","Lateral","Inferior"],"The sternum is at the front of the thorax and the vertebral column at the back."],
["Ipsilateral means:",["On the same side of the body","On the opposite side of the body","Closer to the midline","Closer to the body surface"],"Contralateral means the opposite side; ipsilateral means the same side."],
["A patient lying on their back, face up, is:",["Supine","Prone","In lateral decubitus position","In lithotomy position"],"Supine means face up; prone means face down."],
["Moving the arm away from the midline in the coronal plane is:",["Abduction","Adduction","Flexion","Medial rotation"],"Abduction moves a part away from the midline; adduction brings it toward the midline."]
]},
"Upper limb & lower limb":{
read:[["TeachMeAnatomy · Upper limb",TMA+"upper-limb/"],["TeachMeAnatomy · Lower limb",TMA+"lower-limb/"],["OpenStax 8.2 · Bones of the upper limb",OS+"8-2-bones-of-the-upper-limb"],["OpenStax 8.4 · Bones of the lower limb",OS+"8-4-bones-of-the-lower-limb"],["OpenStax 11.5 · Muscles of the upper limb",OS+"11-5-muscles-of-the-pectoral-girdle-and-upper-limbs"],["OpenStax 11.6 · Muscles of the lower limb",OS+"11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs"]],
watch:[["Brachial plexus explained",yt("brachial plexus anatomy made easy")],["Lower limb nerves & muscles",yt("lower limb anatomy nerves muscles overview")]],
quiz:[
["A midshaft humerus fracture causing wrist drop most likely injured the:",["Radial nerve","Median nerve","Ulnar nerve","Axillary nerve"],"The radial nerve runs in the radial (spiral) groove of the humerus and supplies the wrist extensors."],
["The most commonly fractured carpal bone is the:",["Scaphoid","Lunate","Hamate","Pisiform"],"Scaphoid fractures follow a fall on an outstretched hand and risk avascular necrosis of the proximal pole."],
["Which muscle is NOT part of the rotator cuff?",["Teres major","Supraspinatus","Infraspinatus","Subscapularis"],"The rotator cuff (SITS) is supraspinatus, infraspinatus, teres minor and subscapularis."],
["Carpal tunnel syndrome compresses the:",["Median nerve","Ulnar nerve","Radial nerve","Musculocutaneous nerve"],"The median nerve passes deep to the flexor retinaculum in the carpal tunnel."],
["Most intrinsic muscles of the hand are supplied by the:",["Ulnar nerve","Median nerve","Radial nerve","Axillary nerve"],"The ulnar nerve supplies the interossei, the medial two lumbricals and the hypothenar muscles, among others."],
["A fracture of the fibular neck with foot drop suggests injury to the:",["Common fibular (peroneal) nerve","Tibial nerve","Femoral nerve","Obturator nerve"],"The common fibular nerve wraps around the fibular neck and supplies the ankle dorsiflexors through its deep branch."],
["The largest nerve in the body is the:",["Sciatic nerve","Femoral nerve","Vagus nerve","Tibial nerve"],"The sciatic nerve (L4–S3) leaves the pelvis through the greater sciatic foramen."],
["In the femoral triangle, the most medial of the nerve, artery and vein is the:",["Femoral vein","Femoral artery","Femoral nerve","Saphenous nerve"],"Lateral to medial: Nerve, Artery, Vein (NAV), then empty space and lymphatics."],
["The quadriceps femoris is innervated by the:",["Femoral nerve","Obturator nerve","Sciatic nerve","Superior gluteal nerve"],"The femoral nerve (L2–L4) supplies the knee extensors; the knee jerk tests L3–L4."],
["The anterior cruciate ligament mainly prevents:",["Anterior translation of the tibia on the femur","Posterior translation of the tibia","Excess valgus stress","Patellar dislocation"],"ACL integrity is tested with the anterior drawer and Lachman tests."]
]},
"Thorax, abdomen and pelvis":{
read:[["TeachMeAnatomy · Thorax",TMA+"thorax/"],["TeachMeAnatomy · Abdomen",TMA+"abdomen/"],["TeachMeAnatomy · Pelvis",TMA+"pelvis/"],["OpenStax 11.4 · Muscles of the abdominal wall and thorax",OS+"11-4-axial-muscles-of-the-abdominal-wall-and-thorax"]],
watch:[["Mediastinum & thoracic anatomy",yt("mediastinum anatomy lecture")],["Peritoneum & abdominal anatomy",yt("peritoneum anatomy explained")]],
quiz:[
["The sternal angle (angle of Louis) marks the level of the:",["2nd costal cartilage","1st rib","4th costal cartilage","Xiphisternal joint"],"The sternal angle lies at the 2nd costal cartilage and roughly the T4/T5 disc, where the trachea bifurcates."],
["An intercostal chest drain is inserted just above a rib because:",["The neurovascular bundle runs in the costal groove below each rib","The pleura is thinner there","The lung is absent there","The muscles are absent there"],"The intercostal vein, artery and nerve (VAN) run along the inferior border of each rib."],
["Inhaled foreign bodies most often enter the right main bronchus because it is:",["Wider, shorter and more vertical","Narrower and more horizontal","Longer and more curved","Fully covered by cartilage"],"The right main bronchus is more in line with the trachea."],
["The diaphragm is supplied by the:",["Phrenic nerve (C3–C5)","Vagus nerve","Intercostal nerves T1–T6","Accessory nerve"],"'C3, 4, 5 keeps the diaphragm alive.'"],
["McBurney's point is the surface marking of the:",["Base of the appendix","Gallbladder fundus","Pylorus","Deep inguinal ring"],"It lies one-third of the way from the right ASIS to the umbilicus."],
["The lesser omentum connects the liver to the:",["Lesser curvature of the stomach and proximal duodenum","Greater curvature of the stomach","Transverse colon","Spleen"],"The free edge of the lesser omentum holds the portal triad (hepatoduodenal ligament)."],
["Which organ is retroperitoneal?",["Kidney","Stomach","Jejunum","Transverse colon"],"The kidneys, ureters, adrenals, aorta, IVC, most of the duodenum and the pancreas (except the tail) are retroperitoneal."],
["In males, the inguinal canal transmits the:",["Spermatic cord","Femoral artery","Obturator nerve","Round ligament"],"In females it carries the round ligament of the uterus instead."],
["The main muscle of the pelvic floor is the:",["Levator ani","Obturator internus","Piriformis","Psoas major"],"Levator ani (pubococcygeus, puborectalis, iliococcygeus) supports the pelvic organs."],
["The common bile duct and main pancreatic duct open into the:",["Second (descending) part of the duodenum","First part of the duodenum","Jejunum","Gastric antrum"],"They drain through the hepatopancreatic ampulla at the major duodenal papilla."]
]},
"Head, neck and neuroanatomy":{
read:[["TeachMeAnatomy · Head",TMA+"head/"],["TeachMeAnatomy · Neck",TMA+"neck/"],["TeachMeAnatomy · Neuroanatomy",TMA+"neuroanatomy/"],["OpenStax 13.2 · The Central Nervous System",OS+"13-2-the-central-nervous-system"],["OpenStax 13.4 · The Peripheral Nervous System",OS+"13-4-the-peripheral-nervous-system"]],
watch:[["Cranial nerves overview",yt("12 cranial nerves explained lecture")],["Neuroanatomy basics",yt("neuroanatomy basics brain lobes tracts lecture")]],
quiz:[
["The muscles of facial expression are supplied by cranial nerve:",["VII (facial)","V (trigeminal)","IX (glossopharyngeal)","XII (hypoglossal)"],"The facial nerve supplies the muscles of facial expression; the trigeminal supplies facial sensation."],
["The muscles of mastication are supplied by the:",["Mandibular division of the trigeminal nerve (V3)","Facial nerve","Maxillary nerve (V2)","Hypoglossal nerve"],"V3 is the only trigeminal division with motor fibres."],
["The lateral rectus muscle is supplied by cranial nerve:",["VI (abducens)","III (oculomotor)","IV (trochlear)","II (optic)"],"Mnemonic LR6 SO4: lateral rectus by CN VI, superior oblique by CN IV, the rest by CN III."],
["A blow to the pterion that tears the middle meningeal artery typically causes a(n):",["Extradural (epidural) haematoma","Subdural haematoma","Subarachnoid haemorrhage","Intraventricular haemorrhage"],"The artery runs deep to the thin pterion; arterial bleeding collects between the skull and dura."],
["Cerebrospinal fluid is mainly produced by the:",["Choroid plexus","Arachnoid granulations","Dural venous sinuses","Ependyma of the central canal only"],"CSF is made by the choroid plexus in the ventricles and absorbed through arachnoid granulations."],
["Broca's (motor speech) area is located in the:",["Inferior frontal gyrus of the dominant hemisphere","Superior temporal gyrus","Precentral gyrus","Occipital lobe"],"Damage causes expressive (non-fluent) aphasia; Wernicke's area in the superior temporal gyrus handles comprehension."],
["The primary motor cortex is the:",["Precentral gyrus","Postcentral gyrus","Cingulate gyrus","Superior temporal gyrus"],"The postcentral gyrus is the primary somatosensory cortex."],
["In adults, the spinal cord usually ends at about vertebral level:",["L1–L2","T10","L4–L5","S2"],"Lumbar puncture is therefore done below this level, commonly at L3–L4 or L4–L5."],
["Most corticospinal (pyramidal) tract fibres cross the midline in the:",["Lower medulla (pyramidal decussation)","Midbrain","Spinal cord at each level","Internal capsule"],"So a lesion above the decussation causes contralateral weakness."],
["Which intrinsic laryngeal muscle is NOT supplied by the recurrent laryngeal nerve?",["Cricothyroid","Posterior cricoarytenoid","Lateral cricoarytenoid","Thyroarytenoid"],"Cricothyroid is supplied by the external branch of the superior laryngeal nerve."]
]},
"Histology: tissues and organs":{
read:[["OpenStax 4.1 · Types of Tissues",OS+"4-1-types-of-tissues"],["OpenStax 4.2 · Epithelial Tissue",OS+"4-2-epithelial-tissue"],["OpenStax 4.3 · Connective Tissue",OS+"4-3-connective-tissue-supports-and-protects"],["Michigan Histology · virtual slides","https://histology.medicine.umich.edu/"],["Histology Guide · virtual microscopy","https://histologyguide.com/"]],
watch:[["Four basic tissue types",yt("four basic tissue types histology lecture")],["Epithelium histology slides",yt("epithelial tissue histology slides review")]],
quiz:[
["Blood is classified as which basic tissue type?",["Connective tissue","Epithelial tissue","Muscle tissue","Nervous tissue"],"Blood is a specialised connective tissue with a fluid matrix (plasma)."],
["The alveolar walls of the lungs are lined mainly by:",["Simple squamous epithelium","Stratified squamous epithelium","Simple columnar epithelium","Transitional epithelium"],"Thin type I pneumocytes allow rapid gas diffusion."],
["The urinary bladder is lined by:",["Transitional epithelium (urothelium)","Simple cuboidal epithelium","Pseudostratified columnar epithelium","Keratinised stratified squamous epithelium"],"Urothelium stretches as the bladder fills."],
["The trachea is lined by:",["Pseudostratified ciliated columnar epithelium with goblet cells","Simple squamous epithelium","Stratified cuboidal epithelium","Transitional epithelium"],"This 'respiratory epithelium' traps and clears particles (mucociliary escalator)."],
["The epidermis of the skin is:",["Keratinised stratified squamous epithelium","Non-keratinised stratified squamous epithelium","Simple columnar epithelium","Pseudostratified epithelium"],"Keratin gives the surface waterproofing and protection against abrasion."],
["The main collagen-producing cell of connective tissue proper is the:",["Fibroblast","Macrophage","Mast cell","Adipocyte"],"Fibroblasts secrete collagen, elastin and ground substance."],
["A histological feature unique to cardiac muscle is:",["Intercalated discs","Multiple peripheral nuclei","No striations","Lack of mitochondria"],"Intercalated discs contain gap junctions and desmosomes that couple cardiomyocytes."],
["In H&E staining, haematoxylin stains nuclei:",["Blue/purple (basophilic)","Pink (eosinophilic)","Black","Bright green"],"Haematoxylin binds acidic structures such as DNA; eosin stains cytoplasm pink."],
["Elastic cartilage is found in the:",["External ear (auricle) and epiglottis","Articular surfaces of joints","Intervertebral discs","Tracheal rings"],"Hyaline cartilage covers joint surfaces and forms tracheal rings; fibrocartilage forms intervertebral discs."],
["Myelin in the central nervous system is produced by:",["Oligodendrocytes","Schwann cells","Astrocytes","Microglia"],"Schwann cells myelinate peripheral axons."]
]},
"Embryology: development and congenital patterns":{
read:[["OpenStax 28.1 · Fertilization",OS+"28-1-fertilization"],["OpenStax 28.2 · Embryonic Development",OS+"28-2-embryonic-development"],["OpenStax 28.3 · Fetal Development",OS+"28-3-fetal-development"],["TeachMeAnatomy · Embryology basics",TMA+"the-basics/embryology/"]],
watch:[["Gastrulation & germ layers",yt("gastrulation germ layers embryology lecture")],["Fetal circulation",yt("fetal circulation explained")]],
quiz:[
["Fertilisation usually takes place in the:",["Ampulla of the uterine tube","Uterine cavity","Isthmus of the uterine tube","Ovary"],"After fertilisation the zygote travels to the uterus over several days."],
["Implantation of the blastocyst usually begins around:",["Day 6–7 after fertilisation","Day 1","Day 14","Day 21"],"The syncytiotrophoblast invades the endometrium, mostly in the posterior uterine wall."],
["Gastrulation (week 3) establishes the:",["Three germ layers","Neural tube","Placenta","Four-chambered heart"],"Epiblast cells migrate through the primitive streak to form ectoderm, mesoderm and endoderm."],
["The neural tube is derived from:",["Ectoderm","Mesoderm","Endoderm","Trophoblast"],"Neuroectoderm forms the brain and spinal cord; neural crest cells also arise from ectoderm."],
["The heart and blood vessels are derived from:",["Mesoderm","Ectoderm","Endoderm","Neural crest only"],"Mesoderm also forms muscle, bone, kidneys and gonads."],
["The epithelial lining of the gut tube is derived from:",["Endoderm","Ectoderm","Mesoderm","Neural crest"],"Endoderm also lines the respiratory tract and forms the parenchyma of the liver and pancreas."],
["Periconceptional folic acid supplementation lowers the risk of:",["Neural tube defects","Cleft lip only","Congenital heart block","Hypospadias"],"Folic acid reduces spina bifida and anencephaly; it is advised before conception and in early pregnancy."],
["The embryo is most sensitive to major structural damage from teratogens during:",["Weeks 3–8 (organogenesis)","The first week after fertilisation","The third trimester","Labour"],"Organ systems form during the embryonic period; later exposures more often affect growth and function."],
["In adults, a remnant of the notochord persists as the:",["Nucleus pulposus","Annulus fibrosus","Ligamentum flavum","Filum terminale"],"The notochord induces the neural plate; its remnants form the nucleus pulposus of intervertebral discs."],
["The ductus arteriosus connects the pulmonary trunk to the aorta and becomes the:",["Ligamentum arteriosum","Ligamentum teres","Ligamentum venosum","Fossa ovalis"],"The ductus venosus becomes the ligamentum venosum; the foramen ovale becomes the fossa ovalis."]
]},
/* ---------------- PHYSIOLOGY ---------------- */
"Cell membrane, transport and homeostasis":{
read:[["OpenStax 3.1 · The Cell Membrane",OS+"3-1-the-cell-membrane"],["OpenStax 1.5 · Homeostasis",OS+"1-5-homeostasis"],["OpenStax 26.1 · Body fluids & compartments",OS+"26-1-body-fluids-and-fluid-compartments"]],
watch:[["Membrane transport mechanisms",yt("membrane transport passive active secondary active physiology lecture")],["Homeostasis & feedback loops",yt("homeostasis negative positive feedback physiology")]],
quiz:[
["Each cycle of the Na⁺/K⁺-ATPase moves:",["3 Na⁺ out and 2 K⁺ in","2 Na⁺ out and 3 K⁺ in","3 Na⁺ in and 2 K⁺ out","1 Na⁺ out and 1 K⁺ in"],"It uses one ATP per cycle and is electrogenic."],
["Glucose enters most cells through GLUT transporters by:",["Facilitated diffusion","Primary active transport","Simple diffusion through the lipid bilayer","Pinocytosis"],"GLUT carriers move glucose down its concentration gradient without using ATP."],
["Intestinal glucose uptake through SGLT1 is an example of:",["Secondary active transport","Primary active transport","Facilitated diffusion","Simple diffusion"],"SGLT1 uses the Na⁺ gradient set up by the Na⁺/K⁺-ATPase."],
["Oxygen and carbon dioxide cross cell membranes mainly by:",["Simple diffusion","Facilitated diffusion","Active transport","Exocytosis"],"Small, nonpolar gases dissolve in the lipid bilayer."],
["Most homeostatic control systems work by:",["Negative feedback","Positive feedback","Feed-forward only","No feedback"],"Negative feedback opposes a change and returns a variable toward its set point."],
["Which is an example of positive feedback?",["Oxytocin release during labour","Insulin release after a meal","Sweating when body temperature rises","Baroreceptor reflex after standing"],"Uterine stretch causes oxytocin release, which causes more contraction, until delivery."],
["The resting membrane potential depends mainly on:",["K⁺ leak through open potassium channels","Na⁺ influx through voltage-gated channels","Ca²⁺ influx","Cl⁻ pumping by ATPases"],"The resting membrane is most permeable to K⁺, so the potential sits near the K⁺ equilibrium potential."],
["Normal plasma osmolality is approximately:",["285–295 mOsm/kg","150 mOsm/kg","400–420 mOsm/kg","1000 mOsm/kg"],"It is estimated as 2×Na⁺ + glucose + urea (in mmol/L)."],
["A red blood cell placed in a hypotonic solution will:",["Swell and may lyse","Shrink (crenate)","Stay the same size","Divide"],"Water moves into the cell, toward the higher solute concentration."],
["In a typical adult, intracellular fluid makes up about ____ of total body water.",["Two-thirds","One-third","One-tenth","Nine-tenths"],"ECF (plasma + interstitial fluid) makes up the remaining one-third."]
]},
"Nerve, muscle and autonomic physiology":{
read:[["OpenStax 12.4 · The Action Potential",OS+"12-4-the-action-potential"],["OpenStax 12.5 · Communication Between Neurons",OS+"12-5-communication-between-neurons"],["OpenStax 10.3 · Muscle Fiber Contraction",OS+"10-3-muscle-fiber-contraction-and-relaxation"],["OpenStax 15.1 · Divisions of the ANS",OS+"15-1-divisions-of-the-autonomic-nervous-system"]],
watch:[["Action potential",yt("action potential physiology lecture")],["Sliding filament & excitation–contraction coupling",yt("excitation contraction coupling skeletal muscle")],["Autonomic nervous system",yt("autonomic nervous system sympathetic parasympathetic lecture")]],
quiz:[
["The rapid depolarisation phase of a neuronal action potential is caused by:",["Na⁺ influx through voltage-gated Na⁺ channels","K⁺ efflux","Cl⁻ influx","Ca²⁺ efflux"],"Voltage-gated Na⁺ channels open rapidly at threshold."],
["Repolarisation of the neuronal action potential is mainly due to:",["K⁺ efflux through voltage-gated K⁺ channels","Na⁺ influx","Activity of the Na⁺/K⁺ pump alone","Ca²⁺ influx"],"Na⁺ channels inactivate and K⁺ channels open, so the membrane becomes negative again."],
["The absolute refractory period is mainly due to:",["Inactivation of voltage-gated Na⁺ channels","Opening of Cl⁻ channels","Depletion of ATP","Closure of K⁺ leak channels"],"Inactivated Na⁺ channels cannot reopen until the membrane repolarises."],
["Saltatory conduction occurs because action potentials regenerate at:",["Nodes of Ranvier","Internodes under the myelin","Axon terminals only","Dendrites"],"Myelin insulates the internodes, so the impulse 'jumps' from node to node."],
["At the skeletal neuromuscular junction, acetylcholine acts on:",["Nicotinic receptors","Muscarinic M2 receptors","α1-adrenergic receptors","β1-adrenergic receptors"],"Nicotinic receptors are ligand-gated cation channels; myasthenia gravis targets them."],
["In skeletal muscle, Ca²⁺ triggers contraction by binding to:",["Troponin C","Myosin light chain","Calmodulin","Tropomyosin directly"],"This shifts tropomyosin and exposes the myosin-binding sites on actin. (Smooth muscle uses calmodulin.)"],
["In skeletal muscle, the Ca²⁺ for contraction is released mainly from the:",["Sarcoplasmic reticulum","Extracellular fluid only","Mitochondria","Nucleus"],"T-tubule depolarisation activates DHP receptors, which open ryanodine receptors on the sarcoplasmic reticulum."],
["Rigor mortis occurs because:",["Without ATP, myosin cannot detach from actin","Ca²⁺ is removed too quickly","Actin is broken down","Acetylcholine is absent"],"ATP binding is needed to release the myosin head from actin."],
["Most sympathetic postganglionic neurons release:",["Noradrenaline (norepinephrine)","Acetylcholine","Dopamine","Serotonin"],"An exception: sympathetic fibres to eccrine sweat glands release acetylcholine."],
["Vagal (parasympathetic) stimulation of the heart:",["Decreases heart rate","Increases heart rate","Increases ventricular contractility markedly","Has no effect on the SA node"],"Acetylcholine acts on M2 receptors at the SA and AV nodes."]
]},
"Cardiovascular and respiratory physiology":{
read:[["OpenStax 19.3 · Cardiac Cycle",OS+"19-3-cardiac-cycle"],["OpenStax 19.4 · Cardiac Physiology",OS+"19-4-cardiac-physiology"],["OpenStax 20.2 · Blood Flow, Pressure & Resistance",OS+"20-2-blood-flow-blood-pressure-and-resistance"],["OpenStax 22.3 · The Process of Breathing",OS+"22-3-the-process-of-breathing"],["OpenStax 22.4 · Gas Exchange",OS+"22-4-gas-exchange"],["OpenStax 22.5 · Transport of Gases",OS+"22-5-transport-of-gases"]],
watch:[["Cardiac cycle (Wiggers diagram)",yt("cardiac cycle wiggers diagram explained")],["Oxygen–haemoglobin dissociation curve",yt("oxygen hemoglobin dissociation curve explained")]],
quiz:[
["Cardiac output equals:",["Heart rate × stroke volume","Stroke volume ÷ heart rate","Mean arterial pressure × heart rate","End-diastolic volume − heart rate"],"At rest this is about 5 L/min (≈70 beats/min × 70 mL)."],
["The Frank–Starling mechanism states that:",["Greater ventricular filling (preload) increases stroke volume","Higher afterload increases stroke volume","Heart rate rises with stretch of the SA node only","Contractility falls as preload rises"],"More stretch of the sarcomeres, within limits, gives a stronger contraction."],
["The normal pacemaker of the heart is the:",["Sinoatrial (SA) node","Atrioventricular (AV) node","Bundle of His","Purkinje fibres"],"The SA node has the fastest intrinsic rate of depolarisation."],
["The first heart sound (S1) is produced by closure of the:",["Mitral and tricuspid valves","Aortic and pulmonary valves","Mitral and aortic valves","Pulmonary and tricuspid valves"],"S1 marks the start of ventricular systole; S2 is closure of the semilunar valves."],
["Mean arterial pressure is approximately:",["Diastolic pressure + ⅓ of pulse pressure","Systolic pressure + diastolic pressure","(Systolic + diastolic) ÷ 2","Systolic pressure − diastolic pressure"],"More of the cardiac cycle is spent in diastole, so MAP sits closer to the diastolic pressure."],
["Vascular resistance is most strongly affected by changes in:",["Vessel radius","Vessel length","Blood viscosity","Heart rate"],"By Poiseuille's law, resistance varies with 1/r⁴."],
["Pulmonary surfactant is produced by:",["Type II pneumocytes","Type I pneumocytes","Alveolar macrophages","Goblet cells"],"Surfactant lowers surface tension and prevents alveolar collapse; preterm infants may lack it."],
["Most carbon dioxide in blood is carried as:",["Bicarbonate ions","Dissolved CO₂","Carbaminohaemoglobin","Carbonic acid"],"About 70% is carried as HCO₃⁻, formed by carbonic anhydrase in red cells."],
["A right shift of the oxygen–haemoglobin dissociation curve is caused by:",["Raised CO₂, temperature and 2,3-BPG, or lower pH","Alkalosis","Hypothermia","Carbon monoxide only"],"A right shift lowers O₂ affinity and helps unload O₂ to active tissues (Bohr effect)."],
["Central chemoreceptors mainly respond to:",["Rising H⁺ in CSF caused by raised arterial CO₂","Low arterial O₂ only","Blood pressure","Plasma glucose"],"CO₂ crosses the blood–brain barrier and forms H⁺; the peripheral (carotid) chemoreceptors sense hypoxaemia."]
]},
"Renal, acid-base and fluid balance":{
read:[["OpenStax 25.5 · Physiology of Urine Formation",OS+"25-5-physiology-of-urine-formation"],["OpenStax 25.6 · Tubular Reabsorption",OS+"25-6-tubular-reabsorption"],["OpenStax 26.1 · Body Fluids & Compartments",OS+"26-1-body-fluids-and-fluid-compartments"],["OpenStax 26.4 · Acid–Base Balance",OS+"26-4-acid-base-balance"]],
watch:[["Nephron physiology",yt("nephron physiology lecture filtration reabsorption secretion")],["ABG interpretation for beginners",yt("ABG interpretation made easy")]],
quiz:[
["Total body water in an average adult male is about ____ of body weight.",["60%","30%","45% of lean mass only","85%"],"It is lower in females and older adults because of higher fat proportion."],
["A normal glomerular filtration rate (GFR) in a young adult is about:",["125 mL/min","25 mL/min","500 mL/min","1.2 L/min"],"That is roughly 180 L of filtrate per day; most of it is reabsorbed."],
["Most filtered sodium is reabsorbed in the:",["Proximal convoluted tubule","Loop of Henle","Distal convoluted tubule","Collecting duct"],"About 65% of filtered Na⁺ and water is reabsorbed in the PCT."],
["ADH (vasopressin) increases water reabsorption by acting on the:",["Collecting duct, inserting aquaporin-2 channels","Proximal tubule","Glomerulus","Ascending limb of the loop of Henle"],"Without ADH, large volumes of dilute urine are produced (as in diabetes insipidus)."],
["Aldosterone acts on the distal nephron to:",["Increase Na⁺ reabsorption and K⁺ secretion","Increase K⁺ reabsorption","Decrease Na⁺ reabsorption","Increase glucose reabsorption"],"This is why hyperaldosteronism can cause hypertension and hypokalaemia."],
["Renin is secreted by the:",["Juxtaglomerular (granular) cells","Macula densa","Podocytes","Mesangial cells only"],"Renin release rises with low renal perfusion pressure, sympathetic stimulation and low NaCl at the macula densa."],
["The normal arterial blood pH range is:",["7.35–7.45","7.00–7.10","7.50–7.60","6.80–7.00"],"Below 7.35 is acidaemia; above 7.45 is alkalaemia."],
["pH 7.25 with low HCO₃⁻ and low PaCO₂ indicates:",["Metabolic acidosis with respiratory compensation","Respiratory acidosis","Metabolic alkalosis","Respiratory alkalosis with metabolic compensation"],"Low HCO₃⁻ is the primary change; hyperventilation lowers PaCO₂ to compensate."],
["The anion gap is calculated as:",["Na⁺ − (Cl⁻ + HCO₃⁻)","(Na⁺ + K⁺) × 2","Cl⁻ − HCO₃⁻","HCO₃⁻ − Na⁺"],"A raised anion gap metabolic acidosis suggests unmeasured anions (e.g. lactate, ketones)."],
["The most important extracellular buffer system is:",["Bicarbonate / carbonic acid","Haemoglobin","Phosphate","Plasma proteins"],"It is effective because the lungs control CO₂ and the kidneys control HCO₃⁻."]
]},
"GI, endocrine and reproductive physiology":{
read:[["OpenStax 23.1 · Overview of the Digestive System",OS+"23-1-overview-of-the-digestive-system"],["OpenStax 23.7 · Chemical Digestion & Absorption",OS+"23-7-chemical-digestion-and-absorption-a-closer-look"],["OpenStax 17.2 · Hormones",OS+"17-2-hormones"],["OpenStax 27.1 · Testicular Reproductive System",OS+"27-1-anatomy-and-physiology-of-the-testicular-reproductive-system"],["OpenStax 27.2 · Ovarian Reproductive System",OS+"27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system"]],
watch:[["GI hormones",yt("gastrointestinal hormones gastrin CCK secretin physiology")],["Menstrual cycle hormones",yt("menstrual cycle hormones physiology explained")]],
quiz:[
["Gastric parietal cells secrete:",["Hydrochloric acid and intrinsic factor","Pepsinogen","Gastrin","Mucus only"],"Chief cells secrete pepsinogen; G cells secrete gastrin."],
["Cholecystokinin (CCK) mainly stimulates:",["Gallbladder contraction and pancreatic enzyme secretion","Gastric acid secretion","Pancreatic bicarbonate secretion only","Insulin release only"],"CCK is released from I cells in response to fat and protein in the duodenum."],
["Secretin mainly stimulates:",["Bicarbonate secretion from the pancreas","Gastric acid secretion","Gallbladder contraction","Salivary amylase secretion"],"Secretin (S cells) responds to acid in the duodenum and neutralises it."],
["Vitamin B12 (with intrinsic factor) is absorbed in the:",["Terminal ileum","Duodenum","Jejunum","Colon"],"Terminal ileal disease or resection can cause B12 deficiency."],
["Insulin is secreted by:",["β cells of the pancreatic islets","α cells of the pancreatic islets","Pancreatic acinar cells","δ cells of the pancreatic islets"],"α cells secrete glucagon; δ cells secrete somatostatin."],
["Which hormone acts mainly through an intracellular (nuclear) receptor?",["Cortisol","Insulin","Adrenaline","Glucagon"],"Lipid-soluble steroid hormones cross the membrane and alter gene transcription."],
["In primary hypothyroidism, serum TSH is typically:",["High","Low","Normal","Undetectable"],"Low thyroid hormone removes negative feedback on the pituitary."],
["Ovulation is triggered by the:",["Mid-cycle LH surge","Fall in FSH","Rise in progesterone","Fall in oestrogen"],"Rising oestrogen switches to positive feedback and causes the LH surge."],
["In the luteal phase, progesterone is mainly produced by the:",["Corpus luteum","Primordial follicles","Endometrium","Anterior pituitary"],"If pregnancy occurs, hCG maintains the corpus luteum."],
["Testosterone is produced by:",["Leydig cells, stimulated by LH","Sertoli cells, stimulated by FSH","Spermatogonia","The epididymis"],"Sertoli cells support spermatogenesis and secrete inhibin."]
]},
"Blood, immunity and CNS physiology":{
read:[["OpenStax 18.1 · An Overview of Blood",OS+"18-1-an-overview-of-blood"],["OpenStax 21.2 · Innate Immune Response",OS+"21-2-barrier-defenses-and-the-innate-immune-response"],["OpenStax 21.3 · Adaptive Immunity: T cells",OS+"21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types"],["OpenStax 14.1 · Sensory Perception",OS+"14-1-sensory-perception"]],
watch:[["Innate vs adaptive immunity",yt("innate vs adaptive immunity lecture")],["Hematopoiesis",yt("hematopoiesis explained physiology")]],
quiz:[
["The normal lifespan of a red blood cell is about:",["120 days","7 days","30 days","1 year"],"Old red cells are removed mainly by macrophages in the spleen."],
["Erythropoietin is produced mainly by the:",["Kidney","Liver in adults","Bone marrow","Spleen"],"Peritubular interstitial cells release EPO in response to hypoxia."],
["Red cells that can be given to recipients of any ABO/Rh type in emergencies are:",["O Rh-negative","AB Rh-positive","A Rh-negative","B Rh-positive"],"O cells carry no A or B antigens, and Rh-negative cells lack the D antigen."],
["The most abundant white blood cell in adult blood is the:",["Neutrophil","Lymphocyte","Monocyte","Eosinophil"],"Neutrophils make up about 50–70% of leukocytes."],
["Antibodies are secreted by:",["Plasma cells","Helper T cells","NK cells","Macrophages"],"Plasma cells are differentiated B lymphocytes."],
["MHC class I molecules present antigen to:",["CD8⁺ cytotoxic T cells","CD4⁺ helper T cells","B cells","Neutrophils"],"MHC II presents to CD4⁺ T cells (\"8 × 1 = 8, 4 × 2 = 8\")."],
["The first antibody class produced in a primary immune response is:",["IgM","IgG","IgA","IgE"],"IgM appears first; class switching to IgG follows."],
["The only antibody class that crosses the placenta is:",["IgG","IgM","IgA","IgE"],"Maternal IgG gives the newborn passive immunity."],
["The blood–brain barrier is formed mainly by:",["Tight junctions between capillary endothelial cells","Fenestrated capillaries","The arachnoid mater","Microglia"],"Astrocyte foot processes support the barrier; the endothelial tight junctions are its core."],
["The knee-jerk (patellar) reflex is:",["A monosynaptic stretch reflex","A polysynaptic withdrawal reflex","Controlled by the cerebellum only","Mediated by the autonomic nervous system"],"Muscle spindle afferents synapse directly on α motor neurons in the spinal cord."]
]},
/* ---------------- BIOCHEMISTRY ---------------- */
"Proteins, enzymes and bioenergetics":{
read:[["OpenStax Biology 3.4 · Proteins",BIO+"3-4-proteins"],["OpenStax Biology 6.5 · Enzymes",BIO+"6-5-enzymes"],["OpenStax Biology 6.4 · ATP",BIO+"6-4-atp-adenosine-triphosphate"],["LibreTexts · Fundamentals of Biochemistry","https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_(Jakubowski_and_Flatt)"]],
watch:[["Enzyme kinetics & inhibition",yt("enzyme kinetics Michaelis Menten inhibition lecture")],["Protein structure levels",yt("protein structure primary secondary tertiary quaternary")]],
quiz:[
["Km is the substrate concentration at which:",["Reaction velocity is half of Vmax","Velocity equals Vmax","The enzyme is denatured","No product is formed"],"A low Km means high affinity for the substrate."],
["A competitive inhibitor:",["Raises the apparent Km; Vmax is unchanged","Lowers Vmax; Km is unchanged","Lowers both Km and Vmax","Has no effect at any substrate concentration"],"It competes for the active site, so excess substrate can overcome it."],
["A non-competitive inhibitor typically:",["Lowers Vmax; Km is unchanged","Raises Km; Vmax is unchanged","Raises Vmax","Can be overcome by adding substrate"],"It binds at a different site, so adding substrate does not overcome it."],
["A peptide bond forms between:",["The carboxyl group of one amino acid and the amino group of the next","Two side chains","Two amino groups","Two carboxyl groups"],"It is a condensation reaction that releases water."],
["The α-helix and β-pleated sheet are examples of ____ structure, held by hydrogen bonds.",["Secondary","Primary","Tertiary","Quaternary"],"Primary structure is the amino-acid sequence; tertiary is the 3D fold of a single chain."],
["Haemoglobin has quaternary structure because it:",["Has four polypeptide subunits","Has a single chain","Lacks hydrogen bonds","Is a carbohydrate"],"Adult HbA is α₂β₂."],
["Sickle cell disease results from:",["Glutamate → valine at position 6 of β-globin","Deletion of α-globin genes","Lysine → glutamate in α-globin","Loss of the haem group"],"HbS polymerises when deoxygenated, causing sickling."],
["Most ATP in aerobic cells is produced by:",["Oxidative phosphorylation","Glycolysis","Substrate-level phosphorylation in the TCA cycle","The pentose phosphate pathway"],"The electron transport chain drives ATP synthase in the inner mitochondrial membrane."],
["The coenzyme NAD⁺ is derived from the vitamin:",["Niacin (B3)","Riboflavin (B2)","Thiamine (B1)","Pyridoxine (B6)"],"FAD is derived from riboflavin."],
["A reaction with a negative ΔG is:",["Exergonic (spontaneous)","Endergonic","At equilibrium","Impossible without an enzyme"],"Enzymes change the rate, not ΔG."]
]},
"Carbohydrate, lipid and amino-acid metabolism":{
read:[["OpenStax 24.1 · Overview of Metabolic Reactions",OS+"24-1-overview-of-metabolic-reactions"],["OpenStax 24.2 · Carbohydrate Metabolism",OS+"24-2-carbohydrate-metabolism"],["OpenStax 24.3 · Lipid Metabolism",OS+"24-3-lipid-metabolism"],["OpenStax 24.4 · Protein Metabolism",OS+"24-4-protein-metabolism"]],
watch:[["Glycolysis & TCA cycle",yt("glycolysis krebs cycle biochemistry lecture")],["Fatty acid oxidation & ketone bodies",yt("beta oxidation ketone bodies biochemistry")],["Urea cycle",yt("urea cycle biochemistry explained")]],
quiz:[
["The rate-limiting enzyme of glycolysis is:",["Phosphofructokinase-1","Hexokinase","Pyruvate kinase","Aldolase"],"PFK-1 is activated by AMP and fructose-2,6-bisphosphate and inhibited by ATP and citrate."],
["Net ATP from glycolysis of one glucose to two pyruvate:",["2 ATP","4 ATP","36 ATP","0 ATP"],"4 ATP are made and 2 are used, plus 2 NADH."],
["The main site of gluconeogenesis is the:",["Liver","Skeletal muscle","Brain","Adipose tissue"],"The kidney also contributes, especially in prolonged fasting."],
["The rate-limiting enzyme of cholesterol synthesis is:",["HMG-CoA reductase","Acetyl-CoA carboxylase","Carnitine palmitoyltransferase I","Lipoprotein lipase"],"Statins inhibit HMG-CoA reductase."],
["Long-chain fatty acids enter the mitochondria via:",["The carnitine shuttle (CPT-I)","Simple diffusion","GLUT4","The malate–aspartate shuttle"],"Malonyl-CoA inhibits CPT-I, so fatty-acid synthesis and oxidation do not run at the same time."],
["Ketone bodies are made in liver mitochondria but are not used by the liver because it lacks:",["Thiophorase (succinyl-CoA:acetoacetate CoA transferase)","HMG-CoA synthase","Acetyl-CoA","Mitochondria"],"Brain, heart and muscle use ketones during fasting."],
["The rate-limiting enzyme of the urea cycle is:",["Carbamoyl phosphate synthetase I","Arginase","Ornithine transcarbamylase","Glutaminase"],"It is activated by N-acetylglutamate."],
["Classic phenylketonuria is caused by deficiency of:",["Phenylalanine hydroxylase","Tyrosinase","Homogentisate oxidase","Cystathionine synthase"],"Phenylalanine builds up; tyrosine becomes an essential amino acid."],
["The main source of cellular NADPH is the:",["Pentose phosphate pathway (via G6PD)","TCA cycle","Glycolysis","Urea cycle"],"G6PD deficiency leaves red cells vulnerable to oxidative haemolysis."],
["Von Gierke disease (glycogen storage disease type I) is due to deficiency of:",["Glucose-6-phosphatase","Muscle glycogen phosphorylase","Acid α-glucosidase","Debranching enzyme"],"It causes severe fasting hypoglycaemia, lactic acidosis and hepatomegaly."]
]},
"Vitamins, minerals and nutrition":{
read:[["OpenStax 24.7 · Nutrition and Diet",OS+"24-7-nutrition-and-diet"],["MedlinePlus · Vitamins","https://medlineplus.gov/vitamins.html"],["MedlinePlus · Minerals","https://medlineplus.gov/minerals.html"],["WHO · Micronutrients","https://www.who.int/health-topics/micronutrients"]],
watch:[["Vitamins: functions & deficiencies",yt("water soluble fat soluble vitamins deficiencies biochemistry")]],
quiz:[
["Scurvy (bleeding gums, poor wound healing) is due to deficiency of:",["Vitamin C","Vitamin D","Vitamin K","Vitamin B12"],"Vitamin C is needed to hydroxylate proline and lysine in collagen."],
["Night blindness is an early sign of deficiency of:",["Vitamin A","Vitamin E","Vitamin B1","Vitamin C"],"Retinal is part of rhodopsin; severe deficiency causes xerophthalmia."],
["Wernicke encephalopathy is caused by deficiency of:",["Thiamine (B1)","Niacin (B3)","Folate","Vitamin B6"],"Give thiamine before glucose in at-risk patients, e.g. with alcohol use disorder."],
["Pellagra (dermatitis, diarrhoea, dementia) is due to deficiency of:",["Niacin (B3)","Riboflavin (B2)","Biotin","Vitamin A"],"It can also follow a maize-based diet or Hartnup disease."],
["Rickets in children results mainly from deficiency of:",["Vitamin D","Vitamin K","Vitamin C","Iodine"],"Poor mineralisation of growing bone; osteomalacia is the adult form."],
["Vitamin K is needed for:",["γ-carboxylation of clotting factors II, VII, IX and X","Collagen synthesis","DNA synthesis","Rhodopsin formation"],"Warfarin works by antagonising vitamin K recycling."],
["Megaloblastic anaemia with neurological signs (e.g. subacute combined degeneration) suggests deficiency of:",["Vitamin B12","Folate only","Iron","Vitamin C"],"Folate deficiency also causes megaloblastic anaemia but not the neurological damage."],
["The most common nutritional deficiency worldwide is:",["Iron deficiency","Vitamin E deficiency","Biotin deficiency","Vitamin K deficiency"],"It causes microcytic, hypochromic anaemia."],
["Iodine deficiency in a population typically causes:",["Goitre and hypothyroidism","Scurvy","Rickets","Pellagra"],"Iodised salt programmes are a major public-health preventive measure."],
["One gram of dietary fat provides about:",["9 kcal","4 kcal","7 kcal","2 kcal"],"Carbohydrate and protein give about 4 kcal/g; alcohol about 7 kcal/g."]
]},
"Molecular biology and genetics":{
read:[["OpenStax 3.3 · The Nucleus and DNA Replication",OS+"3-3-the-nucleus-and-dna-replication"],["OpenStax 3.4 · Protein Synthesis",OS+"3-4-protein-synthesis"],["OpenStax Biology 15.1 · The Genetic Code",BIO+"15-1-the-genetic-code"],["MedlinePlus · Help Me Understand Genetics","https://medlineplus.gov/genetics/understanding/"],["NHGRI · Talking Glossary of Genetic Terms","https://www.genome.gov/genetics-glossary"]],
watch:[["DNA replication",yt("DNA replication explained molecular biology")],["Transcription & translation",yt("transcription and translation explained")]],
quiz:[
["DNA replication is described as:",["Semiconservative","Conservative","Dispersive","Random"],"Each daughter molecule has one parental strand and one new strand (Meselson–Stahl)."],
["DNA polymerases synthesise new DNA in the direction:",["5′ → 3′","3′ → 5′","Both directions equally","Only from the centromere outward"],"So the lagging strand is made discontinuously as Okazaki fragments."],
["In eukaryotes, mRNA is transcribed by:",["RNA polymerase II","RNA polymerase I","RNA polymerase III","DNA polymerase δ"],"Pol I makes most rRNA; Pol III makes tRNA and 5S rRNA."],
["The universal start codon AUG codes for:",["Methionine","Tryptophan","Glycine","No amino acid"],"Translation begins at AUG with initiator Met-tRNA."],
["Which codon is a stop codon?",["UGA","AUG","UGG","GUA"],"The stop codons are UAA, UAG and UGA; UGG codes for tryptophan."],
["Introns are removed from pre-mRNA by the:",["Spliceosome","Ribosome","Proteasome","Golgi apparatus"],"Alternative splicing lets one gene encode several proteins."],
["Two carrier parents of an autosomal recessive disorder have, in each pregnancy, a ____ chance of an affected child.",["25%","50%","75%","100%"],"There is also a 50% chance of a carrier child and 25% chance of an unaffected non-carrier."],
["X-linked recessive disorders such as haemophilia A mostly affect:",["Males","Females","Both sexes equally","Only children of affected fathers"],"Males have one X chromosome, so one faulty copy causes disease."],
["Down syndrome is most commonly due to:",["Trisomy 21 from maternal meiotic nondisjunction","Robertsonian translocation in every case","Deletion of chromosome 21","Monosomy X"],"Risk rises with maternal age; translocation accounts for a small proportion."],
["PCR uses a heat-stable enzyme called:",["Taq DNA polymerase","Reverse transcriptase","DNA ligase","Restriction endonuclease"],"It survives the repeated high-temperature denaturation steps."]
]},
"Clinical biochemistry and lab interpretation":{
read:[["MedlinePlus · Medical Tests (A–Z)","https://medlineplus.gov/lab-tests/"],["MedlinePlus · Comprehensive Metabolic Panel","https://medlineplus.gov/lab-tests/comprehensive-metabolic-panel-cmp/"],["MedlinePlus · Complete Blood Count","https://medlineplus.gov/lab-tests/complete-blood-count-cbc/"],["OpenStax 26.4 · Acid–Base Balance",OS+"26-4-acid-base-balance"]],
watch:[["Liver function tests interpretation",yt("liver function tests interpretation explained")],["Electrolytes & kidney function tests",yt("urea creatinine electrolytes interpretation")]],
quiz:[
["HbA1c reflects average blood glucose over roughly the previous:",["2–3 months","24 hours","1 week","1 year"],"It follows the lifespan of red cells (~120 days); haemoglobin disorders can distort it."],
["The preferred biomarker for myocardial injury is:",["Cardiac troponin","Amylase","Alkaline phosphatase","Lipase"],"Troponins I and T are highly specific for myocardial necrosis."],
["Among the transaminases, the one more specific for liver injury is:",["ALT","AST","ALP","LDH"],"AST is also found in heart, muscle and red cells."],
["A raised ALP with a raised GGT mainly suggests:",["Cholestasis (biliary obstruction)","Bone disease only","Myocardial infarction","Haemolysis"],"Raised GGT confirms the ALP is of hepatobiliary rather than bone origin."],
["Serum creatinine is mainly used to assess:",["Glomerular filtration / kidney function","Liver synthetic function","Thyroid status","Pancreatic function"],"eGFR is calculated from creatinine together with age and sex."],
["A haemolysed blood sample can falsely raise serum:",["Potassium","Sodium","Glucose","Albumin"],"K⁺ leaks out of damaged red cells; always consider this with an unexpected hyperkalaemia."],
["A laboratory reference interval usually covers:",["The central 95% of results in a healthy reference population","Every healthy person","Only values in disease","The mean ± 1 SD"],"So about 5% of healthy people fall outside the reference range."],
["A fasting plasma glucose diagnostic of diabetes (on repeat testing) is:",["≥ 126 mg/dL (7.0 mmol/L)","≥ 100 mg/dL (5.6 mmol/L)","≥ 200 mg/dL fasting only","≥ 90 mg/dL (5.0 mmol/L)"],"100–125 mg/dL is impaired fasting glucose (prediabetes)."],
["Haemolysis causes jaundice with mainly raised:",["Unconjugated (indirect) bilirubin","Conjugated (direct) bilirubin","ALP and GGT","Urinary bilirubin"],"Excess haem breakdown overwhelms hepatic conjugation; Gilbert syndrome gives a similar pattern."],
["The sensitivity of a test is the proportion of:",["People with the disease who test positive","People without the disease who test negative","Positive tests that are true positives","All tests that are correct"],"Specificity is the proportion of people without disease who test negative."]
]},
/* ---------------- COMMUNITY MEDICINE ---------------- */
"Health, disease and determinants":{
read:[["WHO · Social determinants of health","https://www.who.int/health-topics/social-determinants-of-health"],["WHO · Primary health care","https://www.who.int/health-topics/primary-health-care"],["CDC · Principles of Epidemiology (Lesson 1)","https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html"],["Our World in Data · Life expectancy","https://ourworldindata.org/life-expectancy"]],
watch:[["Social determinants of health",yt("social determinants of health explained")],["Natural history of disease & levels of prevention",yt("natural history of disease levels of prevention community medicine")]],
quiz:[
["The WHO (1948) defines health as:",["A state of complete physical, mental and social well-being, not merely the absence of disease","The absence of disease or infirmity","Normal laboratory values","The ability to work"],"The definition is from the WHO Constitution."],
["The classic epidemiological triad consists of:",["Agent, host and environment","Agent, vector and vaccine","Host, hospital and health worker","Incidence, prevalence and mortality"],"Disease results from interaction among these three."],
["Which is a social determinant of health?",["Education and income","Blood group","Height","Eye colour"],"Housing, employment, education, income and social support shape health outcomes."],
["The 'iceberg phenomenon' of disease means:",["Clinically visible cases are a small part of total disease in the community","Disease is more common in cold climates","Only severe cases matter","All cases are detected by screening"],"The hidden part includes subclinical, undiagnosed and carrier states."],
["The time from infection to the appearance of symptoms is the:",["Incubation period","Latent period of a screening test","Generation time","Serial interval"],"Incubation period length helps guide quarantine and outbreak investigation."],
["A disease naturally transmitted between vertebrate animals and humans is a:",["Zoonosis","Nosocomial infection","Iatrogenic disease","Endemic disease only"],"Examples include rabies and brucellosis."],
["The constant presence of a disease in a given population or area is called:",["Endemic","Epidemic","Pandemic","Sporadic"],"An epidemic is an excess over expected levels; a pandemic is epidemic spread across countries or continents."],
["The natural history of disease is classically divided into:",["Prepathogenesis and pathogenesis phases","Diagnosis and treatment phases","Acute and chronic phases only","Primary and tertiary phases"],"Prevention can act at each stage of this natural history."],
["The 1978 Alma-Ata Declaration is best known for promoting:",["Primary health care","Hospital-based specialist care","Private health insurance","Eradication of smallpox"],"Its goal was 'Health for All' through primary health care; it was renewed in the 2018 Astana Declaration."],
["Disability-adjusted life years (DALYs) combine:",["Years of life lost to premature death and years lived with disability","Birth rate and death rate","Incidence and prevalence","Cost and effectiveness"],"DALYs are used in Global Burden of Disease studies to compare conditions."]
]},
"Epidemiology and basic biostatistics":{
read:[["CDC · Principles of Epidemiology (free self-study)","https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html"],["OpenIntro Statistics (free textbook)","https://www.openintro.org/book/os/"],["OpenWHO · free public-health courses","https://openwho.org/"]],
watch:[["Study designs in epidemiology",yt("epidemiology study designs cohort case control cross sectional")],["Biostatistics basics for medical students",yt("biostatistics for medical students p value confidence interval")]],
quiz:[
["Incidence measures:",["New cases occurring in a population at risk over a period of time","All existing cases at one point in time","Deaths from a disease","Cases per hospital bed"],"Prevalence counts all existing (new and old) cases."],
["In a steady state, prevalence ≈",["Incidence × average duration of disease","Incidence ÷ duration","Mortality × incidence","Incidence − deaths"],"Chronic diseases with long duration have high prevalence."],
["The measure of association usually reported by a cohort study is the:",["Relative risk","Odds ratio only","Prevalence ratio only","Attack rate only"],"Cohort studies follow exposed and unexposed groups forward to measure incidence."],
["A case–control study typically estimates association using the:",["Odds ratio","Relative risk","Incidence rate","Number needed to treat"],"Incidence cannot be calculated because subjects are selected by outcome."],
["The best design to test whether a treatment works is the:",["Randomised controlled trial","Case report","Ecological study","Cross-sectional survey"],"Randomisation balances known and unknown confounders."],
["Which measure of central tendency is least affected by extreme values?",["Median","Mean","Range","Standard deviation"],"Use the median for skewed data such as income or length of hospital stay."],
["A Type I error is:",["Rejecting a true null hypothesis (false positive)","Failing to reject a false null hypothesis","A sampling error only","A measurement bias"],"Its probability is α, often set at 0.05. A Type II error (β) is a false negative."],
["In a normal distribution, about 95% of values lie within:",["± 2 SD (1.96 SD) of the mean","± 1 SD of the mean","± 3 SD of the mean","The interquartile range"],"About 68% lie within ± 1 SD and 99.7% within ± 3 SD."],
["A p-value of 0.03 means:",["If the null hypothesis were true, results at least this extreme would occur about 3% of the time","There is a 3% chance the treatment works","The effect is clinically important","There is a 97% chance the null hypothesis is false"],"Statistical significance is not the same as clinical importance; look at effect sizes and confidence intervals."],
["A confounder is a variable that:",["Is associated with both the exposure and the outcome, distorting their apparent relationship","Lies on the causal pathway only","Is the outcome itself","Has no relation to the exposure"],"Example: smoking confounding an apparent link between coffee and lung cancer."]
]},
"Family/community assessment":{
read:[["Community Tool Box · Assessing community needs & resources","https://ctb.ku.edu/en/table-of-contents/assessment/assessing-community-needs-and-resources"],["WHO · Social determinants of health","https://www.who.int/health-topics/social-determinants-of-health"],["WHO · Primary health care","https://www.who.int/health-topics/primary-health-care"]],
watch:[["Community needs assessment",yt("community health needs assessment explained")],["Drawing a genogram",yt("how to draw a genogram medical family history")]],
quiz:[
["The Modified Kuppuswamy scale classifies socioeconomic status using:",["Education, occupation and income of the head of the family","Height, weight and BMI","Caste and religion","Number of rooms only"],"Income cut-offs are revised regularly using the consumer price index."],
["A nuclear family consists of:",["A married couple and their dependent children","Three or more generations living together","Brothers and their families","A single person living alone"],"Joint and three-generation families are other family types."],
["A genogram is:",["A diagram of family relationships and health history across generations","A blood test for genetic disease","A growth chart","A list of household assets"],"It helps identify inherited risk and family dynamics."],
["The first step in a community needs assessment is to:",["Define the community and gather information on its needs and resources","Start a treatment programme","Distribute medicines","Publish the results"],"Combine quantitative data with community voices before choosing priorities."],
["A key informant interview involves:",["Talking with knowledgeable community members such as leaders or health workers","Interviewing only patients in hospital","Examining every household member","An anonymous online survey"],"Key informants give quick insight into local problems and resources."],
["Body mass index (BMI) is calculated as:",["Weight (kg) ÷ height (m)²","Height (cm) ÷ weight (kg)","Weight (kg) × height (m)","Waist ÷ hip circumference"],"Asian populations may use lower cut-offs for overweight and obesity."],
["Which is an improved drinking-water source?",["Piped water to the household","Unprotected dug well","Open pond","River water used directly"],"Improved sources are protected from outside contamination, especially faecal matter."],
["Before recording a family's health information during a home visit, a student should:",["Explain the purpose and obtain consent, with supervision","Record everything without asking","Photograph all family members","Promise free treatment"],"Respect, consent and confidentiality apply in community work as in hospitals."],
["In India, the village-level community health activist under the National Health Mission is the:",["ASHA","ANM supervisor","Medical officer","District health officer"],"ASHAs link households with the health system, e.g. for immunisation and institutional deliveries."],
["The family life cycle concept helps a clinician to:",["Anticipate health needs at stages such as marriage, childbirth, ageing","Calculate drug doses","Classify blood groups","Diagnose infections"],"Each stage brings typical health tasks and stresses."]
]},
"Prevention and health promotion":{
read:[["WHO · Health promotion","https://www.who.int/health-topics/health-promotion"],["WHO · Ottawa Charter (1st Global Conference)","https://www.who.int/teams/health-promotion/enhanced-wellbeing/first-global-conference"],["US Preventive Services Task Force (screening evidence)","https://www.uspreventiveservicestaskforce.org/"],["Healthy People 2030","https://odphp.health.gov/healthypeople"]],
watch:[["Levels of prevention",yt("levels of prevention primordial primary secondary tertiary quaternary")]],
quiz:[
["Preventing the emergence of risk factors in a population (e.g. healthy diets in children) is:",["Primordial prevention","Primary prevention","Secondary prevention","Tertiary prevention"],"Primordial prevention targets the underlying social and environmental conditions."],
["Immunisation is an example of:",["Primary prevention","Secondary prevention","Tertiary prevention","Quaternary prevention"],"Primary prevention stops disease from occurring in the first place."],
["Cervical cancer screening with Pap smears or HPV testing is:",["Secondary prevention","Primary prevention","Tertiary prevention","Primordial prevention"],"Secondary prevention means early detection and treatment."],
["Physiotherapy and rehabilitation after a stroke is:",["Tertiary prevention","Primary prevention","Secondary prevention","Primordial prevention"],"Tertiary prevention limits disability and restores function."],
["Protecting patients from unnecessary or harmful medical intervention is called:",["Quaternary prevention","Primordial prevention","Health promotion","Secondary prevention"],"It guards against overdiagnosis and overtreatment."],
["The Ottawa Charter for Health Promotion was adopted in:",["1986","1948","1978","2000"],"It defined health promotion as enabling people to increase control over their health."],
["Herd immunity means:",["Indirect protection of unvaccinated people when enough of the population is immune","Immunity found only in animals","Immunity after every infection","Natural immunity in infants"],"The threshold depends on how transmissible the infection is."],
["Which is a Wilson–Jungner criterion for a screening programme?",["The condition has a recognisable latent or early symptomatic stage","The disease must be rare","There must be no treatment available","The test must be invasive"],"Other criteria: an important health problem, an acceptable test and an accepted treatment."],
["In the stages-of-change (transtheoretical) model, a smoker not yet thinking about quitting is in:",["Precontemplation","Contemplation","Preparation","Maintenance"],"Health education is tailored to the person's stage."],
["The simplest, most effective measure to reduce spread of many infections in healthcare is:",["Hand hygiene","Routine antibiotics for all patients","Wearing a gown at all times","Closing all wards"],"WHO's 'My 5 Moments for Hand Hygiene' guides when to clean hands."]
]},
"Family Adoption Programme: follow local supervision and protocol":{
read:[["NMC news & notices (official updates)","https://www.nmc.org.in/"],["Medical Dialogues · NMC releases FAP curriculum","https://medicaldialogues.in/mdtv/healthshorts/nmc-releases-curriculum-for-family-adoption-programme-113203"],["Medical Dialogues · FAP from 1st professional year","https://medicaldialogues.in/health-news/nmc/mbbs-students-to-mandatorily-adopt-a-family-from-1st-professional-year-nmc-113106"],["Community Tool Box · Community assessment","https://ctb.ku.edu/en/table-of-contents/assessment/assessing-community-needs-and-resources"]],
watch:[["Family Adoption Programme MBBS",yt("family adoption programme MBBS NMC")]],
quiz:[
["The main aim of the NMC Family Adoption Programme is to:",["Give students longitudinal experience of families' health and its determinants in the community","Let students treat patients independently at home","Replace hospital postings","Collect fees from families"],"Students follow adopted families over time under faculty supervision."],
["As reported in NMC communications, students begin the Family Adoption Programme in the:",["First professional year","Internship only","Final year only","Postgraduate course"],"It starts early so community exposure runs through the course."],
["The department that usually coordinates FAP in a medical college is:",["Community Medicine","Forensic Medicine","Radiology","Anaesthesiology"],"Community Medicine faculty plan and supervise the visits."],
["Before collecting information from an adopted family, a student should first:",["Introduce themselves, explain the purpose and obtain consent","Start a physical examination","Ask for financial details only","Take photos of the house"],"Consent and respect build trust that lasts for the whole programme."],
["If a student finds a family member who seems seriously unwell, the right step is to:",["Inform the supervising faculty promptly and help with referral","Prescribe medicines on their own","Ignore it until the next visit","Post about it on social media"],"Students work within a supervised system and do not manage illness independently."],
["A typical student activity during family visits is:",["Checking immunisation status and giving health education","Performing invasive procedures","Starting long-term medication","Issuing medical certificates"],"Others include nutrition and sanitation assessment and identifying risk factors."],
["Student work in the programme is usually documented in a:",["Logbook","Prescription pad","Death certificate","Insurance form"],"Logbooks record visits, findings and reflections for assessment."],
["Family data collected during the programme should be:",["Kept confidential and used only for learning and care purposes","Shared publicly","Sold to third parties","Posted in group chats"],"Confidentiality applies to community data just as in hospitals."],
["Following the same families across years mainly helps students to:",["Understand continuity of care and how health changes over time","Avoid hospital work","Reduce study time","Learn surgical skills"],"Longitudinal contact builds communication skills and a family-centred view of care."],
["FAP rules and logbook formats may differ between colleges and change over time, so students should:",["Follow their college's current protocol and the latest NMC guidance","Rely on social-media summaries","Ignore the guidelines","Use another country's rules"],"Always check current official notices and local instructions."]
]},
/* ---------------- AETCOM / EARLY CLINICAL EXPOSURE ---------------- */
"Patient-centered communication":{
read:[["AHRQ · Teach-back method (Tool 5)","https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html"],["AETCOM in the CBME curriculum (IJCM, PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8971870/"],["Stanford Medicine 25 · bedside skills","https://stanfordmedicine25.stanford.edu/"]],
watch:[["Calgary–Cambridge consultation model",yt("Calgary Cambridge model consultation")],["Breaking bad news: SPIKES",yt("SPIKES protocol breaking bad news")]],
quiz:[
["Which is an open-ended question?",["\"Can you tell me more about the pain?\"","\"Is the pain sharp?\"","\"Did it start yesterday?\"","\"Do you smoke?\""],"Open questions let the patient tell their story; closed questions clarify details."],
["The teach-back method is used to:",["Check the patient's understanding by asking them to explain in their own words","Test the patient's memory for exams","Teach students anatomy","Replace written information"],"If the explanation is unclear, re-explain and check again."],
["In patient-centred history-taking, 'ICE' stands for:",["Ideas, Concerns, Expectations","Investigation, Cure, Evaluation","Introduction, Consent, Examination","Inspect, Count, Evaluate"],"Exploring ICE shows what matters to the patient."],
["The first stage of the Calgary–Cambridge consultation model is:",["Initiating the session","Explanation and planning","Physical examination","Closing the session"],"It covers preparation, rapport and identifying the reasons for the visit."],
["The SPIKES protocol is used for:",["Breaking bad news","Cardiopulmonary resuscitation","Hand hygiene","Triage"],"Setting, Perception, Invitation, Knowledge, Emotions/Empathy, Strategy/Summary."],
["In SPIKES, the 'P' step involves:",["Finding out what the patient already understands","Prescribing treatment","Performing an examination","Planning discharge"],"Start from the patient's perception before giving information."],
["When there is a language barrier, the best practice is usually to:",["Use a trained professional interpreter","Use a young child of the patient","Speak louder in your own language","Skip the history"],"Family interpreters can compromise accuracy and confidentiality."],
["Active listening includes:",["Summarising, reflecting and appropriate silence","Interrupting to save time","Looking at the computer throughout","Completing the patient's sentences"],"Summarising also lets the patient correct misunderstandings."],
["When explaining a diagnosis to a patient, you should:",["Use plain language and avoid unexplained jargon","Use as many technical terms as possible","Give all information at once without pauses","Avoid any questions"],"Chunk information and check understanding."],
["Which non-verbal behaviour usually supports rapport?",["Appropriate eye contact and an open posture","Arms crossed and turned away","Standing over a seated patient","Checking your phone"],"Non-verbal cues strongly shape how patients feel heard."]
]},
"Consent, confidentiality and dignity":{
read:[["AMA Code of Medical Ethics · Informed Consent","https://code-medical-ethics.ama-assn.org/ethics-opinions/informed-consent"],["AMA Code of Medical Ethics · Confidentiality","https://code-medical-ethics.ama-assn.org/ethics-opinions/confidentiality"],["WMA Declaration of Lisbon · Rights of the Patient","https://www.wma.net/policies-post/wma-declaration-of-lisbon-on-the-rights-of-the-patient/"],["MedlinePlus · Informed consent (adults)","https://medlineplus.gov/ency/patientinstructions/000445.htm"]],
watch:[["Informed consent & capacity",yt("informed consent capacity medical ethics lecture")]],
quiz:[
["For consent to be valid, the patient must:",["Have capacity, be adequately informed and decide voluntarily","Sign a form in every case","Be accompanied by a relative","Agree with the doctor"],"A signature records consent; it is not consent in itself."],
["A patient rolling up their sleeve and holding out an arm for a BP measurement shows:",["Implied consent","Written consent","Presumed consent","No consent"],"Implied consent is fine for simple, low-risk procedures."],
["An unconscious patient needs urgent life-saving treatment and no valid advance refusal is known. The doctor should:",["Give necessary treatment in the patient's best interests","Wait until the patient wakes up","Refuse to treat","Obtain consent from any bystander"],"Emergency treatment is justified by necessity; tell the patient afterwards."],
["Decision-making capacity is:",["Specific to the particular decision and time","Permanently absent in all older adults","Determined by diagnosis alone","The same for all decisions"],"A person may be able to make some decisions and not others."],
["A competent adult refuses a recommended treatment. The doctor should:",["Respect the refusal after ensuring it is informed, and document it","Treat anyway","Discharge the patient as punishment","Ask the family to override it"],"Respect for autonomy includes the right to refuse."],
["Discussing an identifiable patient's case in a crowded lift is:",["A breach of confidentiality","Acceptable among colleagues","Required for teaching","Fine if the patient is not present"],"Discuss cases only in private, professional settings."],
["Disclosing confidential information without consent may be justified when:",["Required by law or needed to prevent serious harm to others","A relative is curious","An employer asks informally","It would make an interesting story"],"Disclose only the minimum necessary, and follow local law and guidance."],
["During an intimate examination, good practice includes:",["Offering a chaperone and explaining each step","Not explaining to save time","Having many students present without asking","Leaving the patient uncovered"],"This protects dignity and builds trust."],
["Posting a patient's photo on social media, even without their name, is acceptable only with:",["Explicit consent and a legitimate purpose, following institutional policy","No conditions","Approval from friends","A filter applied"],"Patients may still be identifiable from context."],
["The ethical principle of respecting a patient's right to make their own informed choices is:",["Autonomy","Beneficence","Non-maleficence","Justice"],"Autonomy underpins informed consent."]
]},
"Professionalism and reflective practice":{
read:[["WMA Declaration of Geneva (Physician's Pledge)","https://www.wma.net/policies-post/wma-declaration-of-geneva/"],["WMA International Code of Medical Ethics","https://www.wma.net/policies-post/wma-international-code-of-medical-ethics/"],["Edinburgh Reflection Toolkit · Gibbs' cycle","https://reflection.ed.ac.uk/reflectors-toolkit/reflecting-on-experience/gibbs-reflective-cycle"],["AMA Code of Medical Ethics","https://code-medical-ethics.ama-assn.org/"]],
watch:[["Four principles of medical ethics",yt("four principles of medical ethics autonomy beneficence")],["Gibbs reflective cycle",yt("Gibbs reflective cycle explained")]],
quiz:[
["The four principles of biomedical ethics (Beauchamp & Childress) are:",["Autonomy, beneficence, non-maleficence, justice","Honesty, kindness, speed, efficiency","Consent, capacity, confidentiality, competence","Diagnosis, treatment, prognosis, follow-up"],"These principles help structure ethical reasoning in practice."],
["'First, do no harm' corresponds to:",["Non-maleficence","Beneficence","Justice","Autonomy"],"Beneficence means acting for the patient's good."],
["Fair allocation of limited healthcare resources relates to:",["Justice","Autonomy","Fidelity only","Non-maleficence only"],"Justice covers fairness and equity."],
["The first stage of Gibbs' reflective cycle is:",["Description","Action plan","Analysis","Conclusion"],"The order is Description → Feelings → Evaluation → Analysis → Conclusion → Action plan."],
["A key purpose of reflective practice is to:",["Learn from experience and improve future practice","Assign blame for errors","Fill pages of a logbook","Avoid feedback"],"Reflection turns experience into learning."],
["If you make an error that affects a patient, professional practice requires you to:",["Be open and honest, apologise and report it through proper channels","Hide it to protect your record","Blame a colleague","Wait to see if the patient notices"],"This is the duty of candour; reporting helps systems learn."],
["Accepting expensive gifts from a pharmaceutical company is problematic mainly because it creates a:",["Conflict of interest","Duty of candour","Therapeutic alliance","Standard of care"],"Gifts can bias prescribing even without the doctor noticing."],
["The WMA Declaration of Geneva is best described as:",["A modern version of the physician's pledge (Hippocratic oath)","A law about drug pricing","A surgical checklist","A vaccination schedule"],"It sets out doctors' core ethical commitments."],
["If you are concerned that a colleague's impairment is putting patients at risk, you should:",["Raise the concern through appropriate channels","Ignore it out of loyalty","Discuss it on social media","Confront the colleague in front of patients"],"Patient safety comes first; follow local reporting procedures."],
["A romantic relationship between a doctor and a current patient is:",["A breach of professional boundaries","Acceptable if both agree","Encouraged to build rapport","A private matter with no professional implications"],"The power imbalance makes such relationships exploitative."]
]},
"Teamwork and empathy":{
read:[["AHRQ · TeamSTEPPS 3.0","https://www.ahrq.gov/teamstepps-program/index.html"],["WHO · Patient safety curriculum guide","https://www.who.int/publications/i/item/9789241501958"],["WHO · Patient safety fact sheet","https://www.who.int/news-room/fact-sheets/detail/patient-safety"]],
watch:[["SBAR communication",yt("SBAR communication healthcare example")],["Empathy in healthcare",yt("empathy in healthcare Cleveland Clinic video")]],
quiz:[
["Empathy differs from sympathy in that empathy is:",["Understanding and conveying the patient's feelings from their perspective","Feeling pity for the patient","Agreeing with everything the patient says","Sharing your own similar experience at length"],"Empathy is shown when the patient feels understood."],
["Which statement is a good empathic response?",["\"It sounds like this has been really frightening for you.\"","\"Don't worry, it's nothing.\"","\"Others have it worse.\"","\"Let's not talk about feelings.\""],"Naming and validating the emotion shows you are listening."],
["SBAR stands for:",["Situation, Background, Assessment, Recommendation","Symptoms, Blood tests, Assessment, Referral","Safety, Briefing, Action, Review","Start, Begin, Act, Repeat"],"SBAR structures handovers and urgent calls."],
["Closed-loop communication means the receiver:",["Repeats the instruction back and the sender confirms it","Ignores unclear instructions","Writes everything in the notes later","Only nods"],"It reduces errors, especially in emergencies."],
["TeamSTEPPS is an evidence-based teamwork programme developed by:",["AHRQ and the US Department of Defense","WHO and UNICEF","NMC and ICMR","The World Bank"],"It teaches communication, leadership, situation monitoring and mutual support."],
["The WHO Surgical Safety Checklist mainly aims to:",["Improve team communication and reduce avoidable surgical complications","Replace surgical training","Shorten operations","Reduce staff numbers"],"It has Sign In, Time Out and Sign Out stages."],
["The 'Swiss cheese' model of error explains that:",["Harm happens when weaknesses in several defensive layers line up","Errors are always one person's fault","Errors cannot be prevented","Only equipment causes errors"],"Patient safety therefore focuses on systems as well as individuals."],
["A 'just culture' in healthcare means:",["Staff are encouraged to report errors and blame is reserved for reckless behaviour","No one is ever accountable","All errors lead to punishment","Errors are kept secret"],"It balances learning with accountability."],
["A junior team member notices a possible safety problem. They should:",["Speak up clearly, whatever the hierarchy","Stay quiet because seniors know best","Wait until after the procedure","Tell only friends"],"Tools like CUS ('I am Concerned, Uncomfortable, this is a Safety issue') support speaking up."],
["Effective clinical handover should be:",["Structured, concise and include pending tasks and concerns","Informal and from memory only","Done in a noisy corridor","Skipped when busy"],"Handover is a high-risk moment for information loss."]
]},
"Supervised observation and clinical skills":{
read:[["Stanford Medicine 25 · bedside exam skills","https://stanfordmedicine25.stanford.edu/"],["WHO · Patient safety","https://www.who.int/teams/integrated-health-services/patient-safety"],["MedlinePlus · Vital signs","https://medlineplus.gov/ency/article/002341.htm"]],
watch:[["How to take a history (OSCE)",yt("how to take a medical history OSCE")],["Measuring blood pressure correctly",yt("how to measure blood pressure manually OSCE")]],
quiz:[
["Which is NOT one of WHO's '5 Moments for Hand Hygiene'?",["After leaving the hospital building","Before touching a patient","Before a clean/aseptic procedure","After touching patient surroundings"],"The 5 moments: before patient contact, before aseptic tasks, after body-fluid exposure risk, after patient contact, after touching patient surroundings."],
["The usual order of a physical examination of most systems is:",["Inspection, palpation, percussion, auscultation","Auscultation, percussion, palpation, inspection","Palpation, inspection, auscultation, percussion","Percussion first, then inspection"],"For the abdomen, many examiners auscultate before percussion and palpation."],
["Before examining a patient, you should first:",["Introduce yourself, confirm identity, explain and obtain consent","Start palpating straight away","Ask for payment","Call all the students to watch"],"Also ensure privacy and clean your hands."],
["The SOCRATES mnemonic is used to explore:",["Pain","Drug history","Family history","Social history"],"Site, Onset, Character, Radiation, Associations, Time course, Exacerbating/relieving factors, Severity."],
["A normal adult resting respiratory rate is about:",["12–20 breaths/min","4–8 breaths/min","25–35 breaths/min","40–60 breaths/min"],"A raised respiratory rate is an important early warning sign."],
["A normal adult resting heart rate is about:",["60–100 beats/min","30–50 beats/min","110–140 beats/min","150–180 beats/min"],"Trained athletes may have lower resting rates."],
["When measuring BP, the cuff bladder should encircle about:",["80% of the arm circumference","25% of the arm","The forearm only","The whole arm twice"],"Too small a cuff overestimates BP; too large a cuff underestimates it."],
["If the pulse is irregular, it should be counted for:",["A full 60 seconds","10 seconds × 6","5 seconds × 12","It should not be counted"],"Short counts are inaccurate with irregular rhythms such as atrial fibrillation."],
["During early clinical exposure, a first-year student's role is to:",["Observe and practise basic skills under supervision","Perform invasive procedures independently","Prescribe medications","Make discharge decisions"],"Practise on simulators and peers before patients, and always under supervision."],
["The 'presenting complaint' in a history is:",["The main problem in the patient's own words","The final diagnosis","The list of medications","The family history"],"It is followed by the history of the presenting complaint."]
]}
};

/* -------- helpers -------- */
const key=s=>String(s).replace(/&amp;/g,'&').toLowerCase().replace(/[^a-z0-9]/g,'');
const DATA={};Object.keys(Y1).forEach(k=>DATA[key(k)]=Y1[k]);
const NOTE_KEY='openmed_notes_v1', SCORE_KEY='openmed_quizscores_v1';
const getJ=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const css=`
.y1kit{margin:6px 0 2px 26px;font-size:12.5px}
.y1kit .y1row{display:grid;grid-template-columns:48px 1fr;gap:0 6px;align-items:baseline;margin:4px 0}.y1kit .y1links{display:flex;flex-direction:column;gap:2px}
.y1kit .y1lbl{font-weight:800;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,#627587)}
.y1kit a{font-weight:600;text-decoration:none}.y1kit a:hover{text-decoration:underline}
.y1actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.y1btn{border:1px solid var(--line,#dce6eb);background:transparent;color:inherit;border-radius:8px;padding:4px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.y1btn:hover{border-color:var(--teal,#087f78)}.y1btn.primary{background:var(--teal,#087f78);border-color:var(--teal,#087f78);color:#fff}
.y1score{font-size:11.5px;color:var(--muted,#627587);align-self:center}
.y1note{display:none;margin-top:6px}.y1note.open{display:block}
.y1note textarea{width:100%;min-height:90px;border:1px solid var(--line,#dce6eb);border-radius:8px;padding:8px;font:inherit;font-size:13px;background:transparent;color:inherit;resize:vertical}
.y1note small{color:var(--muted,#627587)}
#y1quiz{border:0;border-radius:16px;padding:0;max-width:640px;width:calc(100% - 24px);box-shadow:0 20px 60px #0004;background:var(--white,#fff);color:var(--ink,#172b3a)}
#y1quiz::backdrop{background:#0b1f2d99}
#y1quiz .qhd{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:14px 18px;border-bottom:1px solid var(--line,#dce6eb)}
#y1quiz .qhd b{font-size:14px}#y1quiz .qbody{padding:16px 18px 18px}
#y1quiz .qbar{height:6px;background:#e8eef1;border-radius:9px;overflow:hidden;margin-bottom:12px}#y1quiz .qbar i{display:block;height:100%;background:var(--teal,#087f78)}
#y1quiz h3{margin:4px 0 12px;font-size:17px;line-height:1.35}
#y1quiz .qopts{display:grid;gap:8px}
#y1quiz .qopts button{text-align:left;border:1px solid var(--line,#dce6eb);background:transparent;color:inherit;border-radius:10px;padding:10px 12px;font:inherit;font-size:14px;cursor:pointer}
#y1quiz .qopts button:hover:not(:disabled){border-color:var(--teal,#087f78)}
#y1quiz .qopts button.ok{background:#e3f6ec;border-color:#2e9d62;color:#14532d}#y1quiz .qopts button.bad{background:#fdeaea;border-color:#d14343;color:#7f1d1d}
#y1quiz .qexp{font-size:13px;margin:12px 0 0;color:var(--muted,#627587)}
#y1quiz .qfoot{display:flex;justify-content:flex-end;margin-top:14px;gap:8px}
#y1quiz .qreview{font-size:13px;margin:10px 0 0;padding-left:18px}#y1quiz .qreview li{margin:6px 0}
`;
function injectCSS(){if(document.getElementById('y1css'))return;const s=document.createElement('style');s.id='y1css';s.textContent=css;document.head.appendChild(s)}

/* Returns the study-kit HTML for a topic (or '' if none). Rendered outside the checkbox label. */
window.topicKit=function(topic,lessonId){
  const d=DATA[key(topic)];if(!d)return '';
  injectCSS();
  const k=key(topic),sc=getJ(SCORE_KEY)[k],note=getJ(NOTE_KEY)[k]||'';
  const links=a=>`<span class="y1links">${a.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join('')}</span>`;
  return `<div class="y1kit" data-kit="${k}">
  <div class="y1row"><span class="y1lbl">Read</span>${links(d.read)}</div>
  <div class="y1row"><span class="y1lbl">Watch</span>${links(d.watch.map(w=>[w[0]+" (YouTube)",w[1]]))}</div>
  <div class="y1actions"><button type="button" class="y1btn primary" onclick="openTopicQuiz('${k}')">Quiz · ${d.quiz.length} Qs</button><button type="button" class="y1btn" onclick="toggleTopicNote('${k}')">${note?'Edit':'Write'} retrieval note</button><span class="y1score" id="y1s-${k}">${sc?`Best ${sc.best}/${sc.total} · last ${sc.last}/${sc.total}`:'Not attempted'}</span></div>
  <div class="y1note" id="y1n-${k}"><textarea placeholder="Close the resources and write what you remember: key terms, a diagram in words, one clinical link…" oninput="saveTopicNote('${k}',this.value)">${esc(note)}</textarea><small>Saved in this browser automatically.</small></div>
  </div>`;
};
window.toggleTopicNote=k=>document.getElementById('y1n-'+k)?.classList.toggle('open');
window.saveTopicNote=(k,v)=>{const n=getJ(NOTE_KEY);if(v.trim())n[k]=v;else delete n[k];localStorage.setItem(NOTE_KEY,JSON.stringify(n))};

/* ---- quiz modal ---- */
let Q=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function dlg(){let d=document.getElementById('y1quiz');if(!d){injectCSS();d=document.createElement('dialog');d.id='y1quiz';d.addEventListener('click',e=>{if(e.target===d)d.close()});document.body.appendChild(d)}return d}
window.openTopicQuiz=function(k){
  const d=DATA[k];if(!d)return;
  const title=Object.keys(Y1).find(t=>key(t)===k);
  Q={k,title,i:0,score:0,missed:[],items:shuffle(d.quiz).map(q=>{const opts=shuffle(q[1].map((o,j)=>({o,ok:j===0})));return {q:q[0],opts,e:q[2]}})};
  const m=dlg();drawQ();if(!m.open)m.showModal();
};
function head(){return `<div class="qhd"><b>${esc(Q.title)}</b><button class="y1btn" onclick="document.getElementById('y1quiz').close()">Close ✕</button></div>`}
function drawQ(){
  const it=Q.items[Q.i],n=Q.items.length;
  dlg().innerHTML=head()+`<div class="qbody"><div class="qbar"><i style="width:${Q.i/n*100}%"></i></div><small>Question ${Q.i+1} of ${n} · Score ${Q.score}</small><h3>${esc(it.q)}</h3><div class="qopts">${it.opts.map((o,j)=>`<button onclick="answerTopicQ(${j})">${String.fromCharCode(65+j)}. ${esc(o.o)}</button>`).join('')}</div><p class="qexp" id="y1exp"></p><div class="qfoot"><button class="y1btn primary" id="y1next" style="display:none" onclick="nextTopicQ()">${Q.i===n-1?'See results':'Next →'}</button></div></div>`;
}
window.answerTopicQ=function(j){
  const it=Q.items[Q.i],bs=document.querySelectorAll('#y1quiz .qopts button');
  bs.forEach((b,x)=>{b.disabled=true;if(it.opts[x].ok)b.classList.add('ok');if(x===j&&!it.opts[x].ok)b.classList.add('bad')});
  const right=it.opts[j].ok;if(right)Q.score++;else Q.missed.push(it);
  document.getElementById('y1exp').textContent=(right?'✓ Correct. ':'✗ Not quite. ')+it.e;
  const nb=document.getElementById('y1next');nb.style.display='inline-block';nb.focus();
};
window.nextTopicQ=function(){
  Q.i++;if(Q.i<Q.items.length)return drawQ();
  const n=Q.items.length,s=getJ(SCORE_KEY),prev=s[Q.k];
  s[Q.k]={best:Math.max(prev?prev.best:0,Q.score),last:Q.score,total:n,at:Date.now()};localStorage.setItem(SCORE_KEY,JSON.stringify(s));
  const el=document.getElementById('y1s-'+Q.k);if(el)el.textContent=`Best ${s[Q.k].best}/${n} · last ${Q.score}/${n}`;
  const pct=Math.round(Q.score/n*100);
  dlg().innerHTML=head()+`<div class="qbody"><div class="qbar"><i style="width:100%"></i></div><h3>You scored ${Q.score}/${n} (${pct}%)</h3><p class="qexp">${pct>=80?'Strong recall. Review this topic again in a few days to keep it.':pct>=50?'Good start. Re-read the missed points below, write a retrieval note, then retry.':'Go back to the Read links, then write a retrieval note from memory before you retry.'}</p>${Q.missed.length?`<b style="font-size:13px">Review these:</b><ul class="qreview">${Q.missed.map(m=>`<li><b>${esc(m.q)}</b><br>${esc(m.opts.find(o=>o.ok).o)}. <span style="opacity:.8">${esc(m.e)}</span></li>`).join('')}</ul>`:''}<div class="qfoot"><button class="y1btn" onclick="toggleTopicNote('${Q.k}');document.getElementById('y1quiz').close()">Write retrieval note</button><button class="y1btn primary" onclick="openTopicQuiz('${Q.k}')">Retry (reshuffled)</button></div></div>`;
};
window.Y1_TOPIC_COUNT=Object.keys(Y1).length;
})();
