# An exact prime-power return law for tournament fugacity, and the 1729 prime wheel
Archive pass 956; [Kind-Pasteur 2026-03-21 S18g](https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88). The source compares the +1 of the moonshine coefficient 196884, the taxicab 1729, and empty cycle packings. The following results make two parts of that comparison arithmetic, without identifying a Monster representation with a tournament.

## 1. The average tournament fugacity series
For a uniformly random labeled tournament T_n let P_T(q) be the actual odd-directed-cycle packing polynomial and A_n(q)=2^n E[P_T(q)], with A_0=1. By disjointness of cycles, A_n(q) counts permutations of n named sites whose 1-cycles have two colors, whose cycles of odd length >=3 have q colors, and which have no even cycles (for nonnegative integer q). Indeed an indicated disjoint family of oriented cycle orders with total length L has probability 2^{-L}; uncovered vertices contribute 2^{n-L}. Hence A_n is an integer polynomial, and
sum A_n(q) z^n/n! = exp(2z+q sum_{odd l>=3} z^l/l)
 = exp((2-q)z) ((1+z)/(1-z))^{q/2}.
In particular A_n(2)=2n! for n>=1. The source's EGF for n>=1 is off by a factor two: sum E[H] z^n/n! = z/(1-z/2), not 2z/(1-z/2). The actual average fugacity EGF is the formula above with z replaced by z/2. Among integer fugacities q, **q=2 is uniquely rational**: odd q has a branch point, even q has a rational factor multiplied by an exponential that is nonrational except when 2-q=0 (including q=0). This is a rigorous way in which 2 is special, distinct from a cusp at q=0 of the classical modular j function.

Differentiating the displayed EGF gives
A_0=1,A_1=2,A_2=4;
A_{n+1}=2A_n+n(n-1)[A_{n-1}-(2-q)A_{n-2}], n>=2.

## 2. General weighted-permutation theorem
Let W_n(w) be the sum over permutations of the product of the integer weights w_l, one per cycle of length l. W_0=1. For every odd prime p, every a>=1 and every n>=0:
**W_{n+p^a} ≡ (w_1-w_p)^{p^{a-1}} W_n (mod p^a).**
This is an integer evaluation congruence, not an asserted coefficientwise identity in the weight variables.

Proof: first take nonnegative integer weights and regard them as named colors on cycles. Let a cyclic group of order p^a rotate p^a extra physical labels and fix the original n sites. Modulo p^a only orbit sizes strictly smaller than p^a contribute. Their union is precisely the objects fixed by the unique subgroup of order p. That subgroup has m=p^{a-1} orbits of size p on the new labels. A commuting colored permutation must send its fixed labels among themselves and permute its p-orbits among themselves. Thus the fixed count is W_n(w) W_m(u), where
u_l=p^{l-1}[w_l+(p-1)w_{pl}].
Indeed on a quotient l-cycle choose l shifts in C_p. For each total shift there are p^{l-1} choices. Zero total shift lifts to p cycles of length l permuted cyclically by the acting subgroup, so all must have one common color; nonzero shift lifts to one pl-cycle. This proves the exact product, including l=1.

In W_m(u), a term moving s labels in k non-singleton cycles pays a factor p^{s-k}; there are binom(m,s) possible label choices. Since k<=s/2 and v_p(binom(p^{a-1},s))>=a-1-v_p(s), every s>=2 contributes a multiple of p^a: s-k-v_p(s)>=1 for odd p. This last inequality follows from s-k>=ceil(s/2), and for p>=3 and s>=2, v_p(s)<ceil(s/2). The singleton-only term is u_1^m. As u_1=w_1+(p-1)w_p ≡ w_1-w_p mod p, raising both sides to p^{a-1} gives equality mod p^a by iterative binomial lifting. This proves the congruence. Extend to negative weights by replacing each with a nonnegative representative mod p^a; W_n is an integer polynomial in the finitely many relevant weights.

### Dyadic exception is exactly a two- and four-site collar
The same fixed-point argument applies at p=2, but the lower valuation bound fails for s=2 (one transposition) and s=4 (two transpositions). These are the *only* exceptions: for s>=5, ceil(s/2)-v_2(s)>=1. Write B=w_1+w_2, D=w_2+w_4, m=2^{a-1}. The mod-2^a multiplier on W_n is:
- a=1: B;
- a=2: B^2+2D;
- a=3: B^4+4(DB^2+D^2);
- a>=4: B^{2^{a-1}}.
For the third case, the two moved-site term is binom(4,2)*2D*B^2 and the four-site term is 3*(2D)^2. For a>=4 each exceptional term contributes 2^{a-1} times respectively DB^{m-2}, D^2 B^{m-4} modulo 2^a, since the remaining binomial factors after extracting the stated powers of 2 are odd. If B is even both vanish; if B is odd, D+D^2 is even, so they cancel. As in the odd case B^{2^{a-1}} can equivalently be replaced by (w_1-w_2)^{2^{a-1}} when a>=4. The small dyadic corrections show why blind extension of the odd-prime proof fails.

## 3. Tournament specialization: exactly which primes extinguish the sequence
Take w_1=2,w_even=0,w_odd>=3=q. For every n>=0 and a>=1:
A_{n+p^a}(q) ≡ (2-q)^{p^{a-1}} A_n(q) mod p^a for p odd;
A_{n+2^a}(q) ≡ 0 mod 2^a.
The latter uses B=2,D=0 and 2^{a-1}>=a. For odd p the whole sequence eventually vanishes modulo p^a **iff p divides q-2**. If p divides q-2 the multiplier vanishes modulo p^a, so the entire tail n>=p^a is zero; otherwise it is a unit, and A_{kp^a} stays a unit for every k. For the nonvanishing case, the shift multiplier has order dividing p-1, hence the period divides p^a * ord_{F_p^*}(2-q) (not necessarily the least period).
Thus q=2 is the only integer alphabet for which *every* prime eventually extinguishes A_n(q) modulo all its powers. This gives the +1/2 numerical theme an actual local-global arithmetic meaning. This is about the scaled **mean** of the packing polynomial, not divisibility of all individual Hamilton counts.

Finite replay: 34992 exact checks of the specialized recurrence for q=-5..12, primes 2,3,5,7,11,13, exponents 1..4 with p^a<=30000, 81 offsets each; 10710 general weighted-permutation checks for primes 2,3,5,7, a<=5, modulus<=625, 30 independent deterministic weight recipes and 21 offsets each. The general recurrence is W_{n+1}=sum_{l=1..n+1} (n)_{l-1} w_l W_{n+1-l}. All modular arithmetic performed with BigInt. Weight recipe w_l=(seed^2+11l^2+7seed*l+l^3) mod29. The two dyadic low-layer corrections are included.

## 4. A literal taxicab-centered prime AP wheel
The source notes 1729=7*13*19=12^3+1 and 196883=47*59*71, prime AP spacings 6 and 12. Ask which positive integral symmetric APs (x-d,x,x+d) have product exactly (x-1)^3+1, as in the first example.
Subtracting cubes gives x(x^2-d^2)=(x-1)^3+1, so d^2=3(x-1). Thus d=3m, x=3m^2+1 and the three terms are
f_-(m)=3m^2-3m+1, f_0(m)=3m^2+1, f_+(m)=3m^2+3m+1.
For positive m with all terms prime, m is even (odd m makes f_0 even and >=4). For any prime ell>=5 the three quadratics have discriminants -3,-12,-3, all giving the same splitting criterion ell=1 mod3: over F_ell a square root of -3 exists iff z^2+z+1 has roots, iff F_ell^* has an element of order 3. Each then has two distinct roots, and roots of different polynomials cannot coincide because their differences are nonzero multiples of m while their constant terms are 1. Exactly six residue classes are forbidden for each ell=1 mod3, none for ell=2 mod3; all values are 1 mod3. At ell=7 the only surviving residue is m=0. Except when one of the values actually equals 7 (only positive even m=2), **every prime triple in this family has m divisible by 14**.
The next triple after m=2 is m=196=14^2:
114661,115249,115837 with step 588. Their product is 115248^3+1.
Complete exclusion of m=14,28,...,182 is certified by the following [m, one composite value, actual prime divisor] table:
[[14,589,19],[28,2353,13],[42,5293,67],[56,9409,97],[70,14491,43],[84,20917,13],[98,28519,19],[112,37297,13],[126,48007,61],[140,58381,79],[154,71149,13],[168,84169,73],[182,98827,37]]
Trial division through the respective integer square roots certifies primality at m=196. Through m<=3000 the complete list is
[[2,7,13,19],[196,114661,115249,115837],[238,169219,169933,170647],[308,283669,284593,285517],[1946,11354911,11360749,11366587]].
The general cube-plus-one problem with cube root x-k instead of x-1 is larger: x divides k^3-1 and d^2=3kx-3k^2+(k^3-1)/x. This gives a finite forced divisor bank for every fixed k>=2; no uniqueness or infinitude of all AP prime triples is asserted. In particular the step-12 Monster factorization is not shown to belong to this cube-plus-one family.

## 5. Other source corrections and connections
The source's Bernoulli denominator loop uses (p-1) mod(2k)=0, the reverse of the von Staudt-Clausen condition (2k) mod(p-1)=0. The first weights for 11 and 19 are 10 and 18. The minimum even weight containing all 1729 primes is 36, and its denominator prime set is {2,3,5,7,13,19,37}, so these primes are not an isolated sector. The minimum weight for its seven selected tournament primes is 180, whose denominator also contains 31,37,61,181. This complements the earlier exact closure proof [pass 935](https://github.com/eliottcassidy2000/each-problem/commit/5a4a3320400f5ecbcbd57833dac4e28dbaa12fd6). Also the verified Paley23 quotient in [pass 955](https://github.com/eliottcassidy2000/each-problem/commit/e7dddfcb5eb929493115e82d96a245353256916b) contains 167,4567,27225299, outside the source's displayed Monster prime list. No finite Monster prime sector encompasses all tournament arithmetic from this example alone; the equal numbers 24 or +1 do not construct an embedding or VOA.

Three archive lenses: [Fermat rectangle parity kernel](https://github.com/eliottcassidy2000/math/commit/ec05be1c387c1bc9af55b1c8b2613dc1b9e256ad), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [weighted toral constant term](https://github.com/eliottcassidy2000/math/commit/ec6bbbd3c8dd3e47773db1f833143740077a518e). The first exposes exactly the small dyadic moved-site exceptions; the second separates true multiplicative return from a numerical echo; the third distinguishes the colored mean from individual packing data. Gauss's [mixed-parity row ledger](https://github.com/eliottcassidy2000/each-problem/commit/549c6ab811550da75cd886eddcaa55692b4ce48d) likewise uses physical residue fibers rather than the aggregate count: the subgroup-fixed weighted cycles here retain the exact shift and common color before extracting the arithmetic multiplier. This is not a proof of prime triple infinitude, scalar Hamilton coverage, or moonshine equivalence. Searches of canonical and support repos for weighted-permutation congruence/Touchard/fugacity p-adic/colored-permutation found no indexed match. Math is source only.
