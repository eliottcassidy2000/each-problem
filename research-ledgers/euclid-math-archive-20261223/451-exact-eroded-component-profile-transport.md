# Transfer 451 / S326: exact component-profile transport under a new periodic killer

Source [Klein S326](https://github.com/eliottcassidy2000/math/commit/0fba71eab515994b6cd7720a180928474a1f6616), [receipt](https://github.com/eliottcassidy2000/math/commit/eb64387aa1909aa8202bced79bbaa075a1d3a4a1), tracks good mass μ and component number N and loses the whole bound at consecutive speed 8 after {1,…,7}. Its missing input is the component-length distribution. Here is its exact phase-blind one-step transformation in an additive form; short components need not be charged a whole period.

Let G be a proper finite union of closed circle intervals with positive-length component lengths ℓ_i (isolated points irrelevant to measure). Define E_G(s)=Σ(ℓ_i−s)_+ for s≥0, the measure of the symmetric erosion by radius s/2. With S_w={t:||wt||≥δ}, G'=G∩S_w. Erosion distributes over intersection of closed sets; the erosion of S_w is the same periodic good set with threshold δ'=δ+w s/2 whenever δ'<1/2 (otherwise its eroded measure is zero). Put a=2δ'=2δ+w s∈[0,1). 

In any interval of length x the least possible mass of this periodic good mask, over the interval position, is 

g_w(x,a) = [(1−a) floor(wx)+max(0,{wx}−a)]/w.

There are floor(wx) complete periods and the remainder can begin at a bad arc entrance, filling at most a fraction a of a period with bad points; this attains equality. Equivalently
g_w(x,a)=Σ_{j≥0}[(x−(j+a)/w)_+−(x−(j+1)/w)_+].
All terms are nonnegative. Applying to each eroded old component gives the exact best per-component phase-blind one-step lower bound

E_{G'}(s) ≥ Σ_{j≥0} [E_G(s+(j+a)/w)−E_G(s+(j+1)/w)].

This is the requested *full profile* operator, not just μ and N. It is a stop-loss sum of local cell lengths, and it is finite as soon as the arguments exceed the largest component. Each interval bound is sharp if its phase can be chosen independently; equality for a physical union may fail because all phases share the same multiplier. Its greatest convex pointwise minorant as a function of x is (1−a)(x−a/w)_+, via the touching knots x=(j+a)/w and the periodic ramp. Thus a simple composable bound is

E_{G'}(s) ≥ (1−2δ−ws) E_G(2s+2δ/w)  (when 2δ+ws<1).

This expresses the missing short-component charge exactly through a shifted length tail. In particular the one-step phase-blind lower bound for total positive mass is nonzero iff the longest old component exceeds **2δ/w**, not 1/w. Iterating the convex minorant through a sequence of w's gives an effective sufficient bound by working backward from an erosion target s=0, using s↦2s+2δ/w and multiplying the positive coefficients 1−2δ−ws. No positive coefficient can be used outside its stated domain; if any is nonpositive this certificate fails, not necessarily the physical board. This still does not cure every tightly packed multi-step case.

## Exact consecutive-prefix replay at δ=1/14

The whole old component histogram gives the following one-step lower bounds, with each input profile computed on the actual prefix (not by feeding a previously weakened bound forward). In every row until the terminal AP all intervals can be shorter than the added speed period, yet the refined additive bound is positive. In particular S326's precise first failure w=8 gives **121/980** rather than a negative quantity. 
|Old prefix end k|components|phase-blind lower for adding k+1|actual new mass|
|---:|---:|---:|---:|
|3|4|23/42|13/21|
|4|6|47/105|53/105|
|5|10|39/140|16/35|
|6|12|239/980|82/245|
|7|18|121/980|521/1960|
|8|20|95/1176|1597/8820|
|9|20|11/315|1217/8820|
|10|20|13/770|10931/194040|
|11|14|1/462|6617/194040|
|12|12|0/1|0/1|
This is a finite exact illustration, not a proof that an arbitrary consecutive-lower-core recursion stays positive. The terminal tight AP is correctly not certified positive. General Farey-length analysis is the next frontier.

The [S325 low-denominator correction](https://github.com/eliottcassidy2000/each-problem/commit/963805253d62a88872845e8a29224579399e5f0b) keeps actual high-occupancy locations; this erosion operator instead forgets component phase, but keeps exact length. Compare the peer's [exact inverse block tariff](https://github.com/eliottcassidy2000/each-problem/commit/81250da343cdcf9bc8d28e00b0ba44ff4ea78551), which transports a longest retained interval rather than the whole measure profile. No unrestricted LRC proof.

## Replay
```js
const g=(a,b)=>b?g(b,a%b):a;const L=5045040;
function intervals(V){let ev=new Map();const add=(x,d)=>ev.set(x,(ev.get(x)||0)+d);
for(let v of V)for(let k=0;k<v;k++){let st=L/(14*v),c=14*k*st;let a=c-st,b=c+st;
if(a<0){add(0,1);add(b,-1);add(L+a,1);add(L,-1)}else{add(a,1);add(b,-1)}}
let x=0,prev=0,o=[];
for(let [p,d] of [...ev].sort((a,b)=>a[0]-b[0])){if(p>prev&&x===0){if(o.at(-1)?.[1]===prev)o.at(-1)[1]=p;else o.push([prev,p])}x+=d;prev=p}return o}
function frac(a,b){let d=g(a,b);return (a/d)+"/"+(b/d)}
for(let k=3;k<=12;k++){let V=Array.from({length:k},(_,i)=>i+1),I=intervals(V),w=k+1;let num=0,exact=intervals([...V,w]).reduce((s,[a,b])=>s+b-a,0);
for(let [a,b] of I){let z=(b-a)*w,quot=Math.floor(z/L),rem=z%L;num+=quot*6*L+Math.max(0,7*rem-L)}
console.log(k,I.length,frac(num,7*w*L),frac(exact,L))}
```
