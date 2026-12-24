# Transfer 0203–0205: a local rainbow word for every winding

| Index | Source | Scope |
|---:|---|---|
| 203 | [S62](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4) | The transitive signed quadratic-residue action gives the Paley invariant line, but invariant does not imply top eigenvalue. The winding statistic must keep the actual steps. |
| 204 | [S62b](https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28) | The computed differences between Walsh degrees are finite evidence, not a global optimization theorem. Closed-walk determinant and simple-cycle occupation are different observables. |
| 205 | [S62c](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c) | Keep the finite order-13 spectral landscape separate from the unproved Hamilton extremum. Replace the phase analogy here by a literal finite word and a wrap permutation. |

## Rainbow windows with a cyclic twist

Let n=2m+1 and X={x_0<⋯<x_(k−1)} be a fixed support in the interval tournament (arcs advance 1,…,m). A directed Hamilton cycle on X has winding q when its forward step lengths sum to qn. Lift to circumference qn and select exactly one of the q copies of each x_i. Write a_i∈ℤ/q for the selected sheet, and extend the labels to the infinite marked list by

    x_(i+k)=x_i+n,     a_(i+k)=a_i−1 mod q.

A lifted choice is legal iff **every window of m consecutive grid sites in one base period contains all q colors** in this twisted word. Consequently the number of winding-q cycles on X is exactly 1/q times the number of legal words. This includes a local ternary word at winding three: each m-window must read all three colors, with the literal cyclic −1 twist.

Proof. A legal lift is one for which every cyclic gap on the qn circle is at most m. Sorting the lifted sites then gives a directed cycle of winding q. Conversely, integrate the positive step lengths of such a cycle to lift it; its q lifts differ by translating every chosen sheet at once. No nontrivial sheet rotation fixes a lift because each physical residue has only one selected copy. A gap exceeds m iff a length-m grid window is empty. In the base period, requiring all its q translates upstairs to be occupied is precisely requiring all q colors, since in the translated window the color label subtracts its sheet index. This proves both directions and the division. The [quadratic winding-two method](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f) compresses binary choices further via their odd transition set; this is an exact all-q generalization, not an assertion of its time bound for q≥3.

Let r_t be the number of support sites in the length-m window starting at t mod n. The chart gives the capacity obstruction min_t r_t≥q. It also gives the unconditional entropy bound on the number of winding-q cycles,

    C_q(X) ≤ (1/q) ∏_(t mod n) [q! S(r_t,q)]^(1/m),

where S(r,q) is the Stirling number counting partitions into q nonempty parts. If any factor vanishes there are no words. Otherwise use the uniform distribution on legal words. Each variable occurs in exactly m physical windows; the cyclic decrement at a wrap changes coordinates bijectively. Apply the entropy chain rule in a fixed order: the sum of window entropies is at least m times full entropy, and each window entropy is at most the log of its surjection count. This is a joint bound even when the windows heavily overlap.

## When capacity already constructs a cycle

If gcd(k,q)=1, the condition min_t r_t≥q is both necessary and sufficient. Every marked vertex can reach its qth marked successor within m (take the window just after it). The q-successor permutation is a single cycle when the gcd is one, and its forward lengths sum to qn. This bypasses the labeling search entirely.

If d=gcd(k,q)>1, the q-successor map gives d disjoint cycles. There is a concrete extra sufficient test: if d−1 consecutive marked vertices can each reach their (q+1)st marked successor within m, rotate the targets of the d consecutive sources covering those d−1 vertices and the next one. Their new index steps are q+1 for the first d−1 and q−d+1 for the last, all positive and not longer than the legally available gaps. The sources are in distinct q-successor cycles, so rotating their successors reconnects them into a single cycle. It preserves total forward length, thus winding q. No claim that this sufficient test is necessary in the gcd>1 case.

Replay: exhaustive word enumeration and independent directed-cycle traversal on all size≥3 supports at n=5,7,9 gave 1,743 exact support/winding correspondences for q=1,2,3. A separate small packing comparison: at order eight, the unique c₅+2o₂ extremizer (cyclic interval of order nine minus a vertex) has H=629. Flip arc 2→5 on row masks [30,60,120,240,224,193,131,7]. H increases to 661. Cycle collections gain four single 5-cycles and six disjoint 3+5 pairs (other terms unchanged); these contribute 8 and 24, respectively. Thus the [peer's first-separating order-six example](https://github.com/eliottcassidy2000/each-problem/commit/cde24effb83f9184454331d0ab03c01982c61396) has a different continuation at eight. This is not a claim that 661 is globally optimal.

Three old lenses: [the separated Lucas/Mersenne return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish a wrap law from the physical address word; [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) suggest testing the one longer gap before exchanging endpoints; and [shared-endpoint pieces in the definability audit](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) warn against reading only independent local components. The leap from locally permitted lift words to a unique physical cycle is handled here by the q-fold cover, not by a general Hamilton compiler.
