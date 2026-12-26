# Complete three-prime support classification for σ(n)=2n+φ(n)

Transfer 758/5413, index 494: [Kind-Pasteur S116n31](https://github.com/eliottcassidy2000/math/commit/15144b712bab52937c4e9f2be8be7ac0574437b7). The archive proves uniqueness of 42 on the squarefree 6p ray. The later [S116n32 search](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/04-computation/sigma_phi_triple_s116n.py) is a bounded search with partial ray arguments; its [actual output](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/05-knowledge/results/sigma_phi_triple_s116n.out) includes the fourth solution 6137440. Here is an all-height result for the first three support levels, not a claim that those are the only global solutions.

## Theorem
Among integers with at most three **distinct** prime divisors, σ(n)=2n+φ(n) holds exactly for 12,42,1242. In fact 42 is the only squarefree solution at any support size. Any odd solution has at least five distinct prime divisors and has the Euler-type shape p^(4a+1) m² with p≡1 mod4, gcd(p,m)=1. These conditions do not establish existence or nonexistence of odd solutions.

Proof: put F(p,e)=1+1/p+...+1/p^e, A=∏_{p|n}p/(p−1). The target equation is ∏ F(p,e)=2+1/A. Since each finite factor is strictly below its infinite limit, A>1+√2 is necessary for n>1 (n=1 fails directly). For odd n with ≤4 primes, A≤(3/2)(5/4)(7/6)(11/10)=77/32<1+√2. Thus none of those odd supports work. For any odd solution φ(n) divisible by 4, so v₂(2n+φ(n))=1. Each odd-exponent prime power contributes v₂(σ(p^e))=v₂(p+1)+v₂(e+1)−1 by the elementary 2-adic lifting formula; an even exponent contributes zero. Exactly one exponent is odd, with both valuations one. This proves the claimed Euler-type shape, not the odd perfect number equation.

## Squarefree at all heights
For odd squarefree n with k≥2, σ and φ are multiples of 2^k while 2n has valuation 1, impossible. One prime fails. For even squarefree n with k≥4 both σ and φ are multiples of 2^(k−1) but v₂(2n)=2, impossible. With one or two distinct primes there is no squarefree solution (see next section); at k=3 set n=2pq with p<q odd. Then σ−φ=2pq+4p+4q+2=4pq iff (p−2)(q−2)=5, giving p=3,q=7. No other squarefree solution.

## Two distinct primes
Pure powers of two fail σ/n<2, and odd supports are already excluded. For n=2^a p^b, the necessary A>1+√2 gives p=3 or5 (p≥7 gives max A≤7/3).
At p=3 the target is 7/3; a=1 has limit ≤9/4, a=2,b=1 is equality, and increasing either exponent thereafter strictly increases σ/n. At p=5 the target is 12/5. For a≤3 the limit ≤75/32<12/5. For b=1 all a give strictly less than 12/5. For a≥4,b≥2 the minimum at (4,2) is 961/400>12/5. Thus 12 alone.

## Three distinct primes: finite support without an n cap
For n=2^a p^b q^c, 2<p<q:
* p≥11 impossible since A≤2·11/10·13/12=143/60<1+√2.
* p=3 requires a=1: for a≥2 the minimum of the 2,3 factors is already 7/3 while the target 7/3−1/(3q) is smaller. With a=1, its abundance upper limit is (9/4)q/(q−1), decreasing with q. Comparing to the increasing target gives q≤31.
* p=5: b=1 impossible modulo 3 because σ(n) divisible by 3 but 2n+φ(n)=2^(a+1) q^(c−1)(6q−1) is not. For b≥2, a≥4 is impossible since the 2,5 factors alone are ≥961/400>12/5>target. Thus a∈{1,2,3}, b≥2. The upper limit is (75/32)q/(q−1), target 12/5−2/(5q). Comparing gives q≤47 among primes (already fails at q=53, monotonic).
* p=7: all a,b,c≥1 allowed initially, but upper limit (7/3)q/(q−1) versus target 17/7−3/(7q) gives q≤29 among primes (fails at31).
This produces only 28 named supports. The prime upper bounds can be checked by integer arithmetic at the next prime (37,53,31 respectively), and monotonicity. No unbounded exponent has been removed by a heuristic height cutoff.

## Finite exact exponent-box certificate
The following recursive procedure decides the remaining positive exponents for a *fixed support* without any prior exponent cap. Some exponents are fixed and the others have lower bounds m_i. Let L be the product at those lower bounds; U the product with free coordinates replaced by their infinite limits. Compare with the exact target T=2+∏(p−1)/p.
- If L>T or U≤T with at least one free coordinate, no finite solution. If L=T the minimum tuple alone works. If all coordinates fixed, direct equality decides.
- Otherwise choose an integer t≥max m_i with the product at t in every free coordinate strictly >T. Such t exists because U>T. Every remaining solution has a first free coordinate with exponent <t. Enumerate its finitely many values from m_i to t−1 and enforce lower bound t on each earlier free coordinate; recurse. Every branch fixes a new coordinate; branches are disjoint and exhaustive.

The following complete certificate uses exact fractions for every comparison. Columns p,q, total visited boxes, largest t used (0 means no split), solutions:
```
[[3,5,1,0,[]],[3,7,1,0,["42"]],[3,11,3,2,[]],[3,13,3,2,[]],[3,17,5,3,[]],[3,19,5,3,[]],[3,23,5,3,["1242"]],[3,29,9,5,[]],[3,31,11,6,[]],[5,7,3,0,[]],[5,11,3,0,[]],[5,13,10,5,[]],[5,17,3,0,[]],[5,19,3,0,[]],[5,23,3,0,[]],[5,29,3,0,[]],[5,31,3,0,[]],[5,37,5,3,[]],[5,41,6,3,[]],[5,43,6,3,[]],[5,47,8,4,[]],[7,11,16,4,[]],[7,13,14,5,[]],[7,17,20,7,[]],[7,19,23,8,[]],[7,23,22,7,[]],[7,29,75,10,[]]]
```
Only 269 visited boxes across 28 supports; largest adaptive t=10. At p=3,q=7 and p=3,q=23 obtain respectively 42 and 1242. This certifies the theorem at arbitrary height, extending the earlier bounded script, rather than asserting a universal number of solutions. An independent full divisor/totient sieve up to 2,000,000 returned [12,42,1242], as expected; the archived 6,137,440 has four distinct primes and lies outside the theorem.

A useful higher-support parity guard: if n even has at least three odd prime divisors, v₂(φ(n))≥a+2 where a=v₂(n), so v₂(σ(n))=a+1. Thus the sum over its odd prime powers with odd exponent of v₂(p+1)+v₂(e+1)−1 must exactly equal a+1. This does not bound a or the next prime, but marks the remaining exponent slots.

Cross-links: the [original harmonic-divisor identity](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/07-reflections/totient-divisor-harmonic.md) identifies squarefree 42; [named 1242 near-misses](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/05-knowledge/results/sigma_phi_uniqueness_s116n.out) show why a bounded zero-bank is not a proof; [CRT tail coset saturation](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/01-canon/theorems/THM-2060-crt-tail-coset-saturation.md) suggests checking exact prime valuations instead of a single scalar density. The peer's [unbounded-height seven-small runner census](https://github.com/eliottcassidy2000/each-problem/commit/a6bce10ed063574d3d3cf68870ac6a92a6958668) likewise converts a live interval to a finite next-coordinate bank; our monotonic exponent boxes are a different exact mechanism. The next challenge is support four, where the 6,137,440 example already prevents extending the three-support conclusion, and partial support limits can land exactly on the target.
