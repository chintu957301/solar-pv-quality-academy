
const courses = [
{
id:"fundamentals",title:"Solar PV Fundamentals",icon:"☀",level:"Basic",premium:false,
desc:"PV basics, module construction, electrical parameters and datasheets.",
lessons:[
["Introduction to Solar PV","A photovoltaic module converts sunlight into DC electrical energy through the photovoltaic effect. Cells are interconnected to form a module; modules are connected to form strings and arrays.","FQC focus: Understand module nameplate, serial number, rated power and approved datasheet."],
["Solar cell and module construction","A typical module contains solar cells, front glass, encapsulant, rear glass or backsheet, frame, junction box, bypass diodes and output cables.","Check material identity, orientation, cleanliness and BOM conformity."],
["Electrical parameters","Pmax is maximum power. Voc is open-circuit voltage. Isc is short-circuit current. Vmp and Imp are voltage and current at maximum power.","FF (%) = Pmax ÷ (Voc × Isc) × 100. Use readings from the same test condition."],
["STC and NOCT","STC generally means irradiance 1000 W/m², cell temperature 25°C and reference spectrum AM1.5G. NOCT is a different operating reference.","Do not compare field readings directly with STC nameplate values without considering irradiance and temperature."],
["Datasheet interpretation","A module datasheet specifies electrical ratings, dimensions, mechanical limits, operating conditions and safety information.","FQC must verify the correct model, wattage, drawing revision and customer requirements."]
]},
{
id:"manufacturing",title:"Solar Module Manufacturing",icon:"⚙",level:"Basic",premium:false,
desc:"Understand manufacturing from cell loading to dispatch.",
lessons:[
["Complete manufacturing flow","A typical flow: cell loading → cutting → glass and EVA preparation → stringing → layup → pre-EL → lamination → trimming → post-EL → framing → junction box → potting → curing → testing → final inspection → packing.","Learn the actual approved process flow of your factory. Sequence can differ by technology."],
["Cell cutting and stringing","Cells are prepared and interconnected using ribbons. Stringing quality affects electrical continuity and module performance.","Check cell breakage, ribbon alignment, soldering, spacing, string length and visual workmanship."],
["Layup and material stacking","Glass, encapsulant, cell strings and rear-side materials are arranged in the specified stack-up.","Verify BOM, material lot, orientation, cell spacing, string alignment, barcode and cleanliness."],
["Lamination and trimming","Lamination bonds the module layers using a controlled recipe. Trimming removes excess encapsulant after lamination.","Review recipe records, vacuum, temperature, time, edge condition and material traceability."],
["Post-lamination process","After lamination, modules may undergo EL inspection, framing, junction-box fixing, potting, curing and electrical testing.","Understand handover points between production, IPQC, VQC and FQC."]
]},
{
id:"iqc-ipqc",title:"IQC & IPQC",icon:"⌕",level:"Intermediate",premium:false,
desc:"Incoming inspection and in-process quality control.",
lessons:[
["IQC responsibilities","Incoming Quality Control checks received materials against approved specifications, purchase requirements, BOM and sampling plans.","Typical materials: cells, glass, EVA, backsheets, ribbons, frames, junction boxes, sealants and packing materials."],
["Material identification","Material identification ensures the correct material, supplier, batch and revision are used.","Check labels, batch numbers, certificates, quantity, damage and storage condition."],
["IPQC responsibilities","IPQC monitors process parameters, workmanship, traceability and product characteristics during manufacturing.","Record actual readings. Compare with approved limits. Escalate abnormalities and verify correction."],
["Process control plan","A control plan defines the characteristic, inspection method, frequency, sample size, specification and reaction plan.","Never invent tolerances. Use approved drawings, control plans and work instructions."],
["Nonconforming material control","Suspected nonconforming materials must be identified, segregated and controlled to prevent unintended use.","Record material, batch, quantity, defect, location, decision and authorized disposition."]
]},
{
id:"fqc-testing",title:"FQC & Module Testing",icon:"◉",level:"Intermediate",premium:false,
desc:"Final inspection, electrical safety, EL and sun simulator.",
lessons:[
["FQC role and sequence","FQC verifies electrical performance, safety, visual quality, traceability, grading and packing before product release.","A typical sequence may include sun simulator → Hi-Pot → EL → RFID/data verification → visual inspection → grading → packing verification. Follow the approved factory flow."],
["Sun simulator working","A sun simulator measures module I-V characteristics under controlled simulated sunlight.","Understand irradiance, temperature, calibration status, golden reference module, silver module and measurement repeatability."],
["I-V curve and FTR","The I-V curve shows the relationship between module current and voltage. FTR records test results and module traceability.","Important fields may include serial number, Pmax, Voc, Isc, Vmp, Imp and FF. Verify actual report format."],
["Hi-Pot, IR and continuity","Hi-Pot checks dielectric withstand. Insulation resistance evaluates insulation. Ground continuity checks the protective bonding path where applicable.","Voltage, leakage limit, duration and acceptance criteria are design- and procedure-specific. Follow approved safety procedures."],
["EL and final visual inspection","EL imaging helps identify cracks, inactive regions and electrical anomalies. Visual inspection checks physical workmanship.","Check front and rear EL, glass, cells, frame, junction box, cables, labels, cleanliness and approved grading criteria."]
]},
{
id:"defects",title:"Defects & Troubleshooting",icon:"⚠",level:"Intermediate",
desc:"Defect identification, segregation, repair and re-testing.",
lessons:[
["EL defect identification","EL images may show cell cracks, dark areas, inactive regions, finger interruptions and interconnection anomalies.","Use the approved EL defect catalogue. An image indication alone does not prove root cause."],
["Cell and ribbon defects","Examples include broken cells, misalignment, ribbon displacement, poor soldering and string spacing issues.","Trace the defect to the process stage and check related machine, material and operator records."],
["Lamination and visual defects","Examples include bubbles, wrinkles, delamination, foreign particles, scratches and edge abnormalities.","Check material condition, cleanliness, layup and lamination recipe records."],
["Frame and junction box defects","Examples include frame scratches, corner gaps, junction-box damage, cable damage and poor workmanship.","Check dimensions, bonding, fixing, cable polarity and approved visual standards."],
["Repair, re-test and disposition","A repaired module must follow the authorized repair instruction and required re-test sequence.","Record serial number, defect, repair, responsible person, re-test evidence and final disposition. Never bypass mandatory tests."]
]},
{
id:"quality-systems",title:"Quality Management Systems",icon:"▥",level:"Advanced",
desc:"ISO, audits, CAPA, calibration and document control.",
lessons:[
["QA and QC difference","QA focuses on preventing failures through effective systems. QC verifies whether products and processes meet requirements.","FQC is a product verification activity. QA also ensures the process and documentation are effective."],
["ISO 9001 overview","ISO 9001 defines requirements for a quality management system and emphasizes customer focus, process approach, risk-based thinking and improvement.","Use the current edition and the organization's approved QMS documents."],
["Calibration and equipment control","Measuring equipment must be suitable, identified and calibrated or verified as required.","Check equipment ID, calibration due date, status label, certificate and out-of-calibration reaction."],
["CAPA and root cause","Corrective action addresses the verified cause of a detected nonconformity and prevents recurrence.","Containment → problem definition → root cause verification → corrective action → effectiveness check."],
["Internal and customer audits","Audits evaluate whether processes and records meet defined requirements.","Prepare traceability records, inspection reports, calibration records, training records and closure evidence."]
]},
{
id:"qc-tools",title:"7 QC Tools & Continuous Improvement",icon:"▧",level:"Advanced",
desc:"Use quality tools to analyze problems and improve processes.",
lessons:[
["Seven basic QC tools","Common tools include check sheet, Pareto chart, fishbone diagram, histogram, control chart, scatter diagram and stratification or flow chart.","Choose the tool based on the problem. A Pareto chart prioritizes categories; it does not prove root cause."],
["Check sheet and Pareto","A check sheet collects defect data consistently. A Pareto chart ranks defect categories by frequency or impact.","Record defect type, date, shift, line, model and quantity. Use the same counting method."],
["Fishbone and 5 Why","Fishbone organizes possible causes. 5 Why explores a causal chain through repeated questioning.","Possible causes are hypotheses. Verify them with evidence before declaring root cause."],
["Histogram and control chart","A histogram displays data distribution. A control chart monitors process variation over time.","Control limits are calculated from process data; they are not automatically the same as specification limits."],
["Kaizen and 5S","Kaizen is continual improvement. 5S commonly means Sort, Set in order, Shine, Standardize and Sustain.","Measure the result, standardize the improvement and check whether it is sustained."]
]},
{
id:"mis-ftr",title:"MIS, FTR, PDI & Dispatch",icon:"▤",level:"Advanced",
desc:"Daily production reporting, traceability and dispatch control.",
lessons:[
["Daily quality MIS","MIS summarizes production and quality performance by shift, line, model and date.","Track input, output, accepted quantity, rejection, rework, hold and defect-wise quantity."],
["FTR data verification","Final Test Report captures electrical test information and module identity.","Verify serial number, pallet number, model, Pmax, Isc, Voc, Vmp, Imp and FF against source records."],
["PDI inspection","Pre-Dispatch Inspection verifies product and packing conformity before dispatch.","Check model, quantity, labels, pallet condition, packing, documents and customer-specific requirements."],
["Packing quality","Packing protects modules during storage and transportation.","Verify approved carton, corner protectors, separators, straps, stretch film, pallet arrangement and labels."],
["Dispatch traceability","Dispatch records connect product identity, pallet, quantity, customer and shipment documents.","Reconcile physical quantity with packing list, system records and dispatch documents."]
]},
{
id:"plant-fqc",title:"Plant FQC Practical Workflow",icon:"🏭",level:"Advanced",
desc:"Practical FQC checks across the production line.",
lessons:[
["Pre-FQC handover","Confirm module identity, process completion, curing status and required records before testing.","Check production handover, model, serial number, shift, line and hold status."],
["Calibration verification","Confirm sun simulator calibration and reference-module checks according to the approved procedure.","Review calibration status, reference readings, deviation and equipment condition. Never assume a tolerance."],
["Electrical and safety testing","Perform approved electrical performance and safety tests using authorized equipment and trained personnel.","Verify test recipe, equipment status, module connection, result and traceability. Follow electrical safety rules."],
["Final EL and visual release","Review EL images and perform the required visual inspection before grading.","Record each defect with serial number, location, category, image or evidence and disposition."],
["Pallet release and packing audit","Verify grade, binning, pallet quantity, labels and packing condition before release.","Reconcile system quantity, physical modules, pallet details and packing checklist."]
]},
{
id:"ctm-mis",title:"CTM, Shift MIS & PDI Practice",icon:"📊",level:"Advanced",
desc:"Quality calculations and practical shift reporting.",
lessons:[
["CTM loss concept","Cell-to-module (CTM) analysis compares the theoretical cell power with the measured module power.","CTM loss (%) = (Theoretical cell power − Module power) ÷ Theoretical cell power × 100. Confirm the site's calculation method."],
["Yield and rejection","Yield indicates the proportion of accepted output from total input. Rejection rate indicates the rejected proportion.","Yield (%) = Good quantity ÷ Total input × 100. Rejection (%) = Rejected quantity ÷ Total input × 100."],
["Shift MIS preparation","A shift report should show production, accepted output, defects, rework, rejection and pending issues.","Separate A, A2, B, scrap and hold quantities only according to the factory's grading system."],
["Defect trend analysis","Compare defect quantities across line, shift, model and process stage to identify abnormal trends.","Use Pareto analysis and verify causes with process evidence. Do not blame an operator without investigation."],
["PDI and dispatch reconciliation","PDI confirms the packed product matches the dispatch requirement and records.","Reconcile pallet number, module serial range, model, quantity, grade, labels and packing documents."]
]}
];

const $ = id => document.getElementById(id);
const main = $("main");
let currentPage = "dashboard";
let activeCourse = null;
let activeLesson = 0;
let completed = JSON.parse(localStorage.getItem("spqa_completed") || "[]");
let notes = JSON.parse(localStorage.getItem("spqa_notes") || "{}");

function saveProgress(){
  localStorage.setItem("spqa_completed",JSON.stringify(completed));
  updateStats();
}
function esc(s){
  return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function lessonKey(c,i){return c.id+"-"+i;}
function totalLessons(){return courses.reduce((n,c)=>n+c.lessons.length,0);}
function completedCount(){return completed.length;}
function updateStats(){
  if($("courseCount")) $("courseCount").textContent=courses.length;
  if($("completedCount")) $("completedCount").textContent=completedCount();
  if($("progressPercent")) $("progressPercent").textContent=Math.round(completedCount()/totalLessons()*100)+"%";
}
function toast(msg){
  const t=$("toast");
  if(!t)return;
  t.textContent=msg;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2200);
}
function courseCard(c){
  const done=c.lessons.filter((l,i)=>completed.includes(lessonKey(c,i))).length;
  return `<article class="course-card">
    <div class="course-icon">${c.icon}</div>
    <div class="course-info"><span>${esc(c.level)}</span>
    <h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>
    <small>${done}/${c.lessons.length} lessons completed</small></div>
    <button class="primary-btn" onclick="openCourse('${c.id}')">Open course</button>
  </article>`;
}
function renderDashboard(){
  currentPage="dashboard";activeCourse=null;
  main.innerHTML=`<section class="page-heading"><h1>Solar PV Quality Academy</h1>
  <p>Practical learning for Solar PV Quality Engineers</p></section>
  <section class="stats-grid">
  <div class="stat-card"><strong>${courses.length}</strong><span>Learning modules</span></div>
  <div class="stat-card"><strong>${completedCount()}</strong><span>Lessons completed</span></div>
  <div class="stat-card"><strong>${Math.round(completedCount()/totalLessons()*100)}%</strong><span>Overall progress</span></div>
  </section>
  <h2>Continue learning</h2><div class="course-grid">${courses.slice(0,4).map(courseCard).join("")}</div>
  <h2>All learning modules</h2><div class="course-grid">${courses.map(courseCard).join("")}</div>`;
  updateStats();bindGoto();
}
function renderCourses(){
  currentPage="courses";activeCourse=null;
  main.innerHTML=`<section class="page-heading"><h1>Course Library</h1><p>All 10 modules are free. Complete lessons at your own pace.</p></section>
  <div class="course-grid">${courses.map(courseCard).join("")}</div>`;
  bindGoto();
}
function openCourse(id){
  const c=courses.find(x=>x.id===id);if(!c)return;
  activeCourse=c;activeLesson=0;renderCourseDetail();
}
function renderCourseDetail(){
  const c=activeCourse;if(!c)return;
  currentPage="lesson";
  const done=c.lessons.filter((l,i)=>completed.includes(lessonKey(c,i))).length;
  main.innerHTML=`<button class="back-btn" onclick="renderCourses()">← Back to courses</button>
  <section class="page-heading"><h1>${c.icon} ${esc(c.title)}</h1><p>${esc(c.desc)}</p>
  <p>${done} of ${c.lessons.length} lessons completed</p></section>
  <div class="lesson-layout"><aside class="lesson-list">
  ${c.lessons.map((l,i)=>`<button class="lesson-link ${i===activeLesson?"active":""}" onclick="showLesson(${i})">
  ${completed.includes(lessonKey(c,i))?"✓":"○"} ${i+1}. ${esc(l[0])}</button>`).join("")}
  </aside><section id="lessonContent"></section></div>`;
  showLesson(activeLesson);
}
function showLesson(i){
  activeLesson=i;
  const c=activeCourse;
  if(!c)return;

  const l=c.lessons[i];
  const key=lessonKey(c,i);
  const isDone=completed.includes(key);
  const box=$("lessonContent");
  if(!box)return;

  const courseIndex=courses.indexOf(c);

  const fqcLessons=[
    {
      heading:"FQC Role and Inspection Sequence",
      sections:[
        ["Purpose of FQC","Final Quality Control verifies that every solar module meets approved electrical, safety, visual, traceability and packing requirements before release."],
        ["Inspection sequence","After curing: sun simulator calibration → power testing → Hi-Pot → EL front and back → RFID verification → 360° visual inspection → grading and binning → packing verification."],
        ["Quality engineer responsibilities","Verify product model, serial number, test results, visual condition, customer requirements and traceability. Stop and escalate any abnormal result."],
        ["Records to maintain","Shift production report, serial number traceability, test reports, defect records, rework records, rejection details and pallet-wise data."],
        ["Important control","Never release a module based only on visual appearance. All required tests and records must be acceptable."]
      ]
    },
    {
      heading:"Sun Simulator and IV Curve Testing",
      sections:[
        ["Purpose","The sun simulator measures the module's electrical output under controlled test conditions."],
        ["Important parameters","Pmax, Voc, Isc, Vmp, Imp, Fill Factor and efficiency."],
        ["Testing sequence","Check equipment status and calibration, verify the reference module, confirm product selection, scan module serial number, run the test and review the result."],
        ["IV curve understanding","The IV curve shows the relationship between current and voltage. Check curve shape and measured values for abnormalities."],
        ["Abnormal results","Investigate low power, unusual curve shape, unstable readings and parameter mismatch. Check test setup, module condition and calibration before deciding disposition."],
        ["Records","Maintain serial number, measured parameters, equipment ID, calibration status, date, shift and result."]
      ]
    },
    {
      heading:"Electrical Safety Tests: Hi-Pot, IR and Continuity",
      sections:[
        ["Hi-Pot test","Checks the electrical insulation integrity between the circuit and accessible conductive parts, according to the approved test procedure."],
        ["Insulation Resistance","IR testing evaluates insulation resistance. Follow the approved connection method, voltage, duration and acceptance criteria."],
        ["Ground continuity","Checks the electrical continuity of the protective grounding path where applicable."],
        ["Safety precautions","Only trained and authorized operators should perform these tests. Use the specified safety interlocks and never touch the module or test connections during an energized test."],
        ["Failure handling","Stop the test, identify the serial number, isolate the module and inform the responsible quality and maintenance teams. Retest only according to the approved procedure."],
        ["Acceptance criteria","Use the current approved product specification and customer requirements. Do not assume one plant's voltage or limit applies to every module."]
      ]
    },
    {
      heading:"EL Inspection, RFID and Visual Quality",
      sections:[
        ["EL inspection","Electroluminescence imaging helps identify cell and interconnection defects that may not be visible during normal visual inspection."],
        ["Common EL observations","Cell cracks, dark areas, inactive regions, finger interruptions, broken interconnections and soldering-related abnormalities."],
        ["Front and back inspection","Check both EL images as required by the control plan. Compare defects against approved defect standards."],
        ["RFID and traceability","Verify that the RFID information matches the module serial number and production records."],
        ["360-degree visual inspection","Inspect glass, cells, frame, corners, junction box, cables, connectors, labels and overall cleanliness."],
        ["Disposition","Classify defects using the approved grading standard. Record the defect, serial number, location and action taken."]
      ]
    },
    {
      heading:"Grading, Binning and Packing Release",
      sections:[
        ["Grading","Assign the module grade according to the approved visual, electrical and EL acceptance criteria."],
        ["Binning","Verify that modules are grouped correctly according to power class and customer requirements."],
        ["Packing inspection","Check carton condition, corner protection, separators, edge protectors, straps, stretch film and pallet stability."],
        ["Label verification","Confirm model, rating, serial number, quantity, barcode and customer details against approved packing documents."],
        ["Final release","Verify pallet-wise records, packing quantity, inspection status and required documents before release."],
        ["Common mistakes","Wrong label, mixed power bins, missing protection, incorrect quantity, damaged packaging and incomplete traceability."],
        ["FQC responsibility","Do not release a pallet when any required inspection, record or approval is incomplete."]
      ]
    }
  ];

  const detail=c.title==="FQC & Module Testing"?fqcLessons[i]:null;

  box.innerHTML=`<article class="lesson-content">
    <span>LESSON ${i+1} OF ${c.lessons.length}</span>
    <h2>${esc(l[0])}</h2>
    ${detail?detail.sections.map(s=>`
      <h3>${esc(s[0])}</h3>
      <p>${esc(s[1])}</p>
    `).join(""):`
      <h3>Concept</h3><p>${esc(l[1])}</p>
      <h3>Practical quality engineer focus</h3><p>${esc(l[2])}</p>
    `}
    <div class="lesson-actions">
      <button class="primary-btn" onclick="toggleLesson('${key}')">${isDone?"✓ Completed — mark incomplete":"Mark lesson complete"}</button>
      ${i>0?`<button class="secondary-btn" onclick="showLesson(${i-1})">Previous</button>`:""}
      ${i<c.lessons.length-1?`<button class="secondary-btn" onclick="showLesson(${i+1})">Next lesson →</button>`:""}
    </div>
  </article>`;

  document.querySelectorAll(".lesson-link").forEach((b,n)=>b.classList.toggle("active",n===i));
}
  if(completed.includes(key))completed=completed.filter(x=>x!==key);
  else completed.push(key);
  saveProgress();renderCourseDetail();toast("Progress updated");
}
function renderCalculators(){
  currentPage="calculators";activeCourse=null;
  main.innerHTML=`<section class="page-heading"><h1>Quality Calculators</h1><p>Educational calculations. Follow approved plant procedures for official reporting.</p></section>
  <div class="calculator-grid">
  <article class="calculator-card"><h3>Fill Factor</h3>
  <label>Pmax (W)</label><input id="ffP" type="number" step="any">
  <label>Voc (V)</label><input id="ffVoc" type="number" step="any">
  <label>Isc (A)</label><input id="ffIsc" type="number" step="any">
  <button onclick="calcFF()">Calculate FF</button><p id="ffResult"></p></article>
  <article class="calculator-card"><h3>CTM Loss</h3>
  <label>Theoretical cell power (W)</label><input id="ctmCell" type="number" step="any">
  <label>Measured module power (W)</label><input id="ctmModule" type="number" step="any">
  <button onclick="calcCTM()">Calculate CTM loss</button><p id="ctmResult"></p></article>
  <article class="calculator-card"><h3>Yield and Rejection</h3>
  <label>Total input quantity</label><input id="yieldInput" type="number">
  <label>Good quantity</label><input id="yieldGood" type="number">
  <button onclick="calcYield()">Calculate</button><p id="yieldResult"></p></article>
  <article class="calculator-card"><h3>Module Efficiency</h3>
  <label>Module power (W)</label><input id="effPower" type="number" step="any">
  <label>Module length (mm)</label><input id="effLength" type="number" step="any">
  <label>Module width (mm)</label><input id="effWidth" type="number" step="any">
  <button onclick="calcEfficiency()">Calculate efficiency</button><p id="effResult"></p>
  <small>Assumes irradiance of 1000 W/m².</small></article>
  </div>`;
}
function number(id){return Number($(id)?.value);}
function calcFF(){
  const p=number("ffP"),v=number("ffVoc"),i=number("ffIsc");
  $("ffResult").textContent=v>0&&i>0&&p>=0?(p/(v*i)*100).toFixed(2)+"%":"Enter valid values.";
}
function calcCTM(){
  const a=number("ctmCell"),b=number("ctmModule");
  $("ctmResult").textContent=a>0&&b>=0?((a-b)/a*100).toFixed(2)+"%":"Enter valid values.";
}
function calcYield(){
  const a=number("yieldInput"),b=number("yieldGood");
  $("yieldResult").textContent=a>0&&b>=0&&b<=a?
  "Yield: "+(b/a*100).toFixed(2)+"% | Rejection: "+((a-b)/a*100).toFixed(2)+"%":"Enter valid quantities.";
}
function calcEfficiency(){
  const p=number("effPower"),l=number("effLength"),w=number("effWidth");
  const area=l*w/1000000;
  $("effResult").textContent=area>0&&p>=0?(p/(area*1000)*100).toFixed(2)+"%":"Enter valid values.";
}
function renderNotes(){
  currentPage="notes";activeCourse=null;
  main.innerHTML=`<section class="page-heading"><h1>My Study Notes</h1><p>Notes are saved only in this browser/device.</p></section>
  <label for="noteTitle">Note title</label><input id="noteTitle" placeholder="Example: Hi-Pot observations">
  <label for="noteText">Your notes</label><textarea id="noteText" rows="7" placeholder="Write your learning notes here..."></textarea>
  <button class="primary-btn" onclick="saveNote()">Save note</button>
  <h2>Saved notes</h2><div id="notesList"></div>`;
  showNotes();
}
function saveNote(){
  const title=$("noteTitle").value.trim(),body=$("noteText").value.trim();
  if(!title||!body){toast("Enter title and note");return;}
  notes[Date.now()]={title,body,date:new Date().toLocaleDateString()};
  localStorage.setItem("spqa_notes",JSON.stringify(notes));
  $("noteTitle").value="";$("noteText").value="";showNotes();toast("Note saved");
}
function showNotes(){
  const box=$("notesList");if(!box)return;
  const items=Object.entries(notes).reverse();
  box.innerHTML=items.length?items.map(([id,n])=>`<article class="note-card"><h3>${esc(n.title)}</h3><small>${esc(n.date)}</small><p>${esc(n.body)}</p><button onclick="deleteNote('${id}')">Delete</button></article>`).join(""):"<p>No notes saved yet.</p>";
}
function deleteNote(id){
  delete notes[id];localStorage.setItem("spqa_notes",JSON.stringify(notes));showNotes();
}
const quiz=[
{q:"What does Pmax represent?",a:["Open circuit voltage","Maximum power","Short circuit current"],correct:1},
{q:"What does Hi-Pot test evaluate?",a:["Dielectric withstand","Module dimensions","Packing strength"],correct:0},
{q:"Which tool prioritizes defect categories by frequency?",a:["Pareto chart","Histogram","5S"],correct:0},
{q:"What is the purpose of EL inspection?",a:["Find electrical anomalies","Measure module weight","Check carton quality"],correct:0},
{q:"What should be done with a suspected nonconforming module?",a:["Dispatch immediately","Segregate and control it","Change its label"],correct:1}
];
function renderQuiz(){
  currentPage="quiz";activeCourse=null;
  main.innerHTML=`<section class="page-heading"><h1>Quick Knowledge Quiz</h1><p>Test your Solar PV quality knowledge.</p></section>
  <form id="quizForm">${quiz.map((q,i)=>`<article class="quiz-card"><h3>${i+1}. ${esc(q.q)}</h3>
  ${q.a.map((a,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(a)}</label>`).join("")}</article>`).join("")}
  <button type="button" class="primary-btn" onclick="checkQuiz()">Submit answers</button></form><p id="quizResult"></p>`;
}
function checkQuiz(){
  let score=0;
  quiz.forEach((q,i)=>{const a=document.querySelector('input[name="q'+i+'"]:checked');if(a&&Number(a.value)===q.correct)score++;});
  $("quizResult").textContent="Your score: "+score+" / "+quiz.length+". Review the lessons and try again.";
}
function renderAbout(){
  currentPage="about";activeCourse=null;
  main.innerHTML=`<section class="page-heading"><h1>About the Academy</h1>
  <p>Solar PV Quality Academy is a free learning resource for Solar PV quality professionals.</p></section>
  <article class="lesson-content"><h2>Learning modules</h2>
  <p>10 modules covering PV fundamentals, manufacturing, IQC, IPQC, FQC, electrical testing, defects, QMS, QC tools, MIS, FTR, PDI and dispatch.</p>
  <h2>Important limitations</h2>
  <p>This is a front-end learning prototype. Progress and notes are stored in the current browser/device and do not sync to other devices.</p>
  <p>All plant limits, test values and acceptance criteria must be verified using current approved controlled documents, product design, customer requirements and safety procedures.</p>
  <p>Do not enter confidential factory or customer information.</p></article>`;
}
function bindGoto(){
  document.querySelectorAll(".nav-item").forEach(b=>{
    b.onclick=()=>navigate(b.dataset.page);
  });
}
function navigate(page){
  if(page==="dashboard")renderDashboard();
  else if(page==="courses")renderCourses();
  else if(page==="calculators")renderCalculators();
  else if(page==="notes")renderNotes();
  else if(page==="quiz")renderQuiz();
  else if(page==="about")renderAbout();
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
}
window.openCourse=openCourse;
window.showLesson=showLesson;
window.toggleLesson=toggleLesson;
window.navigate=navigate;
window.calcFF=calcFF;
window.calcCTM=calcCTM;
window.calcYield=calcYield;
window.calcEfficiency=calcEfficiency;
window.saveNote=saveNote;
window.deleteNote=deleteNote;
window.checkQuiz=checkQuiz;

if($("menuBtn"))$("menuBtn").onclick=()=>$("sidebar")?.classList.toggle("open");
if($("installBtn"))$("installBtn").style.display="none";
renderDashboard();
bindGoto();
