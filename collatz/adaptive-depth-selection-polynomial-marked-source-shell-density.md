# Polynomial-cost ternary marks by adaptive depth selection of physical ancestors

The [two-leg single-source shell compiler](https://github.com/eliottcassidy2000/each-problem/commit/4113fa297219fd4872c74a46bafff23e1d0ef9df) steers any prescribed residue at a cost exponential in the number of ternary digits. Euler's [single-source counting lower bound](https://github.com/eliottcassidy2000/each-problem/commit/367353945a0cef7a790f8454c94b232a7ab50b5d) constrains any bounded-leg universal steering. We circumvent that budget by retaining a large bank and varying the physical root, at polynomial loss instead.

**Theorem.** There are absolute c,C>0 such that for all sufficiently large R, b≥1, and nonempty set S of unit residues modulo 3^b, put p=|S|/3^b. There is a union E of ternary unit cylinders mod3^(K+b), with K≤C log R, of relative unit Haar mass ≥cp. Every positive odd root u∈E with u≥R^C has ≥cp R^(43/50) distinct positive odd unit ancestors in [Ru/2,Ru), marked by S and with O(log R) total shortcut steps. Consequently whenever R^C·3^b=o(X), ≥cpX actual positive odd roots in [X,2X] have this property. This is average-root marked shell steering, not universal steering for each individual root.

## Finite bank of robust nominal heights

Use the arbitrary fixed-ratio shell theorem at b=1 and a fixed terminal unit residue z0, in the central shell [0.6Ru,0.8Ru) (q=4/3). It supplies ≥c0 R^s distinct ancestral paths, s=43/50, for each sufficiently large odd unit u, with total delay A≤C0 log R and odd length k≤K=ceil(C0 log R) (enlarge C0 if needed). Each inverse word is affine y=M u−D, M=2^A/3^k, D≥0. Its additive D is at most K2^A (bound each propagated 1/3 carry by 2^A), hence ≤R^C1. For u≫R^(C1+1), the central actual shell implies nominal M∈[0.6R,0.9R]. Conversely any legal word in that nominal band lands in [Ru/2,Ru) for all u≥R^C, with C enlarged.

Keep the finite set of all words k≤K, A≤C0 log R with that nominal band. Legality and terminal residue z0 depend only on u mod3^(k+1): each inverse odd consumes one ternary digit; the extra digit fixes the final residue. Every legal positive odd inverse is positive odd. An intermediate nonunit cannot be followed by another legal inverse odd. Hence for every root residue modulo3^(K+1) there exist at least c0 R^s eligible words, by applying the previous theorem to a sufficiently large positive representative.

Every two distinct eligible words in this bank have distinct actual endpoints at u≥R^C: at equal odd length determinism gives uniqueness of the history from a fixed endpoint; at different lengths rational slopes differ (unique factorization of 2 and3), with separation ≥3^(−K). The additive constants are at most R^C1, so at u≫3^K R^C1 they cannot cancel the difference. No assumption of nonperiodicity is needed for this finite large-root bank.

## Adaptive selection preserves exact terminal digits

Choose z0 for which S0=S∩{z≡z0 mod3} has ≥|S|/2 marks; put p0=|S0|/3^(b−1)≥3p/2. Set N=floor(c0 R^s/2)>0.

For every root, traverse words by increasing odd length k, then a fixed lexicographic order. Keep an eligible word if the cap N has not already filled. Exactly N words are selected at every root. Crucially the indicator that a word of length k is selected is measurable mod3^(k+1), since all earlier words have length≤k. Selection does not read the remaining b−1 terminal trits. Thus we avoid pigeonholing into a common depth and losing log R.

For a word selected on a root cylinder, u+3^(k+1)z maps to y+3·2^A z. Since 2^A is a ternary unit, the remaining b−1 digits are uniform in that cylinder. The chance of this word landing in S0 is exactly p0. Sum these indicators over all possible words. There are exactly N selected in every root, so the number Z that land in S0 satisfies

    E Z = p0 N,   0≤Z≤N.

Hence Pr(Z≥p0N/2)≥p0/2 by the elementary upper bound on the contribution above and below that threshold. The event is a union of root cylinders mod3^(K+b), since a mark on depth k consumes k+b trits. On every sufficiently large positive odd integer representative, selected endpoints are distinct and lie in the physical shell. Counting odd roots in complete periods 2·3^(K+b) gives the asserted physical shell population under the stated range (enlarge C to absorb all fixed constants).

## Novel first-successor application

In the sharp marked gain theorem the side-entry source u is comparable to x/t, with x novel odd multiple of3 in [X,2X]. Apply the preceding construction at R=t to obtain E of relative unit mass ≥cp modulo3^(K+b), K≤C log t. The [sharp terminal-mark theorem](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4) accepts this set with a linear Haar price (normalization on all residues costs a constant). The gain bank's physical CRT period includes the K+b extra digits. Consequently for t^C3^b=o(X) with sufficiently large absolute C, ≥cp X/t² novel roots have ≥cp t^s smaller marked odd visitors to their first successor. Their heights are in a fixed relative shell [c' x,x) because u is comparable to x/t and u<x/t, and shortcut depth O(log t). This needs no unproved narrow gain refinement. 

Thus polynomial costs in 3^b suffice for a positive-density population, rather than an exponential deterministic delay to assign a mark to each individual leaf. This is compatible with the single-leaf lower bound. It neither asserts the mark condition for every root nor proves convergence.
