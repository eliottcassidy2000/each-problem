# Transfer 2101 — Lexicographic tournament squaring is invertible on every induced deck

Source: https://github.com/eliottcassidy2000/math/commit/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631 (S652, node-square substitution). Its Burnside and run-cover computations ask how much a squared block template retains. The following is an exact general reconstruction from deck data without finding the modules or an isomorphism of the large square.

## Theorem
Let T,S be n-vertex tournaments, n known. For 1<=r<=n, their lexicographic squares T[T],S[S] have the same induced r-deck if and only if T,S have the same induced r-deck. In particular T[T]≅S[S] implies T≅S. The same equivalence holds for every fixed positive lexicographic power T^{[k]}, S^{[k]}, with k known. This gives injectivity of squaring even when modular decomposition is nonprime.

Proof. Write I(P,T) for labelled induced injections of any pattern P into T, and n=|T|. Deck data up to size r determine these numbers (each copy of pattern class contributes |Aut(P)| injections), and the size-r deck determines smaller decks by counting extensions. Consider a labelled injection P→T[T]. Partition the vertices of P by the outer coordinate of their images. The partition must have consistent cross orientations between every pair of distinct blocks, and hence a quotient tournament Q. Conversely, choose any induced injection Q→T and, independently for each block B, a labelled injection P[B]→T for its inner coordinate. This uniquely determines the original injection. Thus
I(P,T[T]) = sum over consistent set partitions pi of I(Q_pi,T) product_{B in pi} I(P[B],T).
For |P|=r>=2, the one-block and all-singletons terms are distinct and contribute n I(P,T) and n^r I(P,T); every other term uses only patterns of sizes <r. Subtracting the known lower-size terms and dividing by n+n^r recovers I(P,T). At r=1 the count n is given. This proves both directions recursively. At r=n, the entire tournament is recovered as an isomorphism class because its own n-deck has a single member.

For the lex power T^{[k]}=T[T^{[k−1]}], induction gives coefficient A_{k,r}=n A_{k−1,r}+n^{(k−1)r}, A_{1,r}=1, with the rest polynomial in counts of T at strictly smaller sizes. (In the discrete partition each singleton inner image has n^{k−1} choices; in the indiscrete partition the outer has n choices.) Hence A_{k,r}=n^{k−1} Σ_{j=0}^{k−1}n^{(r−1)j}>0. The same triangular inversion and forward map work. The proof uses actual induced-deck counts, not only score moments or spectra; it makes no Hamilton-count injectivity claim.

## Exact replay
For every labelled tournament of sizes 2,3,4, enumerate all ordered distinct r-tuples (2<=r<=n) in T and T[T], and calculate the pattern histogram. Independently enumerate all set partitions of the labelled pattern, reject those with mixed cross-block arcs, evaluate the product above, and compare to the direct squared histogram. All 4820 pattern/board checks agreed:
[[2,2,4],[3,8,80],[4,64,4736]]
The deck transform is field-independent as an integer identity, but division when reconstructing in finite characteristic need not be invertible.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881 — kind-pasteur-2026-03-22-S20cf: recursive meta-graph -- 3 mechanisms, RP^2, moduli space
- https://github.com/eliottcassidy2000/math/commit/c1385cabbfd7855f193e2004cd5326b764eb93ef — kps-2026-07-06-S46: HYP-4617 -- proof path for uniform-Q0 node: residual = AP with r speeds 13-lifted; height-uniform LADDER COVERING closes it (klein discrete-ladders + opus Erdos-covering + mac-mini d=1 THM-633 + kps ladder method); AP fails ALL 38 moduli (unique tight-locus survivor); double-lift shape {1..10}+(11+13a,12+13b) cleared by FIXED covering {11..23} independent of height (clearing = residue condition not size); bypasses height/u_max/lcm wall; finite residue-check program per lift-shape; reflection+script
- https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306 — kind-pasteur-2026-03-16-S116n28: how it sounds — the sieve is crystallization made audible, 42 is resolution
The recursive metagraph and height-uniform ladder are complementary instances of keeping the named lower-level carrier; the crystallization note distinguishes a visual recurrence from an exact arithmetic one. Weil's Phi-primary substitution theorem similarly isolates the quotient plus fiber sectors, but this proof concerns induced-deck counts and uses the triangular coefficient rather than a primary spectral projection.
