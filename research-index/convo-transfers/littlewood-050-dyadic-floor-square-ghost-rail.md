# Convo passage 50 — dyadic floor echoes force composite folded entries

Read all of lines 24,629–25,152 of the supplied conversation (passage 50). This crosses the floor coordinate/Chan–Pak reduction, the r=7,8 Moore and Catalan comparison, the 31/32/33 square-sum transition, and the signed octal table rail. The derivations below concern the exact named arithmetic carrier, not a proof of the asserted large conjectures. The conditional Schanuel and Chan–Pak directions in the passage remain conditional.

## Exact dyadic subclass of the prime/composite echo

For distinct odd primes a,b let D=Δ(ab)=4(a−1)(b−1). Seek a prime P with D=(3P−5)/2. As the source notes, integrality of (8(a−1)(b−1)+5)/3 forces (a−1)(b−1) ≡2 mod3: one of a,b must be 3 and the other 2 mod3. Now additionally require D to be a power of two, as suggested by the 32 boundary.

Both a−1 and b−1 must be powers of two. An odd prime of the form 2^s+1 requires s a power of two, by factoring x^r+1 for any odd divisor r>1 of s. Thus, after exchanging a,b, the complete dyadic family is
a=3, b=F_j=2^(2^j)+1, j≥1,
D_j=2^(2^j+3),
P_j=(2^(2^j+4)+5)/3.
Conversely any j≥1 for which F_j and P_j are prime supplies exactly such an echo. In particular F_j and P_j primality are both necessary; this is not an implication of Fermat primality alone. The first two verified echoes are
j=1: (N,P,D)=(15,23,32);
j=3: (N,P,D)=(771,1367,2048).
Trial division of 1367 by primes ≤36 proves primality, and F_3=257 is prime. For j=2,4 the P values are 87 and 349527, composite. In fact every even j≥2 has 2^j+4≡2 mod6 and thus 2^(2^j+4)+5≡0 mod9; P_j is divisible by 3.

## The square-sum boundary and the signed ghost copy

At every j≥1,
2D_j=(2^(2^(j−1)+2))²,
so the square-sum edge (D_j−1,D_j+1) is born at graph order D_j+1. At order D_j the square would first meet the diagonal self-loop, which is prohibited. This is a literal extension of the 31,32,33 observation to every dyadic echo, independent of Hamiltonicity.

Moreover P_j≡7 mod8. In the transcript's signed table parameterization modulus M=8h−1, folded entry X=6h−1, the exact coordinate becomes
h=(D_j+4)/12, M=P_j, X_j=D_j/2+1=2^(2^j+2)+1.
It is essential to distinguish X and M. At j=1 the corresponding (M,X)=(23,17) are both prime. For every j≥2, the exponent 2^j+2 is 2 mod4, so X_j≡0 mod5. Therefore **the very first dyadic echo is the unique possible one with a prime folded entry**, regardless of the unknown Fermat-prime census. All later surviving prime moduli have a composite folded entry. In particular the second verified echo has M=1367 and X=1025=25·41.

The 5-adic loss is even exactly quantified. Write X_j=4^u+1 with u=2^(j−1)+1 odd for j≥2. Binomial lifting gives v_5(X_j)=1+v_5(u). For odd j≥3, this equals 1 if j≡1 mod4, and 2+v_5((j−1)/2) if j≡3 mod4 (apply lifting once more to 4^((j−1)/2)+1). Thus a named prime/composite seam is not merely a modular coincidence: the latter rail carries unbounded *possible* 5-adic depth along arithmetic progressions of indices, without requiring primality. The plus page at the same marked h has modulus P_j+2 and entry X_j+2. Their primality is independent of the above argument.

## Finite arithmetic clock sieve

For j≥5, including all prospective later prime pairs, the following congruences force P_j composite. The row for 3 is the mod-9 test above. For each other prime q, let z=ord_q(2), write z=2^a z_odd, and use 2^j mod z, periodic for j≥a with period ord_(z_odd)(2). Direct repeated modular multiplication gives the indicated unique root per period of 2^(2^j+4)+5 mod q. All listed prime divisors are smaller than P_j for j≥5.
 
| q | ord_q(2) | start a | period | forbidden j |
|---:|---:|---:|---:|---:|
|3|—|2|2|0|
|23|11|0|10|1|
|29|28|2|3|2|
|1367|683|0|22|3|
|163|162|1|54|13|
|467|466|1|29|13|
|2221|2220|2|36|13|
|14401|3600|4|60|7|
|4889|2444|2|276|23|
|493369|246684|2|420|27|

The union of these ten exclusions has exact period 27733860. Its complement contains 5351640 residue classes, or density 554/2871 ≈19.2964%. Checked in two independent ways: generalized CRT inclusion–exclusion over all 2^10 subsets, and marking the full 27733860-site period. This is a necessary finite sieve only: surviving indices are not guaranteed to give either prime. It cannot establish Fermat completeness.

Pseudocode for literal replay:
```
for q in [23,29,1367,163,467,2221,14401,4889,493369]:
    z = multiplicative_order(2,q)
    a = v2(z); l = z >> a; period = multiplicative_order(2,l)
    roots = [j % period for j in range(a,a+period)
             if (pow(2,pow(2,j,z)+4,q)+5)%q == 0]
period = lcm(2,3,10,22,54,29,36,60,276,420)
bad = bytearray(period)
for r,m in [(0,2),(2,3),(1,10),(3,22),(13,54),(13,29),
            (13,36),(7,60),(23,276),(27,420)]:
    for j in range(r,period,m): bad[j]=1
assert period-sum(bad)==5351640
```

## Distinctions and next interfaces

This transforms the proposed 32 echo into a restrictive joint arithmetic/graph object: exact dyadic address, prime factor requirement, prime companion requirement, square-edge birth, and folded ghost loss. It does not imply that a square-sum Hamilton cycle exists at any of these larger D, or that an actual Collatz orbit follows the table page. The finite clock does not rule out a sixth Fermat prime. The passage's proposed E_± coverage for Chan–Pak and interval-prime goals remain separate. Compare the [floor-deficit factoring oracle](https://github.com/eliottcassidy2000/each-problem/commit/ee09b32d4e6f8719041f9e9f3efbbb1333747038), [constructible 15's 1/8 sector](https://github.com/eliottcassidy2000/each-problem/commit/de70d99d8916a3fdecf32302f2a244174f316ab0), and [Fermat offset larger sieve](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md). The latter is the right interface for testing whether the companion phase and the 5-adic fold can constrain an actual lifted orientation.
