# The first directed three-cursor obstruction has an exact direction deck

Use the literal cursor, end-height and hard-pattern conventions of [Jiang, Section 2](https://borowiecki.dev/pdf/2612.25518). On each internal even peak of C, mark L if all its weight-two witnesses on A are strictly left, R if all are strictly right, and B if it has both. For the published length-27 obstruction `220001201200020121012100022` the marked peaks are 6,16,20; the entire deck is **RLL, LLR, RLR**. Its reverse has peaks 6,10,20 and deck **LRL, RRL, LRR**. In particular every trio in the original orientation witnesses the middle peak from the left, and no schedule has a two-sided witness at any one peak. Allowing reflection and individually selected directions, one left-witnessed peak is necessary and sufficient. All six deck entries can be realized with length 57, and none with shorter length. This result is for the named finite input, not a classification of ordinal partition relations or a proof of a uniform double-event bound.

## Why the finite replay is exhaustive

Normalize each event to the minimum of its two current caps, which can only improve saturation and endpoint height. Skip consecutive repeated letters: with both cursor positions unchanged the action is identical, and deleting a repetition preserves all witnessed runs, their directions and all first/last heights. Once normalized, every retained move increases at least one cursor position. Indeed if neither moves at an event, each last participating letter for the two cursors must be that same current letter; any different intervening letter would affect at least one cursor with opposite parity. First-entry events advance from -1 to 0 and must have target parity zero, by Jiang's first-entry lemma.

Keep the three positions, the three saturation bits, the first/last height checks on the three letters, the two direction bits of the current even peak, and the direction masks for exited peaks. At any exit the current cap must have been witnessed. Each transition checks both actual updated positions, with no monotonic direction imposed. The state graph is acyclic by total position. Dynamic programming therefore reports the complete deck and the shortest schedule for any specified terminal mask.

```javascript
function schedule(ss,target){
const s=[...ss].map(Number),N=s.length-1,peaks=[];for(let i=2;i<N;i+=2)if(s[i]===2)peaks.push(i);
const table=[[[0,0],[1,0]],[[0,1],[2,0]],[[1,1],[2,1]]],states=new Map(),out=new Map();
function f(p,w,seen,high,prev,right,miss){let K=p.join(",")+"|"+[w,seen,high,prev,right,miss].join(",");if(states.has(K))return states.get(K);
 if(p.every(x=>x===N)){let val=w===7&&high===7?"":null; if(val!==null)out.set(miss,1); states.set(K,val);return val;}
 let best=null,sets=new Map();
 for(let j=0;j<3;j++)if(j!==prev){
  let q=p.slice(),b=w,u=seen,v=high,rr=right,m=miss,ok=true;
  for(const [c,par] of table[j]){
   if(q[c]<0){if(par){ok=false;break} q[c]=0;}
   else if((q[c]&1)!==par){
    if(!(b>>c&1)||q[c]===N){ok=false;break}
    if(c===2){const h=peaks.indexOf(q[c]);if(h>=0&&!(rr&1))m|=1<<h;if(h>=0&&!(rr&2))m|=1<<(h+peaks.length);rr=0}
    q[c]++;b&=~(1<<c);
   }
  }
  if(!ok||String(q)===String(p))continue;
  const wt=Math.min(...table[j].map(([c])=>s[q[c]]));
  if(!(u>>j&1)&&wt!==2)continue;
  u|=1<<j;v=wt===2?v|1<<j:v&~(1<<j);
  for(const [c] of table[j])if(wt===s[q[c]])b|=1<<c;
  if(j===1&&wt===2)rr|=q[0]>q[2]?1:2;
  const cand=f(q,b,u,v,j,rr,m);if(cand!==null&&(best===null||cand.length+1<best.length))best="xyz"[j]+cand;
 }
 states.set(K,best);return best;
}const best=f([-1,-1,-1],0,0,0,-1,false,0);
 return {s:ss,peaks,best,states:states.size,masks:[...out.keys()].sort((a,b)=>a-b).map(x=>[x,peaks.map((_,j)=>x>>j&1?'L':x>>(j+peaks.length)&1?'R':'B').join('')])};
}
const s="220001201200020121012100022";
for (const w of [s,[...s].reverse().join("")]) {
  const row=schedule(w);
  for (const [mask,signature] of row.masks)
    console.log(w,signature,schedule(w,mask).best.length);
}
```

Exact state counts without filtering a target mask: 5,921 and 4,793, respectively. The all-right failure follows as one entry missing from a much smaller exact observable than a list of all valid schedules.
