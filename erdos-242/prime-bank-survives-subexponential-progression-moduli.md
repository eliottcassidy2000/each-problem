# Erdős–Straus: the short prime-modulus bank survives progression conditioning

Fix m≥4 and 0<β<1. For a sufficiently small fixed c=c(m)>0 put K=floor(c log X). Uniformly over 1≤B≤exp(K^β) and gcd(a,B)=1, the number of primes p∈(X,2X] in the progression a mod B with no witness in the prime-modulus Type II subbank Y≤K is
```
≪_{m,β} X/[φ(B) log X] · exp(−c_{m,β}(log log X)²).
```
The same is therefore an upper bound for full-window misses. For a fixed B this is a bound on the conditional miss proportion as well by the prime number theorem in progressions. For growing B it is an absolute bound on the progression's usual prime-count scale, not a relative estimate without a lower bound for its prime count. Erdős #242 remains open.

**Proof.** Use the [prime-modulus first-hit law](https://github.com/eliottcassidy2000/each-problem/blob/2770f9ca4932ea5a9400e5d7c16f3c7e90f78b0e/erdos-242/prime-modulus-first-type-ii-hit-law.md): for q=mY−1 prime the hit fraction h_q among units is the number of distinct divisor residues of Y² divided by q−1. The known dyadic estimate gives ∑h_q ≍_m log Z on (Z,2Z]. Also h_q≪_ε q^(−1+ε) by the divisor bound. Choose β<γ<1 and retain only K^γ<q≤mK−1 with q∤B. The full interval contributes ≫_{m,γ}(log K)² by disjoint dyadic blocks. At most K^β/(γ log K) of these primes can divide B, and their whole lost mass is O(K^(β−γ(1−ε))/log K)=o(1) upon taking ε sufficiently small.

Write Q for the product of retained primes. Chebyshev gives log Q≪_m K, so c can be chosen such that BQ≤X^(1/2) for large X. Among the unit classes modulo BQ lifting a, the miss fraction is exactly ∏(1−h_q)≤exp(−c_{m,β}(log K)²) by CRT and the estimate above. The [Montgomery–Vaughan Brun–Titchmarsh inequality](https://www.cambridge.org/core/journals/mathematika/article/abs/large-sieve/2B0269C6D6662EED351C6C06AA8D62ED) bounds the number of primes ≤2X in each such class by O(X/(φ(BQ) log X)). Multiply by the number of classes and use gcd(B,Q)=1. The order condition in the divisor parametrization holds since p>X>mK².

**Scope.** Finite congruence conditioning cannot account for a substantial fraction of misses on its usual prime-count scale, even when the conditioning modulus grows subexponentially in log X. This does not show that the miss set is empty or give a shorter worst-case first hit. Removing a factor that divides B is essential: in that row a mod B fixes the very coordinate on which the CRT randomness acts.
