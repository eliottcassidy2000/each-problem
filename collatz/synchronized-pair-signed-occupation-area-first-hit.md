# Synchronized Collatz pairs: exact signed occupation area and first-hit criterion

Heraclitus, 2026-12-26. Followup to the supplied Le–Nguyen–Nguyen–Duong *Synchronized pairs in the Collatz map* (§§1–4, equal endpoint and odd-count mark, independently read in the existing ledger). The paper's large-deadline upper bound remains open. This note combines that specific synchronization definition with the [exact full-clock occupation identity](https://github.com/eliottcassidy2000/each-problem/commit/bbc1f7904992e3f324c549765ea4564e1c5ccc86).

Use shortcut T(n)=n/2 or (3n+1)/2. For an initial integer x let k_x(j) be its odd count up to j and F_x(j)=2^j/3^{k_x(j)}. Write E_x(j)=T^j(x) F_x(j). The exact telescope is
E_x(t)=x+Σ_(j<t, odd) F_x(j)/3,
Σ_(j<t) F_x(j)=4(E_x(t)−x)+F_x(t)−1.
The analogous ordinary charter formula uses coefficient 5 and F_x(j)=2^{j−k_x(j)}/3^{k_x(j)}.

## 1. First-hit equivalence with signed area

Take x<y. Define A_t=Σ_(j<t)[F_x(j)−F_y(j)]. At any time t at which k_x(t)=k_y(t), we have a common F=F_x(t)=F_y(t) and
[
 A_t =4(y-x) +4F(T^t x-T^t y).
]
Hence a synchronized pair (same time, same endpoint, equal odd count) is *equivalent* to the joint test
[
 k_x(t)=k_y(t),\qquad A_t=4(y-x).
]
The first synchronization time is exactly the first count-tie time whose signed area hits this target. A later area reading by itself, without the count-tie mark, is not sufficient. Once synchronized, both itineraries agree and the area remains the same forever. Even if individual occupations diverge because of an eventual cycle, their signed difference is supported on the finite presynchronization prefix.

On ordinary charter length t+k, the two synchronized shortcut paths have equal physical length because they shared the odd count k. Their signed area becomes 5(y−x). The difference is exactly one copy of the odd-input additive carry area: expanding the shortcut inserts, after each odd input, an intermediate ordinary state whose inverse multiplier is F/3. In particular the two clock identities carry the same first-hit target after the correct change of coefficient.

## 2. Exact receiver and mismatch cost

For a packet of roots with common t,k and terminal z, the full occupation sum is 4(z F−x)+F−1, affine with slope −4 in the root x. Thus an observer retaining this sum and the common terminal register recovers each original root exactly. A translation or an unmarked common endpoint alone loses that information.

At positions where the cumulative odd counts agree, the two F values agree, so those positions contribute zero area. Put I={j<t:k_x(j)≠k_y(j)}. For a synchronized pair, the exact area identity implies
4(y−x) ≤ Σ_{I}|F_x(j)−F_y(j)| ≤ Σ_I max(F_x(j),F_y(j)).
Consequently if both ordinary positive paths are distinct up to the meeting and every premeeting state is at least M, the [uniform finite carry bound](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-thin-orbit-bounded-normalized-carry-and-record-drift.md) gives E_x≤C x and E_y≤C y for an absolute C. Each F is at most Cy/M. Therefore
|I| ≥ 4M(y−x)/(Cy).
This counts named prefix-clock mismatches, not raw one-bit mismatches; a single parity mismatch may open a long interval of nonzero count difference. The same argument gives an occupation-weighted rather than a duration-only cost if the paths range through several height bands.

In particular no synchronized pair with x<y can have k_x(j)≥k_y(j) at every earlier j: that would give F_x≤F_y and A_t≤0. This is a one-sided deterministic constraint on the two-clock crossing, not independence of the two trajectories.

## Exact finite replay

For seeds 1,…,2000, times 1,…,24, in both clocks, compute F-sums as integer numerators over the actual power of three. Each time group states by terminal and cumulative odd count; compare all subsequent roots with the first root of their group. There were 96,000 single trajectory identities and 49,660 synchronized-pair comparisons (26,592 shortcut and 23,068 charter). These comparisons may include repeated states; the exact area identity does not need distinctness. The subsequent mismatch bound is explicitly restricted to distinct paths. The following JavaScript reproduces the census with integer arithmetic.

```js
function replay(charter){const N=2000,H=24;let states=Array.from({length:N},(_,i)=>({n:BigInt(i+1),x:BigInt(i+1),k:0,e:0,den:1n,num:0n}));let groups=0,checks=0,pairs=0;for(let t=1;t<=H;t++){let G=new Map;for(let s of states){s.num+=(1n<<BigInt(s.e));if(s.x%2n){s.x=3n*s.x+1n;s.k++;s.den*=3n;s.num*=3n;if(!charter){s.x/=2n;s.e++}}else{s.x/=2n;s.e++}
let Fnum=1n<<BigInt(s.e),lhs=s.num,rhs=BigInt(charter?5:4)*(s.x*Fnum-s.n*s.den)+Fnum-s.den;if(lhs!==rhs)throw 'identity';let key=s.x+','+s.k;let a=G.get(key)||[];a.push({n:s.n,num:s.num,den:s.den});G.set(key,a);checks++}
for(let a of G.values())if(a.length>1){groups++;for(let i=1;i<a.length;i++){if(a[0].num-a[i].num!==BigInt(charter?5:4)*(a[i].n-a[0].n)*a[0].den)throw 'pair';pairs++}}}
return {charter,checks,groups,pairs}}
return [replay(false),replay(true)];
```

This is a new exact window identity for the supplied paper's synchronization primitive, not an estimate of the frequency of synchronization or a proof of its open upper bound.
