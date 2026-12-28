# Aliquot collision persistence under prime multipliers

Source: [Session66 weighted divisor/F1 bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-root/DIVISOR_F1_BRIDGE.md). Its equal-output relation is not a multiplicative congruence. The following exact law distinguishes one-prime persistence from multiple-prime failure.

Let n≠m with s(n)=s(m)=a and n,m>1, and write U_p(n)=n/p^(v_p(n)). For every prime p and t>=1,
s(p^t n)=p^t a + ((p^t−1)/(p−1)) sigma(U_p(n)).
Subtract the two formulas: collision persists for any t>=1 iff sigma(U_p(n))=sigma(U_p(m)), and this criterion is independent of t. Derivation: sigma(p^(e+t))=p^t sigma(p^e)+(p^t−1)/(p−1).

Call a prime silent if this criterion holds. At most primes dividing nm are silent, and they must have unequal valuations: a prime with equal valuations in n,m divides their different total sigma values by the same factor. Two silent primes cannot cooperate to keep the collision. More generally let k be a positive integer all of whose distinct prime factors are silent. Then s(kn)=s(km) iff k has at most one distinct prime factor.

Proof: let R=sigma(n)/sigma(m)=(n+a)/(m+a)≠1. For each silent p, sigma(p^e)/sigma(p^f)=R where e=v_p(n),f=v_p(m). Expand sigma(kn) via the displayed prime-power identity at every p|k. The leading term k sigma(n) minus kn gives k a on both sides. Every singleton selection in the expansion has equal values by the individual silence criterion. For a selected subset B of the prime support, the ratio of the positive coefficients in the n and m expansions is R^(1−|B|), because each selected sigma(p^e) in the denominator has ratio R. All terms with |B|>=2 therefore contribute a nonzero signed difference of the same sign, so cannot cancel. This proves the claim.

Example: s(6)=s(25)=6. The prime 2 is not silent since sigma(3)=4 and sigma(25)=31 differ; the prime 5 is not silent because sigma(6)=12 while sigma(1)=1. The criterion can be tested without recomputing any multiplied aliquot sums. No infinitude of silent collision pairs is asserted. The theorem is conditional on the given collision and its named primes, not on any unproved aliquot density.
