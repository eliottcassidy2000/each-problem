# Transfer 251/5415 — Oct26 Opus S58: Mersenne norm-one Cayley squaring graph

Source [S58 dispatch](https://github.com/eliottcassidy2000/math/commit/983768efde8483643fc3c6ba488eee04622ebd2d), whose next obligations include a Collatz analogue of Lucas–Lehmer in the norm-one torus. We give the exact projective quadratic map, the entire prime-case binary basin, a uniform composite-case depth fence and an all-depth finite factor sieve. Lucas–Lehmer itself is classical; the new work is the explicit marked dynamical and prime-power factor interface. No Mersenne or Fermat completeness claim.

## Projective Cayley map, with physical norm condition
For odd prime exponent p>=3 put N=M_p=2^p−1, R=Z/NZ, and consider the quadratic algebra R[s]/(s²−3) with conjugation s↦−s. Both 2 and 3 are units. On projective pairs [a:b] with b²−3a² a unit, define
C([a:b])=(b+a s)/(b−a s),  D([a:b])=[2ab:b²+3a²].
Then C(D(x))=C(x)² and the norm denominator is squared:
(b²+3a²)²−3(2ab)²=(b²−3a²)².
Thus the map is defined on the entire named unit-norm locus, including infinity [1:0], and preserves it. The opposite pair cannot vanish modulo any prime because the norm expression remains a unit. This Cayley map identifies the locus with the norm-one unit group. To see the inverse work over each local prime-power factor: for a norm-one unit u, either u+1 or u−1 is invertible in the étale quadratic algebra since modulo the residue field, u and its conjugate are reciprocal; if one sign vanishes both components of that sign do, whereas the other is a unit. Then (u−1)/(s(u+1)), or its reciprocal, is invariant under conjugation and lies in the base ring. Glue the corresponding projective charts by CRT. In particular [0:1] is 1, [1:0] is −1, and the initial state [1:3] is alpha=2+s.

## Lucas–Lehmer as a first-hit theorem
Modulo a prime N=M_p, (3/N)=−1 because N≡7 mod12. Then alpha lies in the norm-one torus of order N+1=2^p. Also (s+1)^(N+1)=1−3=−2 and (2/N)=+1 because N≡7 mod8. Since alpha=(s+1)²/2,
alpha^((N+1)/2) = −2 / 2^((N+1)/2) = −1.
Thus alpha generates the whole cyclic norm-one torus. Its Cayley orbit first hits infinity at D^(p−1)([1:3]), then zero one step later.

Conversely if its p−1 iterate is infinity modulo even ONE prime divisor l of N, the reduction alpha has multiplicative order exactly 2^p in the norm-one quadratic algebra over F_l. That cyclic group has order l−(3/l)≤l+1≤N+1, and any proper prime divisor l<N makes the inequality strict. Therefore l=N and N is prime. In particular the terminal denominator gcd gcd(N,b_(p−1)) is always either 1 or N, with no partial hit at that depth. This is a direct proof of the familiar Lucas–Lehmer equivalence, since the trace s_j=alpha^(2^j)+alpha^(−2^j) equals 2(b_j²+3a_j²)/(b_j²−3a_j²); s_0=4, s_(j+1)=s_j²−2, and s_(p−2)=0 iff the next u is −1. The denominator unit is what legitimizes this projective trace comparison.

## Entire norm-one graph and strict composite depth bound
For prime N, after choosing alpha-generator coordinates the map is exactly doubling on Z/2^p, a rooted binary predecessor tree with the root loop. The number of sites of exact tail length j to 1 is 1 at j=0, and 2^(j−1) for 1≤j≤p. No other cycle exists; infinity is the unique depth-one point. This is distinct from S58's affine Fermat cycle and a distinct carrier from a Collatz tree.

For composite N, every prime divisor satisfies ord_l(2)=p (since p is prime and 2≠1), hence l≡1 mod2p and l≥2p+1. Every l≤N/(2p+1). Reduction from the norm-one group mod l^a to mod l has l-power-order kernel (subgroup of the principal-unit kernel in the quadratic étale algebra). Hence each local group's 2-primary exponent is bounded by 2^floor(log2(l+1)), and the full CRT group by their maximum. It follows that the tail length before a periodic point (possibly not 1) is at most
floor(log₂(N/(2p+1)+1)).
For any finite abelian group under squaring, this tail is simply the exponent of 2 in the element order; its odd-order part is already periodic. Thus the actual geometric first-hit depth p is equivalent to primality, with a strict composite gap much larger than one when p grows. This statement includes all norm-one projective states, not just the seed.

## All-depth factor sieve
For alpha above, compute a_j,b_j by the homogeneous recursion D modulo N. The gcd gcd(N,a_p) retains exactly the prime-power factors on which alpha's order is a pure power of 2 (including possible partial powers of a prime in N). Indeed D^p corresponds to alpha^(2^p), and a_p=0 iff that element equals1 on the unit-norm locus. The 2-primary order at every prime-power divisor of N is <=2^p by the norm-one order bound and the odd-order reduction kernel. Hence no larger squaring exponent can find another factor. A nontrivial pure-two-order factor has one and only one denominator landing b_j=0, at j=v₂(ord(alpha))−1, because the unique element of order two in the odd-prime-power norm-one unit group is −1 (also follows modulo l and lifting through an odd kernel). Alpha is not 1 modulo any prime because s is a unit and the coordinate a=1 is nonzero. Thus the terminal gcd is the disjoint prime-power union of all possible such denominator hits. This is the norm-one analogue of the prior Fermat landing sieve; not a test of the open base-3 Mersenne half-turn sufficiency question.

## Independent exact tests
1. Every odd prime exponent p<=299: ordinary modular homogeneous recurrence, direct unit-norm check, and trace recurrence check at all stages (8,212 checks, 61 exponents). The prime flags agree with Lucas–Lehmer, and no earlier denominator hit occurs in this range.
2. Every odd prime p<=2999: use Mersenne folding x→(x & N)+(x>>p) followed by reduction, 593,821 squaring stages at 429 exponents. Both terminal gcds computed, no partial terminal denominator hit, and a_p gcd equals N precisely at the prime cases, equals1 at every composite tested. Prime exponents: [3,5,7,13,17,19,31,61,89,107,127,521,607,1279,2203,2281]. Therefore no prime factor of any composite M_p in this entire finite tested range has alpha of pure power-of-two order, even for an earlier unknown factor landing. This finite control is exhaustive for these particular moduli but not a universal Mersenne composite theorem.

## Three structural archives and peer
- [S58 Fermat/Pépin polygon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s58_fermat_pepin_collatz_20261026/README.md): contrast two cycles on the Fermat affine chart versus a complete depth-p binary basin in the norm-one Mersenne chart.
- [S59 incoming conic powers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/incoming-power-bridge/BRIDGE.md): power maps are genuine on the multiplicative-coordinate group with a preserved unit locus; not every graph folding is a morphism.
- [Root27 aliquot graph interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-root27/REPORT.md): exact first-hit and source-preserving branches differ from an unmarked residue graph.
- Peer [Pell-like terrace clock](https://github.com/eliottcassidy2000/each-problem/commit/bfdd4def86e8c27086b97997672fa6c7b1a227c0): both keep literal second-order dynamics; here the Cayley chart transports the norm-one group, including its boundary state.

No infinite Mersenne-prime or exactly-five-Fermat proof, general Collatz descent, or global shtuka follows.
