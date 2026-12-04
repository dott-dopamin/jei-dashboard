/* V115 | Stable calendar week lanes. Each multi-day event keeps its row through the week. */
(function(){
  'use strict';
  function planMonth(year,month,manualByDate,holidays,leaveForDay){
    const pad=n=>String(n).padStart(2,'0');
    const dateKey=d=>year+'-'+pad(month+1)+'-'+pad(d);
    const last=new Date(year,month+1,0).getDate();
    const firstWeekday=new Date(year,month,1).getDay();
    const weeks=[];
    let week=Array(firstWeekday).fill(null);
    for(let day=1;day<=last;day++){
      week.push(dateKey(day));
      if(week.length===7){weeks.push(week);week=[];}
    }
    if(week.length)weeks.push([...week,...Array(7-week.length).fill(null)]);
    const out=Object.create(null);
    for(const days of weeks){
      const keys=days.filter(Boolean);
      const min=keys[0],max=keys[keys.length-1];
      const unique=new Map();
      for(const key of keys){
        const auto=holidays?.[key]?[{id:'auto-'+key,text:holidays[key],start:key,end:key,holiday:true,auto:true}]:[];
        const leave=typeof leaveForDay==='function'?(leaveForDay(key)||[]):[];
        const manual=manualByDate?.[key]||[];
        for(const item of [...auto,...leave,...manual]){
          const isSingle=item.auto||item.leave||!item.id;
          const uniqueId=(item.auto?'holiday:':item.leave?'leave:':'event:')+String(item.id||item.text)+(isSingle?':'+key:'');
          if(unique.has(uniqueId))continue;
          const from=item.start||key,to=item.end||key;
          if(to<min||from>max)continue;
          unique.set(uniqueId,{item,uniqueId,from:from<min?min:from,to:to>max?max:to,originalStart:from,originalEnd:to});
        }
      }
      // Earlier events are seated first. Among same-day events, longer spans are
      // placed first; the final text/id tie breaker prevents fetch order affecting lanes.
      const items=[...unique.values()].sort((a,b)=>
        a.from.localeCompare(b.from)
        || b.to.localeCompare(a.to)
        || String(a.item.text).localeCompare(String(b.item.text),'ko')
        || a.uniqueId.localeCompare(b.uniqueId)
      );
      const lanes=[];
      for(const rec of items){
        let lane=0;
        while(lanes[lane]&&lanes[lane].some(x=>!(rec.to<x.from||rec.from>x.to)))lane++;
        if(!lanes[lane])lanes[lane]=[];
        lanes[lane].push(rec);
        for(const key of keys){
          if(key>=rec.from&&key<=rec.to)(out[key]??=[]).push({lane,item:rec.item});
        }
      }
      for(const key of keys){
        out[key]=(out[key]||[]).sort((a,b)=>a.lane-b.lane);
      }
    }
    return out;
  }
  window.JeiCalendarLanes={planMonth};
})();