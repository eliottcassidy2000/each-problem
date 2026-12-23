# Ramified Pisano tournament lifts: exact nearest coherent repair cost and concentration

Source: [S109 ramified orbit bank theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/tournaments/results.md). There are B_k=p^k-1 independent antipodal orbit bits on the additive ring O/p^k under g=mu^4, for simple ramification at odd p. Each lower nonkernel orbit pair has p child pairs, each with orbit length pL when its parental length is L. Kernel bits are unconstrained by coherence.

Draw a uniform labeled g-invariant tournament at level k>=2. Measure actual unordered arc disagreements to the nearest coherent lift of ANY lower tournament. Both original and comparison remain in this specified-symmetry bank. Put N=p^(2k).

## Exact nearest lift
Choose each lower orientation as the majority of its p child bits; this is unique since p is odd. Retain all kernel bits. This produces the unique closest coherent upper tournament, because flipping one child bit changes precisely N p L physical arcs, the same cost for every child of that parent. To see the count, an antipodal pair of orbits of size pL contributes pL positive difference labels, each giving N directed edges in the realized connection orientation; their reversals are distinct unordered arcs.

Let Z=min(B,p-B) with B binomial(p,1/2). Its probability generating polynomial is
G_p(z)=2^(1-p) sum_(j=0)^((p-1)/2) binom(p,j) z^j,
and mean mu_p=p/2 - (p/2) binom(p-1,(p-1)/2)/2^(p-1),
by the elementary central-binomial telescoping of the expected absolute deviation. The repair distance D is a weighted sum of independent copies Z, with weight NpL for each lower parent pair. The S109 lower-depth shell counts give, at depths 2l-1 and 2l, exactly (p-1)p^(l-1)/2 parent pairs each, with lengths p^(l-1) and p^l respectively. Consequently
```
E z^D = product_(l=1)^(k-1)
 [ G_p(z^(N p^l)) G_p(z^(N p^(l+1))) ]^((p-1)p^(l-1)/2).
```
This is a literal arc-edit distribution (not a native Hamilton-path move tariff).

## Stable mean and concentration
The sum of lower orbit lengths over antipodal pairs is (p^(2k-2)-1)/2. Hence
```
E[D]/binom(N,2) = mu_p * (N/p - p)/(N-1)
 -> mu_p/p  as k grows at fixed p.
```
At p=5, mu=25/16, so the asymptotic repair fraction is 5/16. For large p the constant tends to1/2 with a central-binomial correction. Variance of the normalized distance tends to zero: sum L²<=p^(k-1) sum L, so after scaling squared weights by binom(N,2)^2 the bound is O_p(p^(-k+1)). Chebyshev thus makes the limiting edit fraction sharp in probability. The majority choice at each parent is a fair bit independent of the minority count (complement all p inputs), and independence across parents shows the closest lower tournament is uniform over its lower bank independently of D. This is a precise pushforward source law—not independent samples after a deterministic projection.

Historical cross-index: S109 ramified 4,24,124 bit growth, S84 guarded FUS promotion, and S75 uniform partition energy distinguish coherent physical repair from aggregate observer quotient. The p=5 correction speaks only to specified ramified symmetry, not all tournaments or native metagraph distance.
