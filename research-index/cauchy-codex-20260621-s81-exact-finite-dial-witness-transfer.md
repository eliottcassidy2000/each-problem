# S81 — exact finite-dial witness transfer, not just a density limit

## Source and scope
Read the actual S81 broadcast at [frozen MSG-1257](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1257-from-monad-explorer-2026-06-21-codex-s81-lrc14-witness-floor.md), the complete frozen [LRCFourteenSkeleton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean), [GoodSet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean) and [WitnessG2Discharge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessG2Discharge.lean). This frozen version postdates S81: G2 is now concrete, and the pure-cluster diameter 75 floor has a scoped formal instance. The arithmetic and conditional glue do not discharge the finite physical reach implication. The skeletal floor over literally ALL nonzero 13-families is false: if all speeds ≤13, E is empty and GoodSet's union is empty. Restrict to the admissible cluster regime. The strict pigeonhole issue at k=7 is harmless for measure: maxgap=1/7 forces seven distinct equally spaced phases, hence for a pair of distinct integer offsets, their difference times t is a nonzero multiple of 1/7 modulo 1, a finite set of t in [0,1]. If there are repeated phases, maxgap≥1/6. For 1≤k≤7 the strict gap condition therefore holds a.e. (empty cluster handled separately).

This note independently proves a finite-dial compiler, without claiming a Lean replay, a global witness floor, or a new unrestricted LRC result.

## Exact physical lift

Let P be a finite set of positive slow speeds, E⊂[0,Dmax] a nonempty finite integer set containing 0, V>Dmax an integer. Physical speeds are P∪{V−e:e∈E}. Let δ=1/14. Intersect the slow safe set with [0,1]. Split [0,1] into cells by:
- pt≡±δ mod 1 and optionally pt≡0 mod1 for p∈P;
- dt≡0,±2δ mod1 for every positive difference d between offsets (including differences with 0).
On every open cell (l,r), the slow safe predicate and circular order of all e t mod1 are constant. Lift successive phases to a(t)=a t−k_a and b(t)=b t−k_b, where the second lift of the wrap gap includes +1 (subtract 1 from k_b). The gap exceeds or equals 2δ either throughout the cell or nowhere in its interior; the splitting ensures this. Keep a gap when the slow bank is safe and it has width ≥2δ. Define
L(t)=(V−b)t+k_b+δ, U(t)=(V−a)t+k_a−δ.
A physical time in this gap is exactly an integer m∈[L(t),U(t)]. Indeed Vt−m is between the ends of the gap after shaving δ at both ends. No other cluster phase is within δ. These functions have positive slopes and L≤U on the closed cell by continuity. Their union of allowable real m over t∈[l,r] is the full interval [L(l),U(r)], since it is the continuous projection of a connected trapezoid. Thus the cell admits a physical witness iff ceil L(l)≤floor U(r). The endpoints remain safe by closedness even if offset order changes there. For an isolated feasible boundary not covered by any positive-width cell, check the finitely many partition points directly. This is an exact decision and rational witness algorithm, with complexity independent of V in its cell count. For a given admissible integer m, intersect the cell with t≥(m−k_a+δ)/(V−a), t≤(m−k_b−δ)/(V−b).

## Exact physical mass

Let F(x)=({x}²−{x})/2, continuous periodic, derivative {x}−1/2 a.e., with range [−1/8,0]. For the gap above, the allowable integers number floor U−floor L a.e. (length ≤1, gap interiors disjoint). Integrating gives exactly

I = ∫_l^r (U−L)dt + [F(L(r))−F(L(l))]/(V−b) − [F(U(r))−F(U(l))]/(V−a).

Sum I over retained gaps. The first term sums to the two-phase area A(P,E)=∫safe(P) Σ_g(g−2δ)_+ dt, NOT simply G2. The rest is an exact boundary ledger. Each gap error has absolute value at most (1/8)(1/(V−a)+1/(V−b)); if J gap cells retained, |live−A|≤J/[4(V−Dmax)]. Thus for fixed shape, A>0 implies all V>Dmax+J/(4A) are strictly live. A>0 iff G2>0 for nonempty E, since the integrand is positive precisely at the strict gap event. This supplies a finite quantitative conditional bridge, not a uniform bound in the shape. In particular G2>0 alone does not establish the finite-V estimate by this argument.

Further, every l,r is rational independent of V. Let Q be the least common multiple of their denominators. On V modulo Q the Bernoulli endpoint numerators are constant: live(V)=A+Σ_{e∈E} C_e(V mod Q)/(V−e). One can combine same-endpoint terms before evaluating. Clearing the positive denominator ∏(V−e) gives a univariate polynomial per residue, so any fixed rational mass comparison reduces to finitely many exact polynomial sign/root tests. This exact all-dial result preserves the individual endpoints; it is not a statistical decorrelation approximation. No bounded V assumption is needed for the formula itself.

## Independent finite replay

Enumerated every anchored E⊂[0,5] containing 0 (32), every P⊂[1,4] (16), eight values V=6..13, then independently V=19..26 (latter genuinely all cluster speeds>13). Direct physical interval midpoint lengths and boundary existence were compared with the stripped-gap Bernoulli ledger and integer projection. Exact integer arithmetic on a common grid 14 lcm(1..maxV), with BigInt for area numerators, F and common denominator; Number operations in this replay are integers far below 2^53 except the final diagnostic decimal and exact integer floor/ceil of rational quotients whose noninteger distance from an integer exceeds floating error (scaled endpoints < 2^53). For both 4096-case banks, 210464 retained gap cells, zero mass or decision mismatches, every A>0. Nonzero mass deviation occurs in 4070 and 4067 cases respectively, largest absolute deviations approximately .3459183673 and .06404456519. The direct separate event list tests all actual speed boundary points. This is independent of the source's Lean checksum, not a rerun of its Lean engine.

Runnable JavaScript (execute once as written and once replacing max speed 13 by 26 in the A definition and V=6..13 by V=19..26):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const A=Array.from({length:13},(_,i)=>i+1).reduce(lcm,1),D=14*A,T=D/14,den=2n*BigInt(D)**2n*BigInt(A);
const mod=(x,m)=>((x%m)+m)%m, fl=(a,b)=>Math.floor(a/b);
const bp=(S,delta)=>{let B=new Set([0,D]);for(let s of S)if(s>0){for(let k=0;k<s;k++){B.add(k*D/s);B.add((k*D+delta)/s);B.add(((k+1)*D-delta)/s)}}return [...B].sort((a,b)=>a-b)};
const safe=(S,t2)=>S.every(s=>{let a=mod(s*t2,2*D);return a>=2*T&&a<=2*(D-T)});
const F=x=>{let r=BigInt(mod(x,D));return r*(r-BigInt(D))};
let tests=0,atoms=0,endpointOnly=0,largest=0,measureGood=0,discrepancy=0;
for(let mask=0;mask<32;mask++){let E=[0,...Array.from({length:5},(_,i)=>i+1).filter((e,i)=>mask>>i&1)],Dmax=E.at(-1);
let diff=[...new Set(E.flatMap(a=>E.map(b=>Math.abs(a-b))))];
for(let pm=0;pm<16;pm++){let P=Array.from({length:4},(_,i)=>i+1).filter((p,i)=>pm>>i&1);
let B=[...new Set([...bp(P,T),...bp(diff,2*T)])].sort((a,b)=>a-b);
for(let V=6;V<=13;V++){let S=[...P,...E.map(e=>V-e)],direct=bp(S,T),actual=0;
for(let i=0;i+1<direct.length;i++)if(safe(S,direct[i]+direct[i+1]))actual+=direct[i+1]-direct[i];
let directYes=actual>0||direct.some(t=>safe(S,2*t)),transfer=0n,avg=0n,yes=B.some(t=>safe(S,2*t));
if(yes&&actual===0)endpointOnly++;
for(let i=0;i+1<B.length;i++){let l=B[i],r=B[i+1],m=l+r;if(!safe(P,m))continue;
let phase=E.map(e=>[e,fl(e*m,2*D)]).sort((a,b)=>(a[0]*m-a[1]*2*D)-(b[0]*m-b[1]*2*D));
for(let j=0;j<phase.length;j++){let [a,ka]=phase[j],[b,kb]=phase[(j+1)%phase.length];if(j===phase.length-1)kb-=1;
let sU=V-a,sL=V-b,U=t=>sU*t+ka*D-T,L=t=>sL*t+kb*D+T;
if((U(l)+U(r))<(L(l)+L(r)))continue;atoms++;
if(Math.ceil(L(l)/D)<=Math.floor(U(r)/D))yes=true;
let w=BigInt((U(l)-L(l)+U(r)-L(r)))*BigInt(r-l)*BigInt(A);
avg+=w;transfer+=w+(F(L(r))-F(L(l)))*BigInt(A/sL)-(F(U(r))-F(U(l)))*BigInt(A/sU);
}}
if(transfer!==BigInt(actual)*den/BigInt(D)||yes!==directYes)throw Error(JSON.stringify({E,P,V,actual,transfer:String(transfer),yes,directYes}));
tests++;if(avg>0n)measureGood++;let d=Number(transfer-avg)/Number(den);largest=Math.max(largest,Math.abs(d));if(d!==0)discrepancy++;
}}
}
console.log({A,D,tests,atoms,endpointOnly,measureGood,discrepancy,largest});
```

## Archive and structural lenses
The actual [Shannon marked-read atlas A02/A09/A12](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) distinguishes finite exact recovery, carry and boundary orientation; here the projection and Bernoulli boundary terms retain slow/fast coupling. Three actual randomly drawn source passages: [July history review L1832–1842](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1832-L1842) warns residual mis-typing, [observer-blind vs coupled L57052–57062](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57052-L57062) requires actual marked arcs, [geometry-of-numbers L40980–40990](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40980-L40990) points to integer-point polyhedra. The elementary projection is the two-variable specialization of that geometry; it complements the HN Book same-coordinate rays and Harp marked cyclic pose transfer (personal source read this hour). Source-era frontier labels are historical: current reports include computer-assisted LRC14/15, not independently replayed here.
