# Transfer 2541 — Complete unrooted phase movie cannot certify tightness: translation and finite-anchor obstruction

Source [KPS S41](https://github.com/eliottcassidy2000/math/commit/8d036a6657412bb847c13cde40f996b2b90c6cb9), actual [spectrum reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-tournament-spectrum-is-the-object.md) and [winding definition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-lonely-runner-is-a-random-round-tournament.md). Read both: the latter uses frac((s_i−s_j)t)∈(0,1/2) and the former claims the spectrum (weighted iso classes, even all phases) restores the previously missing magnitude. There is an exact residual symmetry that prevents this conclusion for the difference-winding model. It also explains why the single-speed breakpoints listed in S41 need an actual anchor: they are not genuine change points of the unrooted difference tournament unless they coincide with difference walls.

## 1. Translation obstruction at every phase

Fix n≥2 and S_a={a,a+1,...,a+n−1} for positive integer a. Label vertices by their positions i=0,...,n−1, and resolve any pair ties by a fixed order of these labels. Since (a+i)−(a+j)=i−j, for every phase t the entire named tournament T(S_a,t) is independent of a. This is much stronger than equal weighted iso-class spectra: all breakpoints, ordered flip walks, score distributions and Hamilton observations coincide pointwise. The sets are primitive because two consecutive integers have gcd 1.

The preceding [shifted consecutive clearance theorem](https://github.com/eliottcassidy2000/each-problem/commit/d1ef3760065d380681ff1ababef82b5bfc3e9f20) gives M(S_a)=a/(2a+n−1). For a=1 this is the tight AP value 1/(n+1). Independently, for a>(n−1)/2 the candidate t=1/(2a+n−1) gives clearance a/(2a+n−1)>1/4; any competitive phase t∈[0,1/2] puts all consecutive phases into an interval [M,1−M] of width <1/2. Each actual step must then be +t (no wrap), so (n−1)t≤1−2M and at≥M. Combining forces M≤a/(2a+n−1), with equality only at the stated phase and its reflection. Thus the same named movie contains exact clearance levels arbitrarily close to 1/2. Even without the preceding theorem the lower bound t above suffices for the counterexample.

For n=13, S_1 is tight at 1/14, whereas S_2 has clearance 1/8 and S_a has a strictly higher value for every a>1. For the large-shift ladder the binding denominator is 2a+12, unbounded, despite identical unrooted *time-indexed* tournament evidence. Therefore neither the isomorphism class set nor even the full named unrooted movie determines the binding scale. If a marked deepest sink contains actual angular distances, it is extra metric information, not an invariant of the movie alone. The source's own later correction (14 divides the relevant shell denominator, not necessarily equality) remains separate.

## 2. Even finitely many rooted probes cannot repair that loss

Consider adjoining a stationary anchor 0 at a finite list of real phases τ_1,...,τ_r, with a fixed consistent tie rule. The following holds for **any** such list, including mixed rational and irrational phases: there are arbitrarily large positive integer h for which S_1 and S_(h+1) have identical full unrooted movies and identical *named rooted orientation/tie data at every queried phase*.

Proof: choose Q the lcm of denominators of the rational phases (Q=1 if none). All anchor comparisons at these phases remain literally unchanged by a shift h divisible by Q. At each irrational phase, the finitely many phases iτ_j (i=1,...,n) are away from both orientation walls 0 and 1/2; take a common positive distance η to these walls. By simultaneous recurrence on the finite torus there are arbitrarily large multiples h=Qk with ||hτ_j||<η for every irrational phase. Explicitly, partition [0,1)^r into small rational boxes and apply pigeonhole to arbitrarily long finite blocks of k; as the mesh tends to zero the positive return lengths must be unbounded unless some nonzero exact return exists, in which case its multiples work. Hence translating all runner phases by hτ_j crosses no anchor wall at the irrational probes. Pair comparisons are identical identically, and rational tie conditions are identical. This proves the claim.

In particular a deterministic procedure that sees the full unrooted movie and chooses finitely many rooted sign probes adaptively (with no speed labels or real-valued metric distances as input) cannot distinguish tight AP from every shifted block. Run it on AP to obtain its finite probe list, then choose such a shift; the transcript and result are identical inductively. This is an information obstruction for that oracle model, not a complexity claim about the usual LRC with the actual integer speeds supplied.

## 3. A precise way to restore the translation register

For a labeled difference-winding movie with positive distinct speeds in known increasing order, the first positive antipodal event of the i,j pair is 1/(2|s_i−s_j|). Before that event its strict orientation is constant, and it reverses afterwards. Hence equality of full labeled movies is equivalent to equality of all signed differences, i.e. common translation. One full anchored edge movie (say anchor versus the smallest marked speed) has first antipodal event 1/(2s_min), giving s_min itself and then all speeds. Its full time dependence matters; no finite sign sampling guarantee above can replace it.

## 4. Checks and connections

375 consecutive blocks n=2,...,16,a=1,...,25 checked exactly by all opposite-slope candidate denominators; 322,794 anchored and pair sign checks on rational grids through denominator 48, shift 7d. The proof handles all real phases and unbounded shifts.

```js
const replay=()=>{
let checks=0,gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=2;n<=16;n++)for(let a=1;a<=25;a++){let p=0,q=1;for(let d=2;d<=2*(a+n-1);d++)for(let t=1;t*2<=d;t++){let r=d;for(let v=a;v<a+n;v++){let x=t*v%d;r=Math.min(r,x,d-x)}if(r*q>p*d){p=r;q=d}}if(p*(2*a+n-1)!=a*q)throw Error("M");checks++}
function sig(x,d){let r=((x%d)+d)%d;return r==0?0:2*r==d?2:2*r<d?1:-1}
let marks=0;
for(let n=2;n<=13;n++)for(let d=2;d<=48;d++)for(let t=1;t<d;t++)if(gcd(t,d)==1){let h=d*7;for(let i=1;i<=n;i++){if(sig(i*t,d)!=sig((i+h)*t,d))throw Error("anchor");marks++;for(let j=1;j<i;j++){if(sig((i-j)*t,d)!=sig(((i+h)-(j+h))*t,d))throw Error("pair");marks++}}}
return {checks,marks};
};
console.log(replay());
```

Archive lenses: [phase geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-lonely-runner-is-a-random-round-tournament.md) keeps relative order; [KPS S40](https://github.com/eliottcassidy2000/math/commit/62a746e033cacc9335a085a26848999d2fe98645) flags residue-only blindness; [KPS S38](https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9) flags scale loss. The prior shifted-consecutive proof is credited; the new connection is the exact translation quotient, finite-anchor impossibility, and single full anchor edge reconstruction. No claim that a metric-labelled rooted spectrum fails, and no unrestricted LRC proof.
