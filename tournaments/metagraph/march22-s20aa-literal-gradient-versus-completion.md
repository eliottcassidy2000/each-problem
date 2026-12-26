# S20aa: the H-ordered completion is not the flip gradient

The [archived S20aa program](https://github.com/eliottcassidy2000/math/commit/05978ad5160d9c2d9057e886f0b548b58de27a7e) first builds the 30-edge literal flip graph on twelve order-five tournament classes, then fills all 36 missing comparisons by Hamilton count. Its completed tournament is transitive for a simple reason: orienting any pairs by a shared scalar and breaking ties consistently by a total order gives a total order. The completed H=1 and absence of all cycles convey no flip adjacency.

Retain exactly the literal edges and orient only strict increases. Then the DAG's longest path uses seven of the twelve classes, and there are exactly sixteen such paths. It must visit heights 1,3,5,9,11,13,15 in order, since those are all distinct possible heights. The witness in minimum lexicographic mask encoding is 0,2,4,8,12,41,40. The sole equal-height edge connects masks 8 and 10 at H=9; it is not used in the strict DAG. This exact finite result keeps accessibility separate from a score ranking, the same reason that a shared downstream vertex in the Collatz chart does not reveal the location of a path's first crossing. In Gilbreath, the corresponding test is to retain the named comparison and its allowed predecessor set rather than completing unknown relations by height. No prime-specific inequality follows.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);function p(V){if(!V.length)return [[]];return V.flatMap(x=>p(V.filter(y=>y!==x)).map(q=>[x,...q]))}const P=p([0,1,2,3,4]), W=Array.from({length:5},()=>Array(5));E.forEach(([i,j],k)=>{W[i][j]=k;W[j][i]=~k});function arc(m,i,j){let k=W[i][j];return k>=0?(m>>k)&1:1-((m>>~k)&1)}
let C=[],M=new Map,I=[];for(let z=0;z<1024;z++){let c=1024;for(const q of P){let zz=0;for(let k=0;k<10;k++)if(arc(z,q[E[k][0]],q[E[k][1]]))zz|=1<<k;c=Math.min(c,zz)}
if(!M.has(c)){M.set(c,C.length);C.push({c,h:P.filter(q=>q.slice(1).every((i,j)=>arc(z,q[j],i))).length,size:0})};I[z]=M.get(c);C[I[z]].size++}
let A=C.map(()=>new Set());for(let z=0;z<1024;z++)for(let k=0;k<10;k++){let i=I[z],j=I[z^1<<k];if(i!==j)A[i].add(j)}
let by=C.map((_,i)=>i).sort((i,j)=>C[i].h-C[j].h),d=C.map(()=>1),w=C.map(()=>1),a=C.map((_,i)=>[i]);for(let i of by)for(let j of A[i])if(C[i].h<C[j].h){if(d[j]<d[i]+1){d[j]=d[i]+1;w[j]=w[i];a[j]=[...a[i],j]}else if(d[j]===d[i]+1)w[j]+=w[i]}
let n=C.length;let ties=C.flatMap((x,i)=>[...A[i]].filter(j=>i<j&&x.h===C[j].h).map(j=>[x.c,C[j].c,x.h]));const last=d.indexOf(Math.max(...d));text({C,edges:A.reduce((s,t)=>s+t.size,0)/2,ties,longest:d[last],paths:w.reduce((s,v,i)=>s+(d[i]===d[last]?v:0),0),witness:a[last].map(i=>C[i].c)});
```
