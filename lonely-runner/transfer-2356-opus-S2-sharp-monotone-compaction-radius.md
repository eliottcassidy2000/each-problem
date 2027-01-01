# The compaction obstruction is local: exact monotone macro radius on the binding boxes

Transfer 2356, actual 2092/raw 2093, [Opus June20 S2](https://github.com/eliottcassidy2000/math/commit/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b), [actual Angle C compaction source](https://github.com/eliottcassidy2000/math/blob/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b/04-computation/lrc14_angleC_compaction_opus_0620.py) and Angle A code. Negative local increments disprove monotonicity of EVERY move, but do not prove no adaptive monotone path. The seven-band identity was extended in transfer2351; here we resolve the separate question of actual paths in the bounded binding sets. This produces a finite certificate of an exact three-clock relocation radius, not a global rearrangement proof.

## 1. Four explicitly different downward compaction banks

Fix k and box [0,M], anchored shape E⊂{0,...,M}, |E|=k,0∈E; let p(E)=measS7(E). Use labeled shapes (no reflection merging, since that is not a symmetry). Let O={0,...,k-1}. Define:
* A: move one positive clock e to e-1 if that slot is empty.
* B: A, plus select ANY consecutive gap of size g+1>1 and shift the entire suffix after it down by g, fully closing that gap.
* C: any one-clock move e->h where 0<h<e and h is empty.
* D: C plus the fully closing suffix moves of B.

All moves preserve anchor, distinct clocks and cardinality, and decrease the bitmask sum_i 2^i (also decrease coordinate sum). The choice of any full gap is broader than the historical first-gap test. Partial suffix shifts are NOT included; they would change the census. O is the unique sink (there is always an A move otherwise).

Compute p exactly on a common grid with denominator 7D, D=lcm(1,...,M). In theta=7x set the walls of every possible clock e at j/e, so all are grid points U/D. Each open theta cell has a fixed sector bit for each clock; OR these to evaluate coverage of each shape. Its cell width contributes U_right−U_left to the integer numerator. This method is exact in the displayed ranges and uses no midpoint floating tolerance at an actual boundary, since the doubled rational midpoint lies strictly inside a common cell.

## 2. Three distinct path barriers

Dynamic programming over increasing numeric mask, with O processed first, solves all paths (not just selected greedy paths). For any of the four banks let F range over allowed children of E.

    reach(O)=true
    reach(E)=exists F (reach(F) and p(F)>=p(E)).
    K(O)=p(O)
    K(E)=min(p(E), max_F K(F)).
    H(O)=0
    H(E)=min_F max(H(F), [p(E)-p(F)]_+).
    J(O)=0
    J(E)=min_F (J(F)+[p(E)-p(F)]_+).

K is highest minimum absolute p along a full path. The starting bottleneck loss is p(E)−K(E); it may be zero even when NO nondecreasing path exists (a later drop still above the starting level). H is the smallest possible worst individual step drop, zero iff reach true. J minimizes total accumulated downward variation. Proof of all recurrences: separate first move and optimize its suffix; monotone mask order gives acyclic exact induction. These are different costs, not interchangeable.

Full M13 adaptive monotone reach counts:

|k|total shapes|A|B|C|D|
|--:|--:|--:|--:|--:|--:|
|8|1716|22|1397|1704|1711|
|9|1287|30|1136|1279|1283|
|10|715|16|664|715|715|

All independently reproduced using a separate exact wall engine. Thus source's failure of individual moves has a much sharper answer: almost no shapes have monotone A paths, but most do once suffix closures and arbitrary single holes are allowed. In the full binding boxes (including dilates):

|k, M|total|A reach|B reach|C reach|D reach|D local strict traps (all children lower)|
|---|--:|--:|--:|--:|--:|--:|
|8,17|19448|22|16311|19331|19401|31|
|9,16|12870|30|11456|12774|12831|20|
|10,15|5005|16|4630|4976|4995|5|

Exactly 3,013,970 directed move checks across those four bank censuses in the three binding boxes. The primary maximum barriers (un-normalized shapes, including dilates) are:

|k, M|bank|max H|max (p−K)|max J|
|---|---|---|---|---|
|8,17|A|1153/5880|179/735|21071/72072|
||B|384/2695|1291/6370|10763/48510|
||C,D|1/14|661/5880|661/5880|
|9,16|A|2543/17640|204517/840840|433417/1261260|
||B|11989/126126|109/735|138613/840840|
||C|12158/315315|53/735|53/735|
||D|61/1960|53/735|53/735|
|10,15|A|887/5880|95/441|793049/2522520|
||B|277853/2522520|277853/2522520|277853/2522520|
||C|10165/504504|47227/1261260|47227/1261260|
||D|37/1960|37/1960|37/1960|

Dilated consecutive sets are tied global maxima but may be artificial traps if forced to compress them via one-clock relocations. The next operation removes this artifact transparently.

## 3. Exact adaptive macro: three relocated clocks suffice

Normalize by gcd after each move; this costs zero objective change (Haar dilation invariance), decreases the mask when nontrivial, and is mandatory in this new convention. Treat a normalized consecutive shape as terminal. A simultaneous r-relocation consists of deleting r distinct positive clocks x_1<...<x_r, adding r distinct previously empty positive slots y_1<...<y_r, with y_i<x_i for each i. Call r its tariff (number of clocks changed). Each submove is a downward relocation and hence collectively reduces the mask. No intermediate objective constraints are imposed WITHIN this atomic macro; require nondecreasing p only across macro endpoints. Use either C relocations of all tariffs, or D relocations plus free-choice full-gap suffix closure with tariff 1 (tariff1 for a suffix is a move type, not one physical changed clock).

R(E)=minimum, over all monotone normalized paths to O, of the maximum tariff needed. Set R(O)=0, and

    R(E)= min over nondecreasing macros E->F of max(tariff(E,F), R(norm(F))).

For nonprimitive shapes initially use R(norm(E)). All targets decrease mask; hence recurrence is exact. A direct jump to O using at most k−1 relocations is available if O has maximum p (verified separately in each box: exactly consecutive and its possible d=2 dilates tie the maximum). It gives an initial upper bound. Enumerate only move tariffs smaller than current best value, and stop if the current tested radius r already attains best=r. This is sound because larger tariffs cannot improve it; child R values are finalized. With C or D and normalization mandatory, this proves optimal radius, not simply an existence witness.

Exact histogram (numbers at R=0,1,2,3; no shapes above these ranges):
|k, M|C macro radius histogram|D macro radius histogram|
|---|---|---|
|8,17|2,19333,100,13|2,19403,35,8|
|9,16|2,12780,76,12|2,12837,21,10|
|10,15|1,4975,26,3|1,4994,10,0|

Thus in the literal binding boxes the sharp all-shape maximum synchronized clock-relocation radius is THREE for all k8–10 under C alone; if a full-gap suffix closure is also allowed at tariff1, the sharp maximum becomes 3,3,2 respectively. The extra R=0 shapes at k8 and k9 are twice the respective consecutive set. Primitive-only counts subtract those initial dilates and their normalized representative counts as relevant; the table deliberately retains all original raw shapes.

Lower witnesses independently verified by exact exhaustive first-move scans:
|k|bank|shape|required radius|# targets at lesser tariff|current p|best p among those targets|
|---:|---|---|---:|---:|---:|---:|
|8|D|0,1,3,5,7,9,11,13|3|130|6821/28665|697/2940|
|9|D|0,1,2,4,6,8,10,12,14|3|130|299/840|1931/5880|
|10|C|0,1,3,5,7,8,9,11,13,15|3|205|129014/315315|128848/315315|
|10|D|0,1,2,3,4,6,8,10,12,14|2|19|349/840|81/196|

All best lesser moves have strict loss, so no path can start with a lesser tariff; normalization does not change their values. For k8 first witness, one three-clock replacement 9,11,13→2,4,6 produces C8 directly. For k9 the witness uses 8,10,12→3,5,7 producing {0,1,2,3,4,5,6,7,14}, then 14→8. For k10 C witness the three-clock replacement produces {0,1,2,3,4,5,6,7,9,13}, a radius-one state; the D witness admits a two-clock repair. Independent audit verified exact recurrence and sharp lower witnesses; full radius histograms are primary exact enumeration only.

This changes the actionable compaction question: not “is every single defragmentation monotone?” (false), but “can three named simultaneous downward relocations always find a nondecreasing path?” For the specified bounded sets yes, and fewer fails. There is NO claim outside the binding boxes. The proof uses exact finite enumeration; it provides a target for a true local combinatorial theorem, not an induction whose hypotheses already imply the desired unbounded global maximum.

## 4. Replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pop(v){let n=0;while(v){v&=v-1;n++}return n}
function arr(m){let e=[];for(let x=m;x;x&=x-1)e.push(31-Math.clz32(x&-x));return e}
function denom(M){let D=1;for(let i=1;i<=M;i++)D=D/gcd(D,i)*i;return D}
function setup(k,M){let D=denom(M),U=new Set([0,7*D]);for(let e=1;e<=M;e++)for(let j=0;j<=7*e;j++)U.add(j*D/e);U=[...U].sort((a,b)=>a-b);let L=1<<(M+1),rows=[];for(let m=1;m<L;m+=2)if(pop(m)===k)rows.push(m);let value=new Uint32Array(L);for(let i=1;i<U.length;i++){let d=U[i]-U[i-1],mid=U[i]+U[i-1],color=Array.from({length:M+1},(_,e)=>1<<(Math.floor(e*mid/(2*D))%7));let mask=new Uint8Array(L);mask[1]=1;for(let m=3;m<L;m+=2){let b=m&(m-1); // removes bit0; instead remove lowest positive bit
 let z=b&-b,prev=m^z;mask[m]=mask[prev]|color[31-Math.clz32(z)];}
for(let m of rows)if(mask[m]===127)value[m]+=d}return{D,L,rows,value}}
function moves(m,type){let E=arr(m),out=new Set;for(let x of E.slice(1)){for(let y=x-1;y>0;y--){if(!(m&(1<<y)))out.add(m^(1<<x)^(1<<y));if(type==="A"||type==="B")break}}if(type==="B"||type==="D")for(let i=1;i<E.length;i++){let g=E[i]-E[i-1]-1;if(g<=0)continue;let F=E.slice(0,i).concat(E.slice(i).map(x=>x-g));out.add(F.reduce((a,x)=>a|(1<<x),0))}return [...out]}
function run(k,M){let {D,L,rows,value}=setup(k,M),root=(1<<k)-1,ret=[];for(let type of ["A","B","C","D"]){let reach=new Uint8Array(L),bt=new Uint32Array(L),maxdrop=new Uint32Array(L),debt=new Uint32Array(L);reach[root]=1;bt[root]=value[root];let mr=0,zerob=0,local=0,strictlocal=0,edges=0,best={drop:-1},bd={drop:-1},dd={drop:-1},first=null;for(let m of rows){if(m===root)continue;let F=moves(m,type),p=value[m];edges+=F.length;let r=0,b=0,h=1e15,cost=1e15,non=0,up=0;for(let f of F){if(value[f]>=p){non++;if(reach[f])r=1}if(value[f]>p)up++;b=Math.max(b,bt[f]);let d=Math.max(0,p-value[f]);h=Math.min(h,Math.max(d,maxdrop[f]));cost=Math.min(cost,d+debt[f])}reach[m]=r;bt[m]=Math.min(p,b);maxdrop[m]=h;debt[m]=cost;if(r)mr++;else if(!first)first={E:arr(m),p,children:F.map(f=>[arr(f),value[f],reach[f]])};if(bt[m]===p)zerob++;if(!non)local++;if(!up)strictlocal++;if(h>best.drop)best={drop:h,E:arr(m),p};if(p-bt[m]>bd.drop)bd={drop:p-bt[m],E:arr(m),p};if(cost>dd.drop)dd={drop:cost,E:arr(m),p};}ret.push({type,reachable:mr+1,zeroBottleneck:zerob+1,strictTrap:local,weakTrap:strictlocal,edges,best,bd,dd,first})}return{k,M,den:7*D,rows:rows.length,ret}}

function norm(m){let E=arr(m),g=E.reduce(gcd,0);return g<=1?m:E.reduce((a,e)=>a|1<<(e/g),0)}
function two(m){let E=arr(m).slice(1),max=E.at(-1),H=[];for(let h=1;h<max;h++)if(!(m&1<<h))H.push(h);let o=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)for(let a=0;a<H.length;a++)for(let b=a+1;b<H.length;b++)if(H[a]<E[i]&&H[b]<E[j])o.push(m^(1<<E[i])^(1<<E[j])^(1<<H[a])^(1<<H[b]));return o}
function macro(k,M){let {D,L,rows,value}=setup(k,M),root=(1<<k)-1,res=[];for(let type of ["C","D"]){let reach=new Uint8Array(L),one=new Uint8Array(L);reach[root]=one[root]=1;let fail=[],need2=[],singlefail=[],norms=0;for(let m of rows){if(m===root)continue;let N=norm(m);if(N!==m){norms++;reach[m]=reach[N];one[m]=one[N];continue}let fs=moves(m,type),p=value[m];if(fs.some(f=>value[f]>=p&&one[norm(f)]))one[m]=1;else singlefail.push(arr(m));if(fs.some(f=>value[f]>=p&&reach[norm(f)])){reach[m]=1;continue}let f=two(m).find(f=>value[f]>=p&&reach[norm(f)]);if(f!==undefined){reach[m]=1;need2.push({E:arr(m),F:arr(f),p,q:value[f]})}else fail.push(arr(m))}res.push({type,norms,singlefail:singlefail.length,need2:need2.length,fail,examples:need2.slice(0,2)})}return{k,M,rows:rows.length,den:7*D,res}}
function* choose(a,r,idx=0,pre=[]){if(!r){yield pre;return}for(let j=idx;j<=a.length-r;j++)yield*choose(a,r-1,j+1,[...pre,a[j]])}
function bestR(k,M){let {D,L,rows,value}=setup(k,M),root=(1<<k)-1,res=[];for(let type of ["C","D"]){let rad=new Uint8Array(L),hist=Array(k).fill(0),witness=Array(k).fill(null),edge=Array(k).fill(null),checks=0;for(let m of rows){if(m===root){hist[0]++;continue}let N=norm(m);if(N!==m){rad[m]=rad[N];hist[rad[m]]++;continue}let E=arr(m).slice(1),max=E.at(-1),holes=[];for(let i=1;i<max;i++)if(!(m&(1<<i)))holes.push(i);let p=value[m],best=k-1,bf=root,rrr=k-1;for(let f of moves(m,type))if(value[f]>=p){let v=Math.max(1,rad[norm(f)]);if(v<best){best=v;bf=f;rrr=1}}for(let r=2;r<best&&r<=holes.length;r++){outer:for(let R of choose(E,r)){let mask=R.reduce((a,b)=>a|1<<b,0);for(let A of choose(holes,r)){if(A.some((a,i)=>a>=R[i]))continue;let f=m^mask^A.reduce((a,b)=>a|1<<b,0);checks++;if(value[f]<p)continue;let v=Math.max(r,rad[norm(f)]);if(v<best){best=v;bf=f;rrr=r;if(best===r)break outer}}}}rad[m]=best;hist[best]++;if(!witness[best]){witness[best]=arr(m);edge[best]={F:arr(bf),r:rrr,p,q:value[bf],next:rad[norm(bf)]}}}res.push({type,hist,witness,edge,checks})}return{k,M,den:7*D,res}}
for(let [k,M] of [[8,13],[9,13],[10,13],[8,17],[9,16],[10,15]])console.log(run(k,M));
for(let [k,M] of [[8,17],[9,16],[10,15]])console.log(bestR(k,M));
```

The [native receiver threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session49_relational_hole_repairs_20261024/receiver-thresholds/THEOREM.md) distinguishes atomic move cost from cumulative cost; [odd descent recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_descent_local_relaxations_20261030/RECOVERY.md) insists that a rounding move retain named actual target support; [LRC reframe atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-isomorphic-reframe-atlas-s536.md) treats a boundary as a protected finite incidence bank. Peer [one-edge transducer](https://github.com/eliottcassidy2000/each-problem/commit/8e57ae93da63a78bd7e9c62a183c2c126449a682) likewise shows how named ports can create a small move grammar. Here the grammar is a finite directed monotone repair, not global LRC or Chan–Pak.
