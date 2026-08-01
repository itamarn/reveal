import {AppRepository} from '../repositories/AppRepository.js';
import {bmi,waistToHeight} from '../services/MetricsCalculator.js';
import {completeActivity} from '../services/GamificationEngine.js';
export class RevealViewModel{
 constructor(onChange,repo=new AppRepository()){this.onChange=onChange;this.repo=repo;this.state=null;this.week=1;this.tab='today'}
 async init(){this.state=await this.repo.load();this.emit()}
 emit(){this.onChange(this)}
 async commit(){await this.repo.save(this.state);this.emit()}
 get currentWeight(){return this.state.metrics.filter(m=>m.key==='weight').at(-1)?.value??0}
 get currentWaist(){return this.state.metrics.filter(m=>m.key==='waist').at(-1)?.value??0}
 get derived(){return{bmi:bmi(this.currentWeight,this.state.profile.heightCm),waistToHeight:waistToHeight(this.currentWaist,this.state.profile.heightCm)}}
 async finishOnboarding(name){this.state.profile={...this.state.profile,displayName:name||'חבר',onboardingComplete:true};await this.commit()}
 async setTab(tab){this.tab=tab;this.emit()}
 async setWeek(week){this.week=Math.max(1,Math.min(12,week));this.emit()}
 async toggleActivity(id){const week=this.state.program.find(w=>w.week===this.week);const item=week.items.find(i=>i.id===id);if(!item)return;const was=item.completed;item.completed=!item.completed;if(!was)this.state.game=completeActivity(this.state.game);await this.commit()}
 async addMetric(key,value,unit){if(!Number.isFinite(value))return;this.state.metrics.push({id:crypto.randomUUID(),key,value,unit,date:new Date().toISOString().slice(0,10)});await this.commit()}
 async restore(state){this.state=state;await this.commit()}
 async reset(){await this.repo.reset();location.reload()}
}
