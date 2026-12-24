# S152: arbitrary-pair deletion recursion, exact equality geometry, positive ladders

**Proved; no claim of literature priority or global Chan–Pak completeness.** The [S152 archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103) gave an integral flow carrier, and later [S176](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md) already upgrades this to the positive actual-arc carrier. Credit that existing theorem. The [S138 homogeneous-pair lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/zero_rigidity/README.md) gives the two-context polarization in a homogeneous-pair construction and inherits a pair-deletion lower bound. Here we use the polarization to compute the capacity of **every** arbitrary pair, classify every equality case, and recursively get nonnegative induced-subset Möbius coefficients.

Let K_T(u,v) count two nonempty directed paths partitioning T, first ending at u, second starting at v. Put w^T_uv=(K_T(u,v)+K_T(v,u))/2, positive integer for n>=2. The exact ear identity for adding x with out-neighborhood R is

```
F_T(R)=H(T)+2 Σ_(a→b in T) w^T_ab r_a(1−r_b).
```

This is S176's existing actual-arc cut theorem. H(empty)=1.

## Arbitrary pair deletion

Fix u,v in T, let D=T−{u,v}; write r_a=[u→a] and s_a=[v→a] for a in D. Define the nonnegative cross-contact count on each a→b in D by

```
γ(a,b;u,v) = r_a(1−s_b)+s_a(1−r_b).
```

Then

**w^T_uv = H(D)+Σ_(a→b in D) w^D_ab γ(a,b;u,v).**             (1)

This involves only smaller actual induced boards, never a free formal kernel; the edge uv itself is irrelevant. Indeed 2w^T_uv counts every spanning word with adjacent free pair (u,v) or (v,u), all other steps legal. Delete the pair. If the resulting D-word is a Hamilton path, insert the pair in either order. At its beginning, the number of choices is r_first+s_first, at its end it is 2−r_last−s_last, and each interior gap a,b has (1−r_a)s_b+(1−s_a)r_b choices. Adding and telescoping yields 2+Σ γ(a,b;u,v) along the D-path. A deletion word with one backward step b,a can only be repaired at that step; the two choices count (1−r_b)s_a+(1−s_b)r_a, the same γ on the actual arc a→b. Words with more backward steps cannot occur. Thus each old path contributes 2, and each unordered marked adjacency contributes K_D(a,b)+K_D(b,a) times γ. Divide by two. Empty D gives the two orders of the pair, consistent with (1).

Equivalently, the full pair capacity is the bilinear polarization of D's ear polynomial. In particular

```
w^T_uv = (F_D(r)+F_D(s))/2 + Σ_(a→b) w^D_ab (r_a−s_a)(r_b−s_b).
```

This generalizes the homogeneous-pair recursion beyond identical external neighborhoods. The mixed correction can have either sign, whereas (1) is entirely nonnegative.

### Equality geometry and exact number of cases

Use four old types according to x_a=[a→u],y_a=[a→v]: 2 (both), 0 (neither), U (only u), V (only v). Then γ(a,b)=x_b(1−y_a)+y_b(1−x_a). Since every w^D_ab>0, equality w^T_uv=H(D) iff:
- each U and V type has at most one vertex;
- all edges between the three levels 2, {U,V}, 0 point from earlier to later (2→mixed→0, 2→0);
- within the 2 or 0 levels, and between one U and one V, edges are unrestricted; uv is also unrestricted.

This is necessary and sufficient by inspecting the two Boolean terms in γ. In particular if T is strong and n>=5, equality is impossible: at least one of the outer levels is nonempty, hence gives a dominating top or dominated bottom set in T. For all such boards, w_uv>=H(D)+1. More generally defect δ=w_uv−H(D) is at least binom(|U|,2)+binom(|V|,2) plus the number of wrong interlevel edges, with wrong 0→2 edges counting twice. Thus every bounded-defect pair has a bounded mixed interface and few true interlevel reversals, independent of large internal shores. This does not bound the complexity inside either shore.

For a fixed named pair and m=n−2 old labels the exact number of full labelled tournaments attaining equality is

```
E_m=2 Σ_{s=0..min(2,m)} binom(2,s)
       Σ_{a+e=m−s} [m!/(a!e!)] 2^[binom(a,2)+binom(e,2)+binom(s,2)].
```

Here s counts distinct singleton types used, a and e count the two outer levels. The leading 2 is the free uv edge. For m=0,1,2,3 the counts are 2,8,36,176. Among all labelled boards the equality probability is asymptotic to 2^(1−2m): the cases consisting of one entire outer shore contribute the leading amount. Indeed for t=m−s,
Σ_a binom(t,a)2^(−a(t−a))=2+O(t 2^(−t/2)) as t→∞ by symmetry, a<=t/2 implies a(t−a)>=at/2, and the binomial theorem. The s=1,2 terms are exponentially smaller after dividing by 2^[binom(m,2)+1]; all orientation bits independent. This is a marked-pair equality census, not a count of unlabelled boards.

## Positive induced-subset Möbius ladder

Fix an ambient tournament and allow arbitrary induced subsets. Let μ_H(U)=Σ_(S⊆U)(−1)^(|U|−|S|) H(T[S]). For a pair u,v outside U, let μ_uv(U) be the analogous subset Möbius transform of w^{T[S+u+v]}_uv, with S⊆U. Both empty coefficients equal 1. Formula (1) yields exactly

```
μ_uv(U)=μ_H(U)+Σ_(a→b in U) γ(a,b;u,v) μ_ab(U−{a,b}).             (2)
```

Indeed a pair term in (1) contributes only on subsets containing a,b, and after removing those two markers the remaining alternating sum is the smaller μ_ab. For nonempty U choose arbitrary x∈U. Pairing the subsets with and without x and using the actual-arc ear formula gives

```
μ_H(U)=2 Σ_(x→a→b→x, a,b∈U−{x}) μ_ab(U−{x,a,b}).                (3)
```

The right side uses one directed triangle through x and a disjoint remainder; no term is counted twice because x→a fixes the role of a. Equations (2),(3), evaluated in increasing |U| (first H then pair), prove all these coefficients nonnegative integers. This is an elementary proof via actual induced kernels, without needing the odd-cycle permutation formula for H. It gives two intertwined positive ladders: delete a rooted triangle or transport the marked pair through a disjoint pair, then terminate at empty. The first pair shells are:
- empty 1, one vertex 0;
- two vertices γ on their actual arc;
- three vertices 2 times the indicator of a directed triangle;
- four vertices a sum over the two successive disjoint marked-pair transfers (the H Möbius term vanishes at 4 since a triangle leaves a one-vertex pair remainder).
The recursion is not asserting an equality with any proposed unrestricted numerical digit grammar; every contact is physical.

Since all induced-subset coefficients are nonnegative, every old marked pair capacity is monotone under adjoining vertices, and all higher mixed differences in subset presence are nonnegative. This gives a strictly stronger realizability restriction on the S137/S138 formal networks than the one-level pair-deletion floor. It also gives a closed recursive computation of all H and pair capacities on induced subboards using (1) and the single-ear formula; no separate endpoint-cover state is needed if all smaller subboards are kept. This does not reduce the exponential subboard inventory or supply the next-parent spectrum from a single H.

## Exact conditional pair-bank moments

Fix D, and independently choose two fair incidence masks for u,v. Let X=2x−1, Y=2y−1, b_a=Σ_out w−Σ_in w, S the symmetric zero-diagonal matrix with S_ab=w_ab, W=Σ_arcs w. Expansion of γ gives

```
w_uv = H(D)+W/2 − b·(X+Y)/4 − X^T S Y/4.
E w_uv = H(D)+W/2,
Var w_uv = (||b||²+Σ_arcs w²)/8.
```

The two degree-one banks and all mixed degree-two monomials are orthogonal. For capacities of (u,v) and (u,z) built over the same D with three independent masks (each evaluated on its own induced pair+D), the covariance is exactly ||b||²/16; disjoint pairs are independent. Subtracting row means and column means restores precisely the bilinear matrix −S/4, so its rank equals rank of the symmetric capacity matrix over Q. Neither the centered matrix nor all these moments identify a named orientation when S and b agree, consistent with S176. This is an exact paired-matrix dictionary, not a positivity claim about S.

## Controls and source links

Literal permutation counting (zero bad adjacency counts all marked gaps; exactly one bad adjacency counts its unique gap) checked (1) and the equality classification in 18,000 marked pairs across 1,588 boards: orders 2..5 exhaustive, order6 masks every 67th. Marked equality totals through n=5 are 2,24,216,1760, matching E_m times binom(n,2); sampled n6 had293 equal pairs. The proofs apply at every order.

Three archive roots:
- [S176 exact directed circuit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md), already has positivity and all ear responses; the arbitrary-pair recursive term is the extension.
- [S138 actual-kernel firewall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/zero_rigidity/README.md), polarization and twin identities constrain the formal countercontrol; (2) gives a full induced-subset ladder.
- [S152 marked breaks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_realizability/README.md), counts genuine one-error permutations not artificial flow directions.

Peer connection: [Euler triangle clusters](https://github.com/eliottcassidy2000/each-problem/commit/3b5cfd4963364a32482c932f0f20185db7b5d10a) recover SCCs from physical triangles. Formula (3) begins with a triangle and (2) propagates through disjoint marked pairs, so a low-order local cluster can interact only through the actual cross-contact coefficients (not merely the scalar H). [Cauchy S278 marked-cycle compiler](https://github.com/eliottcassidy2000/each-problem/commit/3aa67822f635358cd2658095e9d23e9a6343b3da) similarly retains named cycles before summing unmarked factors. [Fermat S6053 signed-profile height gaps](https://github.com/eliottcassidy2000/each-problem/blob/f0199c041bf68d63c256cf061ddfc597599aff00/research/fermat-s6053-signed-profile-exact-height-gap.md) retain literal SCC geometry, whereas here pair equality forces an explicit three-level shape.

Next: classify the first positive marked-pair defect using (2) and the equality geometry, then transport these constraints into the ternary-bank selection problem. The global two-prime lanes remain open.
