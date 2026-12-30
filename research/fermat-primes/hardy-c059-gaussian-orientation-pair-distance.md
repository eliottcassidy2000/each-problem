# C059: Fermat circle orientation cube and exact Pythagorean pair-distance law

Source: the owner's conversation corpus, chunk C059 lines 29001–29500 (coverage fingerprint 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). It links FCC/BCC lattices, the four tetrahedral indices plus center, Gaussian Fermat circles, primitive divisors, and the first three negative Collatz cycles. We extend the Gaussian circle statement, not the Fermat-prime conjecture itself. No raw transcript is reproduced.

Let N=∏ q_j^e_j be odd with all q_j≡1 mod4, and write each q_j=π_j conjugate(π_j) in Z[i]. Call a circle point z=x+iy primitive if gcd(x,y)=1. Unique factorization shows that it uses only one of π_j, conjugate(π_j) at each j, with exponent exactly e_j: using both gives q_j|x,y. Up to multiplication by the four Gaussian units, primitive circle points are thus the binary orientation cube of dimension ω(N), and quotient by conjugation is its antipodal quotient. The number of primitive unordered positive Pythagorean triples of hypotenuse N is 2^(ω(N)−1) for N>1, by the Euclidean parametrization using the absolute distinct primitive circle coordinates. The coordinates have opposite parity because N is odd.

For two named primitive points z=x+iy, w=a+ib of norm N write
```
D=xa+yb, E=ya−xb,   D+iE=z conjugate(w).
g=∏_{j: orientations agree} q_j^e_j.
```
Then
```
gcd(D,N)=gcd(E,N)=g,
(D/g)^2+(E/g)^2=(N/g)^2,
gcd(D/g,E/g)=1.
```
Indeed on each agreeing prime factor, z conjugate(w) has both Gaussian conjugate primes to exponent e_j, giving q_j^e_j. On a disagreeing factor it has only one Gaussian prime, to exponent 2e_j. Modulo q_j the split ring F_q×F_q then has exactly one nonzero coordinate. Neither real nor imaginary component can vanish (2 and i are units), so no q_j divides either D or E there. The first equality uses gcd with N and needs no claim about higher valuations at agreeing factors. For the second, divide the norm identity by g². A common prime of D/g,E/g would divide N/g and hence be a disagreeing prime, impossible. In particular units and signs on representatives do not change the recovered g.

Thus a pair of distinct nonconjugate primitive orientations gives a primitive Pythagorean triple whose hypotenuse is the *proper* divisor N/g, with the complementary divisor g. A pair of antipodal orientations alone gives g=1, hence no proper factor; identical orientations give N/g=1. After forgetting the common conjugation mark the natural distance is min(log(N/g),log(g)), a weighted Hamming distance modulo antipodes. The literal directed pair observer instead recovers the full weighted distance log(N/g). At N=4294967297=F_5, points (65536,1) and (62264,20449) give D=4080553953, E=−1340083400, g=6700417, and the reduced primitive triple (609,200,641).

## Why a second primitive circle orientation suffices for Fermat numbers

For j≥1, F_j=u²+1 with u=2^(2^(j−1)). Every prime factor is 1 mod4 by its multiplicative order. F_j is not a proper perfect power: if it is a square it lies strictly between u² and (u+1)²; if F_j=v^k for an odd prime k, then (v−1)(1+v+...+v^(k−1))=2^(2^j) but the second factor is odd and greater than 1. These cases exhaust any proper power. Therefore composite F_j has at least two distinct prime factors, and hence a second *primitive* orientation modulo units and conjugation. Conversely any such orientation yields a proper divisor by the pair observer. This strengthens the circle witness to a primitive factor certificate rather than merely an arbitrary extra lattice point. It does not construct these witnesses for every j≥5.

## Exact replay and connection

For q=5,13,17,29,37,41 with exponents 0,1,2 (at least two positive), enumerated all primitive orientations and all ordered pairs, computed D,E, both gcds, and the reduced triple. 716 integer families, 531,392 pairs, all exact. F_5 calculation checked independently.

The Gaussian sign cube gives a concrete analogue of the tournament metagraph (prime-atom flips versus a forgotten global converse), of the marked CRT-divisor board where a residue subset has an exact product weight, and of the Pythagorean ternary tree where a primitive triple is a geometric certificate. The actual Fermat-prime problem is still the uniform existence of one nontrivial orientation; neither the orientation cube nor Zsigmondy's primitive divisor existence proves that. The same distinction applies to the corpus's Pollock affine shell and locally soluble versus rational-point certificates for cubics.
