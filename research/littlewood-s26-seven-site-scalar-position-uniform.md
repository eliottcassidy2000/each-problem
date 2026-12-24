# S26: seven-site scalar transfer and position-uniformity coincide with vertex transitivity

Pass 345 / manifest index 81 / raw ordinal 82. [Archived S26](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) reports random seven-site tests but did not close the question. This transfer closes that finite rung, and proves its requested next-to-leading trace formula uniformly.

## Exact order seven census

Let N[v,j] be the number of directed Hamilton paths with vertex v at zero-based position j. PU means N[v,j]=H/n for all v,j. Use the archived sign-split transfer M[a,b] with standard {0,1} adjacency weights; its diagonal is ∑_j (-1)^j N[a,j]. At odd order call M scalar if it is (H/n)I.

At seven vertices PU, scalar transfer, and vertex transitivity are equivalent. Exactly two isomorphism types occur: cyclic interval and Paley. Their H counts are 175 and 189, respectively; their automorphism orders are 7 and 21. Therefore precisely 7!/7+7!/21=960 labeled tournaments are PU and scalar. This is an exhaustive finite result, not a theorem for all prime orders. The archived order-five counterexample still rules out the general equivalence.

### Replay and completeness

Use bit order lexicographic (i,j), i<j, bit 1 for i→j. Enumerate all 2^15 six-site masks. For each not yet covered, store it and mark its 720 relabelings; this yields 56 six-site representatives. Every seven-site tournament is an extension of one by a vertex with one of 2^6 orientation words, so 3584 extensions cover all seven-site classes (duplicates allowed).

For each extension:
1. Compute E_i(W), B_i(W) by last/first step subset DP, both equal 1 for a singleton. H=Σ B_i(V), discard if 7 ∤ H.
2. For each v and j, sum E_v(U∪v) B_v((V−(U∪v))∪v) over U⊆V−v of size j. This is N[v,j], every Hamilton path split at v exactly once.
3. Test the alternating sum for each diagonal against H/7. For a≠b use M_ab=Σ_{U⊆V−{a,b}} (-1)^|U| E_a(U∪a) B_b((V−{a,b}−U)∪b). Test each off-diagonal zero. Symmetry of M is the established S24/S25 theorem; equivalently test all ordered pairs.
4. Canonicalize each hit by min mask over the 5040 relabelings; count the stabilizer.

Exactly two extension inputs pass either test, both pass both. Canonical masks 17976 and 85298 (latter extension 152180) have the following all-position rows: each row (25,25,25,25,25,25,25) and each row (27,27,27,27,27,27,27), respectively. Automorphism group sizes 7 and 21 imply transitivity by Cauchy's theorem (a nonidentity order-seven permutation on seven sites is a seven-cycle). Conversely vertex transitivity forces all position counts equal; the only vertex-transitive seven-site tournaments are circulants, and their skew reflection about the midpoint interchanges any two named endpoints while reversing all arcs. The sign-split path-pair expression cancels for off-diagonal entries at odd order under this involution. Equivalently all circulants may be directly checked in the above census. Thus the equivalence follows without assuming a general PU/scalar theorem.

## Uniform trace coefficient (the constant requested by S26)

For skew weights s_ij=(2A_ij−1)/2 and t_ij=r+s_ij, the odd-order transfer trace is the total r-weighted Hamilton sum: every path contributes once at each vertex position with alternating sign, totaling 1 because n is odd. In the coefficient at r^(n−3) exactly two edges choose s. Two disjoint skew edges cancel upon reversing one skew block, whereas adjacent selected edges form a three-vertex block. A cyclic triple contributes 6/4=3/2; a transitive triple contributes −2/4=−1/2 across its six orderings. The remaining n−3 singletons and the block give (n−2)! arrangements. Hence for every odd n≥3,

tr([r^(n−3)]M) = 2(n−2)! c3 − (n−2)! binom(n,3)/2.

The constant is −1/2, −30, −2100 at n=3,5,7 exactly. This follows from the same marked-block proof as [S25's six-site scalar ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/ed8b7949b5bf944ba4fbc0f1d7437af6197abf96); it is not a claim that lower coefficients follow the triangle count.

## Archive lenses and peer contrast

- [Metagraph adjacency criterion](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): distinguish mask enumeration from isomorphism classes, as in the extension coverage proof.
- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): a path spine retains order absent from total counts; here the N position bank is the marked refinement of H.
- [Signed lifts by principal minors](https://github.com/eliottcassidy2000/math/commit/8c322c93f32b5a95517a639b1f714417f23ea977): compare marked minors with an aggregate trace, not just an unmarked spectrum.
- [Peer's eight-/nine-site deletion profile](https://github.com/eliottcassidy2000/each-problem/commit/9be17b677548d32b1887279ecbb75d84e9319108): the regular nine-site extremizer has identical one-deletion counts yet four named pair-color classes. Our seven-site classification uses a different observer, the entire position bank. It does not reconstruct that nine-site profile or extend the seven-site equivalence to nine.

Next: classify the first prime order beyond seven allowing a non-VT PU board, or compare smaller marked pair banks with N. In particular a four-color double-deletion profile is a natural independent recognition bank.
