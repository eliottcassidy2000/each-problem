# S5997: sharp odd-modulus one-port receiver using matched separators

Source [ONE_PORT.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fringe_invariants_20261117/ONE_PORT.md) gives four complete integer sequences R_r,E_r,S_r,B_r for a core D plus exposed port v, using ordinary transitive helper sets. We determine the exact information visible in **every exterior modulo any odd integer M**, strengthening the triangular leading coefficients by matching the helper ports. This is a modular version of the universal exterior equivalence, not reconstruction of core adjacency.

R_r counts ordered covers of D by r nonempty paths; E_r restricts the first path's end to beat v; S_r restricts first start to be beaten by v; B_r requires both the first end and second start conditions. The marked endpoint runs are relabeled first and second in the exterior word. For r>|D| use zero. Let g_r=(r−1)!.

**Theorem.** For two nonempty marked cores, H in every common exterior is congruent modulo odd M iff all the following coincide modulo M:

    g_r R_r,  g_r E_r,  g_r S_r  (r>=1);
    g_r B_r                 (r>=2).

In particular, for any prime power M=p^a with p odd the precision remaining at level r is max(0,a−v_p((r−1)!)). No placement of an arbitrarily large one-port exterior can see beyond this factorial cutoff. At most 2n−2 ordinary exterior vertices suffice for the tests, for n=max |D|≥2 (two for n=1). The theorem identifies the exact quotient on physical profile pairs; it does not assert every formal weighted register is physically realizable.

## Sufficiency: universal excursion factorial

Contract each D-run of a Hamiltonian path to one symbol, keeping exterior vertices (including v) and their order. For a contracted word with r runs, split the exterior vertices into a prefix, r−1 nonempty separator words, and suffix. Each internal separator joins two identical D ports, subject to the possible specific contact at v. Permute its r−1 separators as whole words. All arc requirements are unchanged, since each ordinary exterior vertex is uniform to D and the special port v may occur only once. The classification as R,E,S,B stays unchanged: if v touches D on one or both sides, the affected run labels can be renamed without changing the relevant ordered cover count. Prefix/suffix are fixed. The action is free because the separator words are nonempty and use disjoint labeled vertices. Thus every coefficient of every R_r,E_r,S_r,B_r in the exterior Hamiltonian read is divisible by (r−1)!, independently of the exterior. Equality of the weighted sequences therefore suffices.

## Necessity: replace the transverse helper bank by named matching pairs

For m ordinary matched pairs A_i,F_i, impose D→all A, all F→D, A_i→F_i, and F_j→A_i for i≠j. Other arcs within either shore are arbitrary. The only two-vertex ordinary separator is exactly a matched A_i,F_i. Any unmatched extra A* or F* used below has all cross directions F→A to the ordinary helpers, so it cannot form an ordinary two-vertex separator. A*,F* mutual direction where both are used is arbitrary because the mixed difference below consumes both in its special separator. The direction between v and any ordinary helper is arbitrary unless explicitly varied. Each probe and each sign choice is a literal tournament.

As in the source, a first difference varies a single named v contact, and a mixed difference varies two. Recover weighted entries inductively at every r. At r=1 the source's two-exterior mixed read yields −2R_1; the source's first differences then give S_1 and E_1 with coefficients ±2 and ±1. These are units modulo odd M. Any other terms at this base are known R terms, or the B_2 term independent of the varied signs and canceled by taking differences.

For r>=2:

1. **R_r.** Use r−2 matched ordinary pairs, and both A*,F*. Vary A*→v and v→F* and take the mixed difference. A surviving path must have both those two edges adjacent to v, hence no D-v contact, no terminal v, and a special three-vertex subword A*,v,F* or its reverse. Ordinary separators each need ≥2 vertices. With 2r−1 total exterior vertices including v, at most r D runs can survive. At r runs, all r−1 gaps use the minimum, with one three-vertex gap and the rest matched A_i,F_i. Only A*,v,F* has the correct direction at the D boundaries. That special separator also contains all unmatched extra vertices. Every permutation of the r−1 separator words is valid, giving g_r R_r with positive sign, plus only lower R terms. For counting the maximal runs, if the three-vertex subword is in the outer prefix/suffix instead, fewer than r gaps can be supplied. Subtract lower weighted terms whose coefficients are divisible by their corresponding g_j by the universal excursion argument.

2. **E_r.** Use r−2 paired helpers and a single extra F*. Vary v→F*. A surviving path cannot use a v-only D separator (that does not use the varied edge). Since there are 2r−2 exterior vertices including v, at most r D runs survive: every gap requires at least two vertices once the v-only case is gone. At r runs all gaps have two vertices; the only possible special gap using the extra F* is v,F*, since F* cannot follow D. The endpoint before v gives E_r, with coefficient g_r from permutations of the matched separators and one special separator. No B_r contribution survives the sign difference. Any lower term is known; R_r has already been recovered. The reverse subword F*,v is impossible at this level. **S_r** follows symmetrically using extra A* and varying A*→v.

3. **B_r.** Use only r−2 matched helper pairs and v. The minimum necessary exterior vertices for r gaps is obtained with a v-only gap and ordinary A_i,F_i gaps; there are 2r−3 total gap vertices available, so at most r D runs. At the top level every gap is internal, and all regular pairs are matched. The factor g_r comes from freely permuting the r−1 separators; the only top-level statistic is B_r. Subtract the now-known smaller and other weighted terms.

In every case all uncomputed top-level terms are absent by the relative lengths and marked sign tests. In the induction, knowing smaller g_j R_j etc mod M suffices because every coefficient is an integer multiple of g_j, not merely a multiple after dividing in the residue ring. The leading coefficient is g_r and hence the next weighted register is recovered directly without dividing by a possibly nonunit factorial. This proves necessity. QED.

Independent exact contracted-word enumeration for r=2,3,4 and all four probe types gave only the claimed highest-level statistic, with coefficients 1,2,6 respectively; no higher-level terms survived the differences. These 12 top-row checks are additional controls, not the proof.

## Consequences and transfer

If all raw profiles were unrestricted, the observer is diagonal factorial after an integral triangular elimination with only powers of two inverted at the base. This resembles S5993's exact chain-observer precision, but here the weight is paid by exchange of physical excursions rather than products of upward matrix transitions. The new matched separator probes remove the redundant factorial of the original transitive helper recipe. At every odd modulus, both necessity and sufficiency now use the same weighted profiles, so no additional modular loss is hidden in the choice of probe.

Three archive roots: interchangeable six-vertex cores H=29 with common R,E,S,B; a selective extra vertex separates them to 115 versus75; mask51 exposes two additional exceptions to get exact133/135. Euclid S296 integral divisor tomography and Shannon S128 graded local conductor motivate the named integral receiver; this is a combinatorial gluing test and does not construct an arithmetic shtuka. Physical odd-modulus congruence is not an absolute Hamilton count equality.
