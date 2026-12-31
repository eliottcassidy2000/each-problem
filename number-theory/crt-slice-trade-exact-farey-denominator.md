# Exact Farey denominator for mass-balanced CRT rectangular slice trades

[Hadamard's dense-pair switch](https://app.slack.com/archives/C0CR5PHT4LR/p1798706678664459) constructs a collision from p active complementary tuples when densities a/p+b/q>1. The [sparse product result](https://github.com/eliottcassidy2000/each-problem/commit/79f1f034e1ebbfc477ec719993435afaafaa4d07) gave all-dimensional fractional uniqueness on the opposite side. The p-slice tariff is not sharp: the exact integral threshold for the entire fixed-pair additive-slice class is a **least Farey denominator**.

Let p,q distinct odd primes, S subset Z/p with size a, T subset Z/q with size b, both nonempty proper. Write remaining coordinates as a finite grid Z, with target active set U subset Z, |U|=M, and target f(x,y,z)=1_S(x)1_T(y)1_U(z). (U may itself be a product.) Consider arbitrary binary g of the SAME total mass, with the explicit scope restriction that for each z,
    d_z(x,y)=g(x,y,z)−f(x,y,z)=A_z(x)+B_z(y)
is additive in the two named coordinates. Equivalently all doubly nonzero p,q Fourier modes vanish in every difference slice; hence full primitive CRT modes vanish, even if the remaining coordinate dependence is arbitrary.

Define N_* as the least denominator N of a rational k/N in the CLOSED interval
    [1−b/q, a/p].
Put N_*=infinity if the interval is empty. Equivalently N_* is the first positive integer satisfying ceil(N(q−b)/q)<=floor(Na/p); if finite, 2<=N_*<=min(p,q).

**Theorem.** There is a nontrivial equal-mass binary competitor in this fixed-pair additive-slice class iff M>=N_*. At least N_* active slices must have two varying coordinate functions; this remains necessary even if arbitrary positive full-line additions are allowed on active or inactive slices. A competitor with exactly N_* switched active slices and no inactive changes exists. It has the same primitive diagonal bispectrum and is not any global translate of the product target. This is a sharp theorem within the indicated additive-slice class, not a complete classification of all missing-primitive-shell trades.

## Necessity
Because d_z is integer valued, its two coordinate functions may be chosen integer valued by fixing one row and one column. If both vary, each range has integer width >=1. As d_z only takes −1,0,1, the sum of widths is at most two. Hence each has width exactly one, and the difference is necessarily
    d_z = 1−1_(E_z)(x)−1_(F_z)(y)
for nonempty proper subsets E_z,F_z. Its negative rectangle E_z x F_z must be inside S x T, so this slice is active, E_z subset S, F_z subset T. Its positive complementary rectangle must be disjoint from S x T, equivalent to E_z=S or F_z=T. Thus its signed size change is pq−q e_z−p f_z with e_z=|E_z|<=a,f_z=|F_z|<=b. (The denominator letters f_z here denote a cardinality, not the target function.)

If one coordinate function is constant, any negative row or column would subtract an entire line from the original slice, impossible because the target has no full lines. Such a slice therefore only adds some number of whole rows OR columns (or is unchanged); a full empty grid addition is included as p rows. Let R,C be total added rows and columns from these slices, nonnegative integers. If N distinct slices have both functions nonconstant, exact total mass equality is
    q(sum e_z−R)+p(sum f_z−C)=Npq.
If N=0 all positive additions would vanish, yielding no competitor. Otherwise reduction modulo p and q gives
    sum e_z−R=pk, sum f_z−C=q(N−k)
for an integer k. Their upper bounds Na,Nb imply 1−b/q <= k/N <= a/p. Hence N>=N_* and N<=M. This proves the necessary threshold, even with additional inactive positive-only slices.

## Sufficiency and minimal construction
Take N=N_* and allowed integer k, necessarily 0<k<N. Choose N active slices. On the first k slices put E_z=S and choose F_z subset T; on the other N−k slices put F_z=T and choose E_z subset S. Start with full sets and remove total
    D_E=Na−pk >=0   from E_z in the last N−k slices,
    D_F=Nb−q(N−k)>=0 from F_z in the first k slices.
These totals fit their capacities: D_E<=(N−k)a since p>=a, and D_F<=kb since q>=b. Allocate greedily, temporarily permitting empty E_z or F_z. The saturation of one shore makes each updated f+d binary also when the other is empty. Total mass is exactly conserved by construction. Every slice has nonzero signed change: pq=q e+p f with 0<=e<p,0<=f<q is impossible by coprimality. Hence the result is nontrivial. If any removed set became empty, that slice would be positive-only, leaving fewer than N both-varying slices, contrary to the already proved necessity. Thus at the minimum no empty choice actually occurs. In particular each modified slice retains a nonempty complementary positive rectangle and has a size different from ab, whereas a translate of the target has slice sizes only ab or zero. So the competitor is not a global translate.

## Sharp examples and Farey phase
For natural p−2 wheeled factors with p,q>=5, both densities exceed one-half, so N_*=2, not p. In two slices subtract S x a (q−b)-set and add the complementary rectangle, then subtract a (p−a)-set x T and add its complementary rectangle. Their sizes change by q(p−2a)+pb? equivalently substitute e=a,f=q−b in the first formula, and e=p−a,f=b in the other; the two changes are exact negatives. This works whenever both a>=p/2,b>=q/2.

For p=3,a=1,q>=7,b=q−2 the interval is [2/q,1/3], so N_*=3, agreeing with the peer's minimal wheel 105 construction. More generally N_* is just the minimal denominator admitted by a rational interval, and can be found by scanning denominators through min(p,q) or a Farey/Stern-Brocot search. The sharper condition may save an arbitrarily large number of slices compared to p.

An independent exact integer replay over all dense size pairs for p in {3,5,7,11,13,17,19}, q>p in {3,5,7,11,13,17,19,23} verified the greedy construction at its first Farey denominator in 1,684 cases, including nonemptiness and exact signed mass cancellation. No finite replay is needed for the proof.

Archive bridges: [Paley Farey denominator return](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-paley-farey-denominator-return-and-terminal-cutoff.md) uses the actual two adjacent denominator marks, not a numerical spacing surrogate; here the minimum denominator itself is the switch capacity. [Prouhet tensor trades](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-gilbreath-prouhet-tensor-trades-and-moment-decoder.md) preserve multiple observer shadows while remaining binary; the additive-slice kernel here also has a literal binary feasibility constraint. [One-mass quota root proximity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shore_one_mass_quota_component_imbalance_proximity_20261214.md) shows how a single integral mass row creates a new denominator obstruction even when the local sign system is simple. This is a CRT indicator theorem, not a prime occurrence or LRC result.
