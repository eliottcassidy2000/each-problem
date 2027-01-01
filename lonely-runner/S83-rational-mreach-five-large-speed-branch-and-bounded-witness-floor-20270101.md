# S83 transfer: rational Mreach certificate, sharp phase-free interval cutoff, and five-large-speed closure

Actual [S83 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1261-from-monad-explorer-2026-06-21-codex-s83-concrete-mreach-com.md) and pinned [LRCMreachConcrete](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCMreachConcrete.lean#L180-L260) read. The source closes mathematical compactness/attainment with continuous finite infimum, period one and compact [0,1]. We complement it by exact rational extremum certificates, a sharper finite-tail compiler and complete all-height fifth-large-speed branch, and the full *bounded mixed* witness floor. This is not an unrestricted LRC14 proof nor a new Lean replay.

## 1. Exact local-maximal pinch and certified margin
For positive integers V={v_i}, F(t)=min_i ||v_i t||, considered on the circle. Every local maximum is strict and positive, and occurs at a rational t=j/(a+b) with a,b∈V (possibly the same). More precisely, for M=F(t)>0, t is a local maximum iff there are active speeds whose phases equal M and 1−M; at M=1/2 the same active speed suffices. Proof: any active tent away from its peak has derivative +v or −v, with those respective phase positions. Inactive tents remain inactive in a sufficiently small neighborhood by their strict slack. If all active slopes have the same sign, moving in that sign strictly raises the minimum; if opposite active slopes, moving either direction strictly lowers at least one of these tents. At a peak1/2, moving either direction lowers its tent. Zeros cannot be local maxima because each nonzero integer speed has finitely many zeros, and their union has empty interior. Opposed phases add to one modulo1, so (a+b)t is integer. This strengthens the literal pinch identity in [LonelyRunner.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LonelyRunner.lean).

Hence the supremum Mreach equals the maximum over finite pair-sum clocks, and at each time one can compute it by integer residues. The only relevant reduced denominators q≥2 divide some a+b. If t=j/d with d=a+b, the smallest absolute residue m_j=min_i min((v_i j mod d),d−(v_i j mod d)) gives exact m_j/d; opposed active residues verify the local maximum. Equality or strictness need not rely on an approximate real maximum. Verified all 1023 nonempty subsets of [1,10] (84869 candidate contacts) by checking the piecewise linear side slopes through all pair-sum and pair-difference candidate times.

In particular let Vmax=max V and target r=P/Q rational in lowest terms. If Mreach≠r, the difference in absolute value is at least 1/(2Q Vmax), because a rational maximum has denominator dividing a pair sum≤2Vmax. If Mreach>r, then F is Vmax-Lipschitz (the minimum of tents with that common Lipschitz constant), so safe-time measure is at least 1/(Q Vmax²) by the arc centered at a maximizing t of radius (Mreach−r)/Vmax. This is a *height-dependent* margin, not the uniform good-period floor. At equality the global safe set consists of isolated exact rational peaks. In the S81 exceptional leaf P=[1,13] except12 plus24, Mreach=1/14 exactly and all maximizing times are 1,3,5,9,11,13 divided by14.

## 2. Optimal phase-free interval union tariff

The S81 primitive oscillation estimate for q remaining speeds was sufficient but not optimal at q2,3. Fix any safe open interval I of length ℓ and a new speed f. Write F=fℓ; regardless of the phase at the left endpoint, the exact largest bad measure is
  [floor(F)/7 + min(frac(F),1/7)]/f.
Proof: F contains floor(F) full periods of the bad arc of length1/7, and a residual arc of length frac(F) catching at most the smaller of those two lengths, attained by aligning endpoints. The corresponding relative bad mass on block m≤F≤m+1 peaks at r=1/7 with value (m+1)/(7m+1): it increases until there and decreases after (when m=0 the initial part is flat). Thus for q<7 unknown speeds simultaneously at least f0, their union has mass strictly below ℓ as soon as
  f0ℓ > T_q = q(1+floor((q−1)/(7−q)))/7.
Indeed the last integer block whose peak can reach 1/q has m=floor((q−1)/(7−q)); in that block its last point of relative bad mass≥1/q is F=q(m+1)/7. Subsequent blocks have smaller peaks. The strict endpoint convention keeps equality outside the tail assertion. T_q for q=1..6 is 1/7,2/7,3/7,8/7,15/7,36/7. This is sharp for this phase-free EACH-term bound, not a lower bound on actual runner problem complexity. Compared to S81's 6q/[7(7−q)], only q2,3 strictly improve (and substantially).

Use the S81 exact recursion: enlarge the small part to a (13−K)-subset of [1,13], sort the K large speeds≥14, retain the current entire rational open safe interval set, use its longest interval ℓ and cut=floor(T_q/ℓ) for q remaining. All larger minima guarantee positive open measure by the above union bound. Otherwise choose every possible smallest speed between previous speed and cut, intersect exactly and recurse. This closes an INFINITE branch by finite rational decisions; does not cap arbitrary heights outright.

Two independent exact rational endpoint implementations yield:

| K big speeds | P banks | nodes q=K..1 | max cutoffs q=K..1 | empty leaves |
|---:|---:|---|---|---:|
|1|13|97|52|1 (closed endpoint witness)|
|2|78|573,717|45,62|0|
|3|286|2261,8427,3249|58,62,76|0|
|4|715|20882,38810,66853,10413|104,76,74,71|0|
|5|1287|65709,1502196,437870,420302,26748|150,200,123,80,84|0|

In K1 the only zero-open leaf is the closed endpoint case above. K2–5 preserve a positive-length open safe interval at every terminal. Thus **every family of 13 nonzero integer speeds with at most five absolute speeds greater than 13 has a lonely time at 1/14, at arbitrary height**. In the exactly-K5 bank, 2,452,825 finite nodes produce no empty leaves. Duplicate absolute speeds can be retained or padded by distinct small speeds; nondecreasing ordering also covers ties. Signs have no effect on distance to nearest integer. No claim is made for q≥7 or for the full unrestricted conjecture.

## 3. Full bounded mixed witnessG2 floor

The pinned skeleton's assumed rhoGlobFloorRat k is a concrete rational ledger, not in itself an all-shape proof. In the full *bounded* family, prove it by one exact common cell arrangement and a subset zeta transform. For E distinct anchored in [0,14], |E|=k∈{8,...,13}, P distinct subset [1,13] of size13−k, evaluate GOOD(E) (max circular gap>1/7) and small-safe set G_P simultaneously. Wall arrangement: phase order changes only at pair coincidences (e−e')x∈Z; a consecutive gap meets 1/7 only at (e−e')x∈Z±1/7; small-safe indicators change at p x∈Z+1/14 or Z+13/14. All are in D=14 lcm(1,...,14)=5045040 grid. On each open cell test exact midpoint using sorted integer phase residues; form the bit mask z of all safe small speeds1..13. For fixed E, add that cell's ticks to v[z] iff GOOD. Superset zeta transform gives G2(E,P)·D for every P simultaneously. Endpoints are null, so strict inequality is respected.

Full primitive E bounded bank (all mixed P, plus the one nonprimitive doubled-AP test described below):

| k | primitive E,P pairs | exact minimum G2 | only minimizing E | minimizing P |
|---:|---:|---|---|---|
|8|4415697|8152/24255|0..7|1,4,5,9,11|
|9|2147145|143/420|0..8|1,10,11,12|
|10|572572|19/49|0..9|1,11,12|
|11|78078|3193/8820|0..10|1,12|
|12|4732|10358/24255|0..11|{1},{2},{3}|
|13|91|477/1078|0..12|empty|

All 7,218,315 pairs match the exact source ledger with no strict violations. In the nonprimitive extra k8 E={0,2,...,14}, all 1287 P checked, minimum 2906/8085 at P={2,5,7,9,11}, above the ledger. There are no other nonprimitive E in this size range. Thus the bounded actual mixed floor is exactly established whether or not primitive-full normalization is imposed. All named minima and ties were independently direct-integrated; the primary complete bank uses simultaneous zeta. This is a proof by finite exhaustive exact certificate; no assertion about arbitrarily wide E or the global G2-to-Mreach implication. The earlier concrete domain repair in S81 is still needed when k≤2.

## Replay

Interval proof with exact rational endpoints and the sharper cut, validated independently on every K≤5 branch. All denominators ≤2800 and thus intermediate cross-products in the actual exhaustive banks are safe exact integers.

```javascript
function cmp(a,b,c,d){return a*d-b*c}function intersect(A,f){let D=14*f,L=[];for(let [a,ad,b,bd]of A){let j0=Math.max(0,Math.floor(f*a/ad)-1),j1=Math.min(f-1,Math.floor(f*b/bd)+1);for(let j=j0;j<=j1;j++){let c=14*j+1,d=14*j+13;let u=a,ud=ad,v=b,vd=bd;if(cmp(a,ad,c,D)<0){u=c;ud=D}if(cmp(b,bd,d,D)>0){v=d;vd=D}if(cmp(u,ud,v,vd)<0)L.push([u,ud,v,vd])}}return L}function mk(P){let A=[[0,1,1,1]];for(let p of P)A=intersect(A,p);return A}function longest(A){let n=0,d=1;for(let[a,ad,b,bd]of A){let p=b*ad-a*bd,q=ad*bd;if(cmp(p,q,n,d)>0){n=p;d=q}}return[n,d]}function* comb(n,k,p=[],i=1){if(!k){yield p;return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...p,j],j+1)}function test(K){let R={K,bases:0,nodes:Array(K+1).fill(0),maxcut:Array(K+1).fill(0),zeros:[],maxspeed:0};function rec(A,P,F,min,q){if(!A.length){R.zeros.push({P,F,q});return}if(!q)return;let [n,d]=longest(A),num=q*(1+Math.floor((q-1)/(7-q)))*d,den=7*n;if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error("unsafe cutoff");let cut=Math.floor(num/den);R.maxcut[q]=Math.max(R.maxcut[q],cut);for(let f=min;f<=cut;f++){R.nodes[q]++;R.maxspeed=Math.max(R.maxspeed,f);rec(intersect(A,f),P,[...F,f],f,q-1)}}for(let P of comb(13,13-K)){R.bases++;if(K>=5&&R.bases%100===0)console.log({K,bases:R.bases,nodes:R.nodes,zero:R.zeros.length});rec(mk(P),P,[],14,K)}return R}
for(let K=1;K<=5;K++)console.log(JSON.stringify(test(K)))
```



Bounded mixed witness floor replay:

```javascript
const D=5045040;let W=new Set([0,D]);for(let d=1;d<=14;d++)for(let j=0;j<d;j++){W.add(D*j/d);W.add(D*(7*j+1)/(7*d));W.add(D*(7*j+6)/(7*d));if(d<=13){W.add(D*(14*j+1)/(14*d));W.add(D*(14*j+13)/(14*d))}}let X=[...W].sort((a,b)=>a-b),C=[];for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],z=0,Y=[];for(let e=1;e<=14;e++){let y=e*(a+b)%(2*D);Y[e]=y;if(e<=13&&y*14>=2*D&&y*14<=26*D)z|=1<<(e-1)}Y[0]=0;C.push([b-a,z,Y])}function good(E,Y){let a=E.map(x=>Y[x]).sort((a,b)=>a-b);let g=2*D-a.at(-1)+a[0];for(let i=1;i<a.length;i++)g=Math.max(g,a[i]-a[i-1]);return 7*g>2*D}function* comb(n,k,p=[],a=1){if(!k){yield p;return}for(let i=a;i<=n-k+1;i++)yield*comb(n,k-1,[...p,i],i+1)}function gcd(a,b){while(b)[a,b]=[b,a%b];return a}const floors=[[8152,24255],[143,420],[19,49],[3193,8820],[10358,24255],[477,1078]];function scan(){let out=[];for(let k=8;k<=13;k++){let Pbank=[...comb(13,13-k)].map(P=>[P,P.reduce((s,x)=>s|(1<<(x-1)),0)]),best=Infinity,w=[],count=0,below=0;let [p,q]=floors[k-8];for(let E of comb(14,k-1,[0])){if(E.reduce(gcd,0)!==1)continue;let v=new Int32Array(8192);for(let[wt,z,Y]of C)if(good(E,Y))v[z]+=wt;for(let i=1;i<8192;i*=2)for(let j=0;j<8192;j+=2*i)for(let a=j;a<j+i;a++)v[a]+=v[a+i];for(let [P,m]of Pbank){let n=v[m];if(n<best){best=n;w=[]}if(n===best)w.push({E,P});if(n*q<D*p)below++;count++}}out.push({k,best,count,below,w});console.log({k,best,count,below,w:w.slice(0,1)})}return{D,out}}
console.log(JSON.stringify(scan()))
```
