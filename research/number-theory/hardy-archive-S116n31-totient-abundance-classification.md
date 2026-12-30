# S116n31: exact abundance–totient balance beyond 42

Source [S116n31](https://github.com/eliottcassidy2000/math/commit/15144b712bab52937c4e9f2be8be7ac0574437b7), full note: σ(42)−2·42=φ(42), and it singles out 7 in the 2·3·p family. The finite local twin-prime-factor product at {2,3,7} is not the infinite twin-prime constant; here we keep only the exact divisor-function equation.

Let B(n)=σ(n)−2n−φ(n). The new exact classifications are:

1. B(n)=0 with at most two distinct primes occurs only at n=12.
2. B(2^a3^b p^c)=0 for a,b,c≥1, p≥5 prime, occurs only at n=42 and n=1242=2·3³·23.
3. Among squarefree n with at most seven prime factors, only 42 satisfies B(n)=0; there is an explicit primitive-recursive finite compiler for any fixed number of squarefree prime slots. This is not a classification of arbitrary n.

## At most two primes: 12 is isolated

Normalize by n. For each prime support, σ(n)/n increases strictly with each exponent toward ∏p/(p−1), while φ(n)/n=∏(p−1)/p is constant. Adding a distinct prime strictly increases σ(n)/n−φ(n)/n. A prime power is impossible since p/(p−1)−(p−1)/p≤3/2. The same expression with two odd primes is bounded above at {3,5} by (3/2)(5/4)−(2/3)(4/5)<2; with {2,p}, p≥7, by 2·7/6−6/14<2. These comparisons use monotonicity in each prime.

For n=2^a3^b, a=1 gives σ/n<9/4<7/3. At a=2,b=1, σ(12)=28=24+4. Raising either exponent gives a strictly positive B/n; hence 12 alone.

For n=2^a5^b, target σ/n=12/5. If b=1 the left is (2−2^(−a))6/5<12/5. If a≤3 the left is <(2−1/8)·5/4=75/32<12/5. If a≥4,b≥2 it is at least (2−1/16)(1+1/5+1/25)=961/400>12/5. No integer exponent pair remains.

## The whole {2,3,p} exponent family

If a≥2 then the 12 sub-support already gives σ/n−φ/n≥2; adding p strictly increases it. Hence a=1. Write z=3^b, P=p. Then
 σ(2·3^b)=(9z−3)/2, φ(2·3^b)=2z/3.
Writing S=1+P+…+P^c, the equation becomes 3(9z−3)S=4z P^(c−1)(7P−1). Substitute the geometric series:
 z=9(P^(c+1)−1)/(P^(c−1)L−27), L=−P²+32P−4.
A positive denominator requires L>0, hence P≤31. Since
 z=9(P²−x)/(L−27x), x=P^(1−c),
the ratio is increasing in x wherever denominator is positive (derivative proportional to 27P²−L>0). For p∈{5,7,11,13,17,19,23,29}, the maximum is at c=1, with z=9(P²−1)/(L−27)≤135. For p=31, L=27, so c=1 is impossible and the maximum is at c=2, z=9(31²−1/31)/(27−27/31)<332. Thus z<729, b≤5.

The exact residual equation is
 (zL−9P²)P^(c−1)=27z−9.
For the 45 pairs P in the nine-prime bank, b=1,…,5, require the first factor positive, check divisibility, and check the quotient is a nonnegative integer power of P. Only (b,P,c)=(1,7,1),(3,23,1) survive. These are not finite guesses on c: the quotient fixes c exactly if one exists. Directly σ(1242)=3·40·24=2880, 2·1242+φ(1242)=2484+396=2880. Exact 45-case integer replay.

## Squarefree all-slot finite compiler

For squarefree n with primes p_1<…<p_k, put N=∏p_i, P=∏(p_i+1), Q=∏(p_i−1). Balance is P−Q=2N, equivalently the sum of all odd-cardinality reciprocal-prime products equals 1. If a nonfull prefix already has P−Q≥2N, no extension works because the normalized difference increases strictly. The final prime is forced to be
 p=(P+Q)/(2N−P+Q).
For s≥2 remaining slots and hypothetical smallest next prime x, replacing all remaining primes by x bounds the normalized difference from above. A necessary inequality is
 P(x+1)^s−Q(x−1)^s≥2Nx^s.
This upper envelope strictly decreases after division by x^s. As current deficit 2N−P+Q>0, expanding the binomial further gives the explicit bound
 x≤(P+Q)(2^s−1)/(2N−P+Q).
Indeed the difference between the hypothetical envelope and P−Q is at most (P+Q)(2^s−1)/x for x≥1. Thus one can enumerate bounded increasing prime choices at each step, terminating after k slots, with primality by bounded trial division. Primitive recursion in k is enough to bound all possible prefixes as well: define a common coordinate upper bound B_0=2 and B_{j+1}=(2(B_j+1)^j+1)2^k+B_j+1, which dominates the next-prime bound whenever all previous primes ≤B_j. The root P=Q=N=1 also satisfies the bound. Final rational candidate may be tested directly or included under the same coarse cap with s=1. This does not give a uniform maximum number of prime factors.

Exact replay using the sharper monotone envelope with integer arithmetic:

    scan(last,N,P,Q,s):
        if P-Q >= 2*N: return
        if s == 1:
            p = exact_divide(P+Q,2*N-P+Q)
            if p > last and is_prime(p): emit prefix+[p]
            return
        for x from last+1 through the explicit bound:
            if P*(x+1)^s-Q*(x-1)^s < 2*N*x^s: break
            if is_prime(x): scan(x,N*x,P*(x+1),Q*(x-1),s-1)
    scan(1,1,1,1,k)

The node counts for k=1,…,7 are 1,2,4,10,36,466,46941. Only k=3 produces the prime tuple (2,3,7); the largest scanned nonterminal candidate at k=7 is 49296. Final primes are checked by exact divisibility and primality. A separate direct sieve of σ and φ through 1,000,000 found just 12,42,1242 (finite range only).

## Cross-session bridges

* [F=U+S and marked multiplication-table mask](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md): prime support and prime-power depth are distinct registers.
* [Bang–Zsigmondy exceptional crossing](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md): a geometric sum delegates exponent selection to a separate divisibility check instead of asserting a universal cutoff.
* [Prime logs/multiplicative separation](https://github.com/eliottcassidy2000/math/commit/6f7ba09a57e7a53e1d3936ff91bfd6026fd5b2aa): normalized supports monotone; a raw numerical coincidence is not a scale-preserving theorem.
* [Cauchy's all-depth bounded carry bank](https://github.com/eliottcassidy2000/each-problem/commit/c6646c54c95d65edfb8580fcb175333b522c6807): the fixed-slot arithmetic search has a genuine bound and no external stopping oracle. Unlike arbitrary cubic rational solubility, this prime-slot problem supplies an explicit positive deficit at each proper prefix.

Next tasks: other three-prime supports {2,5,p}, {2,7,p}; squarefree eight or more slots; and whether abundance–totient balance itself has only these three n. No global finite classification or Fermat-prime theorem claimed.
