# Passage 66 — the signed quadratic 3-cycle has three distinct local dynamical regimes

Coverage: corpus passage 66, lines 36386–36952, bytes [865850,878661), SHA256 b4818db8ec89240c60350b9610dde8c2de5547233c98d9cd97b3805a7a2bc5ac. Read in full. Source motifs: cycle-pack polynomial versus scalar Hamilton realizability, level-11 Gaussian and Fibonacci clocks, the signed triple, Mandelbrot critical periods, Zsigmondy's 63 and finite-field subfield lattice, and the six open problems. The new result concerns the exact dynamics of the source's particular polynomial; it leaves those open problems untouched.

Let g(z)=(z²−29)/4. Its marked rational orbit is −1→−7→5→−1, with multiplier (−1)(−7)(5)/8=35/8. The mod-nine rule on z≡−1 mod3 in the source is only the first rung of a full local classification.

## 1. Complete ternary wheel, cycle histogram, and all-level lift tree

On D=−1+3Z_3, g is a bijective isometry: g(x)−g(y)=(x−y)(x+y)/4 and x+y is a 3-adic unit. Its three residues modulo 9 cycle −1,−7,5, and exactly one of these three integers r matches each z mod 9. Set k=v_3(z−r)≥2, with k=∞ at r. For every positive integer u,
v_3(g^(3u)(z)−z)=3+k+v_3(u)
(with infinite valuation for the three marked rational points).

In particular, for every a≥2 the period of z modulo 3^a is exactly
3^(1+max(0,a−3−k)).
At a=1 there is just the fixed negative-unit residue. No other mod-3 residue is periodic: z≡0 maps into 1, which maps into −1, and z≡1 maps directly into −1. All points outside D therefore enter the periodic sheet after one or two steps.

Proof of the valuation: direct polynomial factorization gives
g³(z)−z=(z−5)(z+1)(z+7)(z²−4z−29)(z³+z²−41z+23)/16384.
Here g³ denotes composition, not cubing. With z=3y−1 and h(y)=(g(3y−1)+1)/3, this is
h³(y)−y=27 y(y−2)(y+2)(3y²−6y−8)(27y³−18y²−120y+64)/16384.
The last two factors are units mod 3, and 0,±2 represent the three residues mod 3. Thus v_3(h³(y)−y)=3+v_3(y−y_r), where y_r is the corresponding exact root, giving v_3(g³(z)−z)=3+k.

For any integral polynomial G=Id+3^c F over Z_3, c≥2, let δ=G(x)−x. Each of the next two increments is congruent to δ modulo 3^c δ, since polynomials over Z_3 are Lipschitz and the preceding displacement is divisible by δ. Therefore G³(x)−x=3δ mod 3^c δ, which has valuation v_3(δ)+1 if δ≠0. In polynomial form G³=Id+3^(c+1)F_1, by binomial expansion. Iterating yields the same formula for 3^j iterates; a number of iterations prime to 3 preserves the valuation, by summing increments modulo 3δ. Apply this to G=h³ with c=3. A g-iterate can return mod 9 only at times divisible by three, and the claimed period formula follows.

### Exact cycle counts

At a=2,3,4,5 there are respectively 1,3,9,27 cycles, all of length 3. In general a≥5:
- there are exactly 27 cycles of length 3;
- for each h=2,…,a−4 there are exactly 18 cycles of length 3^h;
- there are no other cycle lengths.

Counting: the three root balls have to match their root mod 3^(max(2,a−3)) to give period 3; when a≥5 this gives 3·27=81 sites. For h≥2, the shell k=a−h−2 consists of 3·2·3^(a−k−1)=2·3^(h+2) sites, hence 18 cycles. This accounts for all 3^(a−1) negative-unit sites.

At each level a≥5, exactly nine of the 27 three-cycles split into three three-cycles at the next level (nine points per root at level a satisfy k≥a−2), whereas the other 18 grow to length nine. Every already longer cycle grows by factor three forever. There is just one actual period-three orbit in D over Z_3; the finite-level excess of 26 cycles should not be confused with 26 additional p-adic periodic orbits.

### Named adding-machine components

For every k≥2 and each of the three marked roots, the shell v_3(z−r)=k is partitioned into 18 balls modulo 3^(k+3), on each of which g³ has a dense orbit and is conjugate to addition by 1 on Z_3. In fact g³ stays inside the ball, and its period mod 3^a for a>k+3 equals the full number 3^(a−k−3) of residues of that ball. The compatible cyclic orderings define the conjugacy. The map g cycles corresponding balls over the three roots, so the shell across all three roots has 18 invariant three-ball components. This strengthens a mod-nine linear displacement to precise inverse-limit transport.

## 2. Binary rail: conjugacy with the full one-sided shift

At p=2 the rational polynomial still maps odd Z_2 to odd Z_2: odd squares are 1 mod 8, so (z²−29)/4 is odd. On either branch z≡1 or 3 mod4,
v_2(g(x)−g(y))=v_2(x−y)−1.
Each branch maps bijectively onto the odd integers of Z_2. Indeed solving g(x)=w gives x²=4w+29≡1 mod8. The squaring map on 1+4Z_2 is bijective onto 1+8Z_2: write x=1+4v, then (x²−1)/8=v+2v², a bijective 2-adic isometry since the difference factors as (v−v')(1+2v+2v'). The other branch is its negative.

Consequently the itinerary recording z, g(z),… modulo 4 is a bijection from odd Z_2 to infinite binary tapes. Any specified length-n itinerary determines exactly one residue modulo 2^(n+1); inverse branches contract by 1/2. The infinite correspondence is a homeomorphism intertwining g with the left shift, and carries normalized Haar measure on odd Z_2 to fair independent tape bits. This is a literal symbolic system, not a claim that the rational quadratic is ordinary Collatz. In the integer coordinate z=2u+1 the induced map is u→u(u+1)/2−4, an exact two-branch triangular-number clock.

It follows that g has exactly 2^n fixed points of its n-th iterate in odd Z_2 and exactly sum_{d|n} μ(n/d)2^d exact-period-n points, all simple and repelling because the multiplier has 2-adic valuation −n. Degree of g^n−z is 2^n, so it has no other roots even over an algebraic closure of Q_2. At n=3 there are six period-three points in two cycles. The displayed one consists of rational points on the negative 3-adic sheet; the other cubic also splits completely over Q_2, not necessarily over Q. The exact-period counts at n=6 and 7 are 54 and 126 (9 and 18 cycles); 54 equals the transcript's doubling-angle count, and 126 is twice the period-seven critical parameter count 63. They are distinct observers, not an inference of a prime factor.

## 3. Two further regimes at 5 and 7

The same rational orbit has three distinct residues at both p=5,7. Each root disk r+pZ_p maps to the next; its third-return derivative at r is 35/8 with valuation one. An integral Taylor expansion of g³ around r therefore gives v_p(g³(z)−r)≥k+1 when k=v_p(z−r)≥1 and equality whenever k≥2, since the quadratic-and-higher terms have valuation ≥2k>k+1. Every point in these three balls converges locally to the marked 3-cycle under third return, and on the deeper shells the return gains precisely one digit. In contrast the 3-adic sheet is isometric, and all odd 2-adic periodic points are expanding. Thus the same multiplier has three distinct behaviors: binary expansion, ternary ramified near-identity rotation, and 5/7 attraction.

## Replay and connections

298,484 exact checks: for all a=1..12 enumerate all 3^(a−1) negative-sheet residues, compare the valuation of the third-return displacement and actual cycle lengths with the formula, and verify the full cycle histogram. For a=2..14 enumerate every odd residue mod 2^(a+1) and verify every length-a mod-four itinerary occurs exactly once using decreasing precision. All passed.

- [Parabolic Möbius clock and quadratic radial grid](https://github.com/eliottcassidy2000/abstract-structures/commit/0c16ad07b8f6515fc17597f1b8afb312fc41e4bd): reciprocal fixed-point coordinates reveal a translation in a different quadratic grid. Here the named ternary shell carries an adding machine, not merely a numerical slope.
- [63/64 numerator-five Farey gap](https://github.com/eliottcassidy2000/numerology/commit/e5f99e596b18e95155d0c56ff04e86ff161d269f): the 63 and 64 carriers must retain actual addresses. The binary exact-period count 54 comes from 64 tapes with proper-period exclusions, not a new primitive prime.
- [Frobenius cyclic reciprocal factor stabilizers](https://github.com/eliottcassidy2000/translations/commit/44a1ece53868aaa0efd26c31f6ca1bbff8808b4d): distinguish a finite cycle inventory from a marked arithmetic orbit. The ternary lift law shows exactly which finite cycles persist versus grow.
- Peer [all-prime-power critical-period trace law for z^q+c](https://github.com/eliottcassidy2000/each-problem/commit/8e0f6ca9d4edbcacc08ed7fdea4a44939b1ff33c): its Frobenius critical trace and our local dynamics are different probes of quadratic iteration. In particular a characteristic-two trace count of parameters is not the same as the characteristic-zero 2-adic full-shift count of points.

Next test: classify the nonramified odd primes where ord_p(35/8) controls lifted period-three disks and record any exceptional resonant precision. Neither these local dynamical classifications nor the binary itinerary conjugacy gives a global Pell/Mersenne, Fermat, Collatz, Legendre, or Chan–Pak proof.
