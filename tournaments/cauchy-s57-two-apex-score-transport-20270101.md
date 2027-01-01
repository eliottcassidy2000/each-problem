# S57: two-apex reflection transport and a marked ternary score polynomial

Transfer codex:2026-06-20:S57. Read actual [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53199), [tile-address script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/tile_address_recurrence_codex_s57.py) and [half-DP script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/half_tiling_address_dp_codex_s57.py). The archived crossing-layer DP enumerates every reflection-symmetric half cube separately by order. There is an exact nested transport if one pads at both ends, retaining every named inner vertex and the spine. This is distinct from changing n by one, which changes the reflection involution on old vertices.

## Theorem
Let T be a self-converse tournament under reflection of a marked forward Hamilton spine v1,...,vn. Put m=floor(n/2), and add endpoints L,R of the new spine L,v1,...,vn,R with the enlarged reflection interchanging L,R. There are 2^n self-converse extensions of this fixed inner board. Let x_i be the indicator L→v_i, so x_1=1, and let y be L→R. Reflection forces v_i→R iff x_(n+1-i)=1; all x_2,...,x_n,y are independently free bits. Define the score drift δ_i relative to adding one to the old outdegree:
```
δ_i=x_(n+1-i)-x_i,
out(L)=sum_i x_i + y.
```
In particular δ_i=-δ_(n+1-i). Use z to mark out(L), and t_i to mark δ_i for i=1,...,m. The exact score-extension Laurent polynomial is
```
(z²+z t_1^(-1)) (1+z)^(1+[n odd])
   product_(i=2)^m (1+z²+z(t_i+t_i^(-1))).
```
Its coefficients count literal extensions with all named drifts, not just score histograms. Each interior pair transports through three drift states -1,0,+1; the neutral drift has two distinct weights.

If the old board is regular odd, or nearly regular even, the number of balanced extensions preserving every old centered score is, in BOTH parities,
```
binom(m,floor(m/2)).
```
For even n=2m, there is also a marked two-rail count of ALL nearly regular self-converse extensions (allow old high/low scores to exchange within each reflected pair). Let e=1 if v1 has the higher old score m, and e=0 if it has lower score m-1. Their number is
```
[z^m+z^(m+1)] (1+z)(z²+e z)(1+z+z²)^(m-1)
```
where the bracket denotes the sum of the two coefficients. The result depends on the first score mark but no other orientation of the old board. For odd n regularity forces every drift zero; the preceding central binomial is therefore the full regular-extension count, not just a subset. None of these formulas counts all final self-converse balanced boards without imposing the specified inner-board condition.

## Proof
Each old vertex wins against L precisely if x_i=0 and against R precisely if x_reflected(i)=1. This proves drift and out(L), and explains the independent choices. On a reflected pair the bits (0,0),(1,1),(0,1),(1,0) contribute 1,z²,z t_i,z t_i^-1. The first pair has x_1 fixed to 1. The middle vertex in odd order has drift zero and two possibilities (1+z); the outer arc y supplies another factor (1+z). This gives the full polynomial.

For neutral drifts restrict every pair to its equal-bit choices. In odd order n=2m+1 the regular outer score is m+1, and the polynomial is z²(1+z)²(1+z²)^(m-1). The coefficient of z^(m+1), for odd m, is binom(m-1,(m-1)/2)+binom(m-1,(m-3)/2), and for even m is 2binom(m-1,(m-2)/2). Both equal the stated central binomial. In even order n=2m the outer scores may be m or m+1, with polynomial z²(1+z)(1+z²)^(m-1). The sum of those coefficients gives the same central binomial, by the same even/odd split on m.

For even order, the old score pair consists of one high and one low in every reflected pair. To remain nearly regular an interior pair can be neutral or tilt by one in precisely the permitted direction; thus its factor is 1+z²+z regardless of which endpoint was high. The first pair permits the tilt only if its first vertex was high, yielding z²+e z. Reflection supplies the opposite outer score automatically. This proves the second count.

## Exact replay
Enumerate all x_2,...,x_n and y for n=2..13, retaining equality on pairs and checking the outer score. All 378 neutral-state assignments tested agree with central binomial counts 1,1,2,2,3,3,6,6,10,10,20,20. Independently check both first-score types in even n=2m for m=1..7 using 43,688 assignments and direct drift eligibility: counts for e=0 / e=1 are
```
1/3, 3/7, 8/18, 22/48, 61/131, 171/363, 483/1017.
```
The e=0 branch at n=2 is only a formal port test (a two-vertex forward spine has its first vertex high); the coefficient identity itself is valid. Each count is exact by literal bit enumeration, not an estimate.

This extends [S56 parity-score norm quotient](https://github.com/eliottcassidy2000/each-problem/commit/5a8973f99f2dded58282b1177d424d5d33d1f9cb) from parity to a restricted integral-score update without treating the whole integral cycle lattice as binary. The three-state mechanism arises from the directed incidence port, not a numerical analogy with a ternary tree. Iterating the zero-drift central binomial gives the exact product count for nested balanced extensions of a particular marked founder, and a lower bound for the full half cube.
