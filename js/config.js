/* إعدادات الخريطة: كل ما قد تحتاج تغييره من غير ما تلمس منطق الصفحة في app.js. */
window.MAP_CONFIG = {

 /* النشر على GitHub (وضع التعديل من المتصفح).
    اتركها فاضية والموقع يعرفها لوحده من عنوانه (username.github.io/repo).
    dir: لو ملفات الموقع جوه فولدر في الريبو مش في الجذر، اكتب اسمه هنا. */
 github: { owner: '', repo: '', branch: '', dir: '' },

 /* كل كام ثانية الصفحة تشوف لو الملفات اتغيّرت.
    local: لما تعدّل على جهازك (سيرفر محلي أو مجلد مربوط). web: للزوار على الموقع المنشور. */
 pollSeconds: { local: 3.5, web: 60 },

 /* عقود التقاطعات. between: التخصصات اللي بين بعض (3 = العقد المشترك في النص).
    flows: الملخص اللي بيظهر على البطاقة. لازم يطابق ملف العقد نفسه. */
 contracts: [
  {
   id: 'shared', between: ['SWC', 'MDF', 'HWA'], doc: 'contract/shared-contract.md',
   title: 'Shared Contract', sub: 'SWC · MDF · HWA',
   flows: ['units · limits · CSV log · acceptance'],
   note: 'وحدات SI، وجدول حدود واحد، وتنسيق سجلات موحّد، ومعيار قبول لكل وحدة.',
  },
  {
   id: 'sensors', between: ['SWC', 'MDF'], doc: 'contract/sensors-limits.md',
   title: 'Sensors & Limits', sub: 'SWC ⇄ MDF',
   flows: ['MDF → SWC: position · detect · torque limit', 'SWC → MDF: energy per pulse · η'],
   note: 'حساسات الـplate وأقصى عزم فرملة مسموح به. عند العطل يُفصل المولد (fail-safe).',
  },
  {
   id: 'signals', between: ['HWA', 'SWC'], doc: 'contract/signals-control.md',
   title: 'Signals & Control', sub: 'HWA ⇄ SWC',
   flows: ['HWA → SWC: V · I · Temp · fault', 'SWC → HWA: PWM · enable'],
   note: 'جدول إشارات (المدى والمقياس والـpin ومعدل العينات). حدود الأمان في العتاد ومستقلة عن البرنامج.',
  },
  {
   id: 'shaft', between: ['MDF', 'HWA'], dist: .76, doc: 'contract/shaft-generator.md',
   title: 'Shaft & Generator', sub: 'MDF ⇄ HWA',
   flows: ['MDF → HWA: rpm · torque · pulse time', 'HWA → MDF: load torque (damping)'],
   note: 'المولد: k وRa وأقصى rpm والجهد. التركيب: المحور والـkeyway والـcoupling.',
  },
 ],

 /* أنواع الخطوط بين الأعضاء. */
 linkTypes: {
  data: { ar: 'بيانات', d: 'نقاط متدفقة على خط رفيع: قياسات وقراءات تنتقل من المصدر إلى المستقبِل.' },
  ctrl: { ar: 'تحكم', d: 'خط متصل يبدأ بمُعيَّن وينتهي بسهم مزدوج: أوامر وإشارات تشغيل.' },
  phys: { ar: 'حركة / ميكانيكا', d: 'قناة مزدوجة تدور فيها الحركة وتنتهي بمفصل: عزم ودوران وتركيب.' },
 },

 /* بيانات احتياطية تظهر لحظة فتح الصفحة لحد ما data/team.csv يتقري. */
 fallbackMembers: [
  ['أدهم أحمد حسين','SWC',2],['إسراء أحمد بكر','SWC',2],['إسراء جمال','SWC',2],['أمل عبدالرحمن','SWC',2],['رحمة مدحت','SWC',3],['سلمى أنور','SWC',4],['عبدالرحمن عصام الدسوقي','SWC',5],['عمر رضا','SWC',6],['فاطمة أحمد رمضان','SWC',6],['فرح أنور','SWC',7],
  ['روضة دياب','MDF',3],['مروان ربيع','MDF',8],['مصطفى محمد صابر','MDF',9],['مصطفى يسري','MDF',9],['يوسف وليد عبدالرياض','MDF',10],
  ['أحمد إيهاب فكري','HWA',1],['أحمد حسين مبارك','HWA',1],['أحمد مصطفى صادق','HWA',2],['آية خلّاف','HWA',2],['آية ياسر','HWA',2],['حنين يوسف','HWA',3],['طارق أحمد عثمان','HWA',5],['طه عبدالله طه','HWA',5],['عبدالرحمن محمود فاضل','HWA',5],['عبدالله عاطف عبدالمقصود','HWA',5],['عبدالله شريف صبحي','HWA',6],['فاطمة مصطفى','HWA',7],['مريم جبريل','HWA',9],['مصطفى نجيب','HWA',9],['مهند شريف','HWA',9],['يوسف أحمد السيد','HWA',10],['يوسف وليد رضا','HWA',10],
 ],
};
