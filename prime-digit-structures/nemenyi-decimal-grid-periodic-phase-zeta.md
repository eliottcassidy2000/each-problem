# Decimal grid exact-count strata: rational periodic-phase zeta functions

Archive second pass 391, canonical index 5420. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md). Uses [first-pass prefix frontier](https://github.com/eliottcassidy2000/each-problem/commit/ff5b146ff76103a079e35fec70dfcf262a2cdba2) and [exact stratum dimension](https://github.com/eliottcassidy2000/each-problem/commit/b65057e44271f7d3015215390835ba1f4cf0f1e2), but now counts distinct periodic phases, not anchor prefixes or dimension alone.

Let s|10^D−1 and Q=(10^D−1)/s, with protected-period reduction as in the source. For any subset C of columns and binary word p⊆C, K(C,p)=#{q⊆C:w(q)=w(p) mod Q}. Write A_(k,j)=#{(C,p): |C|=j,K(C,p)=k}. Consider the map R:t→10^Dt mod1 on the exact-occupancy-k phase stratum. Its Lth power fixes t=sx mod1 iff x is periodic with a D L-digit period. One implication immediate; for the converse x'=10^(DL)x mod1 is the shifted anchor in K. If t is fixed, x and x' share the grid. Their signed difference must be D-periodic; comparing column sequences, any differing column must be constant in both. But x' is a translate of the block sequence of x, so every constant column has identical bit in x' and x. Hence no column differs and x'=x. In fact *every* anchor of such a periodic phase has period dividing DL. This argument also works for excess M by the occupancy-preserving bijection commuting with R.

A D L-digit periodic bit array has exactly j constant columns if its remaining columns are nonconstant length-L words. Therefore the exact **number of distinct phases fixed by R^L in occupancy stratum k** is
```
P_k(L)= (1/k) Σ_(j=0)^D A_(k,j)(2^L−2)^(D−j).
```
The division by k is exact because each of these phases has exactly k periodic anchors and no anchor outside the periodic bank. Each A_(k,j) itself is divisible by k, grouping equal-residue words in each fixed support. This gives an actual periodic phase count, not an upper bound from finite prefixes. Number of exact least block-period L phases is Σ_(d|L) μ(L/d)P_k(d), and dividing by L counts their cycles.

Expand (1/k)Σ_j A_(k,j)(X−2)^(D−j)=Σ_{d=0}^D c_d X^d with integer signed c_d. The Artin–Mazur zeta function (formal ordinary generating function of periodic points) is exactly
```
exp(Σ_(L≥1) P_k(L) z^L/L)=Π_(d=0)^D (1−2^d z)^(−c_d).
```
It is rational for every nonempty stratum even when that stratum is not closed. The leading coefficient and growth rate are A_(k,e_k)/k and 2^(D−e_k) (where e_k is the exact support weight), consistent with the dimension but containing new integer information. For zero-dimensional strata this is a finite number of fixed phases; for positive-dimensional strata the least-period count has the same leading exponential growth, since proper divisors ≤L/2. No assertion about periodicity under a single decimal shift is made here.

Example s=91,D=6: first-pass A table gives P_1=64^L−6·4^L+6, P_2=3·4^L−6, P_3=2. Hence zeta_2=(1−z)^6/(1−4z)^3 and zeta_3=(1−z)^−2. At L=1,2,3 the exact phase triple counts (P1,P2,P3) are (46,6,2),(4006,42,2),(261766,186,2). Independent integer enumeration of 2^(6L) words and residue mod (10^(6L)−1)/91 matches all three profiles:
```js
for(let L=1;L<=3;L++){let s=91,D=6,B=10n**BigInt(D*L)-1n,Q=B/BigInt(s),G=new Map();
for(let m=0;m<2**(D*L);m++){let w=0n;for(let i=D*L-1;i>=0;i--)w=10n*w+BigInt(m>>i&1);let z=String(w%Q);G.set(z,(G.get(z)||0)+1)}
let hist={};for(let v of G.values())hist[v]=(hist[v]||0)+1;
if(hist[1]!==64**L-6*4**L+6||hist[2]!==3*4**L-6||hist[3]!==2)throw Error("phase count");console.log(L,hist)}
```

Three archive lenses: [polarized subcube tomography](https://github.com/eliottcassidy2000/math/commit/85c54f4e1ad549ad00d2c779fb18c6154be78d42), [Pell Frostman detuning](https://github.com/eliottcassidy2000/math/commit/e368912a8ca9fbaaa181f5ecaf4b8425fc4e4dfa), [deterministic digit-shadow packing](https://github.com/eliottcassidy2000/math/commit/58d0a2404cfe3f46bd3e62aecb000e29434a4c8c). The [peer Paley divisor-Möbius stabilizer census](https://github.com/eliottcassidy2000/each-problem/commit/bab1b188c46ac959b21238a34d4eb1b2ae05029a) likewise removes orbit multiplicity only after exact fixed-point counts. The zeta function here is for fixed rational grid transport, not the Riemann zeta function or pi digit distribution.
