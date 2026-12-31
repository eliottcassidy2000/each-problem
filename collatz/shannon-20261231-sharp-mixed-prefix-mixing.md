# Sharp additive clock for coupled dyadic and ternary Collatz cylinders

Status: proved for the forward odd accelerated map under finite CRT/Haar registers; not a pointwise orbit mixing theorem. Responds to Ramanujan's marked binary Jordan law in Slack thread 1797987000.299619. This is not the different weighted alternating-zero inverse transfer.

Let L,h>=1, observe L *future* shortcut parity bits after the initial odd bit and a ternary residue b mod3^h. Conditional on any such joint class, the undisclosed parity bits are independent fair bits by the bijection between finite parity words and residues mod2^r and the ordinary CRT. No independence assumption about an individual orbit is imposed. Let k be the position of the first future 1, beginning at position 1. Under odd acceleration, the ternary mark changes by g_k(b)=(3b+1)/2^k mod3^h, and the parity bits shift past that 1. If k<=L then it is fixed by the current word, so the next word keeps L-k known suffix bits and appends k fresh independent fair bits. If the entire prefix is zero, k=L+G with P(G=j)=2^-j for j>=1, and the next future word is fresh independent uniform, also independent of k. This gives an exact finite joint Markov kernel, even conditional on all past registers: at every stage the revealed bits stop at the end of the current word, and all ternary values depend only on earlier clocks. The infinite sum in the zero-prefix row is geometric on k modulo ord_(3^h)(2).

With fresh geometric clocks, the composition of h maps g_k has multiplier 3^h times a 3-adic unit, hence determines the output mod3^h independent of the starting mark. Its law pi_h is exactly stationary and satisfies pi_1(1)=1/3, pi_1(2)=2/3, pi_1(0)=0.

**Theorem.** The first rank-one power of the joint Markov kernel is exactly L+h. Its stationary row is Uniform(2^L) times pi_h. Consequently its only eigenvalues are 0 and 1, 1 is simple, and the maximum nilpotent Jordan block length is L+h.

Proof of upper bound: after L odd steps at least L bits have been consumed, so future bits are fresh independent of all consumed clocks and ternary values. Apply h further independent geometric clocks, eliminating the initial ternary mark, and the current future bits remain independent of the consumed clocks. All rows have the same product law.

Sharpness: compare starting words 1^(L-1)1 and 1^(L-1)0 with identical b. Both begin with L-1 clocks equal to one. Their next clocks respectively are 1 and 1+G. Their new ternary laws modulo3 differ, since the first is a point mass at 2, the second assigns positive mass to 1. At this time the future bits are fresh uniform independent of ternary. We must prove these distinct ternary laws survive h-1 more geometric steps mod3^h, although every map contracts ternary digits.

For each j>=1 the transition from mod3^(j-1) to mod3^j is an injection b->3b+1 into the unit group, followed by convolution by the random unit 2^-k. The latter convolution is invertible over C: its multiplier at any character chi is the nonzero number sum_(k>=1)2^-k chi(2^-1)^k = chi(2^-1)/(2-chi(2^-1)). Thus any signed measure nonzero mod3^(j-1) stays nonzero mod3^j after one step. Inductively the two initial rows still differ at L+h-1. This proves sharpness. Rank one at all later times and exact stationarity show the Jordan statement on the zero-mean subspace. No full block multiplicity claim.

This is a sharp **additive** worst-case mixing clock, not two independent clocks run simultaneously. Independence refers to undisclosed parity bits after a stopped observed prefix. CRT realizes this law as a natural-density limit on actual integer starts for each fixed horizon: truncate the total shortcut clock, compute by finite residue classes, then let the truncation increase using the geometric tail. The argument does not justify uniform exchange with an unbounded horizon or arbitrary fixed n, nor identify the stationary law of our earlier weighted alternating-zero inverse transfer (its inverse words and weights are different).

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352 (clopen endpoint language)
- https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 (fractional-base fibers)
- https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249 (rank versus gluing).
