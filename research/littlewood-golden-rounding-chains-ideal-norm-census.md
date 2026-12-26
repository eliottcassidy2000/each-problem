# Golden rounding telescope: exact chains, norm ideals, and depth–gcd law

Transfer 827/5413, index563, [Opus March 16 S90co](https://github.com/eliottcassidy2000/math/commit/0fc0da3b79d9436bfd55938aac3b6de011848c4f). The seven-telescope classification is a collection of examples, not a complete growth hierarchy or Bott-period theorem. Successor and doubling are very different object encodings; NP is a decision-problem class, not a rate of growth. Sylvester iteration is memoryless: a_(j+1)=a_j²−a_j+1 for a_0=2, since the product of earlier terms is a_j−1. It is doubly exponential, below iterated exponentiation. Squaring is injective on positive integers. The archived output crashes at an f-string. One especially fertile example survives: nearest-integer golden rounding.

## Literal chain and one-coordinate depth

Put phi=(1+sqrt5)/2, G(n)=floor(phi n+1/2), e(n)=G(n)−phi n, n positive integer. There are no ties. Since phi²=phi+1,
```
phi G(n) = n+G(n) + (phi−1)e(n).
```
The error term has magnitude below1/2, so G(G(n))=n+G(n). Therefore every orbit is a Fibonacci recurrence with its own two starting integers, not just the Fibonacci sequence itself. Also e(G(n))=−e(n)/phi. G is strictly increasing and G(n)>n, so positive integers partition into disjoint one-way chains with a unique initial root. Define depth d(n) as the number of actual predecessors to that root.

If n=G(m), then |e(n)|<1/(2phi). Conversely, put m=G(n)−n=round(n/phi), which is positive. If |e(n)|<1/(2phi), then |phi m−n|=phi |e(n)|<1/2, so G(m)=n. Thus
```
d(n)=k iff phi^(-(k+1))/2 < |e(n)| < phi^(-k)/2 .
```
No equality can occur: equality at the outer threshold is a rounding tie, and equality at an inner threshold would pull back to that tie. Equivalently directly in Q(sqrt5), e(n) is an algebraic integer while ±phi^(-j)/2 is a unit divided by 2, not an algebraic integer. The full chain root is recoverable by k inverse steps, not by only the sign.

The complementary root sequence is exact:
```
r_j=floor(phi² j−phi/2), j≥1.
```
Indeed #{G(n)≤X}=floor((X+1/2)/phi). The count of the displayed r_j≤X equals floor((X+1+phi/2)/phi²)=X−floor((X+1/2)/phi) for every integer X; use 1/phi+1/phi²=1 and no integral boundary ties. Both sequences strictly increase. This is the translated Beatty partition for this literal rounding map.

## Norm ideals classify all chains, not merely one visible Fibonacci ray

Define Q(n)=G(n)²−nG(n)−n². It is the norm of alpha=G(n)−phi n∈O=Z[phi], and changes sign in every step because alpha→phi' alpha, where phi'=−1/phi and Norm(phi')=−1. The conjugate alpha'=G(n)−phi' n is positive, and gcd(n,G(n)) is invariant under the unimodular step (n,b)→(b,n+b).

**Theorem:** The roots, equivalently the chains, biject with nonzero integral ideals of O by r→(G(r)−phi r). Their absolute norm is |Q(r)|. Hence the number at fixed norm m is
```
R(m) = sum_{d|m} chi_5(d)
 = product_{p^a||m} [a+1 if p=±1 mod5; 1 if p=5 or p=±2 mod5 with a even; 0 otherwise].
```
Here chi_5 is the quadratic Dirichlet character modulo5. The number of *primitive* chains (gcd=1) of that norm is
```
P(m)=0 if any inert prime divides m or 25 divides m;
   =2^(number of distinct split primes dividing m) otherwise.
```
In fact the number with gcd exactly g is P(m/g²) when g²|m, else0. So e.g. norms1,4,5 each have one chain (only 1 and5 primitive), norm11 has two primitive chains, norm121 has three chains of which two are primitive; norm3 has none. This is a genuine split/inert/ramified census of a telescope.

Proof: the real quadratic field of discriminant5 has class number1 by the Minkowski bound sqrt5/2<2 (see [class-group calculations](https://kconrad.math.uconn.edu/blurbs/gradnumthy/classgpex.pdf)); hence each ideal has a generator. Make its conjugate positive by multiplying by −1 if needed. The units with positive conjugate are exactly powers of phi'. For an elementary proof, multiply any such unit by a power of phi' to make its positive conjugate lie in [1,phi). Its own absolute value is reciprocal to its conjugate. In the representation x−phi y the integer y=(conjugate−unit)/sqrt5 is strictly between −1 and1 (if unit negative, conjugate+1/conjugate<phi+1/phi=sqrt5 except the endpoint excluded). Thus y=0 and the positive integer unit is1. Undoing the power proves the assertion.

For every nonzero ideal, choose its unique positive-conjugate generator alpha with 1/(2phi)<|alpha|<1/2, by scaling by a power of phi'. Endpoints are impossible for algebraic integers. Set alpha=b−phi n with integers b,n. Since alpha'=m/|alpha|>2 and |alpha|<1/2, n=(alpha'−alpha)/sqrt5 is positive integral. The small error gives b=G(n); the lower bound gives root depth0. Conversely a root generator lies in exactly that unit window. This proves bijectivity. The displayed ideal count follows from unique factorization of ideals: split primes have two norm-p factors with exponents summing to a, inert primes have single norm-p² factor, 5 has one ramified norm-5 factor. Gcd>1 iff the generator is divisible by a rational prime, i.e. the ideal lies inside (p). This excludes both split factors occurring together, any inert factor, and the second ramified exponent. Dividing by the rational gcd g gives primitive ideal and reduces its norm by g², regardless of which chain root represents it. No claim that every term in a primitive chain is prime.

## Joint quantitative depth and gcd

For every interval I⊂(−1/2,1/2) and fixed g≥1, uniformly over I,
```
#{n≤X : gcd(n,G(n))=g, e(n) in I}
 = |I| X/(zeta(2) g²) + O(sqrt(X log(2X))/g)
```
as X→∞ (absolute implied constant, or use +1 for g near the square-root cutoff). In particular for fixed depth k the asymptotic fraction with gcd g is phi^(-k)(1−1/phi)/(zeta(2)g²). This factors exactly into the geometric depth law and the gcd law, despite the arithmetic norm restriction.

Proof: for any h≥1,
```
h | n,G(n) and e(n) in I
 iff n=h m and e(m) in I/h.
```
Indeed h|G(n) means G(n)/h is the unique nearest integer to phi m since |e(n)|/h<1/2. The reverse implication is identical. The fractional rotation by phi has uniform interval discrepancy O(log(2M)) through M terms: every Fibonacci denominator q=F_j has a rational convergent whose rotation deviates by <1/q on a q-block, so count differs from the equal grid by O(1), even under a common translation. Greedily partition M into Fibonacci block lengths, O(log M), to sum the discrepancy. Thus the h-divisible count is |I|X/h²+O(log(2X/h)).

For tail control the quadratic norm gives |e(m)|≥1/(sqrt5 m+1/2)≥1/(3m). A point counted above has |e(m)|<1/(2h), hence h²<3X/2. The same norm lower bound gives separation ≫1/M between the first M fractional residues on the circle (apply it to their difference), so the h-divisible count is also O(X/h²+1). Möbius inversion for exact gcd g sums mu(j) times the gj-divisible count. Truncate at J≈sqrt(X/log(2X))/g, use O(J log(2X)) for small j, and bound the absolute tail by O(X/(g²J)+sqrt X/g) using the second estimate. The main-term tail obeys the same bound. If J<1, the h=g estimate itself suffices with the +1 convention. This proves the claimed error and, by the two symmetric depth intervals, the displayed joint law.

**Prime corollary, using known equidistribution:** every prime p has gcd(p,G(p))=1, since p≥2 implies p<G(p)<2p. Vinogradov's equidistribution of {phi p} (also discussed in the primary [Banks–Shparlinski Beatty-prime paper](https://arxiv.org/abs/0708.1015)) gives the same geometric fixed-depth proportion among primes, phi^(-k)(1−1/phi), for each fixed k. In particular infinitely many primes occur as roots and at every fixed depth. This is a consequence of a known prime theorem, not a proof that an individual chain contains infinitely many primes, nor a new PNT. The layer classifier does not separate large primes from primitive composites: generic integer density of gcd1 is 6/pi².

## Exact replay

For n≤200,000 compute G(n)=floor((n+1+isqrt(5n²))/2), using integer square root. Check G(G(n))=n+G(n), test the exact inverse m=G(n)−n against the directed-image array, and compare the indexed root sequence via floor((6j−1+isqrt(5(2j−1)²))/4). There are 76,393 roots. At each root accumulate |Q| and its gcd=1 flag. Every root of norm≤100,000 lies within this scan: |Q|>(sqrt5 n−1/2)/(2phi)>n/2. Independently factor each of the 100,000 norms and compare both R and P formulas; all agree. Example joint counts at X=200000, g=1 and k=0,1,2,3,4,5,6,7: 46441,28706,17735,10966,6775,4191,2587,1600; at g=2:11617,7172,4435,2740,1696,1047,646,400. These are finite check values, not the proof of the asymptotic.

## Cross-archive routes

- [Fibonacci selected U-spine Farey–Lorentz isometry](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3454-fibonacci-selected-u-spine-farey-lorentz-isometry-and-one-tie-edge-order.md) preserves actual Fibonacci coordinates; here every chain has its own primitive norm and no information loss under the forward map.
- [Golden 11/89 trace jets](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/absolute_golden_11_89_square_frame_trace_jets_20261209.md) separates the two local eigenbranches. Here the split-ideal multiplicity is the exact count of global norm chains.
- [Reciprocal Lucas carriers](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/reciprocal_lucas_carriers_20261028/THEORY.md) distinguishes a projective order from a simple splitting test; here real unit reduction selects a unique representative before counting ideals.
- The [marked-cap dyadic recurrence](https://github.com/eliottcassidy2000/each-problem/commit/9cbbebd4a4367b9a85e6414c41b4d187f6cdfd6c) keeps a bypass register in a Collatz relaxation. Golden rounding instead has an exact single real-error register controlling the whole reverse chain. The [quadratic projective period theorem](https://github.com/eliottcassidy2000/each-problem/commit/bf82f56332e21255e9b9968c95c2f4d5c17dc321) supplies a separate finite-ring analogue, not an equivalence.

Next: can fixed norm chains admit a useful prime-pair sieve with an explicit ideal-index obstruction, rather than confusing all-prime fixed-depth density with primes *within one chain*? No resolution of Fibonacci prime infinitude, Collatz, P vs NP, or Bott periodicity follows.
