# S130 — all-principal-spectrum collision at order eight, beyond converse

Archived [THM-1440 / mac-mini S130](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43) finds 12 switching classes and 11 skew spectra at n=7 and specifically requests n=8. This is an independent exact census and a stronger named-observer obstruction.

Normalize the skew-Seidel matrix S so 0→j for every j>0 (unique switch up to common sign). Encode remaining pairs i<j, 1≤i<j≤n−1 in lexicographic order, bit 1 iff S_ij=−1. A relabeling p acts by the signed triple
 S'ij = S_(p0,pi) S_(p0,pj) S_(pi,pj).
This is an affine GF(2) action on the normalized mask. Adjacent transpositions generate S_n; their affine maps can be evaluated by a seven-bit block lookup. Traverse every orbit by BFS, starting at its least mask. Compute the characteristic polynomial by integral Newton trace recurrences (order ≤8, integers within exact JS range). Repeating on every deletion gives marked spectral decks.

| n | normalized masks | switching classes | full spectrum profiles | full spectrum + one-deletion multiset |
|---|---:|---:|---:|---:|
|7|32,768|12|11|12|
|8|2,097,152|79|50|66|

At n=8 the 50 spectrum fibers have sizes 1,2,3,4,5 with multiplicities 33,8,7,1,1. Adding the unordered two-deletion multiset gives 68 profiles. Even giving the entire complete graph marked by singleton deletion polynomials at vertices and two-deletion polynomials at pairs still gives only 68 profiles. Its eleven residual pairs of canonical masks are (144,167), (145,163), (151,175), (177,179), (274,277), (276,306), (280,305), (284,297), (292,301), (664,665), (4643,4658). Exactly ten are converse pairs (test the complement mask under the normalized S_n action).

## The hostile pair survives every principal spectrum, even named

The exceptional non-converse pair is 151 and 175. Their switching orbit sizes are 4480 and 2240, respectively, so neither switching-isomorphism nor converse-switching-isomorphism can identify them (converse commutes with relabeling and switching).

Both full polynomials are x⁸+28x⁶+150x⁴+252x²+81. More strongly, under the single permutation p=[0,1,2,3,4,6,7,5], for every even subset I, Pf(S_151[I])²=Pf(S_175[p(I)])². This follows by direct recursive Pfaffian expansion on all 99 subsets of sizes 4,6,8; sizes 0,2 are automatically 1. There are 144 permutations realizing these squared principal Pfaffian equalities, the first is the displayed p. It follows via the coefficient expansion over principal minors that the characteristic polynomials of EVERY induced labelled submatrix agree under p, including all iterated deletions. This is a genuine spectrum/deck obstruction beyond unavoidable global converse. An invariant that uses only unsigned principal minors, including any moments or tensor Gram of them, cannot identify the two switching classes. Signed cycle information, not another scalar moment, is required.

At n=7, the archived collision masks in this normalization are 73,81, but their singleton deletion spectra already differ. The distinction at n=8 is sharp for this particular observer.

## Correction to the archived splitting-field phrase

For the n=7 shared polynomial x(x²+7)(x⁴+14x²+17), Q(√2) is the field of the squared spectral magnitudes, NOT the splitting field. Put F=Q(√2), A=7+4√2, B=7−4√2. Norm A=Norm B=17 is nonsquare in Q, so each is nonsquare in F; AB=17 is nonsquare in F also. Consequently adjoining square roots of −A and −B gives degree 4 over F and degree 8 over Q, with D8 Galois group (the involution of F swaps the two roots and the two independent sign toggles). Its three quadratic subfields are Q(√2),Q(√17),Q(√34), coming from F, the root product and their product. Adjoining √(−7) therefore doubles the degree to 16, group D8×C2. The splitting field for the real iS magnitudes likewise has degree 16 using +A,+B,+7. This corrects a specific old field statement, not the spectrum census.

THM-2467 later distinguished the bicycle law of K_n from that of the actual tile graph K_n minus the path: the latter has the mod-12 exception set, so odd n alone does not complete the tile cut/cycle split. The new all-principal-spectrum collision aligns with the archive's marked deletion Gram obstruction, S128's gauge/rebase distinction, and the peer square-class circulant cospectral examples (which live in another family). No Hamilton-spectrum or global arithmetic consequence.

Reproduction: for every normalized mask, compute its orbit using the formula above and seven adjacent transpositions. For each least representative use c0=1, ck=−(sum_{j=1..k} c_(k−j) tr(S^j))/k; decks are sorted deletion polynomials. For the full marked pair table compare under all 8! vertex permutations. For masks 151/175 the even-subset Pfaffian recurrence is Pf(I)=sum_{j=1..|I|−1} (−1)^(j+1) S_(I0,Ij) Pf(I minus {I0,Ij}), Pf(empty)=1. The displayed permutation and unequal orbit sizes are finite exact certificates.
