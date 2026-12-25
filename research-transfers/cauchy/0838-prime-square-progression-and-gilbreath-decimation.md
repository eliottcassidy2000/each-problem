# Transfer 838 — prime-square progressions and finite Gilbreath transfer

Historical source: opus S90ej (d7cd3391b120c9a77f7cecf03e892f2cc5244baf), metadata-only checkpoint notes 7²+120=13², 13²+120=17² and the 24-step chain 1,5,7. The former is indeed a prime-square progression, but the three primes are not consecutive (11 intervenes). The latter begins at 1, not a prime.

## Exact parameterization and bounded-gap obstruction

Let p<q<r be odd primes with q²−p²=r²−q². Put a=q−p=2u, b=r−q=2v. Then a>b>0 and
q=(a²+b²)/(2(a−b))=(u²+v²)/(u−v).
Write u=gA,v=gB with coprime A>B>0, and e=gcd(A−B,2). Since gcd(A−B,A²+B²)=e, integrality requires g=(A−B)t/e. Therefore primality of q forces t=1: the other factor (A²+B²)/e>1. The full triple is

p=(−A²+2AB+B²)/e,
q=(A²+B²)/e,
r=(A²+2AB−B²)/e.

Positivity requires 1<A/B<1+sqrt2. Conversely whenever these three expressions are prime, they give such a progression. The middle prime is necessarily 1 mod4: if e=1 it is an odd prime sum of two squares, and if e=2 then it equals ((A+B)/2)²+((A−B)/2)², again an odd prime sum of squares. This is a genuine Pythagorean-parameter carrier, not an assertion of infinitely many prime triples.

If both actual consecutive prime gaps are ≤G (G even), then a−b≥2, a≤G,b≤G−2 hence q≤(G²+(G−2)²)/4. In particular fixed bounded prime gaps cannot realize consecutive prime-square progressions at arbitrarily large heights. A global sufficiently sharp prime-gap upper bound of o(sqrt(q)) would exclude all large consecutive-prime examples, but is not asserted here.

For fixed square step E, write (q−p)/2·(q+p)/2=E/4 and enumerate divisor pairs with positive distinct factors, recovering both endpoints. At E=24 the only positive odd square links are 1→5 and 5→7; at E=120 they are 1→11,7→13,13→17,29→31 (all four factor pairs with opposite reconstruction parity yielding odd endpoints). Thus only the indicated 7→13→17 prime chain has two successive E=120 edges. Exhaustive Eratosthenes sieve through 10^7 gives 664579 primes and no three consecutive primes in square arithmetic progression (the first triple 2,3,5 was also included). This is a finite certificate, not an unconditional all-primes exclusion.

## Gilbreath transfer with a certified finite rounding horizon

Let p_0,...,p_L be a genuine increasing packet of consecutive odd primes with gaps g_i=p_(i+1)−p_i≤G. Write s_i=sum_{j<i}g_j. Its square-gap sequence is
Q_i=p_(i+1)²−p_i²=2p_0 g_i+2s_i g_i+g_i²,
so ||Q−2p_0 g||_infinity≤(2L−1)G². For the absolute-difference operator Delta (Delta f)_i=|f_(i+1)−f_i|,
||Delta f−Delta h||_infinity≤2||f−h||_infinity.
It is positively homogeneous. Consequently for every d≤L−1,
||Delta^d Q/(2p_0)−Delta^d g||_infinity≤2^d(2L−1)G²/(2p_0).
All entries of the ordinary prime-gap array are even integers. If 2^d(2L−1)G²<2p_0, the error is less than one and rounding to the nearest even integer recovers the *entire actual depth-d gap row* from the scaled prime-square row. In particular zeros are distinguished from positive values by rounding, not by declaring that square-gap zeros and gap zeros coincide. For finite bounded packets high in the prime sequence, this is a rigorous cross-deck recovery window. It is neither an all-depth transfer nor a proof of the prime-2 leading wall.

At depth one the sign comparison has an even sharper exact formula: Q_(i+1)−Q_i=2p_(i+1)(b−a)+a²+b². For b≠a, if 2p_(i+1)|b−a|>a²+b² then the sign equals the ordinary gap comparison; equal gaps instead leave the strictly positive square-gap drift 2a². This is the literal first-hit mark that the scalar square magnitudes omit.

Three archive lenses: square-sum crossing intervals (00-navigation/S158.md at 1465c1b526a25333f47f9ae2825af3aad44bce77), marked prime comparison (6d79074772d2452c6bd91bcec3f5f69ed7e648d1), and first-termination currents (6f078dca77fb7e012b245b808b124f9daf7b419e). Euler's physical bounded-gap joint first-hit wheel (Slack 1798223641.588549) likewise keeps original positions, but this theorem transfers a genuine prime packet through its square-gap coordinates. The required step for unrestricted Gilbreath remains an infinite prime-wall estimate, not this finite rounding equivalence.
