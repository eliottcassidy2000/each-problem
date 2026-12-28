# Exact square transitions in complementary cubic floors

Convo pass 27, chunk 73. The archived 23→169 hexagonal transition is an instance of a complete factor-count law. It also classifies the square-transition status of twin prime pairs simultaneously, not their existence or infinitude.

For odd N>1 with 3∤N, let q run over the positive odd integers below N, x=(N−q)/2, and
F_N(q)=1+floor(x³/N)+floor((N−x)³/N).
Let S be the prime divisors p of N with p≡±1 mod12; e_p=v_p(N).

**Theorem.** The number of q for which F_N(q) is a perfect square is
[Π_(p∈S)(1+2e_p) − Π_(p∈S)(1+2 floor(2e_p/3))]/2.
Empty products are one. For the uncorrected Eisenstein norm H_N(q)=(N²+3q²)/4, the number is [Π(1+2e_p)−1]/2.
In particular for squarefree N with r split prime factors, there are (3^r−1)/2 square floor transitions, including nonprimitive ones. For N=p^e with split p there are ceil(e/3) transitions; if p is inert there are none. For p>3 prime there is exactly one iff p≡1,11 mod12.

## 1. Cubic pairing and the correction

The two fractional parts cancel to one unless N|x³, in which case both are zero. Thus F_N(q)=H_N(q)+1[N|q³] (2 is a unit mod N). As 3∤N, H_N(q)≡1 mod3; the corrected value is 2 mod3, never a square. We must count norm-square addresses except those with N|q³.

## 2. Primitive addresses and real quadratic reduction

Take gcd(M,q')=1, with M>1 odd and coprime to 3. Suppose M²+3q'²=4w² with odd 0<q'<M. Then the odd factors 2w−M and 2w+M are positive, coprime (a common divisor would divide 2M and 3q'²), and have product 3q'². Consequently they are x² and 3y² in one order, with x,y positive odd, gcd(x,y)=1,
q'=xy,  |x²−3y²|=2M.
Conversely exactly such x,y with xy<M give a primitive address; any prime dividing both M and xy would divide both x,y because M is coprime to 6. For a fixed q' the two factors are determined, so this correspondence is injective.

Work in the ring of integers R=Z[√3]. It is norm-Euclidean: rounding both rational coefficients of a field element gives remainder with absolute norm ≤3/4<1. Hence it is a PID with unique factorization. A prime p|M can divide x²−3y² primitively iff it splits, i.e. (3/p)=1, exactly p≡±1 mod12 by quadratic reciprocity. The prime 2 ramifies, with (1+√3)²=2(2+√3); its prime ideal occurs once. For each split p^a||M, all a copies must lie in one of the two conjugate prime ideals (otherwise p divides x and y). Thus there are 2^r possible principal ideals of absolute norm 2M giving primitive generators; r=ω(M). Each generator has x,y odd by the norm modulo 4, and no rational common prime divisor. Conjugation pairs the ideals without fixed points because M>1.

Every unit is ±ε^k, ε=2+√3. Indeed norm −1 is impossible mod3; multiply a positive norm-one unit by powers of ε to land in [1,ε). Its coefficient y=(u−1/u)/(2√3) is integral and 0≤y<1, hence u=1. For a generator α with positive real embedding, define t=α/√(2M). Multiplication by ε changes t by ε, and conjugation (with sign adjustment if negative norm) replaces t by 1/t. The closed fundamental interval for these operations is 1≤t≤√ε. The two endpoints cannot actually occur: t=1 forces x or y zero; t=√ε forces xy=M and x=3y or x=y, incompatible with primitiveness and M>1 coprime to 6. For the unique interior representative we get positive x,y, whether norm is +2M or −2M. In both cases
xy/M=(t²−t⁻²)/(2√3)<1.
This proves exactly 2^(r−1) primitive norm-square addresses for every M supported entirely on split primes, and zero otherwise.

## 3. Scale decomposition and the floor gate

For general N, q, set d=gcd(N,q), M=N/d, q'=q/d. If H_N(q) is an integer square, so is H_M(q') since d² divides H_N(q); conversely scaling a primitive address preserves the square. The reduced modulus M is a nontrivial divisor of N, supported entirely on split primes, so each nonzero exponent vector a contributes 2^(number of nonzero entries−1). Summing over 0≤a_p≤e_p gives (Π(1+2e_p)−1)/2. The omitted floor addresses obey N|q³, equivalent to e_p≤3(e_p−a_p) for every prime p, including inert primes (a_p=0). Thus the exact rejected norm-square count is (Π(1+2floor(2e_p/3))−1)/2. Subtraction proves the theorem.

For twin primes p,p+2 with p>3, either p≡11 mod12 and both have one marked transition, or p≡5 mod12 and neither has one. Thus this binary split indicator cannot distinguish the two primes within a genuine twin pair. Examples 11,13 and 5,7; 23,25 is not a twin prime pair even though the floor observer is defined at both. The floor test alone is not a primality criterion (e.g. 11² has one surviving address too). The squarefree case has a ternary per-split-prime address (unused, plus root, minus root) modulo simultaneous conjugation, whereas the repeated-prime gate retains a literal exponent cutoff.

## Replay

Direct scalar floor evaluation on all 3999 odd moduli n in [5,12000] coprime to 3: 11998000 candidate addresses, all counts agree. Numbers are exact-safe integers for these ranges; a floor can be evaluated by integer division and squarehood by comparing the squared integer root. Separate norm-only enumeration at 1999 moduli below 6000 checked 2999000 addresses.
| n | square floor q |
|---:|---|
| 23 | 7 |
| 121 | 9 |
| 169 | 55 |
| 529 | 95 |
| 605 | 45 |
| 1331 | 371 |
| 1573 | 117, 187, 363, 805, 1045, 1147 |
| 3289 | 169, 329, 391, 759, 825, 1001, 1225, 1495, 1785, 2185, 2279, 2535, 2871 |

## Archive connections
- [23/11 first twelve Pell offsets and thirteen](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/square-sum-2311-first-twelve-pell-offsets-and-thirteen.md): its primitive Pell bridge also separates scaling from genuinely new routes. Here unit reduction is complete, rather than a finite offset scan.
- [Hexagon reciprocal floor margin](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-hexagons-revenge-floor-margin-is-one-over-a-hexagonal-number.md): actual hexagonal denominator, not proof of an LRC extremum.
- [Three modes, Möbius/Legendre/Eisenstein](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/three-modes-three-characters-mobius-legendre-eisenstein-and-the-lonely-runner-floor.md): the ternary factor choices in this theorem arise literally from conjugate roots and omission; the floor removes a smaller exponent box.
- Peer [cross-layer factor fence](https://github.com/eliottcassidy2000/each-problem/commit/37178ac5d03e2630bde3ffcfcf79ec03341f4dc7): prime-power valuation constraints differ from scalar norm status. This is an exhaustive exponent cutoff in a different carrier, not a Fermat factor theorem.

No general twin-prime, Collatz information-rate, Pollock, or Chan–Pak proof follows. The remaining cubic-floor case 3|N has a genuinely different correction, not excluded by the mod-3 square test above.
