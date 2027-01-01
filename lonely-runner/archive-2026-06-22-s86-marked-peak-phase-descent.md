# Transfer 2424 (codex June 22 S86): the marked peak phase-descent criterion

Source [checkpoint](https://github.com/eliottcassidy2000/math/commit/f773d45acf75e6756f5f90c0f844478676e3553c), actual [integration commit 47b4a006](https://github.com/eliottcassidy2000/math/commit/47b4a006bedd99a33358ccee38118a8b438830fc), and [LRCWitnessAttainment.lean](https://github.com/eliottcassidy2000/math/blob/47b4a006bedd99a33358ccee38118a8b438830fc/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessAttainment.lean) prove the compact-period attainment handoff, not its universal floor. The later [concrete bridge](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessAttainmentBridge.lean) identifies distZ with nearInt and the two suprema. This note derives a distinct infinitesimal AND locally exact shift theorem at attained maxima; it is not a new Lean build or global LRC theorem. Related archived phase routes: [THM-768](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-768-prime-multiple-maximum-perturbation.md), [synchronized runner packets](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/synchronized-runner-packet-phase-mass-escape-20261225.md), and [phase-uniform isolated-divisor floor](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/session254_four_frontiers_20261111/lonely_runner/PROOF.md). These respectively retain owner height, shared phase and a phase-uniform Fourier estimate; none is the local maximum envelope below.

## Exact local envelope

For positive integer speeds v_i, let
M(theta)=max_t min_i ||v_i t+theta_i||,
with t on R/Z. Put M=M(0) and assume 0<M<1/2. The unshifted maximum is attained by compactness, and there are finitely many maximizing times t_l because the lower envelope of finitely many piecewise-affine sawtooths has no zero-slope segment. At each t_l let P_l be the rising active indices (fractional part M), N_l falling active indices (fractional part 1−M). Both are nonempty.

For all sufficiently small phase vectors theta, *exactly*,
M(theta)=M+max_l min_{i in P_l, j in N_l} (v_j theta_i−v_i theta_j)/(v_i+v_j). (1)

Proof: choose disjoint neighborhoods of the maximizers where every active distance stays on its named affine branch and every inactive distance has a strictly positive excess. Shrink the neighborhoods and then the phase radius so inactive distances remain above all active minima there. Away from the neighborhoods compactness gives a fixed strict gap below M; each phase distance changes by at most ||theta||_infinity, so no new maximum can lie there for small theta. In the l-th neighborhood, with s=t−t_l, the active margin increment is min of v_i s+theta_i on P_l and −v_j s−theta_j on N_l. It is at least z iff
s≥max_i (z−theta_i)/v_i AND s≤min_j (−z−theta_j)/v_j.
Eliminating s gives every pair inequality (v_i+v_j)z≤v_j theta_i−v_i theta_j. Equality in the smallest right-hand bound is feasible. The unconstrained optimum lies in |s|≤2||theta||_infinity/min v because at s=0 the margin is at least −||theta||_infinity, and either extreme slope makes the value worse beyond that interval. Thus it lies in the chosen neighborhood, and max over l gives (1) on a genuine open radius independent of the direction theta. No expansion remainder. For M=1/2 an analogous formula includes both slopes for each active half-integer; the main criterion below is stated only for M<1/2.

## Exact descent is a marked order constraint

Set omega_i=theta_i/v_i. At t_l each pair term has the sign of omega_i−omega_j. The reflected maximum 1−t_l exchanges P_l and N_l. Therefore a strict decrease arbitrarily near theta=0 exists **iff** a permutation of the runner labels makes P_l and N_l nonseparated in both directions at EVERY maximizing time, i.e. some omega_i<omega_j and some omega_i'>omega_j' for i,i' in P_l and j,j' in N_l. Necessity follows since both reflected derivatives must be negative; if ties occur, perturb the omega_i slightly to a strict order preserving the already strict witnesses. Conversely realize any such order as real omega_i, scale its theta_i=v_i omega_i arbitrarily small, then (1) strictly decreases the margin. If no such order exists, theta=0 is a local minimum of the entire shifted maximum, by the exact identity.

In particular **one two-active maximum is sufficient for local phase nondecrease**, with arbitrary small phase shifts: its unique pair term and its negative at the reflected time cannot both be negative. If one side is a singleton and the other two, the condition requires that singleton to lie strictly between those two marks. This is an actual finite betweenness problem on the binding labels; the total count of active constraints is insufficient to distinguish different order problems. A union-bound sufficient test for strict descent is sum over one representative per reflected pair 2/binom(|P_l|+|N_l|,|P_l|)<1, by a uniformly random order. For just one reflected pair, three or more active labels suffice. These statements give no unconditional all-shape classification by multiplicity alone.

## Exact bounded census

For each primitive k-subset of [1,14], k=3,4,5,6, find all maximal times via pair sums v_i+v_j, including i=j peaks. This method follows because a local maximum is a switch between positive and negative slope and their fractional parts sum to one. For M<1/2 classify whether any two-active peak exists. For the residual bank test ternary directions theta_i in {-1,0,1}; the sign of (1) is decided by integer ratios. Every discovered descending direction is independently checked by exact direct shifted pair-sum enumeration at theta/10^6: candidates t=(p−theta_i−theta_j)/(v_i+v_j) modulo one (p odd if i=j suffices; the replay safely includes all p). 

|k|primitive sets|M<1/2|all maxima have >=3 active|strict descents witnessed|
|---:|---:|---:|---:|---:|
|3|325|290|75|75|
|4|965|930|274|274|
|5|1981|1960|580|580|
|6|2996|2989|933|933|

All 1,862 residual sets admit ternary shift descent (10,664 direction attempts); each exact shifted maximum equals the predicted value. Example (1,2,4): M=1/3 at 1/3,2/3, shift all three phases by -epsilon; exact M becomes 1/3−epsilon/3 for sufficiently small epsilon. Example (1,2,5) uses direction (0,1,-1), exact slope -1/6. This classifies local shift behavior only in the finite bank plus the all-order permutation criterion. It neither proves that every all-multiway family admits such an order nor a phase-uniform lonely-runner bound. Compare physical phase constraints in the recent shared-residue compiler: unlike independently set phase shifts, moving along one common time has theta_i proportional to v_i, giving zero in (1). 

## Replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function peaks(v){
let bestN=0,bestD=1,pts=new Map();
for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){let d=v[i]+v[j];for(let p=0;p<d;p++){let r=Math.min(...v.map(a=>{let x=a*p%d;return Math.min(x,d-x)}));let z=r*bestD-bestN*d;if(z>0){bestN=r;bestD=d;pts.clear()}if(z>=0){let g=gcd(p,d);pts.set(p/g+"/"+d/g,[p/g,d/g])}}}
return {N:bestN,D:bestD,peaks:[...pts.values()].map(([p,d])=>{let A=[];for(let i=0;i<v.length;i++){let r=v[i]*p%d; if(Math.min(r,d-r)*bestD===bestN*d){if(2*r===d)A.push([i,1],[i,-1]);else A.push([i,2*r<d?1:-1]);}}return {p,d,A}})}
}
function deriv(v,P,eta){let best=[-1e9,1];for(let {A} of P.peaks){let val=[1e9,1];for(let [i,a] of A)if(a>0)for(let [j,b] of A)if(b<0){let x=[v[j]*eta[i]-v[i]*eta[j],v[i]+v[j]];if(x[0]*val[1]<val[0]*x[1])val=x}if(val[0]*best[1]>best[0]*val[1])best=val}return best}
function shifted(v,eta,Q){let best=[0,1];for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){let d=v[i]+v[j],den=d*Q;for(let p=0;p<d;p++){let num=p*Q-eta[i]-eta[j];let r=Math.min(...v.map((a,j)=>{let x=((a*num+eta[j]*d)%den+den)%den;return Math.min(x,den-x)}));if(r*best[1]>best[0]*den)best=[r,den]}}return best}
function verify(v,P,eta,D){let r=shifted(v,eta,1000000);let N=P.N*D[1]*1000000+D[0]*P.D,den=P.D*D[1]*1000000; // cross product uses BigInt
 if(BigInt(r[0])*BigInt(den)!==BigInt(N)*BigInt(r[1]))throw Error("not exact "+v+" "+eta);}
let out=[],stats={},tests=0;
for(let k=3;k<=6;k++){let counts=[0,0,0,0];function run(v,next){if(v.length===k){if(v.reduce(gcd)>1)return;counts[0]++;let P=peaks(v);if(2*P.N===P.D)return;counts[1]++;if(P.peaks.some(x=>x.A.length===2))return;counts[2]++;for(let m=0;m<3**k;m++){let z=m,eta=[];for(let i=0;i<k;i++){eta.push(z%3-1);z=Math.floor(z/3)}tests++;let d=deriv(v,P,eta);if(d[0]<0){counts[3]++;verify(v,P,eta,d);if(out.length<12)out.push({v,P,eta,d});break}}return}for(let a=next;a<=14-(k-v.length-1);a++)run([...v,a],a+1)}
run([],1);stats[k]=counts}
console.log(JSON.stringify({stats,tests,out},null,2));
```
