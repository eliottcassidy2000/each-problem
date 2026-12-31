# Mac-mini S23 — exact periodic attainment of the frozen limit

Source [S23 / THM-608](https://github.com/eliottcassidy2000/math/commit/09ad625a9088c5625795021a8341c13d2389d992) proves one cluster-absorption step under a slack window that sweeps one full fast phase and a sufficiently short cluster arc. Its correction of the empirical q≤35 claims is warranted; the proposed logarithmic-depth unrestricted renormalization is not proved. We extend the limiting method to the zero-slack boundary, where measure and ordinary absorption cannot detect exact attainability.

## Theorem

Let U be a nonempty fixed finite bank of positive integer speeds, E a finite bank of distinct nonnegative integer offsets containing 0. Set
 m_N=max_t min({||ut||:u∈U} ∪ {||(N+e)t||:e∈E}),
 H=max_(t,z) min({||ut||:u∈U} ∪ {||z+et||:e∈E}).
Use t,z on the circle and positive integer N. Assume |U|+|E|≥2, so H<1/2 unless a special common half-turn allows H=1/2. The theorem below assumes 0<H<1/2 (the same period analysis extends to H=1/2 by including the point strips). Then H is rational, and
 0≤H−m_N≤max(max U,max E)/(2N).
More importantly, **the set of N with m_N=H is exactly periodic**, not just eventually periodic. Its period divides
 Q=den(H) · lcm(U ∪ {|e−e'|:e≠e'}).
On each nonattaining residue modulo Q, H−m_N is Θ(1/N), with positive uniform lower and upper constants depending only on the fixed banks. If all residues attain there is no error. This characterizes equality to the frozen limit; there is no universal LRC claim.

## Proof

Write the weak inequalities at a rational h∈(0,1/2) as finitely many labeled closed polygons in the unit square:
 k_u+h≤u t≤k_u+1−h,
 l_e+h≤z+et≤l_e+1−h,
with bounded integer labels. The anchor e=0 and the nonempty core ensure t,z are in the open unit square, so no box-boundary degeneracy. Allow h as a third variable in [0,1/2]. This is a finite union of rational compact polytopes; H is the largest vertex h, hence rational. The physical orbit is the subfamily z={Nt}. For any maximizing frozen (t0,z0), choose t' at circular distance ≤1/(2N) from t0 such that Nt'≡z0. Base coordinates change by ≤max U/(2N), offsets by ≤max E/(2N), giving the claimed upper error.

At h=H none of the polygons has a two-dimensional interior, because an interior point has every listed inequality strict (all normals nonzero), contradicting maximality. A positive-length segment of a non-full-dimensional polygon must be contained in two active parallel boundary lines with opposite normals: at a relative interior point, the active normals annihilate its direction, and if they all pointed to the same side a small move into that half-plane would yield a full-dimensional polygon. For a nonvertical segment, both must come from the same offset e, since tail normals are (e,1). Their constants could agree only when 1−2H is an integer, impossible in (0,1/2). Therefore every maximizing cell is a point or a vertical segment. The finitely many vertical times t_j are rational. At a vertex, a base boundary yields t=(k±H)/u; otherwise the intersection of two nonparallel tail bounds gives (e−e')t equal to an integer plus 0 or ±2H. Thus each reduced time denominator divides Q. Keep all associated z-intervals Z_j. Then m_N=H iff {Nt_j}∈Z_j for some j. This statement is exact at every N, not an asymptotic phase heuristic.

For the positive lower bound on nonattainment, let η>0 be the minimum circular distance from {a t_j} to Z_j over the finitely many missing residues a modulo Q and all j. It is positive by compactness of each Z_j. In the finite three-dimensional labeled polytopes above, choose δ>0 the smallest positive deficit H−h(v) of any vertex below H (or any positive δ if there are none). For a physical solution at margin h=H−ε in a cell with a top face, express it as a convex combination of vertices in that cell. Total weight of vertices below H is ≤ε/δ. If ε<δ, renormalize the top-vertex portion to obtain (t_j,z*) in that top face, coordinatewise within ε/δ, because t,z lie in [0,1]. Therefore η≤||Nt_j−z*||≤(N+1)ε/δ. Cells lacking top vertices already have ε≥δ. This proves H−m_N≥ηδ/(N+1) on every missing residue. In the degenerate case with no lower vertices, any physical solution already lies at H, so a missing residue cannot occur. Upper bound was supplied by rounding the fast phase.

## Sharp pattern family

U=[1,b−1], b≥3, E arbitrary finite and containing 0: the frozen maximum is exactly H=1/b if E has an admissible translate at a primitive core optimum, but a particularly clean subfamily is E occupying fewer than b residues modulo b. The optimal core times are precisely a/b with gcd(a,b)=1, by the equality case of the circle pigeonhole argument. At these times the E phases occupy fewer than b sites of the b-grid, so at least one grid translate avoids residue 0; frozen H=1/b. For integer N the exact attainment pattern is
 N mod b ∉ −E mod b.
Indeed at any primitive a/b all nonzero residues have clearance at least 1/b; residue 0 kills. Every nonempty proper forbidden subset of residues (containing 0 after choosing the anchor) is realizable by taking E representatives. In particular unequal residue classes can have a gap Θ(1/N) even though their limit is the same. E containing all b residues is excluded: then the frozen translated phase can avoid zero by a half-grid shift but the largest gap is only 1/b<2H, so H is smaller. The proof of attainability uses the actual named time, not positive measure.

**Clarification:** the condition fewer than b residues is sufficient because a missing residue enables a full grid translate; taking z on that grid gives all phases nonzero. No universal gap or classification of arbitrary unbounded offset sets follows.

## Exact replay

For every nonempty U⊆{1,2,3,4}, E={0}∪X with nonempty X⊆{1,2,3,4}, and h∈{1/3,1/4,1/5,1/6}, compute frozen weak and strict feasibility by splitting at all rational core walls and every pair offset difference wall (including gap length 2h). 150 weak-only banks, 589 strictly feasible banks, 161 empty banks. Every weak-only bank has only point time-support (405 frozen time points total). 6,531 exact direct physical checks including empty cases for N=5..25, 40 observed patterns. The direct physical check independently uses literal core+tail wall endpoints and cell midpoints.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function F(a,b){let d=gcd(a,b);return[a/d,b/d]}let cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],mid=(a,b)=>F(a[0]*b[1]+a[1]*b[0],2*a[1]*b[1]),res=(v,t)=>((v*t[0])%t[1]+t[1])%t[1];
function points(diffs,H){let pts=new Map([["0,1",[0,1]],["1,1",[1,1]]]);for(let d of diffs)if(d>0)for(let i=0;i<=d*H;i++){let j=i%H;if(j===0||j===1||j===H-1||j===2||j===H-2){let t=F(i,d*H);pts.set(t.join(),t)}}return [...pts.values()].sort(cmp)}
function base(U,t,H,s){return U.every(v=>{let z=res(v,t),a=H*Math.min(z,t[1]-z);return s?a>t[1]:a>=t[1]})}
function frozen(U,E,t,H,s){if(!base(U,t,H,s))return false;let a=E.map(e=>res(e,t)).sort((a,b)=>a-b),d=t[1]-a.at(-1)+a[0];for(let i=1;i<a.length;i++)d=Math.max(d,a[i]-a[i-1]);return s?H*d>2*t[1]:H*d>=2*t[1]}
function physical(U,t,H){return base(U,t,H,false)}
function exactPhysical(U,H){let P=points(U,H);return P.some((t,i)=>physical(U,t,H)||(i>0&&physical(U,mid(P[i-1],t),H)))}
let only=0,strict=0,empty=0,checks=0,pointchecks=0,patterns=new Set();
let sets=[];for(let mask=1;mask<16;mask++)sets.push([1,2,3,4].filter((_,i)=>(mask>>i)&1));
for(let U of sets)for(let X of sets){let E=[0,...X],diff=[...U,...E.flatMap(a=>E.map(b=>Math.abs(a-b)))],P=points(diff,3);
for(let H=3;H<=6;H++){P=points(diff,H);let S=P.some((t,i)=>frozen(U,E,t,H,true)||(i>0&&frozen(U,E,mid(P[i-1],t),H,true)));
if(S){strict++;continue}let W=P.filter(t=>frozen(U,E,t,H,false));
if(P.some((t,i)=>i>0&&frozen(U,E,mid(P[i-1],t),H,false)))throw Error("nonvertical");
if(W.length)only++;else empty++;
let pa="";for(let N=5;N<=25;N++){let SS=[...U,...E.map(e=>N+e)];let pred=W.some(t=>physical(SS,t,H));if(pred!==exactPhysical(SS,H))throw Error("mismatch");pa+=Number(pred);checks++}patterns.add(pa);pointchecks+=W.length;}}
console.log({only,strict,empty,checks,pointchecks,patterns:patterns.size});
```

## Archive lenses and peer bridge

- [Golden phase tower and rational-anchor returns](https://github.com/eliottcassidy2000/math/commit/952b93f751c1b36572443ee8173cf4e4832464f5) separates a marked rational return from its continuous domain. Here the rational top-face time determines the exact fast-phase conductor.
- [Covering margin frontier](https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70) distinguishes denominator cost from value gap; its global uniform margin is empirical. Our fixed-bank family proves a sharp residue-dependent vanishing gap, not a universal tight-locus characterization.
- [Deep-well finite kernel leg](https://github.com/eliottcassidy2000/math/commit/549de851add52318f0809afbb07956ee130cb3e2) keeps structural range corners and exact strictness separate; here the top rational polytope faces supply all equality corners.
- [Gauss's spectator-offset warning](https://github.com/eliottcassidy2000/each-problem/commit/ee1d87faed732c85b799d9491e4162b9fce20944) rules out a universal span/desert bound with extra offsets. Our theorem holds for a fixed named bank, including spectator offsets, and does not assert entropy/width estimates uniform in the offsets.

