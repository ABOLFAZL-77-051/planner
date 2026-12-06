// ===== ویرایش اطلاعات اینجاست =====
const stats=[[3,"سال تجربه"],[20,"پروژه موفق"],[15,"مشتری راضی"],[100,"٪ تعهد به زمان"]];
const services=[["🖥","طراحی سایت","سایت اختصاصی، ریسپانسیو و سریع با تجربه‌ی کاربری عالی."],["🛒","فروشگاه آنلاین","فروشگاه کامل با درگاه پرداخت و پنل مدیریت."],["⚡","لندینگ پیج","صفحه‌ی فرود با نرخ تبدیل بالا برای کمپین‌ها."],["🎨","UI/انیمیشن","رابط مدرن با انیمیشن‌های روان و حرفه‌ای."],["🚀","بهینه‌سازی","افزایش سرعت و سئو فنی برای رتبه بهتر."],["🛠","پشتیبانی","نگهداری، رفع باگ و توسعه‌ی مداوم."]];
const projects=[["Project One","وب‌اپلیکیشن","توضیح کوتاه پروژه اول.",["React","Node"],"#"],["Project Two","فروشگاه","توضیح کوتاه پروژه دوم.",["JS","CSS"],"#"],["Project Three","رابط کاربری","توضیح کوتاه پروژه سوم.",["TS","Tailwind"],"#"],["Project Four","وب‌اپلیکیشن","توضیح کوتاه پروژه چهارم.",["Vue","API"],"#"],["Project Five","فروشگاه","توضیح کوتاه پروژه پنجم.",["React","Stripe"],"#"],["Project Six","رابط کاربری","توضیح کوتاه پروژه ششم.",["Figma","CSS"],"#"]];
const skills=[["HTML / CSS",95],["JavaScript",90],["React",85],["TypeScript",75],["Node.js",70],["Tailwind / Sass",90],["Git / GitHub",85],["UI Animation",88]];
const steps=[["مشاوره","نیاز و هدف شما را دقیق بررسی می‌کنم."],["طراحی","نمونه‌ی بصری و ساختار صفحات را می‌سازم."],["توسعه","کدنویسی تمیز، سریع و ریسپانسیو."],["تحویل و پشتیبانی","تست نهایی، انتشار و پشتیبانی بعد از تحویل."]];
// ===== آموزش‌ها: n=جزوه، p=شبه‌کد، c=کد، x=نکته =====
const courses=[{"ic": "🐍", "t": "آموزش پایتون", "d": "جزوهٔ کامل پایتون در ۱۹ فصل: پایه، رشته، لیست و دیکشنری، تابع، خطا، فایل، ماژول، کلاس، الگوریتم‌ها، شش سؤال سخت با شبه‌کد، دوازده تمرین با پاسخ و برگهٔ تقلب.", "L": [{"t": "متغیر و نوع داده", "n": ["متغیر یعنی یک نام برای نگهداری مقدار.", "نوع‌های اصلی: int (عدد صحیح)، float (اعشاری)، str (متن)، bool (درست/نادرست).", "پایتون نوع را خودش تشخیص می‌دهد؛ با type() می‌توانید ببینید.", "تابع input همیشه متن برمی‌گرداند؛ برای عدد باید int() بزنید."], "p": "۱. نام را در متغیر name بگذار\n۲. سن را در متغیر age بگذار\n۳. هر دو را در یک جمله چاپ کن\n۴. از کاربر عدد بگیر و به عدد تبدیل کن", "c": "name = \"Ali\"\nage = 20\nprint(f\"{name} is {age} years old\")\nprint(type(age))   # <class 'int'>\n\nnum = int(input(\"Enter a number: \"))\nprint(num * 2)", "x": "اسم متغیر را معنادار انتخاب کنید: price بهتر از p است.", "hide": true}, {"t": "شرط (if / elif / else)", "n": ["با شرط، برنامه بر اساس وضعیت تصمیم می‌گیرد.", "در پایتون تورفتگی (Indent) جزو ساختار است و حتماً باید رعایت شود.", "عملگرهای مقایسه: == ، != ، > ، < ، >= ، <=", "ترکیب شرط‌ها با and ، or ، not"], "p": "اگر نمره ≥ ۱۷ ← «عالی» چاپ کن\nوگرنه اگر نمره ≥ ۱۰ ← «قبول» چاپ کن\nدر غیر این صورت ← «مردود» چاپ کن", "c": "score = 15\n\nif score >= 17:\n    print(\"Excellent\")\nelif score >= 10:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")", "x": "برای مقایسه از == استفاده کنید؛ علامت = فقط مقدار می‌دهد.", "hide": true}, {"t": "حلقه‌ها (for / while)", "n": ["for برای تکرار روی یک مجموعه یا تعداد مشخص است.", "while تا زمانی که شرط درست است ادامه می‌دهد.", "range(n) اعداد ۰ تا n-1 می‌سازد.", "break حلقه را قطع و continue به دور بعد می‌پرد."], "p": "برای هر عدد از ۱ تا ۵ ← عدد را چاپ کن\n\nتا وقتی شمارنده کمتر از ۳ است:\n   پیام را چاپ کن و شمارنده را یکی زیاد کن", "c": "for i in range(1, 6):\n    print(i)\n\ncount = 0\nwhile count < 3:\n    print(\"Hello\")\n    count += 1", "x": "در while حتماً چیزی را تغییر دهید وگرنه حلقه بی‌نهایت می‌شود.", "hide": true}, {"t": "تابع", "n": ["تابع بخشی از کد است که یک بار می‌نویسید و هر جا خواستید صدا می‌زنید.", "با def تعریف می‌شود و با return نتیجه برمی‌گرداند.", "پارامتر ورودی تابع است و می‌تواند مقدار پیش‌فرض داشته باشد."], "p": "تابعی بساز به نام area\nورودی: طول و عرض\nخروجی: حاصل‌ضرب آن‌ها\nسپس آن را با ۳ و ۴ صدا بزن", "c": "def area(w, h=1):\n    return w * h\n\nprint(area(3, 4))   # 12\nprint(area(5))      # 5", "x": "هر تابع باید یک کار مشخص انجام دهد.", "hide": true}, {"t": "لیست و دیکشنری", "n": ["لیست مجموعه‌ی مرتب از مقادیر است و اندیس از ۰ شروع می‌شود.", "دیکشنری مقادیر را به‌صورت کلید و مقدار نگه می‌دارد.", "متدهای رایج: append ، remove ، len ، keys ، items"], "p": "لیستی از میوه‌ها بساز\nیک میوه به آن اضافه کن\nروی همه‌ی آن‌ها حلقه بزن\nیک دیکشنری از اطلاعات یک نفر بساز", "c": "fruits = [\"apple\", \"banana\"]\nfruits.append(\"orange\")\nfor f in fruits:\n    print(f)\n\nperson = {\"name\": \"Sara\", \"age\": 22}\nprint(person[\"name\"])", "x": "اندیس آخر لیست با -1 قابل دسترسی است.", "hide": true}], "doc": "py", "dt": "🐍 جزوهٔ کامل پایتون"}, {"ic": "🌐", "t": "آموزش HTML، CSS و JavaScript", "d": "جزوه‌ی کامل و داستانیِ HTML به‌همراه منوی کشویی فصل‌ها، و درس‌های CSS و JavaScript با شبه‌کد و مثال.", "L": [{"t": "ساختار HTML", "n": ["HTML اسکلت صفحه را با تگ‌ها می‌سازد.", "head شامل عنوان و تنظیمات و body شامل محتوای قابل‌نمایش است.", "تگ‌های معنایی مثل header ، main ، footer به سئو و دسترسی‌پذیری کمک می‌کنند.", "تصویر با img و لینک با a ساخته می‌شود."], "p": "صفحه را بساز\nدر head: عنوان صفحه\nدر body: هدر با تیتر، بخش اصلی با متن و لینک، فوتر", "c": "<!DOCTYPE html>\n<html lang=\"fa\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <header><h1>Hello</h1></header>\n  <main>\n    <p>My first page</p>\n    <a href=\"https://example.com\">Link</a>\n  </main>\n  <footer>2026</footer>\n</body>\n</html>", "x": "همیشه lang و meta charset را بگذارید.", "hide": true}, {"t": "CSS: ظاهر و باکس‌مدل", "n": ["CSS با انتخابگر (Selector) عنصر را پیدا و استایل می‌دهد.", "باکس‌مدل: content ← padding ← border ← margin", "انتخابگرها: تگ، .کلاس و #آیدی", "با box-sizing: border-box محاسبه‌ی اندازه ساده‌تر می‌شود."], "p": "همه‌ی عنصرهای با کلاس card را پیدا کن\nپس‌زمینه تیره، فاصله‌ی داخلی ۲۰، گوشه‌ی گرد بده\nهنگام هاور، کمی بالا بیاور", "c": ".card {\n  background: #150d0f;\n  color: white;\n  padding: 20px;\n  border-radius: 16px;\n  transition: .3s;\n}\n.card:hover {\n  transform: translateY(-6px);\n}", "x": "از transition برای انیمیشن نرم استفاده کنید.", "g": "🎨 CSS"}, {"t": "Flexbox و ریسپانسیو", "n": ["با display: flex عناصر در یک ردیف یا ستون چیده می‌شوند.", "justify-content محور اصلی و align-items محور عرضی را کنترل می‌کند.", "با media query برای هر اندازه‌ی صفحه استایل جدا می‌نویسید."], "p": "کارت‌ها را در یک ردیف و با فاصله بچین\nاگر عرض صفحه کمتر از ۷۰۰ بود ← زیر هم قرار بده", "c": ".row {\n  display: flex;\n  gap: 16px;\n  justify-content: space-between;\n}\n@media (max-width: 700px) {\n  .row { flex-direction: column; }\n}", "x": "اول موبایل را طراحی کنید، بعد دسکتاپ.", "g": "🎨 CSS"}, {"t": "JavaScript پایه", "n": ["با let و const متغیر بسازید؛ const برای مقدار ثابت.", "تابع، شرط و حلقه مثل سایر زبان‌ها وجود دارد.", "آرایه با [ ] و آبجکت با { } ساخته می‌شود.", "متدهای مهم آرایه: map ، filter ، forEach"], "p": "آرایه‌ای از اعداد بساز\nفقط زوج‌ها را جدا کن\nهر کدام را دو برابر کن و چاپ کن", "c": "const nums = [1, 2, 3, 4, 5, 6];\n\nfunction double(n) {\n  return n * 2;\n}\n\nconst result = nums\n  .filter(n => n % 2 === 0)\n  .map(double);\n\nconsole.log(result);  // [4, 8, 12]", "x": "به‌جای == همیشه از === استفاده کنید.", "g": "⚡ JavaScript"}, {"t": "DOM و رویدادها", "n": ["DOM همان درخت عنصرهای صفحه است که JS می‌تواند تغییرش دهد.", "querySelector عنصر را پیدا می‌کند.", "addEventListener به رویدادهایی مثل click گوش می‌دهد.", "classList.toggle یک کلاس را اضافه یا حذف می‌کند."], "p": "دکمه و عنوان را پیدا کن\nوقتی روی دکمه کلیک شد:\n   متن عنوان را عوض کن\n   کلاس active را جابه‌جا کن", "c": "// HTML: <button id=\"btn\">Click</button>\n//       <h1 id=\"title\">Hi</h1>\n\nconst btn = document.querySelector('#btn');\nconst title = document.querySelector('#title');\n\nbtn.addEventListener('click', () => {\n  title.textContent = 'Clicked!';\n  title.classList.toggle('active');\n});", "x": "بعد از این مرحله می‌توانید پروژه‌ی کوچک مثل To-Do List بسازید.", "g": "⚡ JavaScript"}], "doc": "html", "dt": "📘 جزوه کامل HTML"}];
const jzSecs=[{"id": "introduction", "n": "۰", "t": "بیا شروع کنیم - HTML چیه و چرا باید یادش بگیریم؟"}, {"id": "html-basic", "n": "۱", "t": "HTML Basic - اولین قدم‌ها شروع سفر هیجان‌انگیز! 🚀"}, {"id": "html-elements", "n": "۲", "t": "HTML Elements - المان‌های HTML قطعات پازل وب! 🧩"}, {"id": "html-attributes", "n": "۳", "t": "HTML Attributes - ویژگی‌های تگ‌ها قدرت واقعی تگ‌ها! 💪"}, {"id": "html-headings", "n": "۴", "t": "HTML Headings - عنوان‌ها سلسله مراتب محتوا! 📊"}, {"id": "html-paragraphs", "n": "۵", "t": "HTML Paragraphs - پاراگراف‌ها و فرمت‌بندی متن قلب محتوای وب! 📝"}, {"id": "html-links", "n": "۶", "t": "HTML Links - لینک‌ها و ناوبری قلب وب! 🔗"}, {"id": "html-images", "n": "۷", "t": "HTML Images - تصاویر و مالتی‌مدیا یه عکس، هزار کلمه! 🖼️"}, {"id": "html-forms", "n": "۸", "t": "HTML Forms - فرم‌ها و ورودی‌ها ارتباط با کاربر! 📝"}, {"id": "html-tables", "n": "۹", "t": "HTML Tables - جداول سازماندهی داده‌ها! 📊"}, {"id": "html-multimedia", "n": "۱۰", "t": "HTML Multimedia - مالتی‌مدیا صدا و تصویر! 🎵🎬"}, {"id": "semantic-html", "n": "۱۱", "t": "Semantic HTML - تگ‌های معنایی زبان مشترک با گوگل! 🗣️"}, {"id": "meta-seo", "n": "۱۲", "t": "Meta Tags و SEO بهینه‌سازی برای گوگل! 🔍"}, {"id": "final-project", "n": "۱۳", "t": "پروژه نهایی - وبلاگ شخصی بذار همه چیز رو باهم استفاده کنیم! 🚀"}];
const pySecs=[{"id": "pytop", "n": "", "t": "مقدمه و ردیابی گام‌به‌گام"}, {"id": "basics", "n": "1", "t": "پایه: متغیر، ورودی، تبدیل نوع"}, {"id": "ops", "n": "2", "t": "عملگرها، اولویت و درست/نادرست"}, {"id": "cond", "n": "3", "t": "شرط"}, {"id": "loops", "n": "4", "t": "حلقه‌ها"}, {"id": "strings", "n": "5", "t": "رشته‌ها و f-string"}, {"id": "data", "n": "6", "t": "لیست، توپل، مجموعه، دیکشنری"}, {"id": "lists2", "n": "7", "t": "لیست‌ها: برش، متدها، فهرست‌نویسی"}, {"id": "dicts2", "n": "8", "t": "دیکشنری و مجموعه: عمیق‌تر"}, {"id": "funcs", "n": "9", "t": "تابع و ماژول"}, {"id": "funcs2", "n": "10", "t": "تابع پیشرفته، دامنه و بازگشت"}, {"id": "errors", "n": "11", "t": "خطا، try/except و اشکال‌زدایی"}, {"id": "files", "n": "12", "t": "فایل و JSON"}, {"id": "modules", "n": "13", "t": "ماژول‌ها و کتابخانه‌های پرکاربرد"}, {"id": "oop", "n": "14", "t": "کلاس و شیء"}, {"id": "algos", "n": "15", "t": "الگوهای پرتکرار الگوریتمی"}, {"id": "hard", "n": "16", "t": "شش سؤال سخت با شبه‌کد"}, {"id": "traps", "n": "17", "t": "ده تلهٔ امتحانی در یک نگاه"}, {"id": "practice", "n": "18", "t": "دوازده تمرین با پاسخ"}, {"id": "cheat", "n": "19", "t": "برگهٔ تقلب نهایی"}];
const reviews=[["همکاری عالی و تحویل سر موعد؛ سایت ما فروش را واقعاً بالا برد.","مدیر یک فروشگاه آنلاین"],["طراحی مدرن و انیمیشن‌ها دقیقاً چیزی بود که می‌خواستیم.","مدیر استارتاپ"],["ارتباط سریع، کدنویسی تمیز و پشتیبانی بی‌نقص.","مدیر شرکت خدماتی"]];
const faqs=[["پروژه چقدر زمان می‌برد؟","بسته به حجم کار، بین ۷ تا ۳۰ روز. زمان‌بندی دقیق بعد از مشاوره اعلام می‌شود."],["پشتیبانی بعد از تحویل دارید؟","بله، در هر پکیج مدت پشتیبانی رایگان وجود دارد و بعد از آن هم همراه شما هستم."],["سایت ریسپانسیو و سریع است؟","همه‌ی پروژه‌ها برای موبایل، تبلت و دسکتاپ و با تمرکز بر سرعت ساخته می‌شوند."],["نحوه پرداخت چطور است؟","معمولاً ۵۰٪ ابتدای کار و ۵۰٪ هنگام تحویل."]];
const tracks=[{t:"Track One",a:"Artist",s:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",c:""},{t:"Track Two",a:"Artist",s:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",c:""},{t:"Track Three",a:"Artist",s:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",c:""}];
const pal=[["#ff5a2c","#ff2e63"],["#00c2ff","#7a5cff"],["#2ee59d","#00b3a4"],["#ffc400","#ff7a00"],["#c86bff","#ff4fd8"]];

const $=i=>document.getElementById(i),H=(id,h)=>$(id).innerHTML=h;
window.addEventListener('load',()=>setTimeout(()=>$('pre').classList.add('x'),700));
// ===== helpers =====
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escA=s=>esc(s).replace(/"/g,'&quot;');
const safe=u=>/^(https?:|mailto:|tel:|#)/i.test((u||'').trim())?escA(u.trim()):'#';
const D={stats,services,projects,skills,steps,reviews,faqs,tracks};
const SEP=' | ';
const gen=a=>a.map(r=>r.join(SEP)).join('\n');
const ser={projects:a=>a.map(r=>[r[0],r[1],r[2],r[3].join(','),r[4]].join(SEP)).join('\n'),tracks:a=>a.map(t=>[t.t,t.a,t.s,/^data:/.test(t.c)?'':t.c].join(SEP)).join('\n')};
const par={stats:r=>[+r[0]||0,r[1]||''],services:r=>[r[0]||'•',r[1]||'',r[2]||''],projects:r=>[r[0]||'',r[1]||'',r[2]||'',(r[3]||'').split(',').map(x=>x.trim()).filter(Boolean),r[4]||'#'],skills:r=>[r[0]||'',Math.min(100,+r[1]||0)],steps:r=>[r[0]||'',r[1]||''],reviews:r=>[r[0]||'',r[1]||''],faqs:r=>[r[0]||'',r[1]||''],tracks:r=>({t:r[0]||'Untitled',a:r[1]||'',s:r[2]||'',c:r[3]||''})};
const BG=['#0a0607','#070b14','#08080a','#07100c','#100a14'];
const DEF={name:'ABOLFAZL',roles:'Web Developer\nFront-End Engineer\nUI Animator\nProblem Solver',desc:$('hd').textContent,badge:$('bdt').textContent,badgeOn:1,cv:'',email:'you@example.com',tg:'@your_telegram',wa:'+98 9XX XXX XXXX',resp:'معمولاً کمتر از ۲۴ ساعت',soc:'GH | #\nTG | #\nIN | #\nIG | #',pal:0,ac:'',ac2:'',bg:BG[0],fs:1,r:18,parts:1,glow:1,anim:1,pre:1,jme:'امیر',jfr:'ابوالفضل',jfs:1,vis:{st:1,mq:1,services:1,projects:1,skills:1,process:1,learn:1,reviews:1,music:1,faq:1,contact:1},L:{},M:{},h:'b58f51929f7fe337cebc3a7fc162673d510b757fdfc439d7aed4947f7561fc90'};
for(const k in D)DEF.L[k]=(ser[k]||gen)(D[k]);
let S;try{const o=JSON.parse(localStorage.getItem('abz_cfg')||'{}');S=Object.assign({},DEF,o,{vis:Object.assign({},DEF.vis,o.vis),L:Object.assign({},DEF.L,o.L),M:Object.assign({},o.M)})}catch(e){S=JSON.parse(JSON.stringify(DEF))}
const save=()=>{try{localStorage.setItem('abz_cfg',JSON.stringify(S))}catch(e){if(!save.w){save.w=1;alert('حافظه‌ی مرورگر پر است؛ عکس‌ها را کوچک‌تر یا کمتر کنید.')}}};
if(S.jme==='ابوالفضل'&&S.jfr==='امیر'){S.jme='امیر';S.jfr='ابوالفضل'}
if(Array.isArray(S.P)&&S.P.length)D.projects.splice(0,D.projects.length,...S.P);S.P=D.projects;
const gv=k=>k.split('.').reduce((o,p)=>o[p],S);
const setv=(k,v)=>{const p=k.split('.'),l=p.pop();p.reduce((o,x)=>o[x],S)[l]=v};


// ===== project files (IndexedDB) =====
const MAXF=100*1024*1024;
const FDB={_p:null,open(){return this._p||(this._p=new Promise((res,rej)=>{try{const r=indexedDB.open('abz_files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}))},
async tx(m,fn){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('f',m),q=fn(t.objectStore('f'));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)})},
put(id,b){return this.tx('readwrite',s=>s.put(b,id))},get(id){return this.tx('readonly',s=>s.get(id))},del(id){return this.tx('readwrite',s=>s.delete(id)).catch(()=>{})}};
const fsz=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
const prv=f=>/^(image|video|audio)\//.test(f.type)||f.type=='application/pdf'||f.type=='text/plain';
const pfRows=p=>(p[6]||[]).map(f=>`<div class="fr"><b data-dl="${escA(f.id)}">⬇ دانلود</b>${prv(f)?`<b data-op="${escA(f.id)}">👁 مشاهده</b>`:''}<span>📎 ${esc(f.name)} · ${fsz(f.size)}</span></div>`).join('');
async function pfOpen(id,dl){const f=D.projects.flatMap(p=>p[6]||[]).find(x=>x.id==id);let b=null;try{b=await FDB.get(id)}catch(e){}
if(!f||!b){alert('این فایل در این مرورگر پیدا نشد؛ از پنل مدیریت دوباره آپلودش کنید.');return}
const u=URL.createObjectURL(b);if(dl){const a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove()}else window.open(u,'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(u),60000)}
$('pg').addEventListener('click',e=>{const b=e.target.closest('[data-dl],[data-op]');if(b){e.preventDefault();e.stopPropagation();pfOpen(b.dataset.dl||b.dataset.op,!!b.dataset.dl);return}const a=e.target.closest('a.card');if(a&&a.getAttribute('href')=='#')e.preventDefault()});

// ===== render sections =====
let ti=0;
function showP(c){H('pg',D.projects.filter(p=>c=='همه'||p[1]==c).map((p,i)=>{const hl=p[4]&&p[4]!='#',bgs=p[5]?`background:url('${p[5]}') center/cover`:`background:linear-gradient(${120+i*40}deg,color-mix(in srgb,var(--ac) 25%,transparent),color-mix(in srgb,var(--ac2) 12%,transparent))`;return `<a class="card" href="${safe(p[4])}"${hl?' target="_blank" rel="noopener"':''}><div class="th" style="${bgs}">${p[5]?'':'0'+(i+1)}</div><div class="in"><h3>${esc(p[0])}</h3><p>${esc(p[2])}</p><div class="chips"><i>${esc(p[1])}</i>${p[3].map(x=>`<i>${esc(x)}</i>`).join('')}</div>${hl?'<span class="vl">مشاهده پروژه ↗</span>':''}${pfRows(p)}</div></a>`}).join(''))}
function visCount(c){return c.L.filter(x=>!x.hide).length}
function renderAll(){
H('st',D.stats.map(s=>`<div class="stat"><b data-n="${s[0]}">0</b><span>${esc(s[1])}</span></div>`).join(''));
H('mq',[0,1].map(()=>D.skills.map(s=>`<span>${esc(s[0])}</span>`).join('')).join(''));
H('sv',D.services.map(s=>`<div class="card sv rev"><div class="ic">${esc(s[0])}</div><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></div>`).join(''));
const cats=['همه',...new Set(D.projects.map(p=>p[1]))];
H('tabs',cats.map((c,i)=>`<button class="${i?'':'on'}">${esc(c)}</button>`).join(''));showP('همه');
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');showP(b.textContent)});
H('sk',D.skills.map(s=>`<div><p><span>${esc(s[0])}</span><span>${s[1]}%</span></p><div class="b"><i data-w="${s[1]}"></i></div></div>`).join(''));
H('stp',D.steps.map(s=>`<div class="st rev"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join(''));
H('pc',courses.map((c,i)=>`<div class="card lc rev" data-c="${i}"><div class="ic">${c.ic}</div><h3>${c.t}</h3><p>${c.d}</p><span class="go">${c.doc?docSecs(c).length+' فصل جزوه'+(visCount(c)?' + '+visCount(c)+' درس':''):visCount(c)+' درس'} · شروع آموزش ←</span></div>`).join(''));
document.querySelectorAll('.lc').forEach(e=>e.onclick=()=>openC(+e.dataset.c));
H('tm',D.reviews.map(r=>`<div><p>“${esc(r[0])}”</p><small>— ${esc(r[1])}</small></div>`).join(''));ti=0;$('tm').style.transform='';
H('fq',D.faqs.map(f=>`<div class="fq"><button>${esc(f[0])}<span>+</span></button><div>${esc(f[1])}</div></div>`).join(''));
document.querySelectorAll('.fq button').forEach(b=>b.onclick=()=>b.parentNode.classList.toggle('on'));
if($('st').classList.contains('on'))$('st').querySelectorAll('[data-n]').forEach(b=>b.textContent=b.dataset.n+'+');
if($('sk').classList.contains('on'))setTimeout(()=>$('sk').querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%'),30);
document.querySelectorAll('.rev:not(.on)').forEach(e=>io.observe(e));
}
setInterval(()=>{if(!D.reviews.length)return;ti=(ti+1)%D.reviews.length;$('tm').style.transform=`translateX(${ti*100}%)`},4500);

// ===== theme =====
const colors=()=>{const p=pal[S.pal]||pal[0];return [S.ac||p[0],S.ac2||p[1]]};
function setC(i){if(i!=null)S.pal=i;const [a,b]=colors(),r=document.documentElement.style;r.setProperty('--ac',a);r.setProperty('--ac2',b);document.querySelectorAll('#dots i').forEach((d,j)=>d.classList.toggle('on',j==S.pal&&!S.ac))}
H('dots',pal.map((p,i)=>`<i style="background:linear-gradient(135deg,${p[0]},${p[1]})" data-i="${i}"></i>`).join(''));
document.querySelectorAll('#dots i').forEach(d=>d.onclick=()=>{S.ac='';S.ac2='';setC(+d.dataset.i);save()});

// ===== learn viewer (drawer + HTML jozve + lessons) =====
let cc=0,curK='';
const jh=$('jh');let jsr=null,jzKey='';
const docSecs=c=>c.doc=='py'?pySecs:jzSecs;
function items(c){const C=courses[c],o=[];let g='';
if(C.doc){o.push({g:C.dt});docSecs(C).forEach(s=>o.push({t:(s.n?s.n+'. ':'')+s.t,k:'j:'+s.id}))}else o.push({g:C.ic+' درس‌ها'});
C.L.forEach((x,i)=>{if(x.hide)return;if(x.g&&x.g!=g){g=x.g;o.push({g})}o.push({t:(C.doc?'':(i+1)+'. ')+x.t,k:'l:'+i})});return o}
function dro(v){$('ov').classList.toggle('dro',v)}
function openC(c){cc=c;$('ov').classList.add('o');document.body.style.overflow='hidden';$('ovt').textContent=courses[c].ic+' '+courses[c].t;
H('dr',items(c).map(x=>x.g?`<h5>${x.g}</h5>`:`<button data-k="${x.k}">${x.t}</button>`).join(''));
document.querySelectorAll('#dr button').forEach(b=>b.onclick=()=>openIt(cc,b.dataset.k));
openIt(c,courses[c].doc?'j:'+docSecs(courses[c])[0].id:'l:0');dro(innerWidth>900)}
function openIt(c,k){curK=k;const isL=k[0]=='l';$('lbody').style.display=isL?'block':'none';jh.style.display=isL?'none':'block';
document.querySelectorAll('#dr button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));
$('cnt').scrollTo({top:0});
if(isL)showLesson(c,+k.slice(2));else{mountJz(courses[c].doc);setTimeout(()=>{const el=jsr.getElementById(k.slice(2));el&&el.scrollIntoView({behavior:'smooth',block:'start'})},80)}
if(innerWidth<=900)dro(false)}
function showLesson(c,l){const C=courses[c],L=C.L[l],v=C.L.map((x,i)=>x.hide?-1:i).filter(i=>i>=0),p=v.indexOf(l);
H('lbody',`<h2>${esc(L.t)}</h2><h4>📒 جزوه</h4><ul>${L.n.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>🧠 شبه‌کد</h4><pre class="ps">${esc(L.p)}</pre><h4>💻 کد</h4><pre>${esc(L.c)}</pre><button class="cp" id="cpb">کپی کد</button><div class="tip">💡 ${esc(L.x)}</div><div class="lnav"><button class="btn" id="lp" ${p>0?'':'disabled style="opacity:.3"'}>→ درس قبل</button><button class="btn p" id="ln" ${p<v.length-1?'':'disabled style="opacity:.3"'}>درس بعد ←</button></div>`);
$('lp').onclick=()=>openIt(c,'l:'+v[p-1]);$('ln').onclick=()=>openIt(c,'l:'+v[p+1]);
$('cpb').onclick=()=>{try{navigator.clipboard.writeText(L.c);$('cpb').textContent='کپی شد ✓'}catch(e){}}}
function jzResp(r){r.querySelectorAll('table').forEach(t=>{if(t.parentNode.classList.contains('tbl-scroll'))return;const w=document.createElement('div');w.className='tbl-scroll';t.parentNode.insertBefore(w,t);w.appendChild(t)});r.querySelectorAll('iframe').forEach(f=>{f.removeAttribute('height');f.removeAttribute('width')})}
function mountJz(doc){doc=doc||'html';const key=doc+'|'+S.jme+'|'+S.jfr;if(jzKey==key)return;jzKey=key;
const fresh=!jsr;if(fresh){jsr=jh.attachShadow({mode:'open'});jsr.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(h[0]=='#'){e.preventDefault();const el=h.length>1&&jsr.getElementById(h.slice(1));if(el)el.scrollIntoView({behavior:'smooth'})}else if(/^https?:/i.test(h)){a.target='_blank';a.rel='noopener'}});jsr.addEventListener('submit',e=>e.preventDefault())}
if(doc=='py'){jsr.innerHTML='<style>'+PY_CSS+'</style><div class="pz">'+PY_BODY+'</div>';pyDemo(jsr);return}
const body=JZ_BODY.split('ابوالفضل\u2060').join(S.jme).split('امیر\u2060').join(S.jfr).split('\u2060').join('');
jsr.innerHTML='<style>'+JZ_CSS+JZ_FIX+JZ_RESP+'</style><div class="jz">'+body+'</div>';jzResp(jsr);
const rv=jsr.getElementById('rangeValue');jsr.querySelectorAll('input[type=range]').forEach(i=>{if(rv)i.addEventListener('input',()=>rv.textContent=i.value)});
jsr.querySelectorAll('.code-container').forEach(c=>{const b=document.createElement('button');b.className='copy-btn';b.textContent='📋 کپی';b.onclick=()=>{try{navigator.clipboard.writeText((c.querySelector('pre')||c).textContent);b.textContent='✓ کپی شد'}catch(e){}};c.appendChild(b)});
hl()}
function pyDemo(root){const lines=["total = 0","i = 1","while i <= 4:","    total += i","    i += 1","print(total)"],st=[];st.push({l:0,i:null,t:0,n:"متغیر total با مقدار 0 ساخته شد."});st.push({l:1,i:1,t:0,n:"متغیر i برابر 1 شد."});let a=1,b=0;for(;;){const ok=a<=4;st.push({l:2,i:a,t:b,n:"شرط i <= 4 با i="+a+" "+(ok?"درست است، وارد حلقه می‌شویم.":"نادرست است، حلقه تمام می‌شود.")});if(!ok)break;b+=a;st.push({l:3,i:a,t:b,n:"total برابر "+b+" شد."});a+=1;st.push({l:4,i:a,t:b,n:"i برابر "+a+" شد و دوباره شرط بررسی می‌شود."})}st.push({l:5,i:a,t:b,n:"خروجی چاپ شد: "+b});
let k=-1;const g=id=>root.getElementById(id),code=g('code'),vi=g('vi'),vt=g('vt'),note=g('note');
function draw(){const q=st[k];code.innerHTML=lines.map((x,j)=>'<span class="ln'+(q&&q.l===j?' on':'')+'">'+x.replace(/ /g,'&nbsp;')+'&nbsp;</span>').join('');vi.textContent=q&&q.i!==null?q.i:'–';vt.textContent=q?q.t:'–';note.textContent=q?q.n:'برای شروع «قدم بعدی» را بزن.'}
g('next').onclick=()=>{if(k<st.length-1){k++;draw()}};g('reset').onclick=()=>{k=-1;draw()};draw()}
function hl(){try{if(window.Prism&&Prism.highlightAllUnder)return Prism.highlightAllUnder(jsr);window.Prism={manual:true};const Ls=['prism.min.js','components/prism-markup.min.js','components/prism-css.min.js','components/prism-javascript.min.js'];(function nx(i){if(i>=Ls.length){try{Prism.highlightAllUnder(jsr)}catch(e){}return}const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/'+Ls[i];s.onload=()=>nx(i+1);document.head.appendChild(s)})(0)}catch(e){}}
function closeO(){$('ov').classList.remove('o');document.body.style.overflow=''}
$('ovx').onclick=closeO;$('dbt').onclick=()=>$('ov').classList.toggle('dro');

// ===== apply settings =====
let codeTpl;
const nm=n=>{const h=Math.ceil(n.length/2);return esc(n.slice(0,h))+'<b>'+esc(n.slice(h))+'</b>'};
function applyS(){
codeTpl=codeTpl||code;
$('lg').innerHTML=nm(S.name);$('pre').innerHTML=nm(S.name);$('h1').textContent=S.name;$('hd').textContent=S.desc;
$('fot').textContent='© 2026 '+S.name+' — طراحی و توسعه با ♥';
$('bd').style.display=S.badgeOn?'':'none';$('bdt').textContent=S.badge;
roles=S.roles.split('\n').map(x=>x.trim()).filter(Boolean);if(!roles.length)roles=['Web Developer'];ri=0;ci=0;del=false;
code=codeTpl.replace(/ABOLFAZL/g,S.name);
$('soc').innerHTML=S.soc.split('\n').filter(x=>x.trim()).map(l=>{const [t,u]=l.split('|').map(x=>x.trim());return `<a href="${safe(u)}" target="_blank" rel="noopener">${esc(t||'•')}</a>`}).join('');
const wa=S.wa.replace(/\D/g,'');
$('inf').innerHTML=`<a href="mailto:${escA(S.email)}"><small>ایمیل</small>${esc(S.email)}</a><a href="https://t.me/${escA(S.tg.replace('@',''))}" target="_blank" rel="noopener"><small>تلگرام</small>${esc(S.tg)}</a><a href="https://wa.me/${wa}" target="_blank" rel="noopener"><small>واتساپ</small>${esc(S.wa)}</a><a href="#contact"><small>زمان پاسخ‌گویی</small>${esc(S.resp)}</a>`;
for(const k in D){if(!S.M[k])continue;const rows=S.L[k].split('\n').filter(x=>x.trim()).map(l=>par[k](l.split('|').map(x=>x.trim())));D[k].splice(0,D[k].length,...rows)}
if(S.M.tracks){if(cur>=tracks.length)cur=0;render()}
const R=document.documentElement.style;R.setProperty('--bg',S.bg);R.setProperty('--r',S.r+'px');
document.querySelectorAll('section').forEach(e=>e.style.zoom=S.fs);
$('bg').style.display=S.parts?'':'none';$('glow').style.display=S.glow?'':'none';document.body.classList.toggle('noanim',!S.anim);
const secs={st:()=>$('st').closest('section'),mq:()=>document.querySelector('.mq')};
for(const k in S.vis){const el=secs[k]?secs[k]():$(k);if(el)el.style.display=S.vis[k]?'':'none';const a=document.querySelector('#nl a[href="#'+k+'"]');if(a)a.parentNode.style.display=S.vis[k]?'':'none'}
jh.style.setProperty('--jfs',S.jfs);
setC(S.pal);renderAll();
if(jsr&&$('ov').classList.contains('o')&&curK[0]=='j')mountJz(courses[cc].doc);
}

// ===== admin =====
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let authed=false,ptab=0,pt,fails=0,lockT=0;try{authed=sessionStorage.getItem('abz_a')=='1'}catch(e){}
const TABS=[
['عمومی',[['name','نام (برند)','t'],['roles','عنوان‌های شغلی (هر خط یکی)','a'],['desc','متن معرفی','a'],['badge','متن نشان وضعیت','t'],['badgeOn','نمایش نشان وضعیت','c'],['cv','لینک فایل رزومه','t'],['email','ایمیل','t'],['tg','تلگرام','t'],['wa','واتساپ','t'],['resp','زمان پاسخ‌گویی','t'],['soc','شبکه‌های اجتماعی (نام | لینک)','a']]],
['ظاهر',[['bg','رنگ پس‌زمینه','bg'],['ac','رنگ اصلی (سفارشی)','col'],['ac2','رنگ دوم (سفارشی)','col'],['fs','اندازه‌ی محتوا','r',.8,1.3,.05],['r','گردی گوشه‌ها','r',0,32,1],['parts','ذرات پس‌زمینه','c'],['glow','نور دنبال‌کننده ماوس','c'],['anim','انیمیشن‌های شناور','c'],['pre','صفحه‌ی لودینگ','c']]],
['بخش‌ها',[['vis.st','آمار','c'],['vis.mq','نوار مهارت‌ها','c'],['vis.services','خدمات','c'],['vis.projects','پروژه‌ها','c'],['vis.skills','مهارت‌ها','c'],['vis.process','روند کار','c'],['vis.learn','آموزش','c'],['vis.reviews','نظرات','c'],['vis.music','موزیک','c'],['vis.faq','سوالات متداول','c'],['vis.contact','تماس','c']]],
['پروژه‌ها','P'],
['محتوا',[['L.stats','آمار (عدد | عنوان)','a'],['L.services','خدمات (آیکن | عنوان | توضیح)','a'],['L.skills','مهارت‌ها (نام | درصد)','a'],['L.steps','روند کار (عنوان | توضیح)','a'],['L.reviews','نظرات (متن | نویسنده)','a'],['L.faqs','سوالات (سوال | جواب)','a'],['L.tracks','پلی‌لیست (نام | خواننده | لینک mp3 | لینک کاور)','a']]],
['جزوه',[['jme','نام راوی داستان (دانشجو)','t'],['jfr','نام استاد/دوست','t'],['jfs','اندازه‌ی متن جزوه','r',.8,1.4,.05]]],
['امنیت',null]];
function fld(f){const [k,l,t,a,b,c]=f,v=gv(k);
if(t=='t')return `<label>${l}<input data-k="${k}" value="${escA(v)}"></label>`;
if(t=='a')return `<label>${l}<textarea data-k="${k}" rows="6">${esc(v)}</textarea></label>`;
if(t=='c')return `<label class="ck"><input type="checkbox" data-k="${k}" ${v?'checked':''}> ${l}</label>`;
if(t=='col')return `<label>${l}<input type="color" data-k="${k}" value="${v||colors()[k=='ac'?0:1]}"></label>`;
if(t=='r')return `<label>${l} <b>${v}</b><input type="range" data-k="${k}" min="${a}" max="${b}" step="${c}" value="${v}"></label>`;
return `<label>${l}</label><div class="sw">${BG.map(x=>`<i data-bg="${x}" style="background:${x}" class="${x==S.bg?'on':''}"></i>`).join('')}</div>`}
function buildP(){const T=TABS[ptab];
H('ap',`<h3>⚙️ پنل مدیریت <button class="x" data-a="close">✕</button></h3><small style="color:var(--mut)">تغییرات فوراً اعمال و فقط در همین مرورگر ذخیره می‌شود.</small><div class="tb">${TABS.map((t,i)=>`<button data-t="${i}" class="${i==ptab?'on':''}">${t[0]}</button>`).join('')}</div>`+(T[1]=='P'?projEd():T[1]?T[1].map(fld).join(''):`<label>نام کاربری جدید<input id="nu"></label><label>رمز جدید (حداقل ۴ کاراکتر)<input id="np" type="password"></label><button class="btn p" data-a="pw">تغییر ورود</button><div id="pm"></div><hr><button class="btn" data-a="exp">📋 کپی تنظیمات (JSON)</button><label>وارد کردن تنظیمات<textarea id="im" rows="4"></textarea></label><button class="btn" data-a="imp">وارد کردن</button> <button class="btn" data-a="rst">ریست کامل</button> <button class="btn" data-a="out">خروج</button>`))}
function openPanel(){buildP();$('ap').classList.add('o')}
function closePanel(){$('ap').classList.remove('o')}
function openAdmin(){if(authed)openPanel();else{$('am').classList.add('o');$('au').focus()}}
$('ac2').onclick=()=>$('am').classList.remove('o');
$('af2').onsubmit=async e=>{e.preventDefault();if(Date.now()<lockT){$('ae').textContent='چند ثانیه صبر کنید';return}
if(!(window.crypto&&crypto.subtle)){$('ae').textContent='مرورگر پشتیبانی نمی‌کند';return}
const h=await sha($('au').value.trim()+':'+$('ap2').value);
if(h==S.h){authed=true;fails=0;try{sessionStorage.setItem('abz_a','1')}catch(x){}$('am').classList.remove('o');$('ap2').value='';$('ae').textContent='';openPanel()}
else{if(++fails>=5){lockT=Date.now()+30000;fails=0}$('ae').textContent='نام کاربری یا رمز اشتباه است'}};
$('ap').addEventListener('input',e=>{const t=e.target;if(t.dataset.pi!=null){const i=+t.dataset.pi,f=t.dataset.pf;if(f=='img'||f=='file')return;let v=t.value;if(f=='3')v=v.split(',').map(x=>x.trim()).filter(Boolean);if(f=='4')v=v.trim()||'#';D.projects[i][+f]=v;clearTimeout(pt);pt=setTimeout(()=>{renderAll();save()},200);return}const k=t.dataset.k;if(!k)return;const v=t.type=='checkbox'?+t.checked:t.type=='range'?+t.value:t.value;setv(k,v);if(k.startsWith('L.'))S.M[k.slice(2)]=1;if(t.type=='range'){const b=t.parentNode.querySelector('b');if(b)b.textContent=v}clearTimeout(pt);pt=setTimeout(()=>{applyS();save()},150)});
$('ap').addEventListener('click',async e=>{const t=e.target;
if(t.dataset.t!=null){ptab=+t.dataset.t;buildP();return}
if(t.dataset.bg){S.bg=t.dataset.bg;applyS();save();buildP();return}
const a=t.dataset.a;if(!a)return;
if(a=='pfx'){const i=+t.dataset.i,j=+t.dataset.j,f=(D.projects[i][6]||[])[j];if(f){FDB.del(f.id);D.projects[i][6].splice(j,1);renderAll();save();buildP()}return}
if(['pu','pd','px','pa'].includes(a)){const i=+t.dataset.i,Pj=D.projects;if(a=='pa')Pj.push(['پروژه جدید','وب‌سایت','توضیح کوتاه پروژه',[],'#','']);if(a=='px'&&confirm('این پروژه حذف شود؟')){(Pj[i][6]||[]).forEach(f=>FDB.del(f.id));Pj.splice(i,1)}if(a=='pu'&&i>0)Pj.splice(i-1,0,Pj.splice(i,1)[0]);if(a=='pd'&&i<Pj.length-1)Pj.splice(i+1,0,Pj.splice(i,1)[0]);renderAll();save();buildP();return}
if(a=='close')closePanel();
if(a=='out'){authed=false;try{sessionStorage.removeItem('abz_a')}catch(x){}closePanel()}
if(a=='pw'){const u=$('nu').value.trim(),p=$('np').value;if(!u||p.length<4){$('pm').textContent='نام کاربری و رمز (حداقل ۴ کاراکتر) را وارد کنید';return}S.h=await sha(u+':'+p);save();$('pm').textContent='✓ تغییر کرد'}
if(a=='exp'){const o=Object.assign({},S);delete o.h;const j=JSON.stringify(o);try{await navigator.clipboard.writeText(j);t.textContent='✓ کپی شد'}catch(x){$('im').value=j}}
if(a=='imp'){try{const o=JSON.parse($('im').value);delete o.h;Object.assign(S,o);if(Array.isArray(S.P)){D.projects.splice(0,D.projects.length,...S.P);S.P=D.projects}applyS();save();buildP()}catch(x){alert('JSON نامعتبر است')}}
if(a=='rst'&&confirm('همه‌ی تنظیمات پاک شود؟')){try{localStorage.removeItem('abz_cfg')}catch(x){}try{indexedDB.deleteDatabase('abz_files')}catch(x){}location.reload()}});
function shrink(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}
function projEd(){return `<small style="color:var(--mut)">برای هر پروژه عنوان، توضیح، لینک و عکس بگذار. عکس را از گالری انتخاب کن؛ خودکار کوچک می‌شود.</small>`+D.projects.map((p,i)=>`<div class="pe"><div class="pea"><b>پروژه ${i+1}</b><span><button data-a="pu" data-i="${i}">↑</button><button data-a="pd" data-i="${i}">↓</button><button data-a="px" data-i="${i}">🗑</button></span></div><div class="pim" style="${p[5]?`background-image:url('${p[5]}')`:''}">${p[5]?'':'بدون عکس'}</div><input type="file" accept="image/*" data-pi="${i}" data-pf="img"><div class="pfh">📎 فایل‌های پروژه (zip، pdf، کد، عکس، ... تا ۱۰۰ مگابایت؛ چند فایل را می‌شود با هم انتخاب کرد)</div><input type="file" multiple data-pi="${i}" data-pf="file">${(p[6]||[]).map((f,j)=>`<div class="pf"><span>${esc(f.name)} · ${fsz(f.size)}</span><button data-a="pfx" data-i="${i}" data-j="${j}">🗑</button></div>`).join('')}<input data-pi="${i}" data-pf="0" placeholder="عنوان پروژه" value="${escA(p[0])}"><input data-pi="${i}" data-pf="1" placeholder="دسته (مثلاً فروشگاه)" value="${escA(p[1])}"><textarea data-pi="${i}" data-pf="2" rows="2" placeholder="توضیح کوتاه">${esc(p[2])}</textarea><input data-pi="${i}" data-pf="3" placeholder="تگ‌ها با کاما: React, Node" value="${escA(p[3].join(', '))}"><input data-pi="${i}" data-pf="4" placeholder="🔗 لینک پروژه (https://...)" value="${escA(p[4]=='#'?'':p[4])}"></div>`).join('')+`<button class="btn p" data-a="pa">+ افزودن پروژه</button>`}
$('ap').addEventListener('change',async e=>{const t=e.target;if(!t.files||!t.files[0]||t.dataset.pi==null)return;const i=+t.dataset.pi;
if(t.dataset.pf=='img'){shrink(t.files[0],u=>{D.projects[i][5]=u;renderAll();save();buildP()});return}
if(t.dataset.pf=='file'){const P=D.projects[i],bad=[];P[6]=P[6]||[];try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(x){}
for(const f of [...t.files]){if(f.size>MAXF){bad.push(f.name);continue}const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
try{await FDB.put(id,f);P[6].push({id,name:f.name,size:f.size,type:f.type||''})}catch(x){bad.push(f.name)}}
t.value='';renderAll();save();buildP();if(bad.length)alert('این فایل‌ها ذخیره نشدند (بیش از ۱۰۰ مگابایت یا حافظه‌ی مرورگر پر است):\n'+bad.join('\n'))}});
let lc=0,lt;$('lg').addEventListener('click',()=>{lc++;clearTimeout(lt);lt=setTimeout(()=>lc=0,700);if(lc>=3){lc=0;openAdmin()}});
addEventListener('keydown',e=>{if(e.key=='Escape'){closeO();closePanel();$('am').classList.remove('o')}if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()=='a'){e.preventDefault();openAdmin()}});
addEventListener('hashchange',()=>{if(location.hash=='#admin')openAdmin()});
$('mb').onclick=()=>$('nl').classList.toggle('o');$('nl').onclick=()=>$('nl').classList.remove('o');
$('cvb').onclick=e=>{e.preventDefault();if(S.cv)window.open(S.cv,'_blank','noopener');else alert('لینک رزومه هنوز تنظیم نشده')};
$('fm').onsubmit=e=>{e.preventDefault();const b=`نام: ${$('fn').value}\nایمیل: ${$('fe').value}\nنوع پروژه: ${$('ft').value}\n${$('fb').value}\n\n${$('fx').value}`;location.href=`mailto:${S.email}?subject=${encodeURIComponent('درخواست پروژه - '+$('fn').value)}&body=${encodeURIComponent(b)}`};
// typing
let roles=["Web Developer","Front-End Engineer","UI Animator","Problem Solver"];let ri=0,ci=0,del=false;
(function ty(){const w=roles[ri];$('ty').textContent=w.slice(0,ci);ci+=del?-1:1;let s=del?40:90;if(!del&&ci>w.length){del=true;s=1400}else if(del&&ci<0){del=false;ri=(ri+1)%roles.length;ci=0;s=300}setTimeout(ty,s)})();
let code=`const dev = {\n  name: "ABOLFAZL",\n  role: "Web Developer",\n  skills: ["JS","React"],\n  coffee: Infinity\n};\n\nfunction build(idea){\n  return idea.design()\n    .code().ship();\n}\n\nbuild("something great");`;
let k=0;(function tc(){$('cd').textContent=code.slice(0,k)+'▌';k++;if(k>code.length+12)k=0;setTimeout(tc,k>code.length?120:55)})();
document.querySelectorAll('#keys rect').forEach((r,i)=>r.animate([{opacity:.2},{opacity:1},{opacity:.2}],{duration:600+i*130,iterations:Infinity}));
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('on');t.querySelectorAll('[data-n]').forEach(c=>{const n=+c.dataset.n;let v=0;const iv=setInterval(()=>{v+=Math.ceil(n/40);if(v>=n){v=n;clearInterval(iv)}c.textContent=v+'+'},35)});t.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(t)}),{threshold:.12});
document.querySelectorAll('.rev').forEach(e=>io.observe(e));
// scroll
addEventListener('scroll',()=>{const h=document.documentElement;$('sp').style.transform=`scaleX(${scrollY/(h.scrollHeight-innerHeight)||0})`;$('up').classList.toggle('on',scrollY>600)});
$('up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
// glow + particles
addEventListener('pointermove',e=>{$('glow').style.left=e.clientX+'px';$('glow').style.top=e.clientY+'px'});
const cv=$('bg'),cx=cv.getContext('2d');let P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:55},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.6+.3,v:Math.random()*.4+.1}))}rs();addEventListener('resize',rs);
(function dr(){cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--ac');cx.globalAlpha=.4;P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=cv.height;p.x=Math.random()*cv.width}cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});requestAnimationFrame(dr)})();
// player
const au=new Audio();au.volume=.8;let cur=0,shuf=false;
const gr=i=>`linear-gradient(${i*60}deg,var(--ac),var(--ac2) 60%,#2a1216)`;
const bo=(t,i)=>t.c?`url("${t.c}") center/cover,${gr(i)}`:gr(i);
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function render(){H('ls',tracks.map((t,i)=>`<div class="tr ${i==cur?'act':''}" data-i="${i}"><div class="im" style="background:${bo(t,i)}"></div><div><b>${t.t}</b><span>${t.a}</span></div><div class="n">${i==cur&&!au.paused?'♪ playing':String(i+1).padStart(2,'0')}</div></div>`).join(''));document.querySelectorAll('.tr').forEach(r=>r.onclick=()=>load(+r.dataset.i,true))}
function load(i,p){cur=i;const t=tracks[i];au.src=t.s;$('tt').textContent=t.t;$('ar').textContent=t.a;$('cv').style.background=bo(t,i);if(p)au.play().catch(()=>{});render()}
const nxt=()=>load(shuf?Math.floor(Math.random()*tracks.length):(cur+1)%tracks.length,true);
$('pp').onclick=()=>au.paused?au.play().catch(()=>{}):au.pause();
$('nx').onclick=nxt;$('pv').onclick=()=>load((cur-1+tracks.length)%tracks.length,true);
$('sh').onclick=e=>{shuf=!shuf;e.currentTarget.classList.toggle('on',shuf)};$('rp').onclick=e=>{au.loop=!au.loop;e.currentTarget.classList.toggle('on',au.loop)};
$('vl').oninput=e=>au.volume=e.target.value;
au.onplay=au.onpause=()=>{const p=!au.paused;$('pp').textContent=p?'❚❚':'▶';$('cv').classList.toggle('go',p);render()};
au.ontimeupdate=()=>{$('pg2').style.width=(au.currentTime/au.duration*100||0)+'%';$('cu').textContent=fmt(au.currentTime);$('du').textContent=fmt(au.duration)};
au.onended=nxt;
$('br').onclick=e=>{const r=$('br').getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration};
$('ab').onclick=()=>{const s=$('al').value.trim();if(!s)return;const f=$('af').files[0],push=c=>{tracks.push({t:$('at').value||'Untitled',a:$('aa').value||'Unknown',s,c});['at','aa','al','ac','af'].forEach(i=>$(i).value='');render()};if(f){const r=new FileReader();r.onload=()=>push(r.result);r.readAsDataURL(f)}else push($('ac').value.trim())};
load(0,false);
if(!S.pre)$('pre').style.display='none';
applyS();
if(location.hash=='#admin')openAdmin();
