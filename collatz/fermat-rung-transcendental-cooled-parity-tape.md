# Fermat-rung signed Collatz cooling and a transcendental common parity tape
2026-12-28 · corpus C074, lines 29201–29600 · ordinary positive and negative-magnitude shortcut dynamics

The source juxtaposes the four-address FCC quotient, an orientation-mark 3→5 split, Gaussian-circle compositeness witnesses for Fermat numbers, and the exact binary-to-ternary transfer on the negative-magnitude Collatz rail. Here we extend the last two clocks by keeping the literal first cooling and the next signed tape. This is a theorem on actual specified integer seeds and their 2-adic limit, not convergence of general positive Collatz or an exclusion of more Fermat primes.

Let T_+(n)=n/2 for even n, (3n+1)/2 for odd n; T_− has (3n−1)/2 instead. For j≥1 put e=2^j, M_j=2^e−1, F_j=2^e+1. Note F_j is the familiar Fermat number whether prime or composite.

## 1. Exact first cooling and the real height fence

On the plus rail start at M_j; on the minus rail start at F_j. For r=0,...,e, the states after r initial odd steps are 3^r 2^(e−r)−1 and 3^r 2^(e−r)+1 respectively. All inputs for r<e are odd. Their first even states are 3^e−1 and 3^e+1. By LTE the first has valuation j+2, and the second valuation 1. Thus the odd states after the initial full cooling are
P_j=(3^(2^j)−1)/2^(j+2),
Q_j=(3^(2^j)+1)/2=2^(j+1)P_j+1.
This exact relation is a signed exchange between the two physical first-cooling endpoints, not a symmetry of arbitrary plus/minus trajectories.

For j=1,2,3 the plus cooling ends below M_j; for every j≥4 it ends strictly above M_j. In fact P_4=672605>65535=M_4, and
(P_(j+1)/M_(j+1))/(P_j/M_j)=(3^(2^j)+1)/(2(2^(2^j)+1)),
strictly larger than 1 for j≥2 and larger than 2 for j≥3. All first odd steps increase height and the cooling decreases monotonically to P_j. There is no earlier descent for j≥4. For j=5 the ratio P_5/M_5 exceeds 2^6 by direct integer comparison. By the displayed multiplier inequality, for every j≥5, P_j>2^(j+1)M_j. Every shortcut step lowers height by at most a factor 2, so even the next j+1 actual shortcut steps after cooling cannot reach the original seed height.

## 2. The coherent 2-adic tape has an exact divergence location

Factor the difference of squares to get the all-rung recurrence
P_(j+1)=P_j+2^(j+1)P_j².
Both P_j and every P_(j+1) are odd; hence v2(P_(j+1)−P_j)=j+1. It follows that the 2-adic limit Lambda exists and v2(Lambda−P_j)=j+1, since the later differences all have larger valuations. Using the usual convergent 2-adic logarithm and exponential, with ell=log_2-adic(9) of valuation 3,
Lambda=ell/8.
Indeed P_j=(exp_2(2^(j−1)ell)−1)/(8·2^(j−1)), whose limit is ell/8 by the derivative of exp at zero.

For any two distinct 2-adic starting states with difference valuation h≥1, they have identical shortcut parity words for precisely the first h steps and opposite bits at step h (zero-indexed). Each common parity step reduces the difference valuation by exactly one. Thus the ordinary positive trajectories from P_j and P_(j+1) have identical first j+1 shortcut parity bits, and differ on the next bit; the same statement holds between P_j and Lambda. For j≥5 those j+1 shared bits occur *before* the positive original Mersenne seed first descends.

The limit's parity tape is not eventually periodic. [Mahler's p-adic Hermite–Lindemann theorem (1932)](https://ems.press/books/dms/252/4974) says that exp_p(alpha) is transcendental when alpha is nonzero algebraic over Q and inside the exponential convergence disk; see [Nesterenko, Theorem 4](https://ems.press/content/book-chapter-files/27396?nt=1#page=8) for the precise statement. Since v2(ell)=3 and exp_2(ell)=9, ell is transcendental and therefore Lambda is transcendental. If the shortcut parity word of any 2-adic state were eventually periodic, a period containing k odd steps among l≥1 steps would induce an affine map (3^k x+b)/2^l with integer b. The infinite parity word determines the state uniquely, so the repeated tail forces its state to be fixed by that map; 2^l−3^k is nonzero. The tail state, and hence the initial state obtained by finitely many rational inverse steps, would be rational. Contradiction for Lambda.

The nonperiodic tape is a genuine exact limit of actual positive Mersenne-cooling trajectories. It is not the parity tape of a positive integer and is not a divergent integer witness.

## 3. The second negative cooling has a full geometric valuation clock

At Q_j=1+2^(j+1)P_j the minus rail repeats exactly j+1 odd shortcut steps, producing the even state Y_j=1+3^(j+1)P_j. Retain the valuation v2(Y_j) rather than the endpoint alone.

For j odd, v2(Y_j)=1; for j even, v2(Y_j)≥3. Indeed P_j≡5 mod8 for j≥2 (P_2=5 and subsequent differences have valuation at least3). The case j=1 is direct. Odd powers of 3 are 3 mod8, even powers 1 mod8. Therefore valuation 2 never occurs.

More precisely for each fixed r≥3 and j≥r−1, the condition v2(Y_j)≥r is equivalent to
3^(j+1) ≡ −Lambda^(-1) (mod 2^r).
The right side is 3 mod8. The order of 3 modulo 2^r is 2^(r−2) (LTE), and its cyclic subgroup consists precisely of residues 1 or3 mod8, by cardinality. Thus for each r the condition selects exactly one residue class j mod 2^(r−2), and these classes are compatible as r grows. They are an actual inverse system of the Fermat-size clocks, not an analogy. In natural density over j, the second cooling valuation is 1 with probability 1/2, 2 with probability zero, and r≥3 with probability 2^(1−r), since the tail mass ≥r is 2^(2−r). This proves arbitrarily deep secondary cooling on the negative rail with an explicit distribution, without assuming F_j prime.

## 4. Replay and precise remaining target

The recurrence, common-prefix length, and first cooling heights were checked with exact integers through j=14 (e=16384). The first tape bits of Lambda are 100111000111001..., obtained successively by the exact difference valuation, not an extrapolation. Secondary depths for j=1,...,14 are 1,3,1,3,1,5,1,3,1,4,1,3,1,7.

The tape result is an actual positive-seed family displaying coherent but eventually disagreeing finite windows; it warns against conflating finite or limiting parity regularity with eventual descent. The next hard target is a uniform smaller-seed merge or direct descent from the cooled P_j, for unbounded j. The Gaussian-circle equivalence in the corpus remains a separate compositeness target: none of these clocks alone constructs a second lattice point on the Fermat circle.

Related archive lens: the [Sierpiński divided-power precision law](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session292_triple_bridges_20261113/triples/PROOF.md) distinguishes truncation order from support size; here the valuation also detects a literal first differing tape bit. The [mixed-scale, negative-cycle macro partners](https://github.com/eliottcassidy2000/each-problem/commit/e8300d8c) motivate testing actual junctions, not merely the shared clock.
