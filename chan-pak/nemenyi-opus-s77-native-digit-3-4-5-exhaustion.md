# Endpoint deficit 3,4,5 and the native C2 digit fence

Recovered archive session 5202 (Opus Nov4 S77), [C2 digit heredity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_parent_c2_digit_heredity_20261104.md). The source classifies end deficits 1,2 and child small digits. We extend the exact endpoint classification through deficit5 and close the corresponding higher *native y* digits beyond the second generation. This does not concern all re-marked digits or H-neutral preparation.

Let H(T)>=3, e_v(T) count Hamilton paths ending v, and d=H-e_v. Let C be the last strong component, M the product of the earlier SCC path counts. If v lies in C and d>0, C must be nontrivial, and d=M(H(C)-e_v(C)). Every vertex of C ends at least one Hamilton path by cutting a Hamilton cycle. Thus (|C|-1) M<=d, and M is odd and divides d. This is the source's endpoint bound.

For d in {3,4,5}, M>1 would force |C|<=2, impossible. Hence the prefix is transitive and C has at most d+1 vertices. The finite classification of strong *rooted* C (root at endpoint marker) is:

| d | terminal C | H(C) | admissible root |
|---:|---|---:|---|
| 3 | W4 | 5 | sole vertex with end count 2 |
| 4 | W4 | 5 | each of three vertices with end count 1 |
| 5 | AT5 | 9 | penultimate vertex in almost-transitive order (end count 4) |

Here W4 has arcs a->b->c->d->a and a->c,b->d, endpoint vector (1,1,2,1). AT5 is increasing order with extreme arc reversed, endpoint vector (1,1,2,4,1). There are no other cases. Complete labelled enumeration at orders3..6 with root0 fixed (33,864 boards, reject nonstrong) followed by exact endpoint subset DP finds rooted-type counts 1,3,1. Canonical mask uses the lexicographic upper-triangle coordinates (i,j), incrementing bit for every pair, one iff i->j; minimize over permutations fixing 0. The exact surviving masks (order,d,mask) are (4,3,17),(4,4,4),(4,4,6),(4,4,19),(5,5,65). This is a finite basis for the all-order claim thanks to the component-size bound, not a finite order ceiling assumed for T.

If v lies OUTSIDE the last component then e_v=0 so H=d. For d=3 or5 this means the ordinary ordered SCC list contains a single C3 or W4 respectively, with all other components singletons (use inherited strong floor at order5 and multiplicativity). The marked site must be outside the last SCC. For d=4 it is impossible since H is odd. Together with the table this gives the complete all-order classification through deficit5. The source covers 1,2 (and for H=1 the trivial transitive case).

## Native C2 digit
Recall C2(B,a) inserts x with x->a only, then y beaten by every old vertex and beating x. The source proves sigma_y(C2(B,a))=h(B)-e_a(B). The above theorem classifies native y digits3,4,5 exactly, for every base order. In particular a base of H>=11 cannot yield any native y digit1..5. A third C2 generation cannot yield digit5 at the *new y*, even though base H>=9 initially leaves a narrow apparent exception:

- At depth two, H>=9 since each C2 at least triples H. To have H=9 exactly, the first child must have H=3, so the original base had H=1 and sigma=0: it was a transitive tournament rooted at its sink.
- Its first child is TT_j=>C3. A zero digit for the second step must lie in the final C3, by the source's ordinal-product rule and outside-terminal lower bound. All C3 marks are equivalent; second child is TT_j=>C2(C3,a).
- The latter five-vertex core has out-rows (18,28,25,1,8) for C3 0->1->2->0 and a=0, x=3,y=4. Direct endpoint counts (1,1,1,3,3), H=9. It is NOT the AT5 endpoint-4 exception. All its end deficits are >=6; a prefix endpoint has deficit9.
- For H>9, the classification already excludes 1..5. Subsequent native y digits<=5 are likewise excluded because H at least triples again.

So at depth >=3, native y has no positive digit1..5; the exact smallest depth-three example has y digit6 by selecting either endpoint with e=3 in the second core. This conclusion uses the explicit five-vertex endpoint menu rather than conflating it with the equal-H almost-transitive tournament. The inherited theorem still controls 1,2 across all marks, but no arbitrary-mark assertion for 3,4,5 is made.

This strengthens the fixed C2 hereditary fence without asserting that Chan-Pak fails. Related [two-marked Fermat core deletion law](https://github.com/eliottcassidy2000/each-problem/commit/aaef07c90145d4082d50f61c246ed8794ad467fd) has AT5 as a genuine endpoint-4 mechanism; distinguishing the actual core here is essential.