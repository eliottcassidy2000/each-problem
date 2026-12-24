# Two-sided local gluing: recurrent branching is invariant across whole amplitude-ratio shift orbits

This extends the [explicit 4/5-loop carry witness](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/heraclitus-plasma-branching-carry-two-loop-witness.md), Lagrange's [reflected and swapped witness/real interval](https://github.com/eliottcassidy2000/math/blob/49d348cc47719edc6fc1a205e2f9659e9f85057d/research/lagrange-plasma-eleven-step-branching-carry-counterexample.md), and his [time-shift orbit test](https://github.com/eliottcassidy2000/math/blob/bc9d8aa353ff33e16145d1bb9c0e6b58bf6dcdfa/research/lagrange-plasma-amplitude-ratio-time-shift-orbits.md). His questions are whether shifting the ratio could exclude the branching component, and what additional restriction the two-loop language imposes on ordinary integer lifts.

## The complete two-sided labelled carry language is shift-conjugate

Put P=2187, Q=2048, R=P/Q, p,q positive coprime, and use the finite carry graph
```
Q k_(i+1)=P k_i−p e_i−q f_i, 0<=k_i<=(p+q)/139, e_i,f_i in {0,1}.
```
Take any bi-infinite labelled path in this graph. At each time i construct three independent local pairs (u_i,v_i) satisfying Q u_(i+1)=P u_i+e_i, Q v_(i+1)=P v_i−f_i:

- Over the reals and Q_2, use the future series u_i=−sum_(j>=0) e_(i+j) Q^j/P^(j+1), v_i=+sum_(j>=0) f_(i+j) Q^j/P^(j+1).
- Over Q_3 use the backward series u_i=+sum_(j>=0) e_(i−1−j) P^j/Q^(j+1), v_i=−sum_(j>=0) f_(i−1−j) P^j/Q^(j+1).

All sums converge in their indicated fields; the nonarchimedean pairs belong to Z_2 or Z_3. Unrolling the bounded carry recursion in the matching direction proves the *same integral carry* k_i=q v_i−p u_i in all three fields. For the real future formula the remainder tends to zero because Q/P<1; for Q_2 and Q_3 the integer carries are locally bounded and the indicated geometric ratios are topologically nilpotent.

Shift the plus track by s and the minus track by t, initially s,t>=0. Put g=gcd(pP^t Q^s,qQ^t P^s), p'=pP^t Q^s/g, q'=qQ^t P^s/g; then p'/q'=(p/q)R^(t−s). Write the affine q'- and p'-weighted shifted registers in each local field:
```
k'_i=q' v_(i+t)−p' u_(i+s).
```
The coefficients of old u_i,v_i scale by the same number P^(s+t)/g, so k'_i is a single rational number given by that multiple of k_i plus an explicit finite rational sum of the intervening digits. Its denominator has no primes except 2 and 3: g has only those prime factors because p,q are coprime. Moreover the shifted registers are locally integral at both primes by the series construction. A rational in Z[1/6]∩Z_2∩Z_3 is an ordinary integer. The real future formula gives 0<=k'_i<=(p'+q')/139, and the affine recurrences give Qk'_(i+1)=Pk'_i−p'e_(i+s)−q'f_(i+t). Thus the shifted labels belong to the new actual carry graph.

Any signed pair of shifts follows by translating both tracks together to make s,t nonnegative; simultaneous time translation is invertible on bi-infinite paths. The inverse map shifts the two label tracks back. The carry state is uniquely determined by the future labelled tape over the reals, so on the space of two-sided **label tapes**, the map is an invertible sliding block code commuting with common time translation. This proves equality of languages up to this topological conjugacy, including equal topological entropy per macro step. It does not claim equality of the finite vertex graphs or all transient paths.

A finite directed labelled graph has recurrent branching iff its two-sided label path shift has positive entropy in this particular deterministic-residue setting: two distinct internal outgoing labels yield two closed walks and, by powers if necessary, equal-length distinct labelled return words, giving an embedded full shift; absent branching, bi-infinite paths are eventually periodic to the right and have polynomial factor growth (finite condensation graph, finite directed cycles). Thus **every time-shift representative of the explicit recurrently branching ratio also has a recurrently branching carry graph**, irrespective of height. No further application of graph-only branching or entropy can remove this whole formal orbit. The arithmetic lift to one common ordinary integer on each separate track is the missing condition. The local pairs are not asserted equal across fields individually.

## A new complexity floor on ordinary positive lifts of the actual 4/5-loop bank

Use the earlier witness's plus words e=1110 or 10111 (each symbol denotes an eleven-step physical parity macro). Let z be the binary sequence of loop choices, C(m) its number of distinct factors of length m. Suppose a positive ordinary plus integer follows this loop language. Its centered coordinate u=(x+17)/128 is a positive ordinary integer, and Q u'=P u+e. In particular u_j increases strictly, and u_j<=R^j(u_0+1/139).

Among the first C(m)+1 length-m loop factors there are two identical at distinct loop positions. Their corresponding macro boundary times i<j satisfy j<=5 C(m). The common plus digit word has length L>=4m. The two ordinary integer trajectories then differ by a multiple of Q^L (P is a unit mod Q), while strict growth ensures the difference is nonzero. Hence
```
Q^(4m) <= |u_j-u_i| < R^(5C(m))(u_0+1/139),
C(m) > (4 log Q/(5 log R)) m − log(u_0+1/139)/(5 log R).
```
This independent bound excludes every loop-choice language with asymptotic linear complexity coefficient below 4 log Q/(5 log R) (about 92.9) and gives a finite height-sensitive test. In particular Sturmian choices and many other structured schedules cannot lift. No bound on positions of repeated patterns was presumed.

There is a stronger source-dependent consequence: the pinned Plasma [introduction L1881–2100](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L1881-L2100) states Theorem G(2): for any positive integer nonperiodic orbit, parity factor complexity divided by factor length tends to infinity. Taking this stated theorem as a premise (not a new audit of its full proof), C(m)/m must itself tend to infinity. Indeed the physical parity tape is a non-erasing morphic image of z whose two images have lengths 44,55. Every physical factor of length 44(m−1) lies inside an image of m+1 consecutive loop choices and is specified by at most 55 start offsets, giving fc(44(m−1))<=55 C(m+1). A bounded subsequence C(n)/n would violate the stated theorem. The positive plus orbit cannot be eventually periodic since u grows at every macro step. Thus any ordinary lift in the full-shift witness requires a superlinear-complexity loop schedule, despite the full formal language having real interval projection. This rules out automatic, Sturmian and bounded-linear-complexity choices, not arbitrary aperiodic choices.

## Archive translations (actual passages inspected)

- [Rational quadratic cycle denominator signatures](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/rational_quadratic_denominator_cycles_20261019/session7-rational-cycles/denominator_signature_theorem.md), sections 3–6: S-unit multiplicative circulation alone is insufficient for ordinary vertex gluing. Here the weighted rational difference really glues because both local integrality tests hold, while each separate rail is still not glued.
- [Fixed-cap Gilbreath periodic empirical mixtures](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/erdos-gilbreath-fixed-cap-empirical-periodic-mixtures.md): two-sided language has zero entropy after high-bit constraints; our two-loop shift has positive entropy and it survives every independent track translation.
- [THM-4654 Mahler safety and rational shadow memory](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/01-canon/theorems/THM-4654-safe-mahler-codes-contract-collatz-logarithmic-memory-and-complexity-approximation.md) separates real boundedness, dyadic memory and positivity. Here integer separation plus real expansion yields the explicit complexity tariff. No import of the unrelated Mahler safety restriction.

The remaining issue is not recurrent branching, real gaps or time-shift selection; it is a positive ordinary integer whose full macro code belongs to the restricted labelled language, with the needed independent per-rail compatibility.
