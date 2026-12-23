# S200 continuation: exact sharp dyadic fiber parity under arbitrary locked word positions

**Proved:** at the sharp Boolean dimension, conditional odd/even fiber parity is exactly the perfect-matching parity of the induced square-of-path on free physical digit positions. We give a complete linear-time test, including an explicit residue classification for one lock; a matching-positive critical subset guarantees every residue for every assignment of all remaining free positions. No claim that parity-zero fibers are empty, or modular witnesses have bounded ordinary height.

Historical source [S200 sharp dyadic fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/sharp-dyadic-fibers/PROOF.md). It derives the exact integer bit polynomial and uses parity of the perfect-matching count for the entire square of a path at length 2^r−2. The new claim is conditional on arbitrary physically locked positions, with a sharp graph-theoretic criterion rather than a fixed suffix.

## 1. Exact conditional parity law

Fix any actual source prefix and either F or G closure of S200. In a block of length k fix some bits to arbitrary chosen 0/1 values; let A be the set of free positions. For r>=1, put L=2^r−2. If |A|=L, then for every odd residue rho mod 2^r,

    # {physical free assignments with H ≡ rho mod 2^r} mod2
      = pm(P_k²[A]) mod2,

where P_k² is the graph whose distinct positions are adjacent at distance at most two, and pm counts perfect matchings (empty graph pm=1). This criterion is independent of the fixed values, actual prefix and closure. If |A|>L, every such fiber is even.

Proof: substitute the locked bits in S200's normalized integer quadratic P=(H−H(0))/2. This changes only its linear and constant coefficients, leaving every free-free mixed coefficient unchanged. The odd support is exactly the graph P_k²[A]. The inherited Boolean degree lemma gives degree at most L for every residue indicator. When more than L variables are free, summing kills all monomials. At equality, only the product of top-degree pieces of the bit polynomials can supply the full monomial; their groups of disjoint quadratic terms have sizes 1,2,4,...,2^(r−2). For each perfect matching on A the odd multinomial coefficient is the same as in S200. Hence the top coefficient is just pm mod2. These are physical words because every assignment retains the legal O/Z birth grammar.

**Consequence:** if some critical subset B of the free positions, |B|=L, has odd pm(P_k²[B]), then every odd residue occurs for *every* assignment of the other free bits. Thus all odd residues have at least 2^(|A|−L) actual indexed words. At critical dimension a zero matching parity gives exact evenness, not necessarily absence. This distinction is essential for carry and inverse claims.

## 2. Linear-time matching test for the free positions

List free positions a_1<...<a_(2t). Write gaps g_i=a_(i+1)−a_i. Let M_i be the parity of matchings in the suffix starting at a_i (i odd), with terminal empty parity one. Then the exact recurrence is

    M_i = [g_i<=2] M_(i+2)
        + [g_i=g_(i+1)=g_(i+2)=1] M_(i+4) mod2,

where invalid terms past the end are omitted.

Proof: the first vertex can only pair with the next free vertex, or with the next-but-one if both intervening gaps are one. In the latter case the skipped second free vertex must pair with the fourth, which requires the next gap also one. No other vertex lies within distance two of that skipped vertex. Delete the used pair(s) and repeat. This gives an O(|A|) two-state recurrence, and also exact integer matching counts when done over Z.

Equivalent geometry: a gap>=3 disconnects the graph. A gap of exactly two between consecutive free runs is a single bridge edge; it is forced to occur in the matching exactly when the number of free vertices on its left in that component is odd. If two forced bridges use the same single-vertex run, the parity is zero. Otherwise remove their endpoints, and each remaining even consecutive run of 2s vertices contributes Fibonacci F_(s+1). If any remaining run is odd no matching exists. The path-square matching product is odd precisely when every remaining even run has s+1 not divisible by three. This is the literal Fibonacci/ternary obstruction in a dyadic word lock problem.

## 3. One lock, complete residue classification

Take k=L+1=2^r−1 and lock one position j in zero-based numbering. There are exactly L free bits. Put t=2^(r−1)−1. If j=2s is even, the two sides have even sizes and the unique gap-two edge is unused; their matching count is F_(s+1)F_(t-s+1). If j=2s+1 is odd, both have odd size and that edge is forced; the remaining count is F_(s+1)F_(t-s). At endpoints the empty side has F1=1.

Using Fibonacci parity and t modulo3 gives:
- r odd: all odd residue fibers are odd iff j≡0 mod3.
- r even: all odd residue fibers are odd iff j≡0,1,2 mod6.

This includes r=1's empty free cube with its unique locked position, and r=2 all three positions. For r=3 exactly j={0,3,6}; for r=4 exactly j={0,1,2,6,7,8,12,13,14}. Every successful position guarantees modular surjectivity for either value of the locked bit and every legal prefix. At any other position all odd fibers are even; no emptiness conclusion.

## 4. Reproducible controls

At each r=1,...,4 enumerated all one-lock positions, both locked values and every free assignment from the transitive-edge seed, with both F and G readouts. 492,442 physical word evaluations and 1,240 residue-fiber parity comparisons all agreed. The test lists exactly the positions displayed above. The proof is independent of finite checks and does not require a source-height cutoff.

Three archive roots: S200's Boolean degree bit polynomial and full matching parity, S199's ordered binary block and S197's marked modular seed. The peer S174 sharp locked palindrome repair is a direct parallel to this *exact* free-position criterion, while S5905's adaptive primitive Fourier read distinguishes modular ambiguity from actual named reconstruction. Rule90 and the parity recurrence share an F2 coefficient viewpoint, but the recurrence here counts perfect matchings of an induced path square and is not claimed to be Rule90 itself or to prove Gilbreath.
