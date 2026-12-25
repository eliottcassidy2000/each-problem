# The two ten-square Langton ant spirals: complete silent sets and transcript-preserving reverse pruning

25 Dec 2026. Source [two ten-square records, offroad-ant pinned 5bd8609](https://github.com/gtjmpaamgdgtpdj/langton-ant-97/blob/5bd8609806adae34366b9140258bb1c825d2e5fa/README.md#ten-black-squares) (author-supplied Lean proofs, not rerun here), and [independent fold certificate code](https://github.com/nasqret/langton/blob/672376725c81717ceeafe73b0a97ff0ca9df8ba4/tools/fold.py), [certificate 10](https://github.com/nasqret/langton/blob/672376725c81717ceeafe73b0a97ff0ca9df8ba4/data/certificates/10.json), [certificate 11](https://github.com/nasqret/langton/blob/672376725c81717ceeafe73b0a97ff0ca9df8ba4/data/certificates/11.json). Ten is an upper bound, not a minimum. Distinguish full ant state, turn transcript, and the standard 104-step highway. No Collatz convergence claim.

## 1. Team fixed-support results and exact splices

With coordinates east/north, ant at origin facing north, define
E={(-2,1),(0,6),(1,7),(2,0),(3,3),(3,9),(6,5),(7,1)};
A=(9,−2), B=(11,−3), C=(11,−2); D={(17,−2),(17,4),(22,−5)}.
The source tens are E+AB and E+BC. The source eleven is E+D. An independent team replay tested every one of the 16,384 subsets of E∪{A,B,C}∪D: precisely five spiral (two tens, E+ABC and E+D elevens, E+D+A twelve). All 14,913 subsets of size≤9 entered the standard highway. This is the team's previously performed fixed-support certificate count, not a new global small-board exclusion. Highway certificates require a 104-step cyclic shift of the blank-board word with diagonal drift (±2,±2), same heading, and equality of all board discrepancies on the union of forward read-square rays of this drift; finite board support makes the comparison finite. The two extra splices are independently checked below at their actual entry poses.

The two tens reach (-13,-21), south, at clocks 7146 and 7130. E+ABC reaches that pose at 7134. Their differences from first ten's entry board are respectively eight and three sites, with union ten. E+D and E+D+A reach (25,6), east, at 10785 and 10777, with three differing sites. The relative differences are checked by actual replay, not inferred from the initial seed differences. Each difference site is silent under the reference's certified future fold: no forward iterate, **including time zero**, meets the first double-lap read set. Thus each of the ten sites (or three for eleven) can be toggled independently, preserving the entire aligned future turn transcript. This is an exact infinite-splice argument using the fold induction; it is not merely matching a long prefix. The independent reference replay below checks each of 1,768 labels through two double laps and the actual fold discrepancy condition for each certificate.

## 2. New: the COMPLETE set of future-silent sites at the entry, including exterior tails

For the pinned fold certificates define f(x,y) coordinatewise: add4 below the fixed band [lo,hi), subtract4 at or above hi, otherwise fix. All coordinates eventually reach their band. Let R be the read set of Q0. Certified later read sets are exactly the iterated inverse images of R, so
    Silent = { z : f^j(z) not in R for all j≥0 }.
Choose the inclusive bounding rectangle of R and both fixed bands. It is forward invariant under f; every exterior point eventually enters it. Test every interior integer point by following f until its fixed point, rejecting if it meets R. No exterior site is read before reaching the rectangle. Consequently the entire exterior silent set consists precisely of the backward fold rays of interior silent sites with an immediate exterior preimage.

For certificate 10 the rectangle is [-27,24]×[-26,26], with exactly 1,280 silent sites within it. The four exterior rays start just beyond:
    (-27,-19)+j(-4,-4), (-25,-17)+j(-4,-4),
    (17,-24)+j(4,-4),  (19,-26)+j(4,-4),      j=1,2,...
For certificate 11 the rectangle is [-31,30]×[-30,30], with exactly 2,063 interior silent sites. The four exterior rays are
    (-31,-23)+j(-4,-4), (-29,-21)+j(-4,-4),
    (21,-28)+j(4,-4),  (23,-30)+j(4,-4),       j=1,2,...
These are **the entire silent sets**, not merely examples. The finite replay examines the at most nine immediate preimages of every interior silent point. Exactly four have an exterior preimage, all four exterior points have both coordinates outside their fixed bands; hence their own inverse images are singletons moving outward by the displayed vectors forever. The four disjoint rays are the only exterior components. The silent set is infinite but has zero planar density and linear large-box count, not an open planar region. This sharpens the ten-bit and three-bit selected cubes without claiming that arbitrary reverse changes can be tried by brute force.

## 3. Exact minimum preserving a whole aligned transcript, all backward times through 100,000

Trace backwards from each of the five literal entry boards. At backwards time t, the set of future-silent sites for that earlier state is exactly the entry silent set minus all sites touched during the t-step inverse trace. The forward walk from the earlier board first runs that trace in reverse order, then its reference spiral. Removing any subset of black sites not read in this entire future is invisible, and conversely preserving the **entire same turn transcript from this pose** forces every read site's initial colour: by the deterministic walk, the first read of any site sees its initial colour. Thus the minimal black population in this whole equivalence class is the actual population minus all still-unread black sites.

Tracking the removable set costs one first-touch test per inverse step, not exponential enumeration of the complete silent cube. Inverse move: step backwards along the current heading, flip that site's colour, undo the turn indicated by its restored colour. We exactly checked 100,000 inverse steps from each of the five entry boards. Results (initial removable black count at entry; minimum over the reverse window; attaining reverse time):
| reference | removable | minimum | reverse time |
|---|---:|---:|---:|
| E+AB |382|10|7146|
| E+BC |374|10|7130|
| E+ABC |379|11|7134|
| E+D |563|11|10785|
| E+D+A |564|12|10777|

Hence even the **entire** silent set, rather than the previously tested 10-bit cube, cannot improve these five aligned traces through this horizon by colour changes preserving the full forward transcript at the earlier pose. This is not a test of all earlier traces that can lead into one of those entries: different transient turn words can merge into the same aligned future, and that is the next meaningful search space. It also does not exclude nine-square seeds elsewhere.

## 4. Exact independent replay (JavaScript)

Supply the two JSON constants q and q11 from the pinned certificate files above. First replay the source fold proof premises; the discrepancy at lap one is tested after at least one fold, whereas arbitrary entry toggles must pass even the zeroth image.

```js
function checkReference(q,q11) {
const W="RRRLRLLLLRRRRLRLLLLRLRRRRLLLLRLR",D=[[0,1],[1,0],[0,-1],[-1,0]],base=[[-2,1],[0,6],[1,7],[2,0],[3,3],[3,9],[6,5],[7,1]],A=[9,-2],B=[11,-3],E=[[17,-2],[17,4],[22,-5]];
let key=(x,y)=>x+","+y;
function run(st,n,word=null,labels=null){let [x,y,h]=st.p,b=new Set(st.s),R=new Set(),M=new Map();for(let i=0;i<n;i++){let z=key(x,y),hit=b.has(z);R.add(z);if(word&&hit!==(word[i]==="L"))throw Error("wrong word");if(labels){let l=labels[i];if(!M.has(l))M.set(l,new Set());M.get(l).add(z)}if(hit)b.delete(z);else b.add(z);h=(h+(hit?3:1))%4;x+=D[h][0];y+=D[h][1]}return {s:b,p:[x,y,h],R,M}}
function start(b,n){return run({s:new Set(b.map(z=>z.join())),p:[0,0,0]},n)}
function wl(q,j){let word="",labels=[];for(let [i,s]of q.segments.entries()){for(let a=0;a<s.a+s.k*j;a++){word+=W;for(let k=0;k<32;k++)labels.push(i+"v"+k)}word+=s.word;for(let k=0;k<s.word.length;k++)labels.push(i+"w"+k)}return [word,labels]}
function check(st,q){let f=(v,[l,h])=>v<l?v+4:v>=h?v-4:v,fold=z=>{let [x,y]=z.split(",").map(Number);return key(f(x,q.band_x),f(y,q.band_y))},pre=R=>{let s=new Set();for(let z of R){let [x,y]=z.split(",").map(Number);for(let a of [-4,0,4])for(let b of [-4,0,4]){let v=key(x+a,y+b);if(fold(v)===z)s.add(v)}}return s},diff=(a,b)=>[...a].filter(z=>!b.has(z)).concat([...b].filter(z=>!a.has(z)));
let [w,l]=wl(q,0),one=run(st,w.length,w,l),[w1,l1]=wl(q,1),two=run(one,w1.length,w1,l1);
if(st.p[2]!==one.p[2]||one.p[2]!==two.p[2]||two.p.some((v,i)=>v-one.p[i]!==one.p[i]-st.p[i]))throw Error("pose");
if(one.M.size!==1768||two.M.size!==1768)throw Error("labels");
for(let [k,v]of one.M)if(diff(pre(v),two.M.get(k)).length)throw Error("preimage");
function silent(z){for(;;){if(one.R.has(z))return false;let v=fold(z);if(z===v)return true;z=v}}
for(let z of diff(one.s,pre(st.s)))if(!silent(fold(z)))throw Error("discrepancy");
if(![...q.segments[0].word].some((v,i)=>v!==W[i%32])||q.segments[0].k<1)throw Error("nonperiodic");
return [one.R.size,one.M.size,diff(one.s,pre(st.s)).length];}
return [check(start([...base,A,B],7146),q),check(start([...base,...E],10785),q11)];
}
```

The returned rows must be [1082,1768,289] and [1306,1768,371] (read sites, label count, discrepancy size). Next classify the complete silent sets:
```js
function silentStats(q,q11) {
const base=[[-2,1],[0,6],[1,7],[2,0],[3,3],[3,9],[6,5],[7,1]],A=[9,-2],B=[11,-3],C=[11,-2],D=[[17,-2],[17,4],[22,-5]],dir=[[0,1],[1,0],[0,-1],[-1,0]];
function walk(b,n){let s=new Set(b.map(x=>x.join())),x=0,y=0,h=0;for(let i=0;i<n;i++){let z=[x,y].join(),hit=s.has(z);if(hit)s.delete(z);else s.add(z);h=(h+(hit?3:1))%4;x+=dir[h][0];y+=dir[h][1]}return {s,p:[x,y,h]}}
function readset(st,c){let [x,y,h]=st.p,read=new Set(),W="RRRLRLLLLRRRRLRLLLLRLRRRRLLLLRLR",word=c.segments.map(z=>W.repeat(z.a)+z.word).join("");let s=new Set(st.s);for(let t of word){let z=[x,y].join(),hit=s.has(z);if(hit!==(t==="L"))throw Error("word");read.add(z);if(hit)s.delete(z);else s.add(z);h=(h+(hit?3:1))%4;x+=dir[h][0];y+=dir[h][1]}return read}
let stats=[];
for(let [st,c]of [[walk([...base,A,B],7146),q],[walk([...base,...D],10785),q11]]){
let R=readset(st,c),p=[...R].map(x=>x.split(",").map(Number)),minx=Math.min(c.band_x[0],...p.map(a=>a[0])),maxx=Math.max(c.band_x[1]-1,...p.map(a=>a[0])),miny=Math.min(c.band_y[0],...p.map(a=>a[1])),maxy=Math.max(c.band_y[1]-1,...p.map(a=>a[1]));let inside=(x,y)=>minx<=x&&x<=maxx&&miny<=y&&y<=maxy,f=(v,[l,h])=>v<l?v+4:v>=h?v-4:v;
let silent=[],boundary=[];
for(let x=minx;x<=maxx;x++)for(let y=miny;y<=maxy;y++){let z=x+","+y,w=z,ok=true;for(;;){if(R.has(w)){ok=false;break}let [a,b]=w.split(",").map(Number),nn=f(a,c.band_x)+","+f(b,c.band_y);if(nn===w)break;w=nn}if(ok){silent.push(z);for(let dx of [-4,0,4])for(let dy of [-4,0,4])if(!inside(x+dx,y+dy)&&f(x+dx,c.band_x)===x&&f(y+dy,c.band_y)===y)boundary.push([z,[x+dx,y+dy]]);}}
stats.push({box:[minx,maxx,miny,maxy],silent:silent.length,boundary:boundary.length,bexample:boundary.slice(0,10),silentSites:silent});
}return stats;
}
```
This returns rectangle, interior-silent list, and every exterior boundary predecessor. Both counts and boundary rows are as in §2. Each exterior predecessor is outside both bands and hence has a unique continuing inverse ray.

For the reverse pruning use stats=silentStats(q,q11):
```js
function inversePrune(stats) {
const base=[[-2,1],[0,6],[1,7],[2,0],[3,3],[3,9],[6,5],[7,1]],A=[9,-2],B=[11,-3],C=[11,-2],D=[[17,-2],[17,4],[22,-5]],dir=[[0,1],[1,0],[0,-1],[-1,0]];
function walk(b,n){let s=new Set(b.map(x=>x.join())),x=0,y=0,h=0;for(let i=0;i<n;i++){let z=[x,y].join(),hit=s.has(z);if(hit)s.delete(z);else s.add(z);h=(h+(hit?3:1))%4;x+=dir[h][0];y+=dir[h][1]}return {s,p:[x,y,h]}}
let out=[];
for(let [st,stat] of [[walk([...base,A,B],7146),stats[0]],[walk([...base,B,C],7130),stats[0]],[walk([...base,A,B,C],7134),stats[0]],[walk([...base,...D],10785),stats[1]],[walk([...base,...D,A],10777),stats[1]]]){
let S=new Set(stat.silentSites),[x,y,h]=st.p,b=st.s,touched=new Set(),isSilent=z=>{if(S.has(z))return true;let [x,y]=z.split(",").map(Number);for(let [a,p]of stat.bexample){let [u,v]=a.split(",").map(Number),dx=p[0]-u,dy=p[1]-v,k=(x-u)/dx;if(Number.isInteger(k)&&k>=1&&y-v===k*dy)return true;}return false};
let removable=[...b].filter(isSilent).length,initialRemovable=removable,min=b.size-removable,best=[0],bestBoard=null;
function getBest(){return [...b].filter(z=>touched.has(z)||!isSilent(z)).map(z=>{let [a,c]=z.split(",").map(Number);let xx=a-x,yy=c-y;for(let j=0;j<h;j++){[xx,yy]=[-yy,xx]}return [xx,yy]})}
for(let t=1;t<=100000;t++){x-=dir[h][0];y-=dir[h][1];let z=x+","+y,hit=b.has(z);if(!touched.has(z)){if(hit&&isSilent(z))removable--;touched.add(z)}if(hit)b.delete(z);else b.add(z);h=(h+(hit?3:1))%4;let n=b.size-removable;if(n<min){min=n;best=[t];bestBoard=getBest()}else if(n===min)best.push(t)}
out.push({initialRemovable,min,best:best.slice(0,50),bestBoard});}
return out;
}
```

Run additionally the direct five-splice equality/difference check:
```js
const E=[[-2,1],[0,6],[1,7],[2,0],[3,3],[3,9],[6,5],[7,1]],A=[9,-2],B=[11,-3],C=[11,-2],D=[[17,-2],[17,4],[22,-5]],dir=[[0,1],[1,0],[0,-1],[-1,0]];
function walk(b,n){let s=new Set(b.map(x=>x.join())),x=0,y=0,h=0;for(let i=0;i<n;i++){let z=x+","+y,hit=s.has(z);if(hit)s.delete(z);else s.add(z);h=(h+(hit?3:1))%4;x+=dir[h][0];y+=dir[h][1]}return {s,p:[x,y,h]}}
let states=[walk([...E,A,B],7146),walk([...E,B,C],7130),walk([...E,A,B,C],7134),walk([...E,...D],10785),walk([...E,...D,A],10777)];
function diff(a,b){return [...a.s].filter(x=>!b.s.has(x)).concat([...b.s].filter(x=>!a.s.has(x)))}
let cube=new Set([...diff(states[0],states[1]),...diff(states[0],states[2])]);
if(cube.size!==10||diff(states[3],states[4]).length!==3||states[0].p.join()!==states[1].p.join()||states[0].p.join()!==states[2].p.join()||states[3].p.join()!==states[4].p.join())throw Error("splice");
if([...cube].some(z=>!stats[0].silentSites.includes(z))||diff(states[3],states[4]).some(z=>!stats[1].silentSites.includes(z)))throw Error("silent");
```

## Collatz transfer (precise negative control)

Distinct ant boards can share the identical aligned infinite turn transcript because six or more independent invisible coordinates may survive forever. For shortcut Collatz, an aligned common parity word of length r determines the start modulo 2^r. Two positive integers with an identical infinite aligned parity word therefore coincide. A Collatz analogue must use distinct histories which merge, or a coarser observer (such as a modular-table projection), not assert a silent perturbation of an exact integer state. The successful ant inverse scan prunes physical unread coordinates; the obstacle in Collatz is variable-length renewal of distinct histories. This keeps the comparison with L9960's {110,101} actual-integer exclusion logically separate from the plasma prescribed-duration mode question.