# Five unresolved Sierpiński multipliers: forced cover complexity from dual prime clocks

As of the latest checked [PrimeGrid candidate list](https://www.primegrid.com/forum_thread.php?id=1647) and [Prime Pages glossary](https://t5k.org/glossary/page.php?sort=ColbertNumber), the only odd k below 78557 still awaiting a prime k·2^n+1 with n>=1 are 21181, 22699, 24737, 55459, 67607. The published [Helm–Moore–Samidoost–Woltman, Resolution of the Mixed Sierpiński Problem, Integers 8 (2008), A61](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/INTEGERS/papers/i61/i61.pdf) supplies genuine dual primes P=k+2^a for these values (Table 2).

The established dual-prime observation is that a finite covering must contain each dual prime. The classical Mycielski lower bound for irredundant congruence covers (see [Sun, 1996](https://doi.org/10.1090/S0002-9947-96-01674-1)) now gives a much stronger quantitative obstruction for all five. Here we give a direct marked-digit proof, an explicit escape compiler for finite sieve banks, and independently calculate the resulting bounds. No claim of novelty for the classical cover inequality itself.

## Marked negative clock lemma

Let C be a finite set of odd primes covering all positive n for k·2^n+1. A prime p not dividing k that ever divides a term occupies a single exponent residue class modulo d_p=ord_p(2). Primes which divide k never divide a term and can be dropped. Divisibility by 2 is impossible. Periodicity extends such a cover to all integer exponent residues, including negative exponents interpreted modulo the odd primes.

Suppose P=k+2^a is prime, a>=1. At n_0=-a,
    k·2^(-a)+1 = P·2^(-a) modulo each odd prime.
Thus P is the *only* possible covering prime at that mark. Any finite cover must contain P, and that class is essential.

Write D=ord_P(2)=∏q q^{e_q}, L=lcm_{p∈C} d_p and E_q=v_q(L). For each q|D, take the **distinct marked sibling points**
    n_{q,j,h} = n_0 + h L / q^{E_q-j},
       j=0,...,e_q-1, h=1,...,q-1.
These are all outside P's class because the difference has q-adic valuation j<e_q. All other effective classes miss n_0. A class covering one sibling must have q-adic order exponent >j: all other prime-power coordinates of that sibling coincide with n_0, and otherwise it would cover n_0. Hence that class cannot hit another sibling of a different prime coordinate, a different digit of the same prime, or another nonzero value at the same digit. For distinct digits the difference has valuation equal to the smaller digit, and for the same digit distinct h likewise; use the higher-order requirement of the class hitting the smaller digit. Different q are excluded by the unchanged coordinate.

Therefore each sibling needs its own prime:
    |C| >= 1+Σ_{q|D} e_q(q-1).
In particular for any prime q dividing D the cover needs at least q distinct primes with order divisible by q (P plus the q-1 siblings at digit zero). Each is congruent to 1 mod q. For odd q this forces some covering prime >=2q²+1. More generally a verified divisor of D suffices for the corresponding additive lower bound.

This proof also gives a constructive *escape from any bounded finite sieve bank*: if the bank omits P use n_0 modulo its lcm; if it includes P but has too few classes, use the siblings modulo the common lcm above. Each non-P prime kills at most one of those siblings, so a surviving residue can be located by excluding a single named point per class, rather than traversing the full period. Every positive integer in that residue rail avoids the entire given prime bank. This is a sieve escape, NOT primality; the periods may be enormous. The full problem still needs actual positive-exponent primes or a theorem transferring this obstruction to primality.

## Exact arithmetic on the four small published dual primes

Independently trial-divide P and each factor of P−1 to certify primality; compute D by stripping factors q when pow(2,D/q,P)==1. The resulting orders and bounds are:

| k | a | P | factorization of D | minimum size of ANY finite prime cover |
|---:|---:|---:|---|---:|
|21181|28|268456637|2²·7·9587737|9,587,745|
|22699|26|67131563|2·83·283·1429|1,794|
|24737|17|155809|2⁴·3²·541|549|
|55459|14|71843|2·17·2113|2,130|

Checks for the order: for each row, 2^D mod P is 1, while 2^(D/q) mod P for the listed q in increasing order is respectively:
- 21181: 268456636, 97843078, 268435456
- 22699: 67131562, 42569538, 10038455, 25144276
- 24737: 155808, 61261, 66429
- 55459: 71842, 1920, 52594.
These are complete factorization certificates of the orders.

## The large dual prime for 67607

Use the genuine published prime P=2^16389+67607; this analysis relies on the journal's primality verification, not an independently replayed ECPP certificate. An exact sieve of all 1,857,859 primes <=30,000,000, testing 2^16389+67606 modulo each, yields precisely the factors
    2, 3, 1913, 3472967, 13067773,
all with valuation one in P−1. Their product is A=520916913737011698. The residual cofactor has 16,331 bits and every prime factor exceeds 30,000,000.

Exact modular powering shows (2^((P−1)/q) mod P) != 1 for q=3,1913,3472967,13067773. For reproducibility the remainders of those four actual residues modulo 1,000,000,007 are 200960638, 56752483, 785845631, 256763680, respectively. For q=2 the residue is 1. Also 2^A mod P !=1 (residue modulo 1,000,000,007: 46952227). Consequently D has some prime factor >30,000,000, in addition to the four explicitly proved order factors. We do not need to factor that gigantic cofactor or determine D fully.

The marked-digit inequality now gives
    |C| >= 1+2+1912+3472966+13067772+30,000,000
        = 46,542,653.
In particular even a very large finite covering of 67607 is excluded by certified modular arithmetic.

### Portable arithmetic replay (Python, exact integer operations)
   
    from math import isqrt
    def prime_trial(p):
        return p >= 2 and all(p % d for d in range(2,isqrt(p)+1))
    def factors(n):
        f = {}
        p = 2
        while p*p <= n:
            if n % p == 0:
                f[p] = 0
                while n % p == 0:
                    n //= p; f[p] += 1
            p += 1 if p == 2 else 2
        if n > 1: f[n] = 1
        return f
    for k,a in [(21181,28),(22699,26),(24737,17),(55459,14)]:
        P = (1 << a)+k
        assert prime_trial(P)
        D = P-1
        for q in factors(D):
            while D%q == 0 and pow(2,D//q,P) == 1: D //= q
        assert pow(2,D,P) == 1
        assert all(pow(2,D//q,P) != 1 for q in factors(D))
        print(k,P,D,1+sum(e*(q-1) for q,e in factors(D)))
    P = (1 << 16389)+67607  # primality from published Mixed Theorem
    B = 30_000_000
    composite = bytearray(B+1)
    found = []
    nprimes = 0
    for q in range(2,B+1):
        if composite[q]: continue
        nprimes += 1
        if q*q <= B: composite[q*q:B+1:q] = b'\x01'*((B-q*q)//q+1)
        if (pow(2,16389,q)+67606)%q == 0: found.append(q)
    assert nprimes == 1857859
    assert found == [2,3,1913,3472967,13067773]
    A = 1
    for q in found:
        assert (P-1)%q == 0 and (P-1)%(q*q) != 0
        A *= q
    assert A == 520916913737011698
    for q in found[1:]: assert pow(2,(P-1)//q,P) != 1
    assert pow(2,A,P) != 1

    S = [3,5,7,13,19,37,73]
    assert all(pow(2,36,p)==1 for p in S)
    assert all(any((78557*pow(2,n,p)+1)%p==0 for p in S) for n in range(36))

All arithmetic assertions in this replay were checked independently using JavaScript integer modular powers (small-modulus scan with products below 2^53, BigInt for large modular powers). No conjectural factor of P−1 was used.

## Consequences and remaining proof gate

By the established elimination list for every other odd k<78557, and Selfridge's seven-prime cover for 78557, this proves that **78557 is the smallest positive odd multiplier admitting a finite covering set of at most 548 primes**. This is an unconditional bounded-cover classification relative to the published prior prime certificates. The only five exceptions to ordinary minimality would have to possess one of the enormous finite covers above, or have no finite covering at all. A sufficient conditional theorem for ordinary minimality is that any smaller Sierpiński multiplier must admit a cover of size <=548; such a theorem is NOT known, and finiteness alone would not imply bounded size. The [formal statement of Erdős problem 1113](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1113.lean) separately concerns existence of numbers without finite covers.

The new concrete direction is to develop an arithmetic height/cover bound for small multipliers using their dual marked exponent digits, or use the constructed sieve escapes to find actual Proth prime witnesses. A lack of a short covering, absence of small factors, a dual prime by itself, or primality at a powered multiplier is not a proof of the requested unrestricted minimality.
