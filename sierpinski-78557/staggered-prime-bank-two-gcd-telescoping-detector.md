# Two-GCD detector for a staggered Sierpiński prime bank

2027-01-02. Extends the peer's [five-lane staggered generalized Fermat chain](https://github.com/eliottcassidy2000/each-problem/commit/2e1746f567d215e81d2e61bf014889acbbe5f5ab). This is an exact prime detector, not a local covering sieve. It removes the per-lane checkpoints and the concern about off-diagonal hits, once the base exponent is sufficiently large relative to the offsets.

## The interval product and composite obstruction

Let finitely many distinct odd positive k_i be given, with stagger offsets d_i>=0 and D=max d_i. Set N_i=1+k_i 2^(n+d_i), P=prod_i N_i, K=lcm_i k_i (odd). Suppose each k_i 2^d_i <= 2^n and all N_i=5 mod12 (as holds for the named bank). Write A=3^(K 2^(n-1)) modulo P. Then

G = gcd(P,A^(2^(D+1))-1) / gcd(P,A-1)

is exactly the product of those N_i which are prime.

Indeed the elementary Fermat telescoping identity gives
A^(2^(D+1))-1=(A-1)*prod_{j=0}^D (3^(K 2^(n+j-1))+1).
The quotient of the two gcds is exact even with repeated prime powers: A-1 and the remaining product are coprime at all odd primes (if A=1 mod q, all the subsequent plus factors are 2 mod q), and P is odd.

Any prime q dividing the remaining product has exact 2-adic valuation n+j of ord_q(3), hence q=1 mod 2^n. If q divides any N_i, its cofactor is also 1 mod 2^n. Were that cofactor >1, N_i would be >=(2^n+1)^2. But N_i<=2^(2n)+1 by the size assumption, contradiction. Therefore q=N_i and this N_i is prime. This argument covers every *off-diagonal* checkpoint, not just the named one. A detected prime cannot appear as a proper factor in another lane, by exactly the same argument. Since the N_i are distinct, there is no multiplicity ambiguity.

Conversely for prime N_i=5 mod12, Euler's criterion gives 3^(k_i 2^(n+d_i-1))=-1 mod N_i. The multiplier K/k_i is odd, so the prime is captured at its named checkpoint. Thus both directions and the exact product identity hold.

The divisor argument does not require a coprime prime bank or pre-sieving beyond excluding 3 from each N_i; nor does it claim a prime exists. The only arithmetic premise besides the size of shifts is the indicated base-3 character for primes (other bases can be used if the appropriate character is known).

## Actual five-lane application

The peer's offsets (22,0,9,0,13) for (21181,22699,24737,55459,67607) have max k_i*2^d_i=88,839,553,024<2^37. Thus for n>=37, including every n=118 mod360 in the live bank, the theorem applies. Compute one exponentiation 3^K mod P, n-1 preliminary squarings, a first gcd, then D+1=23 more squarings and a second gcd. No stored intermediate checkpoint or individual lane gcd is required; division gives the product of every actual prime witness in the bank, and ordinary exact divisibility by each N_i identifies it.

Replay: 300 deterministic small distinct-multiplier staggered banks, 1,500 terms at n=10..14 and offsets 0..4, all 353 prime hits identified exactly by independent trial division. The actual n=118,478,838,1198,1558 staggered banks all give G=1, consistent with prior searches.

Pseudocode:
```
P = product(k[i]*2**(n+d[i])+1)
K = lcm(k[i])
A = powmod(3,K,P)
repeat n-1: A = A*A mod P
g0 = gcd(P,A-1)
repeat max(d)+1: A = A*A mod P
g1 = gcd(P,A-1)
G = g1/g0
```

This compresses interval localization into two exact endpoint reads, not a probabilistic aggregation of per-term tests. The product modulus is substantially larger than a single lane, so no wall-clock speedup over specialized LLR/Proth software is implied. It is an alternate and compact arithmetic certificate route; the unsearched prime witnesses for the five remain the open task.
