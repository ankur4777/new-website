export const MONTHS = 6;
export const START_CASH = 10000;
export const STEP = 500;
export const channels = [
  { name:"Google Ads", logo:"Google Ads", icon:"G", detail:"High-intent search", color:"#4285f4", rate:13, conversion:.27 },
  { name:"Meta Ads", logo:"Meta", icon:"∞", detail:"Paid social campaigns", color:"#0866ff", rate:18, conversion:.19 },
  { name:"Instagram", logo:"Instagram", icon:"◎", detail:"Reels & community", color:"#e4405f", rate:17, conversion:.13 },
  { name:"SEO", logo:"", icon:"⌕", detail:"Compounding discovery", color:"#68a74f", rate:9, conversion:.24 },
  { name:"Email", logo:"", icon:"✉", detail:"Repeat customers", color:"#a98bea", rate:11, conversion:.24 },
  { name:"YouTube", logo:"YouTube", icon:"▶", detail:"Video awareness", color:"#ff0033", rate:22, conversion:.09 },
] as const;
export const industries = [
  {name:"Coffee shop", brand:"Daily Grind", icon:"☕", color:"#f2b880", value:1200, margin:.60, target:45000, fit:[1.05,1.1,1.4,1.1,.9,.8]},
  {name:"Fashion store", brand:"Urban Thread", icon:"✦", color:"#edaccd", value:1800, margin:.50, target:50000, fit:[.95,1.25,1.4,.9,1.05,1.1]},
  {name:"Travel agency", brand:"Awaybound", icon:"✈", color:"#9bd5ed", value:3000, margin:.34, target:45000, fit:[1.4,1.1,.95,1.3,.8,1.1]},
  {name:"Online store", brand:"Market Lab", icon:"▣", color:"#c8df81", value:1600, margin:.55, target:50000, fit:[1.3,1.25,1,1,1.25,.9]},
] as const;
export const events = [
  {title:"Fresh start", desc:"All channels perform normally this month.", effects:[1,1,1,1,1,1]},
  {title:"Reels are trending", desc:"Instagram generates 65% more leads this month.", effects:[1,1,1.65,1,1,1]},
  {title:"Search demand rises", desc:"Google Ads and SEO receive a 40% lift.", effects:[1.4,1,1,1.4,1,1]},
  {title:"Festival shopping", desc:"Meta and email leads increase by 45%.", effects:[1,1.45,1,1,1.45,1]},
  {title:"Ad auction heats up", desc:"Paid Google and Meta campaigns deliver 30% fewer leads.", effects:[.7,.7,1,1,1,1]},
  {title:"Video goes viral", desc:"YouTube leads increase by 70%.", effects:[1,1,1,1,1,1.7]},
  {title:"Inbox engagement", desc:"Email leads increase by 60%.", effects:[1,1,1,1,1.6,1]},
] as const;
export const upgrades = [
  {name:"Creative studio", icon:"✧", cost:2000, detail:"Social & video leads +25%"},
  {name:"Landing page", icon:"▣", cost:2500, detail:"All conversion rates +25%"},
  {name:"CRM automation", icon:"↻", cost:1500, detail:"Email leads +40%"},
] as const;
export type Result = {month:number; spend:number; leads:number; sales:number; revenue:number; profit:number; roas:number; byChannel:number[]; event:number};
export type Run = {industry:number; month:number; cash:number; revenue:number; profit:number; leads:number; sales:number; spent:number; seo:number; subscribers:number; upgrades:boolean[]; event:number; history:Result[]};
export function freshRun(industry=0):Run {
  return {industry,month:1,cash:START_CASH,revenue:0,profit:0,leads:0,sales:0,spent:0,seo:0,subscribers:0,upgrades:[false,false,false],event:0,history:[]};
}
export function budgetLimit(run:Run) { return Math.floor(Math.min(run.cash,20000)/STEP)*STEP; }
export function buyUpgrade(run:Run,index:number):Run {
  const upgrade=upgrades[index];
  if(run.month>MONTHS||!upgrade||run.upgrades[index]||run.cash<upgrade.cost)return run;
  return {...run,cash:run.cash-upgrade.cost,profit:run.profit-upgrade.cost,upgrades:run.upgrades.map((v,i)=>i===index?true:v)};
}
export function launch(run:Run, allocation:number[], nextEvent:number):Run {
  if(run.month>MONTHS||allocation.length!==channels.length||allocation.some(n=>!Number.isFinite(n)||n<0||n%STEP!==0))return run;
  const spend=allocation.reduce((a,b)=>a+b,0);
  if(spend>budgetLimit(run))return run;
  const business=industries[run.industry];
  const market=events[run.event]??events[0];
  const byChannel=channels.map((channel,i)=>{
    const units=allocation[i]/1000;
    // Large allocations have diminishing returns; SEO builds over successive months.
    let lead=channel.rate*Math.pow(units,.82)*business.fit[i]*market.effects[i];
    if(i===3)lead+=run.seo*2.2;
    if(i===4&&units>0)lead+=Math.min(12,run.subscribers*.045)*Math.min(1,units);
    if(run.upgrades[0]&&[1,2,5].includes(i))lead*=1.25;
    if(run.upgrades[2]&&i===4)lead*=1.4;
    return Math.max(0,Math.round(lead));
  });
  const leads=byChannel.reduce((a,b)=>a+b,0);
  const sales=byChannel.reduce((n,lead,i)=>n+Math.round(lead*channels[i].conversion*(run.upgrades[1]?1.25:1)),0);
  const revenue=sales*business.value;
  const contribution=Math.round(revenue*business.margin);
  const profit=contribution-spend;
  const result:Result={month:run.month,spend,leads,sales,revenue,profit,roas:spend?revenue/spend:0,byChannel,event:run.event};
  return {...run,month:run.month+1,cash:run.cash+profit,revenue:run.revenue+revenue,profit:run.profit+profit,leads:run.leads+leads,sales:run.sales+sales,spent:run.spent+spend,seo:run.seo+allocation[3]/1000,subscribers:run.subscribers+Math.round(leads*.35),event:Number.isInteger(nextEvent)&&nextEvent>0&&nextEvent<events.length?nextEvent:1,history:[...run.history,result]};
}
