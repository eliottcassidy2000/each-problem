# S306: exact finite-horizon state tariff and randomized information bound

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/COLLATZ_LANGUAGE.md) proves a linear lower bound on clock-aware states for the exact noncontracting shortcut parity language. Here we determine exact clock-aware width, exact clock-free DFA size with a hard horizon, and a bounded-error bit lower bound.

Let p=log(2)/log(3), C=ceil(pN), N≥1. The safe language L requires each prefix of length k to have at least ceil(pk) ones. The finite language L_N is L restricted to length at most N. This is a statement about parity words, not positive integer Collatz convergence.

## Clock-aware exact width

At layer k, any safe count s ranges over [ceil(pk),k] (the word 1^s0^(k−s) realizes it). All counts s≥C may be merged: even if every future symbol is zero, the horizon threshold never exceeds C. No other two safe counts can be merged. Indeed for s<s′ with s<C, append the first positive number t of zeros for which ceil(p(k+t))=s+1. It exists by k+t≤N since the ceiling increases by at most 1 and ends at C. Then the smaller count fails at that prefix and the larger remains safe. The dead state is distinct since the empty suffix already separates it from any safe state.

Consequently for each 1≤k≤N the exact width is
w_k=min(k,C)−ceil(pk)+2.
At k=0 only one state is reachable. For k≤C the expression is nondecreasing, and for k≥C it is nonincreasing. The exact clock-aware width across all layers is therefore
W_N=C−ceil(pC)+2=p(1−p)N+O(1).
An optimal algorithm stores the count clipped at C, in layer-dependent coordinates, and a death flag. The clock gives the current threshold; the construction makes no beyond-horizon promise.

## Clock-free exact size

For the ordinary DFA recognizing the finite language L_N on arbitrary input lengths (and rejecting every word longer than N), all safe states at different times are distinguishable. From a safe prefix of length k, appending N−k ones must be accepted. From a safe prefix of strictly greater length the same suffix is too long and must be rejected. There is one global dead state. At a common layer the preceding argument gives exactly the distinct safe states, and the clipped-count machine realizes every needed distinction. By the residual-language/Myhill–Nerode characterization the exact minimal DFA size is
D_N=1+sum_{k=0}^N [min(k,C)−ceil(pk)+1].
Equivalently D_N=N+2+C N−C(C−1)/2−sum_{k=0}^N ceil(pk).
In the expression for the polynomial part, use sum min(k,C)=C(C+1)/2+C(N−C)=CN−C(C−1)/2.
Thus D_N=p(1−p)N²/2+O(N). Removing the free clock changes linear width to quadratic size, not merely a constant factor. This claim does not apply to an unclocked implementation that is never queried beyond horizon N.

## Randomized one-way bound

Even with a public random tape and a free clock, worst-case error ε<1/2 in deciding safety after any prefix through N needs at least
(1−h₂(ε)) floor(log₂(C−ceil(pC)+1)) bits
of internal memory. At time C, Alice has M=C−ceil(pC)+1 distinguishable safe counts. Encode b=floor(log₂ M) independent fair bits as an integer x in [0,2^b−1], and feed the safe length-C word having count ceil(pC)+x. Send the memory state to Bob. Given a prefix of the bits and the next queried bit position, Bob chooses the threshold T between the two equally sized halves of that binary prefix interval. He appends the number of zeros at which ceil(p(C+t))=ceil(pC)+T. Such a t exists, with t≤N−C; the acceptance output is exactly the test x≥T, i.e. the requested bit. (The threshold is always at least one and at most M−1.)

Thus conditional on any bit prefix and public coins in the average-error sense, each bit can be decoded from the same message with error averaged over at most ε. The binary conditional entropy inequality gives H(X_i | memory, coins, X_<i)≤h₂(ε). The chain rule yields I(X;memory|coins)≥b(1−h₂(ε)). A memory of m bits has conditional entropy at most m, proving the claim. Private additional coins can be made public without weakening the bound. In particular fixed ε leaves Ω(log N) bits necessary; exact deterministic clipping uses O(log N) bits. This is the specific one-way communication barrier, not an impossibility for every arithmetic proof strategy.

Small horizon count check (N=1,…,12): D_N=3,4,5,7,9,10,13,16,17,21,22,27; W_N=2,2,2,3,3,3,3,4,4,4,4,4. Direct enumeration of safe prefixes agrees.

## Cross-index
- [S117 circuit-interface penalty frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S117.md): count information resources rather than treating a finite register as free.
- [S183 guarded two-branch frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S183.md): names and admissible future operations must survive a proposed merge.
- [S269 exact digit decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S269.md): a separately provided clock changes the resource budget.
- [Littlewood's arbitrary endpoint checkerboard read tariff](https://github.com/eliottcassidy2000/each-problem/commit/f50996aa3c5ad913e91a9a6087e5d29480af9d25) distinguishes single-object and entire-span observation costs. Here the corresponding distinction is horizon/clock assumptions and exact versus randomized observation.
