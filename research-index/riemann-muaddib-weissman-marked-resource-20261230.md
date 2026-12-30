# Marked resource obstructions from Collatz erasure and compact induction

Sources: actual [M0031 TeX](https://github.com/muaddiberrant/math/blob/main/preprints/erasing-a-block-of-a-bounded-collatz-trajectory-2026-12-29/build/main.tex), read full text and [catalogue](https://github.com/muaddiberrant/math/blob/main/CONTENTS.md); actual 47-page [Weissman v101 draft](https://github.com/MartyWeissman/compact-induction-theorem/blob/b6864af6d2e85b08da536c91810216cee663d4c4/drafts/v101--CI-induction-101.pdf). Muaddib archive explicitly describes its arguments as internally reviewed AI output; Weissman is still checking the main proof. These are deductions at the stated interfaces, not independent certification of the main source theorems.

## 1. Confined Collatz as an accepting-rectangle communication lower bound

Let A be all or a subset of the admissible positive odd starts of M0031 in an interval of Y integers, with fixed halving discrepancy R through ceil(log2 Y) odd returns. Write m=log2 Y and the padded binary offset in consecutive blocks of mesh o(m). Every combinatorial rectangle contained in A has size at most 2^{o_R(m)}, uniformly in origin and choice of A. Indeed under the uniform law on a nonempty such rectangle the blocks are independent, so sum_I H(Z_I|Z_{I^c})=log2 |rectangle|. Apply the stated erasure theorem directly. Equivalently use §5 nearest-boundary coarsening and §3 inequality (5) with polynomially many arithmetic classes.

Consequently an exact nondeterministic certificate by accepting rectangles needs at least |A|/2^{o(m)} rectangles, and log2|A|-o(m) bits to specify one; every deterministic communication tree deciding membership obeys the same bound on worst-case transcript length, as every accepting leaf is a rectangle. This is conditional on the manuscript's erasure theorem (whose Subspace-Theorem step is ineffective). It is a lower bound for this literal block-input model, not all computational models. In particular it gives no upper bound on |A|.

Robust deterministic version: suppose a test accepts at least alpha|A| of true inputs and at most C|A| total, for fixed alpha>0, C<infty. For any sigma>0, coarsen at nearest original boundaries to sufficiently large fixed k; every complete rectangle on fine axes remains a rectangle on these coarser axes. By §6 and §5, if size >=Y^sigma, its actual admissible density is <=Y^{-delta} for delta>0 depending on R,sigma. The proof uses l=ceil(2m/k), one-axis injectivity with fixed slack and polynomially many class labels. Distinct accepting leaves of a deterministic test partition its acceptance set, so all large leaves cover at most CY^{-delta}|A| true inputs. The small leaves must cover >=(alpha-o(1))|A| true inputs, each covering <Y^sigma. Worst-case bits >=log2|A|-sigma m+O(1); let sigma tend to zero after taking m large. This permits false positives and incomplete recall while keeping the same asymptotic lower bound. Arbitrary overlapping nondeterministic approximate covers do not automatically satisfy the same total mass bound.

## 2. Effective finite entropy constant

For B=2^K, joint P on k>=2 residues with a missing sum, let Q be the product of its marginals. When sum of low-bit entropies >=B, at least B-1 coordinates have entropy >1/k: otherwise sum <=B-2+1<B. The smaller parity probability in each is >=1/(4k²), since h2(1/(4k²))<=1/k (from h2(p)<=p log2(e/p)). Pick one residue per parity with mass >=1/(2Bk²). B-1 two-point sets of odd difference cover Z/B under addition: each nonempty proper intermediate sumset must grow, since odd translation generates the group. Thus conditional on all other inputs under Q the omitted target has probability >=q=(2Bk²)^(-(B-1)). The data-processing bound TC(P)=D(P||Q)>=-log2(1-q)>=q/ln2 yields

    sum_i H(lowbit_i) <= B + k ln2 (2Bk²)^(B-1) TC(P).

Source (2) permits the constant K times this coefficient. This is a direct quantitative replacement of the compactness argument in (3); the peer [nonlinear modulus](https://github.com/eliottcassidy2000/each-problem/commit/4877058e993ba6573b9cfea7a15d6365c956a4f4) gives a sharper polynomial exponent and intercept B-2+epsilon. The peer [spectral escape](https://github.com/eliottcassidy2000/each-problem/commit/8719aa7e7cdb6c1c2afed0bf29b2516184e778fa) converts erasure to a different random mutation observer. Neither eliminates the arithmetic onset; the additional new here is a robust deterministic communication obstruction.

## 3. Full GL_n point stabilizer and the inducing datum's self-twist count

For a local field with valuation normalized v(pi)=1, represent apartment point x by x_i modulo common real translation, and let B_x be the multiset of fractional coordinates modulo 1. Let d be the size of its finite circle rotation symmetry group. Since each orbit of this rotation on the circle has d elements, d|n. Write H=G_x for the full reduced-building stabilizer.

The lattice function L(u)=direct sum pi^ceil(u-x_i) O e_i has jump multiset modulo 1 equal to B_x. An element fixing the reduced point sends L(u) to L(u+t) for all real u. Comparing jump multiplicities gives t mod 1 in the rotation stabilizer. If h(u)=sum_i ceil(u-x_i), then vdet(g)=h(u+t)-h(u); integrate over a period using h(u)-nu periodic to obtain nt. Conversely every such shift is realized by a basis permutation and integer uniformizer shifts, by matching equal-multiplicity fractional coordinate classes. Thus

    vdet(H)=(n/d) Z.

The compact open exact lattice-function stabilizer J is the kernel; choose a in H with vdet(a)=n/d. The quotient H/J is infinite cyclic generated by a; a^d differs from pi I by an element of J.

For irreducible finite-dimensional smooth complex representation W of H, W|J is semisimple and its irreducible constituent classes form one cycle of length e under conjugation by a (the sum over an orbit is H-invariant). Since a^d acts as an inner automorphism on J, e divides d. Each constituent occurs with multiplicity one: on one isotypic component a^e acts as a fixed constituent intertwiner tensored with an invertible operator on the multiplicity space; an eigenline of the latter, transported around the e components, gives a nonzero H-invariant subrepresentation. Irreducibility forces multiplicity one.

Let an unramified character be chi_z(g)=z^{vdet(g)}. Any equivalence W -> W tensor chi_z is a J-intertwiner and hence scalar on each isotypic component. Comparing its action under a around the constituent cycle gives the necessary consistency z^{(n/d)e}=1. Conversely these scalars can be chosen successively with ratio z^{n/d} (or inverse depending on intertwining direction), with this exact consistency. Therefore

    #{z in C^*: W tensor chi_z ~= W} = (n/d)e, with e|d.

This is a divisor of n, determined not just by determinant valuation but by the marked constituent cycle. Example n=6, B_x={0,0,1/3,1/3,2/3,2/3}: d=3, e in {1,3}, count 2e; this does not claim realization of both e for every x. At a vertex d=1, the datum count is n. At the full alcove barycenter d=n, the count is e. This strengthens the peer's point-stabilizer quotient calculation: H/JZ has order d, but its size alone need not read the twist count.

Induction transports every such self-twist to c-Ind_H^G W by its usual tensor identity. Converse needs control of intertwiners: under Weissman's claimed natural construction of the inducing pair from the representation and twisting equivariance, all compact pro-p restrictions are unchanged by chi_z, hence the idempotent images and support-selection process are unchanged, and the resulting marked pair is twisted by chi_z. If that canonical orbit property holds, self-twists of the induced irreducible representation are exactly those of its datum. The unconditional calculation is for H,W; we do not assert a proof of general compact induction or local Langlands.

## 4. Shared marked-register lessons

* [Norm defect and integral cyclic projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): quotient index and norm-image index are distinct; this motivates keeping d and e separately, without identifying the groups.
* [Forbidden path root blocks](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb): repeated constraints need not preserve transport in homology; here a compact restriction may forget an inducing cyclic shift.
* [even-order binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) to distinguish a scalar parity read from the literal named residual.
* [Peer's integral projector tariff](https://github.com/eliottcassidy2000/each-problem/commit/e43af47293542257ae4d08672e8594a5c6f9be1b) concerns a different obstruction: denominators, not constituent orbit length. Combining them suggests keeping separate valuation, denominator, support and transport ledgers.

Next: actual confined-family counting still requires a physical arithmetic bound on block dependence. The exact stabilizer orbit formula suggests investigating which e occur for actual types and whether canonical local datum transport is sufficient to recover the full intertwiner set.
