# S247: contact matroid and conditional mixed-difference valuation

[Archive S247](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S247.md), [marked proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/marked/PROOF.md). Inherited: uniform module substitution, complete path-cover profile, charge delta_i=gcd_c c!pc_i(c), and unrestricted degree/charge survival bound 2q. New: the *named nonuniform* contacts restrict the allowable derivative support by a transversal matroid, and conditioning on the derivative can increase the valuation even when the current counts are units.

## The local contact bank

Let there be k unmarked modules M_i, each with two internal tournament states of the same order and equal full path-cover profile. Keep the quotient arcs uniform and the exceptional set X of q marked vertices fixed. Each root-module contact is called nonuniform iff that marked vertex beats some but not all vertices of the module (the contact is identical for both internal states). Form a bipartite graph with module positions on the left and the two named slots x^- and x^+ for each x on the right. A module is adjacent to both slots of x exactly when their contact is nonuniform. Call a subset matchable when it admits an injection into the slots. This is the transversal matroid I.

Let e_i=v_p(delta_i), E=sum_i e_i. For any specified module subset S, let

    W(S)=max { sum_(i in A)e_i : S⊆A, A matchable }.

If S is not matchable, take the mixed finite difference Delta_S H to be identically zero. Otherwise for every setting of the other bits,

    v_p(Delta_S H) >= E - W(S).                 (1)

For S empty this is a strengthened charge bound. In an ordinal quotient one can replace the charges by gcd over c<=q+1 as in the archived theorem. In particular a requested derivative supported on a set whose nonuniform-neighbor capacity is smaller than its cardinality vanishes even if |S|<=2q.

**Proof.** Expand into literal Hamilton path skeletons retaining each exceptional vertex individually and each maximal module run as its label. Mark a module active in the skeleton if at least one run endpoint meets an exceptional vertex through a *nonuniform* contact. Uniform contacts never constrain its internal path cover: once the skeleton is legal in the quotient and uniform arcs, all allocations of its path cover to the c labeled runs are permitted. Thus every inactive module contributes f_i(c)=c!pc_i(c), independent of its state. Its charge can be factored from that entire skeleton summand, including before taking any finite difference.

Every active module can choose one incident exceptional slot used in the path. Distinct modules cannot choose the same slot, since a path has only one predecessor and successor at each named vertex. Therefore its active set A is matchable. A skeleton summand's mixed difference on S is identically zero unless S⊆A, since otherwise an inactive coordinate has no effect. Every remaining summand is divisible by product_(i notin A) delta_i, giving (1) termwise without cancellation assumptions. This applies to any quotient, not only ordinal sums. For an ordinal quotient each portion between root visits moves monotonically through modules and uses at most one run per module, giving c<=q+1. QED.

Computationally W(S) is a maximum-weight matchable superset of S, a weighted matroid extension. It can be found via weighted matching with the forced vertices S; alternatively contract S in the transversal matroid and greedily add other modules in descending e_i, maintaining matchability by augmenting paths. This requires no enumeration of Hamilton paths. In the unweighted case Hall's condition is simply |B|<=2|N(B)| for all B⊆S, because both slots for every nonuniform root have the same neighbor set. It is a necessary support condition, not a sufficiency theorem for a nonzero coefficient.

## Exact sharp conditional valuation with unit-valued counts

Use the archived A/B six-site full-profile pair (masks18/22, charge3) and C/D seven-site pair (568/696, charge1). A single root beats mask1 on each 6-block and mask53 on the 7-block. Put the ordinal array A,C,A, where only C is initially variable. Their literal pointed responses (h,Q,E,S,D,A,B) are:

    A = (15,216,14,1,18,178,19)
    B = (15,216,14,1,22,182,23)
    C = (101,1372,44,46,303,541,625)
    D = (101,1372,43,46,310,541,628).

All contacts are nonuniform and the total charge exponent at p=3 is 2. The unconditioned maximum W(empty)=2 gives no forced 3. The state C has exponent 0, so W({C})=1: its observed bit spends one of two slots. The exact physical counts at C and D are 6,618,799 and 6,628,369; both are 1 mod3. Their difference is 9,570=3*3190, v3=1 exactly. Thus the conditional lower bound is sharp despite both current values being units. The other two modules may also be independently switched; for this derivative we have kept them at A.

Take the ordinal sum of q such marked arrays, each with its own mark interior contacts and all other contacts uniform. At the all-A background there are 2q charged six-blocks and q uncharged seven-blocks. H is still a 3-adic unit. The mixed difference on all q seven-blocks is 9570^q by product factorization, and therefore has valuation precisely q, matching (1). This is a growing physical sharpness example with sparse nonuniform contact graph; not a claim that every matroid or every bound is sharp.

A separate illustration of locality: if three specified modules meet only one mark nonuniformly, their third mixed difference vanishes regardless of the other q−1 marks. The global degree cap 2q misses this when q>=2. Conversely, arbitrary uniform contacts alone cannot break a module's fixed divisor.

## Verification of pointed responses and count

For a small module compute subset HP numbers by endpoint recurrence h_S(j)=sum_{i->j,i in S-j}h_{S-j}(i), with the start recurrence using the converse. H(empty)=1. For mask O of vertices beaten by the root, set e(S)=sum of endpoint counts outside O and s(S)=sum of start counts inside O. e(empty)=s(empty)=0. Then D=sum e(L)s(V-L), A=sum e(L)h(V-L), B=sum s(L)h(V-L), Q=sum h(L)h(V-L), over all subsets. The values above use this exact recurrence for each of the four modules. The common profiles and charges were already proved in the source, not inferred from these seven responses.

For a three-module ordinal array with one root, the archived formula is
```
S1 h2 h3 + h1 h2 E3
+ D1 h2 h3 + h1 D2 h3 + h1 h2 D3
+ E1 S2 h3 + h1 E2 S3
+ B1 A2 h3 + B2 A3 h1 + B1 Q2 A3.
```
Substituting the displayed exact responses gives the two counts above. One can check the claimed valuations from 6618799≡6628369≡1 mod3, but 9570≡3 mod9.

## Cross-links and next test

- [S634 perspective carrier compression](https://github.com/eliottcassidy2000/math/commit/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea): converse-orbit compression must retain the mark that an operation sees. Here the actual exception contact is retained rather than a global cap.
- [Mac-mini S48b blue self-loop score condition](https://github.com/eliottcassidy2000/math/commit/2581791e80fc254d485aa6d34218b8c42cefca66): a score condition is necessary and not an isomorphism certificate. Hall matchability similarly constrains support but is not a nonzero coefficient certificate.
- [KPS S128c96 escape families](https://github.com/eliottcassidy2000/math/commit/4cdfee4771d08def85cc18a696e540e824e047a8): a finite aperture can miss true arithmetic structure; adding connector slots changes the *actual* reachable support rather than merely a scalar numerical aperture.
- [Peer's prime-digit peeling](https://github.com/eliottcassidy2000/each-problem/commit/06993dc8880c8b1777e2530752bbe09ddfd08008) retains precise extension choices at a top residue. The contact-matroid theorem instead keeps the literal injection into marked slots, and its conditional charge separates values from their derivatives.

Next: sharpen the matroid by the possibility of simultaneous endpoint constraints in a single directed skeleton, and identify which matchable monomials are necessarily zero by endpoint-profile equalities. The construction does not yield all odd targets and does not prove Chan–Pak.
