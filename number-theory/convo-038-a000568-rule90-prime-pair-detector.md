# Corpus 38: exact prime-pair detector in the even A000568 Rule-90 tape

Source coverage: convo.md passage 38, lines 19622–20427, bytes [498170,514158), SHA256 664f8845deebd29a007017e08d6799b49273315def8c5985023d7f78a31ab94e. Entire range read/hash verified. The passage connects digit-cube loss of cyclic carry, exponent comparison, the 23-apex construction, odd/even A000568 bits and the F4 packet. This installment makes an analytic arithmetic link from the even tape to prime-pair problems and distinguishes leading and second-order observations.

## Input theorem and scope

Use the archive's [even-sector leading bit calculation](https://github.com/eliottcassidy2000/math/blob/main/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md) and [Coxeter low-bit formula](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md). For j≥2, the first bit of the normalized unlabeled-tournament count U_(2j) is b_j=φ(2j)/2 mod2. Equivalently b_j=1 iff j=2 or j=p^a with p≡3 mod4, prime p, a≥1. Set b_1=0 (the normalization at order 2 need not be used). This follows from the factorization of φ: if j has any factor 2, valuation one of φ(2j) allows only j=2; if j is odd, exactly one distinct prime factor contributes its p−1 and this has 2-valuation one. The exponent a is unrestricted.

Let a_j=1 iff j itself is prime and j≡3 mod4. Then b−a is supported on one exceptional site and higher powers of those primes. Up to X+O(1) it has O(√X/log X) sites, by π(√X)=O(√X/log X) and the O(X^(1/3)log X) higher-power bound. By the prime number theorem in progressions, B(X)=Σ_{j≤X}b_j~X/(2log X).

## All fixed finite additive cellular automata: leading count and named pair correction

For a nonempty finite support S⊂Z_{≥0}, let A_S(j)=XOR_{h∈S} b_(j+h), W_S(X)=Σ_{1≤j≤X} A_S(j). Define M_S=Σ_{j≤X,h∈S} b_(j+h) and C_h(X)=Σ_{j≤X}b_j b_(j+h) for h≥1. Then

    W_S(X) = M_S(X) − 2 Σ_{u<v∈S} C_(v−u)(X) + O_S(X/log³X + √X/log X).

Proof: if k of the indicators are 1 at a given j, its XOR is k mod2. Expansion in intersection counts gives
    0 ≤ (k mod2) − k + 2 binom(k,2) ≤ 4 binom(k,3).
Indeed equality at k=0,1,2,3; for k≥4 the inequality follows directly from the polynomial in k, or the first terms of inclusion-exclusion. Sum and use the ordinary upper-bound sieve for a fixed triple of distinct shifts (inadmissible triples have at most finitely many prime occurrences, admissible triples O_S(X/log³X)). Cases involving higher prime powers contribute O_S(√X/log X). A fixed boundary shift u changes the pair count by O_S(1). For fixed pairs use the upper-bound sieve O_S(X/log²X). The standard sieve input is recorded in Tao's [Some sieve theory, Exercise 34](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/); this application does not assume the prime-tuple conjecture.

Consequently, uniformly for each *fixed* S,
    
    W_S(X) ~ |S| X/(2 log X).

The leading count reads exactly the number of distinct surviving polynomial terms, regardless of collisions. The pair-weight deficit M_S−W_S is the first arithmetic interaction. It has no leading pair contribution between shifts in different mod4 classes, because both primes must be 3 mod4. If all support residues mod4 are distinct, the stronger unconditional result is M_S−W_S=O_S(√X/log X), by discarding the exceptional higher-power sites: ordinary primes cannot overlap there.

In particular for the one-sided Rule-90 difference I+shift, row t has support the submasks of t and weight 2^popcount(t) by the binomial formula mod2 (each binary digit contributes an independent two-term factor). Thus every fixed row t has W_t(X)~2^popcount(t) X/(2log X), and none is ultimately periodic: an ultimately periodic binary sequence with zero density is eventually zero, conflicting with its infinite support. For t=0,1,2,3 the support shifts have distinct residues mod4. At row t=4 the first pair of support shifts sharing a mod4 class occurs. This sharp 3→4 transition is structural and differs from the oddly normalized tape, whose first two bits are eventually killed by finite differences.

## Exact cousin-prime reduction at the first new dyadic row

At t=2^r the support is {0,h}, h=2^r, and the identity is exact:
    
    D_h(X):=(Σ_{j≤X}(b_j+b_(j+h))−W_{2^r}(X))/2 = C_h(X).

For h not divisible by4, C_h comes only from higher powers and the exceptional site; in fact C_1(X)=1 for X≥2 since all other marked sites are odd. For h=4d, let Q_h(X)=#{p≤X: p,p+h prime, p≡3 mod4}. Then

    D_h(X)=Q_h(X)+O(√X/log X).

This is immediate by deleting all exceptional higher powers in one or the other factor. For mere infinitude, the higher-power tail cannot be ignored since it might supply infinitely many coincidences. But the ordinary Hardy–Littlewood assertion for a fixed gap h on the 3 mod4 shore,
    
    Q_h(X) ~ C₂ ∏_{odd prime ℓ|h}(ℓ−1)/(ℓ−2) X/log²X,
    C₂=∏_{ℓ>2 prime}(1−1/(ℓ−1)^2),

is **equivalent to precisely the same asymptotic for D_h(X)**. The normalization constant is that given by the prime pair conjecture in a fixed progression (half the total for gap divisible by 4). At h=4 this is a restricted cousin-prime asymptotic; for all dyadic h≥4 the product is empty, so all conjectural second-order constants are equal. We have unconditional O_h(X/log²X) and exact reduction, not the asserted asymptotic, not infinitude, not a proof of Gilbreath or Collatz. This gives an actual open-problem-in-terms-of-tournament-observer formulation rather than a scalar numerical echo.

## Exact finite replay

At X=2^18, generate primes by Eratosthenes and the prime-power tape; enumerate submask supports for all t<32. Verify the pointwise inequality aggregated over the whole window by exact bitset products: 32·262144=8,388,608 site/row checks. Representative rows:

    t   #taps   M_S      W_S      pair intersections  triple intersections
    0   1       11602    11602    0                   0
    1   2       23204    23202    1                   0
    2   2       23203    23149    27                  0
    3   4       46406    46294    56                  0
    4   2       23203    20463    1370                0
    5   4       46406    40926    2742                1
    6   4       46405    40749    2846                9
    7   8       92810    81496    5697                22
    8   2       23203    20497    1353                0
    15  16      185606   117336   38851               2404
    31  32      371162   132168   199901              52454

Dyadic pair counts C_h and true prime-pair Q_h: h=1: (1,0); h=2: (27,0); h=4: (1370,1360); h=8: (1353,1349); h=16: (1351,1343); h=32: (1351,1345). At h=2, counting primes that *start* at 3 mod4 but end at 1 mod4 would be the wrong observer. These finite values are not evidence sufficient for the asymptotic.

Replay:
```python
from math import isqrt
from itertools import combinations
X=1<<18; M=X+64
p=bytearray(b'\1')*(M+1);p[:2]=b'\0\0'
for i in range(2,isqrt(M)+1):
    if p[i]: p[i*i:M+1:i]=b'\0'*((M-i*i)//i+1)
b=bytearray(M+1); b[2]=1
for q in range(3,M+1,4):
    if p[q]:
        v=q
        while v<=M:b[v]=1;v*=q
B=int.from_bytes(bytes(b[1:]),'little'); mask=(1<<(8*X))-1
for t in range(32):
    S=[h for h in range(t+1) if h&t==h]
    A=[(B>>(8*h))&mask for h in S];Y=0
    for u in A:Y^=u
    m=sum(u.bit_count() for u in A)
    c2=sum((u&v).bit_count() for u,v in combinations(A,2))
    c3=sum((u&v&w).bit_count() for u,v,w in combinations(A,3))
    assert 0<=Y.bit_count()-m+2*c2<=4*c3
for h in (1,2,4,8,16,32):
    C=sum(b[j] and b[j+h] for j in range(1,X+1))
    Q=sum(p[j] and p[j+h] for j in range(3,X+1,4)) if h%4==0 else 0
    print(h,C,Q)
```

## Bridges

- [Even cycle sectors and first bit](https://github.com/eliottcassidy2000/math/blob/main/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md) gives the literal prime-power mark; no claim of reconstructing full A000568.
- [Coxeter phases and three digits](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md) separates the constant/alternating odd tower from the prime-marked even tower.
- [Mod-nine vortex and marked carry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md) shows the difference between a full cyclic address and an aggregated digit signal. Here the single-bit parity reduction loses prime-versus-prime-power and the named pair correction recovers the asymptotic after removing that sparse ambiguity.
- Peer [seven-cycle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/52346db3a34e657f04a86f3841fe93c7c7143b3d) similarly keeps named intersections rather than interpreting a scalar trace as a geometric count. The inclusion-exclusion calculation is exact for the prime tape; the arithmetic overlaps are the hard part.

A further research target is a uniform support-growth result as t varies with X (requiring uniform sieve bounds), or recovering pair correlations from the all-row weight spectrum by triangular inversion rather than isolated dyadic rows.
