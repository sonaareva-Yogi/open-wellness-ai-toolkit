'use strict';
const messages = {
 en:{
 kicker:'PRIVATE • OPEN SOURCE • BILINGUAL',hero:'Small habits. Better awareness.',intro:'Reflect on your everyday wellbeing with three simple tools. No account, no medical predictions.',private:'Your answers stay in this page. Nothing is saved or sent.',
 assessment:'Wellness assessment',assessmentIntro:'Think about the past seven days. Choose how often each statement was true for you.',review:'Review my habits',bmi:'BMI calculator',bmiIntro:'Calculate body mass index using your height and weight (adults aged 20+ only).',height:'Height (cm)',weight:'Weight (kg)',adult:'I am 20 or older and not pregnant.',calculate:'Calculate BMI',bmiCaution:'BMI is a rough screening measure, not a diagnosis or a complete measure of health. It does not distinguish muscle from fat; individual interpretation can differ. Do not use this number as a weight-loss target.',
 daily:'Daily habits score',dailyIntro:'Check the habits you practiced today. Unchecked items count as not completed.',score:'Show my score',scoreCaution:'This is a habit count, not a validated medical health score. A lower score does not mean you are unhealthy.',
 safetyTitle:'Use with care',safety:'Educational only. Not medical advice, diagnosis, or treatment. If you have ongoing symptoms or concerns, consult a qualified healthcare professional. In an emergency, seek urgent medical help.',
 clear:'Clear all answers',cleared:'All answers and results cleared.',footer:'Open Wellness AI Toolkit · An independent, rule-based educational project. No AI model is connected in this version.',
 select:'Choose an answer',usually:'Usually',sometimes:'Sometimes',rarely:'Rarely',strengths:'Habits you maintained',focus:'Habits to reflect on',none:'None in this group',oneStep:'Choose one manageable habit to practice, at your own pace.',allDone:'Keep practicing habits that work for you.',scoreResult:'Habits completed today',bmiResult:'Your estimated BMI',error:'Please check your inputs and try again.',
 questions:['I had enough restful sleep.','I ate a variety of nourishing foods.','I drank fluids according to my needs.','I moved in ways appropriate for my ability.','I made time for relaxation.','I felt supported or connected to others.'],
 habits:['Restful sleep','Varied and balanced meals','Adequate fluids for my needs','Movement suited to my ability','A moment to relax or connect'],
 tips:['Try a consistent sleep and wake routine.','Include a variety of foods that suit your needs.','Keep drinking water accessible, following any clinical fluid restrictions.','Choose comfortable movement that suits your ability.','Make time for a short relaxing activity.','Reach out to someone you trust if you would like support.']
 },
 ta:{
 kicker:'தனியுரிமை • திறந்த மூல மென்பொருள் • இருமொழி',hero:'சிறிய பழக்கங்கள். சிறந்த விழிப்புணர்வு.',intro:'மூன்று எளிய கருவிகள் மூலம் உங்கள் அன்றாட நலனைப் பற்றி சிந்தியுங்கள். கணக்கு தேவையில்லை; மருத்துவக் கணிப்புகள் இல்லை.',private:'உங்கள் பதில்கள் இந்தப் பக்கத்திலேயே இருக்கும். சேமிக்கப்படவோ அனுப்பப்படவோ மாட்டாது.',
 assessment:'உடல்நலப் பழக்க மதிப்பீடு',assessmentIntro:'கடந்த ஏழு நாட்களை நினைத்துப் பாருங்கள். ஒவ்வொரு கூற்றும் உங்களுக்கு எவ்வளவு பொருந்தியது என்பதைத் தேர்ந்தெடுங்கள்.',review:'என் பழக்கங்களை மதிப்பிடு',bmi:'உடல் நிறைக் குறியீடு (BMI)',bmiIntro:'உயரம் மற்றும் எடையைப் பயன்படுத்தி BMI கணக்கிடுங்கள் (20 வயது மற்றும் அதற்கு மேற்பட்டவர்களுக்கு மட்டும்).',height:'உயரம் (செ.மீ.)',weight:'எடை (கிலோ)',adult:'எனக்கு 20 வயது அல்லது அதற்கு மேல்; நான் கர்ப்பமாக இல்லை.',calculate:'BMI கணக்கிடு',bmiCaution:'BMI ஒரு பொதுவான அளவீடு மட்டுமே; நோயறிதலோ முழுமையான உடல்நல மதிப்பீடோ அல்ல. தசை மற்றும் கொழுப்பை இது வேறுபடுத்தாது. இதை எடை குறைக்கும் இலக்காகப் பயன்படுத்த வேண்டாம்.',
 daily:'தினசரிப் பழக்க மதிப்பெண்',dailyIntro:'இன்று நீங்கள் பின்பற்றிய பழக்கங்களைத் தேர்ந்தெடுங்கள். தேர்ந்தெடுக்காதவை நிறைவேற்றப்படாதவையாகக் கணக்கிடப்படும்.',score:'என் மதிப்பெண்ணைக் காட்டு',scoreCaution:'இது பழக்கங்களின் எண்ணிக்கை மட்டுமே; மருத்துவ மதிப்பெண் அல்ல. குறைந்த மதிப்பெண் என்பது உடல்நலம் சரியில்லை என்று பொருளல்ல.',
 safetyTitle:'கவனிக்க வேண்டியவை',safety:'கல்வி நோக்கத்திற்கு மட்டும். மருத்துவ ஆலோசனை, நோயறிதல் அல்லது சிகிச்சை அல்ல. தொடர்ச்சியான அறிகுறிகள் அல்லது கவலைகள் இருந்தால் தகுதியான மருத்துவ நிபுணரை அணுகுங்கள். அவசரநிலையில் உடனடி மருத்துவ உதவியைப் பெறுங்கள்.',
 clear:'அனைத்துப் பதில்களையும் அழி',cleared:'அனைத்துப் பதில்களும் முடிவுகளும் அழிக்கப்பட்டன.',footer:'Open Wellness AI Toolkit · விதிமுறை அடிப்படையிலான சுயாதீனக் கல்வித் திட்டம். இந்தப் பதிப்பில் AI மாதிரி இணைக்கப்படவில்லை.',
 select:'பதிலைத் தேர்வு செய்யுங்கள்',usually:'பெரும்பாலும்',sometimes:'சில நேரங்களில்',rarely:'அரிதாக',strengths:'நீங்கள் பின்பற்றிய பழக்கங்கள்',focus:'கவனம் செலுத்தக்கூடிய பழக்கங்கள்',none:'இந்தப் பிரிவில் எதுவும் இல்லை',oneStep:'உங்களால் முடிந்த ஒரு பழக்கத்தை உங்கள் வேகத்தில் பயிற்சி செய்யுங்கள்.',allDone:'உங்களுக்குப் பொருந்தும் பழக்கங்களைத் தொடருங்கள்.',scoreResult:'இன்று நிறைவேற்றிய பழக்கங்கள்',bmiResult:'உங்கள் கணக்கிடப்பட்ட BMI',error:'உள்ளீடுகளைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
 questions:['நான் போதுமான நிம்மதியான தூக்கத்தைப் பெற்றேன்.','பலவகையான சத்தான உணவுகளைச் சாப்பிட்டேன்.','என் தேவைக்கேற்ப திரவங்களை அருந்தினேன்.','என் திறனுக்கேற்ப உடலை இயக்கினேன்.','ஓய்வெடுக்க நேரம் ஒதுக்கினேன்.','பிறரின் ஆதரவு அல்லது தொடர்பை உணர்ந்தேன்.'],
 habits:['நிம்மதியான தூக்கம்','பலவகையான சமச்சீர் உணவு','தேவைக்கேற்ப போதுமான திரவம்','திறனுக்கேற்ற உடல் இயக்கம்','ஓய்வு அல்லது உறவுகளுக்கான நேரம்'],
 tips:['ஒரே நேரத்தில் தூங்கவும் எழவும் முயற்சி செய்யுங்கள்.','உங்களுக்குப் பொருத்தமான பலவகை உணவுகளைச் சேர்த்துக்கொள்ளுங்கள்.','மருத்துவத் திரவக் கட்டுப்பாடுகள் இருந்தால் அவற்றைப் பின்பற்றி, குடிநீரை அருகில் வைத்திருங்கள்.','உங்கள் திறனுக்கேற்ற வசதியான உடல் இயக்கத்தைத் தேர்வுசெய்யுங்கள்.','மன அமைதி தரும் சிறிய செயலுக்கு நேரம் ஒதுக்குங்கள்.','ஆதரவு தேவைப்பட்டால் நம்பகமான ஒருவரை அணுகுங்கள்.']
 }
};
let lang='en';
const $=id=>document.getElementById(id);
const results={assessment:null,bmi:null,daily:null};
function make(tag,text){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;}
function drawQuestions(){
 const t=messages[lang];
 const prior=Array.from($('assessmentQuestions').querySelectorAll('select')).map(e=>e.value);
 const checked=Array.from($('dailyQuestions').querySelectorAll('input')).map(e=>e.checked);
 $('assessmentQuestions').replaceChildren();
 t.questions.forEach((question,i)=>{
  const label=make('label',question);label.htmlFor='q'+i;
  const select=make('select');select.id='q'+i;select.required=true;
  [['',t.select],['usually',t.usually],['sometimes',t.sometimes],['rarely',t.rarely]].forEach(([v,name])=>{const o=make('option',name);o.value=v;select.append(o)});
  select.value=prior[i]||'';$('assessmentQuestions').append(label,select);
 });
 $('dailyQuestions').replaceChildren();
 t.habits.forEach((habit,i)=>{const l=make('label');l.className='check';const c=make('input');c.type='checkbox';c.checked=!!checked[i];l.append(c,make('span',habit));$('dailyQuestions').append(l)});
}
function renderResults(){
 const t=messages[lang];
 for(const key of Object.keys(results)){
  const el=$(key+'Result');el.replaceChildren();const value=results[key];el.hidden=value===null;
  if(value===null)continue;
  if(value==='error'){el.append(make('p',t.error));continue;}
  if(key==='bmi'){el.append(make('strong',t.bmiResult+': '+value.toFixed(2)));continue;}
  if(key==='daily'){el.append(make('strong',t.scoreResult+': '+value+' / 5'),make('p',value===5?t.allDone:t.oneStep));continue;}
  for(const [heading,indices,items] of [[t.strengths,value.strengths,t.questions],[t.focus,value.focus,t.tips]]){
   el.append(make('strong',heading));const list=make('ul');if(indices.length)indices.forEach(i=>list.append(make('li',items[i])));else list.append(make('li',t.none));el.append(list);
  }
  el.append(make('p',value.focus.length?t.oneStep:t.allDone));
 }
}
function translate(next){
 lang=next;document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=messages[lang][e.dataset.t]);
 document.querySelectorAll('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.lang===lang)));
 drawQuestions();renderResults();$('clearStatus').textContent='';
}
document.querySelectorAll('[data-lang]').forEach(e=>e.addEventListener('click',()=>translate(e.dataset.lang)));
for(const key of Object.keys(results)){
 const form=$(key+'Form');
 form.addEventListener('input',()=>{results[key]=null;renderResults();});
 form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  try{
   if(key==='bmi')results.bmi=Wellness.bmi($('height').value,$('weight').value);
   if(key==='daily')results.daily=Wellness.dailyScore(Array.from($('dailyQuestions').querySelectorAll('input')).map(x=>x.checked));
   if(key==='assessment')results.assessment=Wellness.wellnessAssessment(Array.from($('assessmentQuestions').querySelectorAll('select')).map(x=>x.value));
  }catch{results[key]='error';}
  renderResults();
 });
}
$('clear').addEventListener('click',()=>{document.querySelectorAll('form').forEach(f=>f.reset());Object.keys(results).forEach(k=>results[k]=null);renderResults();$('clearStatus').textContent=messages[lang].cleared;});
translate('en');
