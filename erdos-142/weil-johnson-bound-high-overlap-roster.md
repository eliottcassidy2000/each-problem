# Fixed-pair high-overlap roster has an absolute Johnson bound

Follow-up to [weighted shift roster](https://github.com/eliottcassidy2000/each-problem/commit/b42e0372422ec5d886c3e3a7fb16a52654f9f72d), not a new claim about the signed means.

Let A,B AP-free integer sets, |A|=|B|=s. For M distinct shifts h_i with |A∩(B+h_i)|>=αs define H_i={b∈B:b+h_i∈A}. For i≠j, H_i∩H_j parametrizes distinct pairs at fixed nonzero distance in A; no two such pairs can share a vertex (a 3AP would result), so |H_i∩H_j|<=floor(s/2). For each b let k_b be number of hits among the roster. Thus sum_b k_b>=Mαs and sum_b binom(k_b,2)<=binom(M,2)floor(s/2). Cauchy, with the quadratic lower bound increasing for average>=1/2, gives
M(α²−1/2)<=α−1/2
for α>1/sqrt2. Hence the high-overlap roster has cardinality bounded independently of m or s, not merely O(s) or AP-free. Example α=.73 gives at most6. The companion's threshold α>3/4 implies at most one by the sharper two-set intersection argument.

There is a strictly stronger integer version: binom(k,2)>=j k−j(j+1)/2 for all integers k,j>=0. For each 1<=j<=M−1 this gives
α <= (M−1)/(4j)+(j+1)/(2M)
(with an improved floor factor for odd s). In particular five shifts require α<=11/15 by j=3; any overlap above 11s/15 has at most four offsets, stronger than rounding continuous bound in that range. These are necessary finite incidence inequalities, not assertions that the optimum set systems come from AP-free translations.

Together with the earlier bound from disjoint 3APs, this prices a subset of low-repair shifts that are *very high* overlap. It is not a proof that every low-repair shift has overlap >1/sqrt2, and it does not handle varying shapes at each offset. Signed square/cube means remain open.

The certificate is the same named-point intersection map as the weighted roster, with the second moment retained before taking a scalar upper bound. It is structurally analogous to a constant-weight binary code with pairwise overlap restriction.
