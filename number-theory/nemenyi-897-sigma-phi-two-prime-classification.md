# The exact sigma(n)=2n+phi(n) cut for squarefree and one odd prime

Archive S116n31 https://github.com/eliottcassidy2000/math/commit/15144b712bab52937c4e9f2be8be7ac0574437b7. We classify all squarefree n and all n with at most two distinct prime factors (including odd n).

First squarefree n: if n odd with at least two primes both σ(n),φ(n) divisible by 4 but 2n is not. If n even squarefree and has r≥4 primes, both sums divisible by 2^(r−1)≥8, while v₂(2n)=2. One prime cannot qualify, since σ(p)−φ(p)=2. Two distinct primes p,q require p+q=pq, equivalent (p−1)(q−1)=1, impossible. For n=2pq with p,q odd, equality is (p−2)(q−2)=5 by expanding products, so {p,q}={3,7}. n=1 fails. Hence 42 uniquely qualifies among squarefree integers.

For an odd prime power or product of two distinct odd prime powers n, σ(n)/n< p/(p−1)·q/(q−1)≤(3/2)(5/4)=15/8<2, with absent factor interpreted as 1. Powers of two likewise have abundance <2. So with ≤2 prime factors only n=2^a p^b, p odd, a,b≥1 remains. Comparing σ(n)/n<2p/(p−1) against 2+φ(n)/n=2+(p−1)/(2p) forces (p−1)^2<4p, p=3 or 5. Rearrange the equation exactly:
    p^(b−1)[2^(a−1)(−p²+6p−1)−p²] = 2^(a+1)−1.
At p=3 bracket=2^(a+2)−9; positivity forces a≥2, equality of bracket/right at a=2 gives b=1, and for a≥3 bracket exceeds right. At p=5 bracket=2^(a+1)−25; positivity forces a≥4; right/bracket≤31/7<5, so b=1, impossible since bracket/right differ by 24. Thus 12 is the unique solution among all integers supported on ≤2 primes.

Additional odd obstruction: an odd n with ≥2 distinct primes necessarily has precisely one prime p of odd exponent b, and p≡b≡1 mod4. Indeed φ divisible4, σ≡2 mod4 from the equation, so precisely one odd-exponent factor has v₂σ=1, equivalent to p+1 and b+1 having valuation1 by the odd-base geometric sum LTE (all even-exponent factors have odd σ). This retains both the exponent and the prime mark; not a complete classification of unrestricted n.
