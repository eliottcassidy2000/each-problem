# Transfer 2425 (codex June 22 S86b): uniform multi-shift dense-event approximation

Source: [S86b session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50557-L50587), the actual [LRCDenseCovers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean) and [LRCBonferroniMeasure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCBonferroniMeasure.lean). The source proves anchored dense implies sector cover and root reports sorry-free event interfaces, not the full analytic floor. No new Lean rerun. The earlier [anchored polygon endpoint closure](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/anchored-polygon-sector-endpoint-closure.md) already derives a sharper exact narrow-layer deterministic law for exactly q marks. Here the new result is an absolute quantitative bound for arbitrary k marks, including k>q, and random shifts with a sharp inverse-r asymptotic family.

## Uniform dense-event estimate

Let q≥2, L=1/q, E a finite nonempty set of distinct integer offsets. Set S(x)={frac(e x): e in E} on R/Z. Let D be the event that all gaps are ≤L. A sector grid at shift u in R/LZ consists of the q half-open intervals [u+jL,u+(j+1)L) modulo one. Write C_U for the event all sectors are hit at EACH shift u in a finite nonempty bank U; let eta be the largest spacing between consecutive cyclic U marks on the circle of circumference L. Let Delta=(E−E)\{0}, counting distinct signed differences.

Then, with one-period Lebesgue measure,
D ⊆ C_U,   0 ≤ μ(C_U\D) ≤ |Delta| eta.       (1)

For the r equally spaced shifts this is |Delta|/(qr), independent of all offset heights. Moreover let c(x) be the probability a single uniform independent shift covers all sectors. Then
0 ≤ ∫ c(x)^r dx − μ(D) ≤ |Delta|/[q(r+1)].  (2)
These are convergence bounds to the actual dense event, not an assumption of independence of physical phase values. They apply even with collisions and arbitrary k.

Proof: a gap of length g>L from a to b (using lifts) contains an empty half-open sector starting exactly at any point of (a,b−L]. Fold that half-open interval modulo L. The union over all such gaps is EXACTLY the failed shift set. If g≥2L its image is the whole shift circle. For an all-cover bank, any strict gap must satisfy g−L<eta: an interval of the form (a,a+eta] always hits a bank of maximum spacing eta. Thus the false-positive event is contained in the union over nonzero d∈Delta of {L<frac(d x)<L+eta}. Except at finitely many collision phases, every circular gap of a multiphase set is one such fraction. Uniformity of frac(d x) for integer d≠0 gives (1) by the elementary union bound. The one-point case has no covering phase for q≥2. For (2), c=1 on D. Off D and outside the collision set, take a largest gap g, then c≤max(0,1−q(g−L)). Bound c^r by the sum over d∈Delta of 1_{L<frac(d x)<2L}(1−q(frac(d x)−L))^r. Each integral is exactly 1/[q(r+1)], proving (2). Closed/half-open semantics are retained at individual marks; the random integral does not see isolated ends, but the deterministic one does.

For any physical safe set B (e.g. small-runner GP in the source), the actual good intersection W=μ(B\D) satisfies
μ(B\C_U) ≤ W ≤ μ(B\C_U)+|Delta| eta.
Likewise ∫_B(1−c^r) ≤ W ≤ ∫_B(1−c^r)+|Delta|/[q(r+1)]. Thus the source's Bonferroni lower witness can be supplemented by a quantitative, arbitrarily accurate *joint* shift compiler, even when the unshifted sector cover alone overestimates dense. No uniform positive lower bound for W is claimed.

## Inverse-r rate cannot be improved in general

Take E={0,...,q−1}. μ(D)=0: dense with q points requires a perfect q-gon, occurring exactly x=a/q for units a. Near a/q write x=a/q+s. For |s| sufficiently small, cyclic order does not change, mark deviations are j s for j=0,...,q−1 in a permuted cyclic order, and the union of folded failed intervals is exactly (min_j js,max_j js] modulo L. Indeed the positive rises of a cyclic list cover the interval from its minimum to maximum. So c=1−q(q−1)|s| there. A uniform grid including zero misses just the positive side 0<s<1/[q r(q−1)], and no negative side, since its failed interval then ends at the sampled point zero. Away from disjoint fixed collars of the finitely many dense centers c is bounded strictly below 1 (c is continuous by literal endpoint motion; c=1 iff dense). For sufficiently large r the deterministic all-cover bank cannot survive outside these collars by (1)'s pointwise gap maximum argument. Hence its missed mass is exactly phi(q)/[q(q−1)r] for all sufficiently large r, recovering the narrower archived q-mark result. The random integral is asymptotic to 2 phi(q)/[q(q−1)(r+1)] (truncate at fixed collar radius; the omitted terms decay exponentially). Thus no uniform o(1/r) bound is possible even for a fixed AP; the constants in (1),(2) are not asserted sharp.

## Replay

Exact integer cell integrals over 3,036 shape/threshold/bank rows, anchored distinct subsets of [0,8], q=3..7, r=1,2,4,8 (where k>=q). 764,260 open cells; every dense inclusion, strict max-gap bound and integrated deterministic error bound pass. On each r=1 row an additional direct finite phase-grid comparison checks the folded union mass (22,770 phases). The q-mark AP rows for r=2,4,8 all attain the stated eventual deterministic formula exactly; at r=1 additional branches can occur. This tests strict/half-open behavior and exact rational integrals on the stated bank rather than a simulation of random phases.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,b)=>(a%b+b)%b;
function dense(p,D,q){let g=D-p.at(-1)+p[0];for(let i=1;i<p.length;i++)g=Math.max(g,p[i]-p[i-1]);return q*g<=D;}
function cover(p,D,q,r,h){let b=0;for(let z of p)b|=1<<Math.floor(mod(z*q*r-h*D,q*r*D)/(r*D));return b===(1<<q)-1}
function prob(p,D,q){let A=[];for(let i=0;i<p.length;i++){let a=mod(p[i]*q,D),g=(i+1<p.length?p[i+1]:p[0]+D)-p[i],l=q*g-D;if(l<=0)continue;if(l>=D)return 0;let b=a+l;if(b<=D)A.push([a,b]);else A.push([a,D],[0,b-D]);}A.sort((a,b)=>a[0]-b[0]);let n=0,end=0;for(let [a,b] of A){n+=Math.max(0,b-Math.max(a,end));end=Math.max(end,b)}return D-n}
function diffs(E){return [...new Set(E.flatMap(a=>E.filter(b=>b!==a).map(b=>Math.abs(a-b))))]}
let rows=0,cells=0,phaseChecks=0,checks=0,aps=[];
const LCM=840;
for(let mask=1;mask<256;mask++){let E=[0];for(let i=0;i<8;i++)if(mask>>i&1)E.push(i+1);let dd=diffs(E);
 for(let q=3;q<=7;q++)if(E.length>=q)for(let r of [1,2,4,8]){
  const L=q*r*LCM,B=new Set([0,L]);for(let e of E.slice(1))for(let j=0;j<=q*r*e;j++)B.add(j*L/(q*r*e));for(let d of dd)for(let j=0;j<=q*d;j++)B.add(j*L/(q*d));let b=[...B].sort((a,b)=>a-b),err=0,mu=0;
  for(let i=0;i<b.length-1;i++){let a=b[i],z=b[i+1],D=2*L,p=[...new Set(E.map(e=>mod(e*(a+z),D)))].sort((a,b)=>a-b);let d=dense(p,D,q),all=true;for(let h=0;h<r;h++)all&&=cover(p,D,q,r,h);if(d&&!all)throw Error("inclusion");if(all&&!d){err+=z-a;let mx=D-p.at(-1)+p[0];for(let j=1;j<p.length;j++)mx=Math.max(mx,p[j]-p[j-1]);if(q*r*mx>=D*(r+1))throw Error("gap")}
   if(d)mu+=z-a;cells++;
   if(i===0&&r===1){let p0=p.map(a=>a/gcd(a,D));let D0=30;let v=E.map(e=>mod(11*e,D0));v=[...new Set(v)].sort((a,b)=>a-b);let direct=0;for(let h=0;h<D0;h++)direct+=cover(v,D0,q,D0,h);if(direct!==prob(v,D0,q))throw Error("prob");phaseChecks+=D0}
  }
  if(err*q*r>2*dd.length*L)throw Error("uniform");rows++;checks++;
  if(E.length===q&&E.every((x,i)=>x===i)){if(err*q*r*(q-1)<L)throw Error("AP lower");aps.push([q,r,err,L,mu])}
 }
}
console.log(JSON.stringify({rows,cells,phaseChecks,checks,aps},null,2));
```

## Relation to other physical gates
[Seven-wall Fano/gcd discrepancy](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-1166-seven-wall-fano-gcd-discrepancy.md) retains actual arithmetic pair mass; the [safe-box atlas](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/lrc-safe-box-connection-atlas-s569.md) separates primal witness from labeled obstruction. The recent [exact folded good image](https://github.com/eliottcassidy2000/each-problem/commit/14646bbec0037ea6284b00b1dcaa813663abca46) preserves the actual allowed phase directly. The present result bounds the *measure* of false positives from finitely many sector reads; it does not force the simultaneous retained T-safe event or prove every surviving gcd impossible, nor does it provide the remaining physical Part-A embedding or global lonely-runner proof.
