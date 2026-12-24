# Transfer 253/5415 — Opus S60: a second perfect hermit, a complete inverse-fibre search and prime-power exclusion

**FINITE-EXACT refutation of the archived HYP-9415/HYP-9417 predictions.** The seventh even perfect number, 137438691328, is its own only aliquot source. This is a second perfect hermit after 28, not a claim that these are the only two. Historical [S60](https://github.com/eliottcassidy2000/math/commit/6ec7fc218bbbab0ebab6cb423eb1ea741b3f794a) and [HYP-9417](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9417-legality-language-injectivity-goldbach-dependent-decay-and-perfect-hermits.md) explicitly predict a companion of the seventh perfect number despite the truncated shape census. The exact inverse search below has no bound on number of factors, exponents, or source magnitude other than proved monotonicity. No priority claim outside this repository.

## Exact recurrence

Let C be the product of an ordered prefix of prime powers; A=s(C), B=σ(C). For a new prime q coprime to C, define F_k(q)=s(C q^k). Multiplicativity gives
F_k=A q^k+B(1+q+...+q^(k−1)), F_0=A, F_(k+1)=q F_k+B.
The updated σ is B(1+q+...+q^k). All coefficients nonnegative. For C=1, A=0 and k≥2, strict monotonicity still holds. For C>1 and k≥1 it holds. This proves:

1. A last prime factor of exponent k is retrieved by the unique integer root of F_k(q)=N, using doubling plus binary search and a primality test; for k=1 and C>1 directly q=(N−B)/A.
2. A nonfinal prime q of exponent k is eligible only if s(C q^k r^j)≤N for the least allowable larger prime r and least allowable exponent j. The expression is increasing in q,r,k,j, by its positive-coefficient product expansion. If this lower bound exceeds N all larger q (or k) are impossible.
3. For even N, an odd source must be a square: σ(n) is odd iff an odd n has every prime exponent even. Enumerate odd prefixes, even exponent k≥2 and take r=q+2, j=2 as a safe lower bound. At the root C=1 start at 3. No nonfinal q exceeds N^(1/3), since s(q² r²)≥q²r≥q³. Test the final roots by trial division.
4. For an even source start C=2^a, with σ(C)=2^(a+1)−1≤N (pure powers of two have odd aliquot sum). Enumerate odd primes in increasing order, k≥1; take r the next prime, j=1. Since s(C q r)≥A q r≥q r, nonfinal q<√N. Thus a prime sieve through 400000 suffices for all internal factors here. Any tested last prime q≤N, so the same sieve suffices for deterministic trial-division primality. No truncation of the source factorization.

Uniqueness of the sorted prime factorization makes this an exhaustive, disjoint recursive search. In particular a surviving branch with arbitrarily many factors cannot be omitted: it passes the necessary inequalities at every nonfinal prime.

## Exact results

| Mersenne exponent p | N | entire inverse fibre | even-prefix nodes | odd-prefix nodes |
|---:|---:|---|---:|---:|
|2|6|6, 25|1|1|
|3|28|28|3|1|
|5|496|496, 652|23|2|
|7|8128|8128, 10682, 10828|155|7|
|13|33550336|33550336, 44655764|53133|154|
|17|8589869056|8589869056, 8623554304|2929388|1140|
|19|137438691328|137438691328|22586555|3054|

For p=19 the independent recurrence audit retained the proper sum A rather than recomputing σ−n, used Horner recursion, screened even final exponents whenever B was odd, and independently tested primality: 22586555 prefixes, 586813 last-prime tests, only 2^18·524287. The primary search tested 592991 eligible final-root or linear candidates; the odd-square search tested 3389 final roots. Exact full fibres therefore refute the named conjectural claim that the seventh perfect number has a companion, and establish that the sixth perfect number has exactly one companion.

## All-rung odd prime-power obstruction (PROVED)

Suppose N=2^(p−1)(2^p−1), with 2^p−1 prime, and an odd prime-power source q^k. By parity k=2b. Then
N = (1+q+...+q^(b−1))(q^b+1).
If b is even, q^b+1≡2 mod8. It is greater than 2, so its only permissible factorization into factors of N is 2(2^p−1). This forces q^b=2^(p+1)−3≡5 mod8, contradicting q^b≡1 mod8. If b>1 is odd, the first factor is odd and >1, hence must be the sole odd prime 2^p−1. The second factor would have to be a power of two, but q^b+1=(q+1)(q^(b−1)−q^(b−2)+...−q+1) has an odd factor >1. Thus b=1. Now q=N−1=(2^(p−1)−1)(2^p+1), composite for all p≥3. At p=2, q=5 and s(25)=6. This proves exactly one odd prime-power source across all even perfect numbers. It does not rule out more complicated odd-square sources at untested rungs.

## Reproducible pseudocode

All arithmetic is integer, q and r are strictly increasing. For even branches, P contains every odd prime up to floor(sqrt(N))+1; for odd branches one may use the same list. The continuous roots are never accepted without exact equality and primality.

```python
def F(C,S,q,k):
    z=q**k
    return S*((q*z-1)//(q-1))-C*z

def visit(C,S,i,odd_square):
    lo=P[i]
    E=2 if odd_square else 1
    if C>1 and S-C==N: yield C
    for k in range(E,infinity,E):
        if F(C,S,lo,k)>N: break
        q=least_integer_at_least_lo_with_F_at_least_N(C,S,k)
        if F(C,S,q,k)==N and is_prime_by_trial_division(q):
            yield C*q**k
    for j in range(i,len(P)-1):
        q,r=P[j],P[j+1]
        for k in range(E,infinity,E):
            z=q**k
            c=C*z
            s=S*((z*q-1)//(q-1))
            if F(c,s,r,E)>N: break
            yield from visit(c,s,j+1,odd_square)
        if F(C*q**E,S*((q**(E+1)-1)//(q-1)),r,E)>N: break

# even source
for a in positive_integers:
    C=2**a; S=2*C-1
    if S>N: break
    yield from visit(C,S,0,False)
# odd source
yield from visit(1,1,0,True)
```

Use the last-root linear shortcut for even k=1. For the primary odd run internal q was scanned over odd integers, primality-tested after the conservative q+2 lower-bound test. The displayed monotone pseudocode equivalently uses the next actual prime. The audit of even p=19 used the same exact mathematical pruning with separate A,B recurrences. Exact search is exponential in general; this is a finite certificate and not an asymptotic density estimate.

## Source and bridge distinctions

- [S60's two-ray address ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_table_untouchable_primes_chains_seven_twentyone_20261026.md): the prefix keeps actual prime powers rather than a valuation-only ray, preventing the same target from being lost under overlapping source shapes.
- [Guarded cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_guarded_cycles_20261014e.md): exact affine source rule becomes the final-factor observer; higher exponents use the Horner recurrence.
- [Rare six](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-root/RARE_SIX.md): the prime-square contact becomes a complete prime-power exclusion through the factorization above.
- [Peer residue-only packing versus integer carry](https://github.com/eliottcassidy2000/each-problem/commit/ab95a69114a7df0af03b99e7c7072a7c19f7ad7f): analogous need to verify the literal integer equality after structural relaxation. No transfer of the AP-packing result to aliquot primes is asserted.

Open: all further perfect fibres, non-prime-power odd sources at larger rungs, and all Gilbreath continuation benchmarks.
