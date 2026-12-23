# S151: exact critical affine cover test and all-height rail escape

Named lap 2337. Historical source [S151 family/sporadic classifier](https://github.com/eliottcassidy2000/math/commit/810b218921b421eb2411c92e1fdb88cdf1e18952), [labelled packet/Johnson-sector refinement](https://github.com/eliottcassidy2000/math/commit/005f6d2242da0a56ee090b80ee7d0a2433485e65). The 68,368-row bounded atlas is not a global proof. The new result treats a full affine rail, including nontrivial exact common-phase correlations. It identifies the finite critical-cover clocks by their **named boundary contacts**, not by scalar Haar masses alone.

## Critical k-cover theorem

For k>=2, delta=1/(2k), fix integers a_i>0, b_i (i=1,...,k). At a fixed slow phase t define the closed bad arcs on the independent fast circle s by

    B_i(t)={s: ||a_i s + b_i t||<=delta}.

Each has length 1/k, regardless of a_i or b_i. Call t exceptional if their union is the circle (no strictly safe fast phase).

**Theorem.** If any two ratios b_i/a_i coincide, there are no exceptional t. Otherwise exceptional t form a finite rational set contained in the union, over ordered i != j, of

    Delta_ij t = delta(a_i+a_j) (mod gcd(a_i,a_j)),
    Delta_ij = a_j b_i-a_i b_j.

Each displayed congruence has exactly |Delta_ij|/gcd(a_i,a_j) solutions modulo 1, so the exceptional count is at most twice the sum over unordered pairs of this ratio. In particular **every irrational t has a nonempty strictly safe fast interval**, and so does every reduced rational t=u/p where p is prime and p does not divide 2k times any nonzero determinant.

At an exceptional t each physical right-endpoint must be paired with exactly one physical left-endpoint of a different runner. For an ordered pair the number of possible matching contacts is exactly gcd(a_i,a_j) when its congruence holds and zero otherwise. The resulting directed contact graph on runners has weighted indegree=outdegree=a_i, with no loops. The exact sufficient test is equality of the two endpoint **multisets** on the circle, not just those degree sums.

Proof: the sum of arc lengths is exactly one, so a cover forces interiors disjoint. If ratios coincide, the point s=-(b_i/a_i)t has both phases zero and a neighborhood of common interior, impossible. Otherwise a right endpoint is a_i s+b_i t=j_i+delta, and the adjacent left endpoint a_j s+b_j t=j_j-delta. Eliminate s to obtain the displayed congruence. Conversely, a balanced signed endpoint multiset makes the integer interval coverage function constant away from the endpoints (all jumps cancel). Its mean is one, so it is exactly one there, and closed arcs cover the endpoints too. The congruence is also sufficient for simultaneous endpoints of the specified signs: the allowable integer difference a_j j_i-a_i j_j is exactly the gcd lattice by Bezout. The solutions in s modulo1 form a coset of the common kernel, of order gcd(a_i,a_j). This proves the physical contact count, while avoiding the invalid converse from runner degree totals alone. Multiplying the congruences by 2k proves the prime-denominator exclusion.

This adds a finite, reconstructible obstruction clock to the old packet taxonomy. For k<7 at delta=1/14 the summed lengths are <1, so no exceptional t even without contacts. For k=7 the theorem applies exactly. For k=8 the local guarantee fails: take all a_i=1, b_i=0,...,7. At t=1/8 the centers are spaced 1/8, strictly less than the bad arc width 1/7; a whole open slow interval near 1/8 is covered for every fast phase. This is not a counterexample to global LRC.

## All equal slopes: exact count and clocks

When a_i=a>0 for every i, and the b_i are distinct, let d=gcd_i(b_i-b_1)>0, c_i=(b_i-b_1)/d. The exceptional times are empty unless the c_i form a complete residue system modulo k. If they do, they are precisely

    t=j/(kd), 0<=j<kd, gcd(j,k)=1,

so there are d*phi(k). Proof: the a-fold covering map in s reduces the problem to k equal arcs of width 1/k. A cover with no interior overlaps is exactly a translate of the uniform k-grid. Thus k(b_i-b_1)t is integral for every i; Bezout implies kdt integral. The centers are distinct iff multiplication by j sends all c_i to distinct residues mod k, equivalent to gcd(j,k)=1 and the complete residue system condition. If b_i repeat, the equal-ratio rule immediately excludes covers.

Thus at seven and equal slopes, the exact critical clock has 6d exceptional times, never positive Haar measure. Distinct slopes also admit exact covers, not just the uniform seven-grid: use a=(1,1,2,2,2,2,2), b=(0,7,11,9,7,5,3), t=1/14. On each half fast circle, the first two arcs supply one length-1/7 interval across its boundary and the five doubled arcs fill the remaining five length-1/14 intervals. Equivalently their positive and negative boundary multisets match exactly. This explicitly retains the unequal-size faces in the clock.

## Physical rail, not independent runners

Let C be any fixed finite speed core with a nonempty strictly safe interval I at threshold 1/(2k), and let w_i(M)=a_i M+b_i. The preceding theorem gives a rational t_0 in I with strict fast phase s_0: take a rational prime denominator avoiding the finite determinant bank, or use any allowed t if there is a proportional pair. At such a point the finite strict slack

    eta = min( min_{v in C}(||v t_0||-delta),
               min_i(||a_i s_0+b_i t_0||-delta) )

is positive. Choose the integer j closest to M t_0-s_0, and put t_M=(j+s_0)/M. Then |t_M-t_0|<=1/(2M), Mt_M=s_0 modulo1, so every core/outsider distance changes from its joint target by at most max(max C,max_i|b_i|)/(2M). Hence for all M>max(max C,max_i|b_i|)/(2eta) the actual one-dimensional orbit is strictly safe. Take M large enough also to make all speeds positive and distinct if the affine forms are distinct. This is an effective all-height escape along every fixed integer affine rail with at most seven growing outsiders at threshold1/14, assuming the fixed core already has a strict interval; fewer than seven use the sum-of-lengths argument directly. Existence of an arbitrarily large prime is the elementary Euclidean fact, not a prime distribution premise. The eight-runner local obstruction only refutes the analogous conclusion obtained from an arbitrary selected interval I by this route; it does not prove an eight-outsider global failure.

This is compatible with [S150 affine resonance corridors](https://github.com/eliottcassidy2000/each-problem/commit/5aecfaf5e3ac40cfdd817da90d2c8c4fdce61768): those corridors retain exact integer relations, while this theorem now handles fixed affine rays inside them. Uniform finite bounds as the coefficients of rays vary, or a general multi-parameter rank-deficient discharge, still need work.

## Corpus bridges and peer connection

- [THM-754 seven-clock partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8): six unit cells plus origin tile exactly. The new theorem replaces the uniform cells with arbitrary positive integer fast slopes and has a gcd-labelled contact condition for the equality case.
- [Affine-screened Gilbreath endpoint sign rank](https://github.com/eliottcassidy2000/math/commit/6a6939325d7e2142f5d1d9a78c3ddf8a79d2f752): cancellation of complete aligned blocks leaves signed endpoint registers. Here the exact signed boundary measure likewise determines constant coverage, whereas scalar degree totals lose positions.
- [Ferrers overlapping jump superposition](https://github.com/eliottcassidy2000/math/commit/e37d38105a6a18cdedbcee469916d82be6f11310): exact pointwise layering keeps wrap and named jump locations. The new contact invariant explicitly retains both orientations of every periodic endpoint, including wrap mod1.

Peer [Klein S250](https://github.com/eliottcassidy2000/each-problem/commit/54b9006009e8f84d14293f14207e83e83dc5bbb4) distinguished a positive formal witness from an actual strict phase (GW equality). Here strict slack is established on the joint torus *before* exact phase-locked rounding, so the last step cannot mistake a closed crest for an open witness. Peer [Weil S436](https://github.com/eliottcassidy2000/each-problem/commit/4a4554790c2834b9e98bf42b0b79abe6bc2981cb) has a finite independent-character exact integration bank; our determinant register is the zero-open critical obstruction rather than an assertion of independence.

## Replay

144,320 exact equal-slope rational tests: all distinct subsets b of 0,...,10 of size2..7, all reduced p/q in [0,1) with q<=16. Compare the formula to signed endpoint sweep on the exact integer circle modulus 2*k*q*lcm(a_i). Result zero discrepancies. 6,354 mixed-slope rational tests from 1,000 seeded banks (a_i 1..4, b_i -9..9, k2..7) also agree between signed endpoint cancellation and an interval cover sweep; none happen to cover. The unequal-size seven fixture covers exactly and avoids relying on random critical examples. All tests are finite controls of the general elementary proof.

Scope: LRC14 and general LRC remain open; the new closure is the fixed affine-rail critical packet subclass, with exact exceptional slow clocks.
