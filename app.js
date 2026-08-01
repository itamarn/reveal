import {RevealViewModel} from './view-models/RevealViewModel.js';
import {tabs} from './components/ui.js';
import {OnboardingView} from './views/OnboardingView.js';
import {TodayView} from './views/TodayView.js';
import {ProgressView} from './views/ProgressView.js';
import {ProgramView} from './views/ProgramView.js';
import {LabsView} from './views/LabsView.js';
import {MoreView} from './views/MoreView.js';
import {encryptJson,decryptJson} from './services/CryptoService.js';
const root=document.getElementById('app');
const vm=new RevealViewModel(render);
function mainView(){const view=vm.tab==='today'?TodayView(vm):vm.tab==='progress'?ProgressView(vm):vm.tab==='program'?ProgramView(vm):vm.tab==='labs'?LabsView(vm):MoreView(vm);return `<div class="app-shell"><div class="app-top"><span class="wordmark">Reveal</span></div>${view}${tabs(vm.tab)}</div>`}
function render(){if(!vm.state){root.innerHTML='<div class="splash"><div class="brand-mark">R</div></div>';return}root.innerHTML=vm.state.profile.onboardingComplete?mainView():OnboardingView();bind()}
function bind(){document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>vm.setTab(b.dataset.tab)));document.querySelectorAll('[data-activity]').forEach(b=>b.addEventListener('click',()=>vm.toggleActivity(b.dataset.activity)));document.getElementById('startBtn')?.addEventListener('click',()=>vm.finishOnboarding(document.getElementById('nameInput').value));document.getElementById('prevWeek')?.addEventListener('click',()=>vm.setWeek(vm.week-1));document.getElementById('nextWeek')?.addEventListener('click',()=>vm.setWeek(vm.week+1));document.getElementById('addWeight')?.addEventListener('click',async()=>{const v=Number(prompt('משקל חדש בק״ג'));if(v)await vm.addMetric('weight',v,'ק״ג')});document.getElementById('addWaist')?.addEventListener('click',async()=>{const v=Number(prompt('היקף טבור חדש בס״מ'));if(v)await vm.addMetric('waist',v,'ס״מ')});document.getElementById('backupBtn')?.addEventListener('click',backup);document.getElementById('restoreInput')?.addEventListener('change',restore);document.getElementById('resetBtn')?.addEventListener('click',()=>{if(confirm('למחוק את כל הנתונים המקומיים?'))vm.reset()})}
async function backup(){const password=prompt('בחר סיסמה לגיבוי');if(!password)return;const text=await encryptJson(vm.state,password);const blob=new Blob([text],{type:'application/reveal-backup'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`reveal-backup-${new Date().toISOString().slice(0,10)}.reveal`;a.click();URL.revokeObjectURL(a.href)}
async function restore(e){const file=e.target.files?.[0];if(!file)return;const password=prompt('סיסמת הגיבוי');if(!password)return;try{const restored=await decryptJson(await file.text(),password);if(confirm('להחליף את כל הנתונים המקומיים בנתוני הגיבוי?'))await vm.restore(restored)}catch{alert('לא הצלחתי לפתוח את הגיבוי. בדוק סיסמה וקובץ.') }e.target.value=''}
vm.init();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
