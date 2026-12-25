# Canonical adelic occupation of a near-maximal ordinary Collatz corridor orbit

2026-12-25. Extends [drift-conditioned entropy](https://github.com/eliottcassidy2000/each-problem/commit/1f60b8e23fdaa672650d6bc16385533c1766c6f5), [Euler's whole-height-profile typicality](https://app.slack.com/archives/C0CR5PHT4LR/p1798163363475629), and [the local odd occupation inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798163146775899).

**Theorem.** Fix 3<C<9, rho=log_3 C-1, and E the previously proved physical population exponent. Suppose a nonrepeating actual positive Collatz segment in [X,CX] has duration H=X^(E+o(1)). Then on every fixed positive macroscopic fraction of that same segment:

1. Its height phase, sheet, and every fixed finite neighboring parity pattern have the canonical law of uniform phase and uniform legal paths independently in the bounded flexible runs.
2. For every fixed integer m coprime to 6, its INTEGER value modulo m is uniform and independent of that entire fixed local height/parity record.
3. For every fixed modulus 2^a 3^b m with gcd(m,6)=1, its residue law is completely determined: the 2-adic part reads the next a parity bits, the 3-adic part reads a bounded past word long enough to contain b odd bits, and the m part is uniform independent of these records.

These are necessary properties of a near-population-maximal orbit. They do not assert existence of such a trajectory, or independence for growing modulus or growing temporal radius without further work.

## 1. One two-step alternate gives a unit Fourier contraction on every flexible run

Use the common ideal mechanical baseline a_j in {0,1}. A complete flexible run starts with a transition U from the preceding forced sheet zero and ends with a transition D to the next forced sheet zero. Its length is bounded by a constant R(C). The neighboring forced stretch before the next flexible run also has uniformly bounded length: every phase visits the interior of the nonempty flexible arc within bounded time under irrational rotation. Thus partition a long legal word into bounded blocks, each containing one complete flexible run and a trailing forced stretch, from one forced sheet to the next.

All legal words w in such a block have the SAME number k of odds and length l, since both endpoint sheets are zero:
    y_out = 2^(-l)(3^k y_in + c_w).
In each block there are two particular legal paths whose constants differ by a unit modulo m. Take the all-zero sheet path. Within the run, find neighboring advances 0,1 (they must exist since its entering advance is 0 and leaving advance is 1). Raise the excess sheet at ONLY the central site of this pair from zero to one. The parity pattern changes from 01 to 10, with equal odd count, and stays legal everywhere. The two shortcut affine intercepts on this pair differ by one. In the full block their constants therefore differ by +/-2^j 3^r, for some nonnegative integers j,r determined by the prefix length and later odd count. This is a unit modulo any m coprime to 6.

Under the uniform legal path in a block, these two particular choices each have probability at least p_C=2^(-R(C)-2), after increasing R to bound the block length if necessary. The transition on residue r modulo m is multiplication by a unit common to the block followed by a random translation. For any nontrivial character of Z/m, the two distinguished translations have different character values, separated by at least 2pi/m in angle (use the unit difference). Thus the modulus of the translation Fourier coefficient is at most
    lambda_C,m = 1-2p_C(1-cos(pi/m)) < 1
for m>1. Indeed group those two probability masses p_C, bound their complex sum by 2p_C cos(pi/m), and all remaining mass trivially. The multiplier permutes nonzero characters. Every block therefore contracts all nonzero Fourier modes by this SAME constant, uniformly in the initial phase and the block type. Forced stretches are unit affine permutations, causing no loss of contraction.

It follows that after s independent uniform block choices, the residue distribution from ANY specified starting residue differs from the uniform law by total variation at most (m-1) lambda_C,m^s/2, by finite Fourier inversion. Uniformity itself is invariant under every individual legal block word. This is mixing of the legal-word ensemble; it does not assume that actual orbits choose their words at random.

## 2. Exponential concentration with residues and local path marks

Fix a bounded continuous height/phase test, together with any function of the finite residue r modulo m, sheet and a fixed finite parity window around the time being tested. The height component can be taken continuous in the scaled actual height on the compact corridor; the ideal version is then piecewise continuous on each sheet. Under a uniform random legal word of length L at a fixed phase and a specified starting residue, consider the sum of these tests over all interior sites.

The independent variables are the successive complete flexible-run words. A block contributes at most a fixed constant to the sum because block lengths are bounded. The total effect of its conditioning on the EXPECTATION of later rewards is bounded as well: after s further complete blocks the difference in conditional residue laws has total variation at most (m-1)lambda^s (both initial laws mix toward uniform), while future run words are still independently sampled. A fixed finite parity neighborhood changes this argument by at most a fixed number of blocks at each edge; for all later rewards, condition first on the last fixed local words and use the same earlier residue mixing estimate. Equivalently assign every local reward to the block containing its rightmost relevant letter, so only a bounded history of words is retained. The finitely many nearby blocks are charged directly; the remaining expected effects sum a geometric series.

Thus the Doob martingale obtained by revealing successive block words has increments bounded by a constant depending only on C,m and the chosen test/window, not on L or its starting phase/residue. The exponential bounded-increment inequality (apply the exponential moment bound for a centered bounded variable at each step) gives
    P(|sum - E sum| >= eps L) <= 2 exp(-c_C,m,test,eps L).
The count of legal words is at most 2^(E L+o(L)); hence a fixed deviation occupies at most 2^((E-kappa)L+o(L)) words for some kappa>0.

The mean normalized sum converges uniformly in starting phase and residue to a canonical constant. For the uniform-residue initial law, conditional on any chosen word, its residue at any time is exactly uniform (affine unit maps), so it is independent of the sheet and all local parity marks. Local word means depend on only finitely many adjacent bounded runs and a finite neighborhood of rotation phases. They are piecewise continuous with finitely many pieces, and their phase averages converge uniformly by irrational equidistribution. The nonuniform initial residue changes the total expectation by O(1) by the geometric mixing estimate. Uniform legal path choices at the initial or final partial runs only produce bounded endpoint effects.

## 3. Transport concentration to physical integer windows, then to a whole long orbit

Take L=floor(log_2 X). An actual confined window has the previously proved shifted ideal phase chart, with width enlarged by epsilon=O(L/X). To avoid a limiting-chart subtlety, first take a fixed slightly larger rho'>rho still below one. All concentration constants above can be chosen uniformly over that small fixed neighborhood of rho: bounded lengths of both flexible runs and waiting gaps use the narrower flexible and narrower forced interiors, and the two-portal unit difference works for every block. The canonical expectation of a fixed local test is continuous in rho. Indeed when the flexible arc changes by width delta, only a proportion O_C,test(delta) of time sites lie in or within a bounded number of steps of modified runs; all other local run distributions are identical. The uniform residue factor is unchanged. The entropy E(rho') differs by at most rho'-rho.

Choose rho' close enough that the expectation change and entropy increase are smaller than the specified deviation and its exponent loss. Split the starting phase by all O(L) ideal wall thresholds. At each cell, the same finite set of legal words and residue histories is valid, and the continuous physical-height component differs by o(1) from its ideal value at the physical phase; one may further subdivide phases into a fixed small mesh for that test, or use concentration uniformly in phase to count a representative with a margin. More explicitly on each cell all theta_j vary by the same phase displacement with no interior wrap, so the test variation is bounded by its common uniform modulus of continuity; subdividing to ensure this variation is less than a fixed fraction of the deviation needs only a fixed factor in cell count. The parity words and finite-residue updates themselves do not vary within a cell.

There are only m choices of initial residue and each parity word has O_C(1) actual integer starting representatives modulo 2^L. Therefore the number of actual physical windows violating the canonical average by a fixed amount is at most
    X^(E-kappa'+o(1))
for some kappa'>0. This is deterministic, regardless of how actual starts are distributed by m.

If a single nonrepeating segment has H=X^(E+o(1)) steps, each L-window start is a distinct integer. Thus the fraction of violating windows goes to zero. On any subinterval of length at least lambda H for fixed lambda>0 the same is true, uniformly. Average the moving windows' tests and remove the O(L) boundary overcount; this pins the empirical average on every such macroscopic interval to the canonical constant. A countable dense bank of continuous height tests and all finite discrete local pattern tests gives the announced weak-convergence statements, for each fixed modulus and temporal radius separately.

## 4. The 2-adic and 3-adic components are exact local decoders

Let m be coprime to 6, a,b fixed nonnegative integers. At every actual time j with sufficient future available, the residue y_j mod2^a is the unique parity-cylinder residue for the next a parity bits (standard affine parity encoding, each bit successively fixes the next 2-adic digit).

For the residue mod3^b, choose a fixed past length K so K beta-2>=b. On any common two-sheet phase word the number of odds in that past interval is at least K beta-2 by the baseline and endpoint sheet difference. For the slightly enlarged charts used above the same bound holds. If its literal affine formula is
    2^K y_j = 3^k y_(j-K)+c
with k>=b, then y_j mod3^b is exactly 2^(-K)c mod3^b independent of the earlier residue. This is a fixed past-word decoder. Drop the first K and last a times when these marked records are needed; their contribution to a long average vanishes.

Thus the mod2^a and mod3^b parts are explicit finite neighboring parity functions, and the modm part has the independent uniform factor proved above, even after including those neighboring words in the test. Chinese remainder decoding gives the entire canonical residue law modulo 2^a 3^b m. Euler's odd-occupation inverse is compatible with this stronger law: parity at the current site is just the a=1 future decoder, and the entire odd-height measure is fixed accordingly.

In the isolated-flex regime the canonical current sheet is simply a fair bit on the flexible arc and zero elsewhere; the future/past parity-window law is determined by independent fair bits at those isolated sites along the rotation. The modular coprime factor is still uniform. For more general two-sheet widths use the uniform finite legal path law on each run.

## 5. Remaining dynamical question

This rules out any putative near-maximal orbit that remains biased in a fixed coprime residue class (even conditionally on a height region or finite parity pattern) for a macroscopic proportion of time. It is a genuinely arithmetic constraint beyond reciprocal moments and the Farey phase order, but does not impose that a near-maximal trajectory actually exist. A growing-modulus version, or a contradiction between the canonical profinite law and the shared finite-order physical integer chart, are still open.

Three archive lenses:
- [Portal structure across cycle groups](https://github.com/eliottcassidy2000/math/commit/24e6cc78b3f39d89296d152ad5e72d9a9228b806) suggests identifying an actual local portal between two paths; here the 01/10 switch is a unit translation portal on the residue group.
- [Primitivity necessary for a compressed bound](https://github.com/eliottcassidy2000/math/commit/71220d55564002f2179c56f856f04e76c976059b) warns that a modular argument can fail without the unit condition; m coprime to 6 is exactly the needed hypothesis, with 2 and 3 treated by distinct word decoders.
- [Schur resonance versus translation-invariant energy](https://github.com/eliottcassidy2000/math/commit/6ead4497ab9b91ff864cd1856f3bd937f056cefd) distinguishes the relevant mode action from a misleading averaged energy; here every nonzero residue character is separately contracted by the actual affine alternative.

Ordinary unrestricted Collatz remains open.
