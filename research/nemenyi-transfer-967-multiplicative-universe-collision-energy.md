# A formal-group universe constructor has an exact collision energy

[Source S90cp](https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b) has only a metadata change at the pinned commit; its title proposes a formal-group universe constructor. This theorem is an independent literal realization of the multiplicative idea, not an attribution to missing source prose.

For natural a,b use coupling x_a=(a−1)/(a+1); then x_a⊕x_b=x_ab. Thus any ordered-join Hamilton count construction multiplying H has the same intrinsic ambiguity as products. Let E(N) be the number of ordered (a,b,c,d) in [1,N]^4 with x_a⊕x_b=x_c⊕x_d, equivalently ab=cd.

**Exact formula**
 E(N)=N²+2 sum_{m=2}^N phi(m) floor(N/m)².
Proof write a=g u,c=g v with coprime u,v; equality forces b=h v,d=h u. Both g,h range independently up to floor(N/max(u,v)). For m>=2 there are 2phi(m) ordered reduced pairs with that maximum, and one pair at m=1. This covers every collision uniquely. In particular E(N)=(12/pi²)N² log N+O(N²). Indeed replacing floor² by (N/m)² costs O(sum phi(m)N/m)=O(N²). Using phi(n)/n=sum_{d|n}mu(d)/d, the sum_{m<=N}phi(m)/m²=(6/pi²)log N+O(1) by grouping divisors and the convergent series sum mu(d)/d²=1/zeta(2); the error term uses absolute convergence of sum log(d)/d². The collision probability of two independent uniform input pairs is therefore ~12 log N/(pi² N²).

This proves a literal product ambiguity even when the Cayley chart itself is injective. It is not a complexity lower bound on factoring or a proof of prime realization. The count applies to any injective recoding of products, including a commutative formal-group sum, and quantifies the difference between named inputs and scalar output. It complements the team's sevenfold and ordered-join constructions: output multiplication preserves a scalar but not the full named cover bank.