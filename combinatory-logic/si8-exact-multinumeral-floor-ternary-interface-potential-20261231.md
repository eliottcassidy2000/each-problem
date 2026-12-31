# Closing the SI8 multi-numeral Church floor by a marked tree-interface potential

**Theorem (exact additive floor).** Work in the combinatory basis \(\{S,B,W,I\}\), let \(r\ge1\), and let \(n_i\ge2\). Use precisely the numeral terms of N. E. Davis's SI series, \(\bar1=I\), \(\overline{n+1}=S\,B\,\bar n\). If \(F\) is any closed term over this basis and \(f,x\) are two distinct fresh variables, then
\[
F\,\overline{n_1}\cdots\overline{n_r}\,f\,x
\ \longrightarrow^*\ f^k x
\quad\Longrightarrow\quad
\boxed{k\ge\sum_{i=1}^r n_i}.
\]
Equality is attained for all lists by one nested-addition program for each arity \(r\). The same bound holds for conversion to the displayed normal target. This settles the precise open multi-input minimum in [paper-combinators, SI8, section 3 and “What is not proved”](https://github.com/sigilante/paper-combinators/blob/master/si8-two-lower-bounds/main.tex) (source file blob 3de7a1e02b41978abd899e527e6e2e5e7ff72bc5, read Dec 31), which previously gave \(k\ge2+\sum(n_i-1)\) for \(r\ge2\) and did not know the minimum for \(r\ge3\).

This is an independently audited mathematical extension of the marked proof, **not a Lean kernel replay or a submitted upstream result**. The assumptions on the basis, numeral representation and \(n_i\ge2\) are essential; we do not extend the result to arbitrary encodings, arbitrary output functions, or the basis with \(C\).

## 1. Exact source interface

We use the existing lifting, positivity and weight facts from [Ski/ChurchFloor.lean at 39fa041](https://github.com/sigilante/lean-ski/blob/39fa041/Ski/ChurchFloor.lean), and the multi-input setup in [Ski/ChurchFloorMany.lean at 39fa041](https://github.com/sigilante/lean-ski/blob/39fa041/Ski/ChurchFloorMany.lean). Both actual source files read; blobs 025b707baa6d52435e0f3c3124e8061f0593d512 and 538e96a7b2a5f5ab8f994d8b0a4ac80843daed10. The first proves the marked rules lift arbitrary full SBWI reduction of the numeral terms (`lift`), preserve the side condition \(P\) (`P_step`), and do not decrease weight (`wt_mono`). The second fixes the initial list of marked terms and proves the previous lower bounds. We rely on those proved statements, not on an assumption that arbitrary encodings have the same lifting.

Write a mark \([n]\) for the entire canonical numeral \(\bar n\), \(n\ge2\); note the source's zero-based constructor \(\mathrm{num}(n-2)\). A marked numeral can reduce at one argument \(g\) by
\[
[n]g\to B\,g\,([n-1]g)\quad(n>2),\qquad
[2]g\to B\,g\,(I\,g).
\]
Weight \(W\) is 1 on variables, \(n-1\) on a mark \([n]\), 0 on bare combinators, additive at application. The existing \(P\) says each subterm \(p\,q\) with a mark in \(p\) has \(W(q)\ge1\). It holds initially and along the lifted reduction.

Delete all primitive combinator leaves, and at an application with an empty child contract it onto the nonempty child (both empty gives empty). This gives a projected binary tree \(T\) with leaves \([n]\), \(f\), \(x\) only, or empty. It preserves weight. No rule deletes a variable occurrence, including the mark rules; all variable duplication is literal. Hence a successful run with final \(f^k x\), with exactly one \(x\), never duplicates a subtree containing \(x\). In particular any copied tree of weight 1 is \(f\) or \([2]\), never \(x\).

## 2. The missing scalar: marked interface count on a binary tree

For a nonempty projected tree \(T\), let \(M(T)\) be its number of mark leaves, not the sum of their numerical values. Define
\[
 L(T)={\bf1}\{\text{last (rightmost) leaf of }T\text{ is a mark}\},\qquad
 E(T)={\bf1}\{T \text{ is the single leaf }f\}.
\]
For an internal node \((a,b)\) define its local interface \(J(a,b)=L(a)E(b)\), and sum them:
\[
 I(T)=I(a)+I(b)+J(a,b),\quad I(\text{leaf})=0.
\]
For the empty tree take \(I=M=W=0\). Equivalently \(I\) counts an immediately adjacent mark--\(f\) pair in leaf order where \(f\) is a right-child leaf. Each marked leaf can be the predecessor in at most one such pair. In particular \(0\le I(T)\le M(T)\). This is *not* a count of arbitrary adjacent letters; right-child position is essential.

Define the strengthened charge
\[
 \boxed{\mathcal{V}(T)=W(T)+M(T)-I(T).}
\]

### Context lemma

Every nonidentity projected local move below preserves the type of the last leaf (in fact the last leaf itself, including a mark's value unless copied as the rightmost argument). It never changes a composite subtree into a single \(f\) leaf. It can change a leaf into a composite tree. Consequently its insertion in an enclosing projected context cannot increase the interface increment: an ancestor with the changed subtree on its left retains its last-leaf indicator, and one on its right cannot acquire a new singleton-\(f\) indicator. The other child is unchanged. Ancestors with an empty child contract out and introduce no interface. Empty local projections stay empty. Weight and mark increments are exactly local. Thus it suffices to show \(\Delta\mathcal V\ge0\) for the local projected rules.

## 3. Complete local charge calculation

All letters \(a,b,c,g\) in this section denote nonempty projected trees. If a combinator rule has a zero-weight argument, delete it before computing the projected form. Write \(J_{ab}=J(a,b)\), and similarly for other pairs.

**Identity and composition.** Primitive \(I\) acts identically after projection. With all children nonempty, \(B\) is the right rotation \(((a,b),c)\to(a,(b,c))\). The interface difference is \(-J_{ab}\le0\), while weight and mark counts do not change. With any empty child the projected B rule is an identity.

**Starling \(S\), three nonempty children.** The parent with children \(a,b,c\) becomes two ordered applications \(((a,c),(b,c))\) from \(((a,b),c)\). Compute
\[
 \Delta I=I(c)+J(a,c)-J(a,b),\quad
 \Delta M=M(c),\quad \Delta W=W(c).
\]
Therefore
\[
 \Delta\mathcal V=W(c)+M(c)-I(c)-J(a,c)+J(a,b)
 \ge W(c)-J(a,c)\ge0.
\]
The last inequality uses the literal nonempty duplicated child. If \(c\) is empty the projection is unchanged. If one or both of \(a,b\) are empty and \(c\) is nonempty, the possible forms are
\((a,c)\to((a,c),c)\), \((a,c)\to(c,(a,c))\), or \(c\to(c,c)\). Their interface increment is \(I(c)\): the potentially extra \(J(c,c)=L(c)E(c)=0\). Mark and weight increments are \(M(c),W(c)\), so again the charge does not fall. The context lemma covers the last form even when a single leaf is copied.

**Warbler \(W\).** The form \((a,c)\to((a,c),c)\) or \(c\to(c,c)\) (empty first child) is covered above; an empty second child is an identity. Each uses only the already bounded duplication charge.

**Nonfinal numeral step \(n>2\).** From \(([n],g)\) to \((g,([n-1],g))\), one has
\[
 \Delta I=I(g),\quad \Delta M=M(g),\quad
 \Delta W=W(g)-1.
\]
Positivity from the source gives \(W(g)\ge1\), and \(M(g)\ge I(g)\). Hence \(\Delta\mathcal V\ge0\).

**Final numeral step \(n=2\).** From \(([2],g)\) to \((g,g)\) one has
\[
 \Delta I=I(g)-E(g),\quad \Delta M=M(g)-1,\quad
 \Delta W=W(g)-1.
\]
Thus
\[
 \Delta\mathcal V=M(g)-I(g)+W(g)-2+E(g).
\]
If \(W(g)\ge2\) this is nonnegative directly. If \(W(g)=1\), the argument is the single leaf \(f\) or the single mark \([2]\). For \(f\), \(E(g)=1\) and \(M(g)=I(g)=0\); for \([2]\), \(E(g)=I(g)=0,M(g)=1\). In both cases the increment is zero. The remaining weight-one case \(g=x\) is impossible in a successful reduction since the rule duplicates \(x\) and no rule erases its occurrences. There is no weight-zero case by source positivity. This completes the local list without requiring an unproved global packing estimate.

## 4. Compare initial and final states

The initial program \(F\) has no free variables or marks and projects to the empty tree. Hence the initial projected state is the left comb of
\[
[n_1],\ldots,[n_r],f,x.
\]
It has weight \(W_0=\sum_i(n_i-1)+2\), \(M_0=r\), and exactly one interface: the \(f\) after the last mark is a right-child leaf, whereas the final \(x\) is not \(f\). Thus \(I_0=1\) and
\[
 \mathcal V_0=\sum_i n_i+1.
\]
The final projected state is \(f^k x\), with weight \(k+1\), no marks and no interfaces, hence \(\mathcal V_{\mathrm{final}}=k+1\). Monotonicity proves \(k\ge\sum_i n_i\).

For attainment, let \(A=B\,S\,(B\,B)\), the source's addition combinator, satisfying \(A\,a\,b\,f\,x\to^*a\,f\,(b\,f\,x)\) for arbitrary terms. Set \(F_1=I\), \(F_{r+1}=B\,(B\,F_r)\,A\). The first two B steps reduce \(F_{r+1} a b\) to \(F_r(A a b)\); induction with arbitrary input terms gives right-nested application of all the inputs to \(f,x\). With canonical numerals this is \(f^{\sum n_i}x\) exactly. The program contains no \(C\) or \(K\). For conversion, the applicative first-order SBWI rewrite rules are orthogonal (left-linear and distinct full head symbols, no proper non-variable redex overlap), hence confluent, and the displayed variable-only target is normal. Equivalence therefore implies a forward reduction to that target; SI8 itself also records this conversion consequence of the calculus's confluence. No new Lean run is claimed.

## 5. Ternary carriers and the conservation cube

The local Starling move takes three named argument children \(a,b,c\) with a common parent and sends them into the two new binary branches \((a,c),(b,c)\): the third is duplicated, with its two descendant occurrences carrying one common provenance label. B rebrackets without duplication, W duplicates a child, I contracts a primitive without erasing variables, and C can reorder the branches. One must keep the *named* parent/child contact, not merely total tree height or mass. The term \(M-I\) pays precisely for a marked child which has not yet accessed a single right-child variable. Under S it changes by a genuine pair-interface correction, while \(W\) detects the cost of making the copy. That is why the previously uncharged \(r-1\) contacts are all recoverable, not merely the first one.

This directly reflects three older archive constructions: [three children and a deleted divisor](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/ternary_parent_deficiency_shells_matrix_trijection_20261209.md) separates a global subtraction from deleting every local maximal child; [one parent, three child slots and two cofactor measures](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/ternary_parent_signed_cofactor_shtuka_20261209/README.md) distinguishes the support graph from the literal carrier multiplicity; [the marked tournament three-cube](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/chanpak_cube_ternary_windows_20261209.md) proves that a scalar interaction window is not a repeatable same-root gate. The shared principle is a local interface budget surviving compositional gluing. No isomorphism between lambda reduction, Collatz, and the Moore graph is asserted.

The actual [WeakBases](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean), [CubeInterior](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/CubeInterior.lean) and [SI3Decidability](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/SI3Decidability.lean) sources distinguish: I removes the application-root obstruction and permits looping; B permits linear reassociation, positive numerals and fixed points; C allows permutation, pairing, and the absorber which defeats the numeral floor. This theorem sharpens the quantitative wall on the no-C face. It does not imply all computation on other encodings is nondecreasing, or that the 100-element HNF bound for SI has settled decidability.

## 6. Finite controls and proof status

Before finding the potential, an independent finite overapproximation of the projected tree rules exhausted the weight budget below the additive target in thirteen small ordered lists: (2,2,2), (2,2,3), (2,3,2), (3,2,2), (2,2,4), (2,3,3), (3,2,3), (3,3,2), (4,2,2), (2,4,2), (3,3,3), (2,2,2,2), (2,2,2,3); none reached the one-less target. An additional exhaustive run checked **all** smaller targets for (2,2,2,2), (2,2,2,3), (2,2,3,2), (2,3,2,2), (3,2,2,2), (2,2,2,2,2), respectively 7,615, 17,119, 26,936, 30,121, 34,900, 227,622 states. No smaller normal comb was reachable. These are diagnostics; the inequality is general by the local proof.

Independent reviewer re-derived the local interface formulas, checked source mark positivity and lifting, checked context stability and all possible weight-one cases, and supplied the explicit attaining arity recursion. No Lean formalization of this extension has been performed. This is a proof of the exact open minimum in the cited SI8 statement, with the paper's numeral and basis scope unchanged. No external priority assertion or external contribution is made.
