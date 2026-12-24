# S322 extension: weighted core-multiset capacity, factorial threshold

Source [S322 core growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/CORE_GROWTH.md), [residue aperture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/RESIDUE_APERTURE.md). This tightens the earlier unweighted multiplicity bound near the critical SCC growth scale. It bounds only the two actual selective quotient charts, not all strong tournaments.

The literal output depends on the component products of H,Q(2),Q(3) in U, H,Q(2) in V. It has N≥2·3^|U|·2^|V|. Thus total input weighted cost is ≤L=log X when N≤X, with unit vertex tariffs w_U=log 3,w_V=log 2. If b_U,b_V are SCC-order cutoffs, define
```
K_U(j)=(j!)^3 (j+1) binom(j+2,2),
K_V(j)=(j!)^2 (j+1).
```
These are upper bounds on the number of exact profiles at a single order j, from the archived permutation+slot-length upper bound. For j=1 they deliberately overcount. Counting multisets of profiles rather than labelled SCC words is legitimate since only their coordinate products enter the actual output.

## Weighted capacity theorem

For fixed σ>0, suppose every growing cutoff b_T (T=U,V) satisfies, for some fixed ε>0 and all sufficiently large X,
```
log K_T(b_T) − log log X ≤ (σ−ε) w_T b_T.
```
Bounded cutoffs need no restriction. Then the number of distinct output counts ≤X is at most X^(σ+o(1)). In particular if the limsup over the growing cutoffs of
```
(log K_T(b_T) − log log X)/(w_T b_T)
```
is ≤0, there are only X^o(1) outputs. If the limsup is strictly below one, the permitted grammar captures a vanishing fraction of primes and of all odd targets.

Proof: for each possible component order j and tuple there is a geometric series in its multiplicity. Evaluate the generating product at e^(-σ) in weighted cost. Every configuration of cost≤L has weight≥e^(−σL). Hence
```
#outputs ≤ 2 e^(σL) ∏_{T=U,V} ∏_{1≤j≤b_T}(1−e^(−σ w_T j))^(−K_T(j)).
```
The factor two allows both charts; ignoring actual tuple realizability and nonempty constraints only enlarges the bank. The log product is at most C_σ ∑_{T,j} K_T(j)e^(−σ w_T j) by −log(1−z)≤z/(1−z). For each T the ratio of consecutive terms is eventually ≥2 (factorial power times nondecreasing polynomial, divided by constant e^(σ w_T)). Therefore the sum through b is O_σ(1+K_T(b)e^(−σ w_T b)). For growing cutoff satisfying the hypothesis, the endpoint term is at most L e^(−ε w_T b)=o(L); bounded cutoff contributes O(1). Taking logs yields σL+o(L). Arbitrarily small σ>0 proves the subpower case; choose σ<1 in the vanishing-density case. The classical prime-count asymptotic is sufficient for comparison, not needed for the odd-target conclusion.

## Where core sizes must actually cross
Let d_U=3,d_V=2. The dimension-dependent tariff includes the first lower-order term:
```
log K_T(b)=d_T b(log b−1)+O(log(b+2)).
```
To escape *every* sublinear-power bound from this theorem, at least one side cannot stay uniformly below
```
d_T b(log b−1) − w_T b ≈ log log X.
```
More precisely any fixed margin δ w_T b below that expression (with the O(log b) absorbed) on both sides gives X^(1−δ/2+o(1)) outputs. If y=log log X, the real threshold solving d b(log b−1)−w b=y is
```
b = (y/d)/ W( (y/d) exp(−1−w/d) )
```
where W is the positive Lambert function, by setting u=log b−1−w/d. This gives a more precise gate than the earlier leading scale y/(d log y): the factorial and the physical weighted tariff both matter. This is a necessary capacity threshold, not a guarantee of positive density above it.

For example at y=1000, numerical roots are approximately 102.22 (U) and 139.28 (V); the exact numerical roots should be computed by bisection of the displayed monotone equation, not used as finite certified bounds. The integer generating product, not the real interpolation of factorials, is the exact finite counting inequality.

Archive connections: S317's representation-versus-occupancy distinction, S318's summable mixed-power capacity, S319's module quotient. Weil's exact fixed-order 2/3-adic synthesis and KPS's Cantor occupancy show complementary cases where physical residue completeness does not decide absolute occupancy. This extension does not weaken the original all-residue aperture; it strengthens its size-cost obstruction.
