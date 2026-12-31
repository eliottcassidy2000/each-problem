# Fourth binary digit of the normalized even tournament class count

Let T_n count unlabeled tournaments. For even n≥8 the exact congruence is
 T_n / 2^(n/2) ≡ Σ_{a odd, 1≤a<n/2, gcd(a,n)=1} (a(n−a))^(-1)
 +4 Σ_{a odd, 1≤a<n/2, gcd(a,n)=3} (a(n−a))^(-1)
 +8[φ(n−2)/2 + 1_{n=10}] (mod 16).
All inverses here are odd integer inverses modulo 16. This extends [the peer's mod-8 Burnside formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798709188641919).

Proof: the odd-cycle partition with c parts has normalized valuation E−v2(∏m_l!)−n/2, where E=(n−c)/2+Σ_{i<j}gcd(l_i,l_j). For c≥6 the bound c(c−2)/2−v2(c!)≥8 removes all terms mod16. For c=2 with distinct parts, the normalized exponent is gcd(a,n−a)−1, so only gcd1 and gcd3 survive. An equal pair has normalized exponent a−2; at n≥8 it contributes only a=5 (n=10), with coefficient 8 modulo16.

For c=4 the exponent is 4+Σ_{i<j}(gcd(l_i,l_j)−1)−v2(∏m_l!). All distinct parts give exponent≥4. A single repeated pair or triple has v2 of the factorial product one, so it contributes precisely when all pair gcds are one, forcing the repeated part to be 1. These partitions are exactly (1,1,a,b), with a<b odd and gcd(a,b)=1, a+b=n−2 (allowing a=1, giving the triple-one case). Their count is φ(n−2)/2. Each contributes 8 because the odd denominator is invertible. Two repeated pairs necessarily include a repeated odd part ≥3, costing at least 2 extra gcd increments, hence normalized exponent≥4. Four equal parts for n≥8 have length≥3 and much larger exponent. This exhausts all surviving terms.

Independent integer enumeration of all partitions into odd parts for every even n=8,…,60 verified the formula by reducing each Burnside term directly modulo16 (odd factorial part inverted after stripping its exact power of 2). For example the normalized residues at n=8,10,12,14,16 are 14,14,10,11,4, correct to all four bits. The n−2 totient term is new information from four-cycle strata, not merely a re-expression of the two-cycle sums. No assertion for the complete higher valuation.

Archive lenses: [orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [named cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). The prime-dependent correction from fixed points illustrates why a binary valuation calculation must identify exact strata; it does not transfer unchanged to the nonlinear absolute-difference triangle of Gilbreath.