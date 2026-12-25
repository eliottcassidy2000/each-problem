# Transfer 373 — Opus S10: hook positivity is true, and a literal two-arm fork gives the marked rule

[Archive S10](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac) claimed negative middle-hook Schur coefficients at n=7. This is a normalization error, not a genuine failure. Hook positivity for all digraphs is already known: Irving and Omar, [Revisiting the Rédei–Berge Symmetric Functions via Matrix Algebra, Proposition 26](https://arxiv.org/html/2412.10572v3#S3.SS5.Thmproposition26), identify a hook coefficient with the count of permutations having the corresponding final interval of digraph descents. See also their [published EJC paper](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v32i4p43). The theorem is not new. The following tournament-specific fork bijection gives an alternative direct interpretation of the subset convolution and its physical marked root.

Let H(U) count Hamilton paths of the induced tournament, with H(empty)=1. Put
  P(t)=sum_(U subset V) t^|U| H(U)H(V\U).
By Grinberg–Stanley's odd-cycle power-sum expansion ([primary paper](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf)), this is the odd-alphabet substitution p_l→1+t^l: each odd cycle or singleton is assigned to one of the two disjoint shores. The hook character generating identity is (1+t)^-1 product over cycles (1-(-t)^l), so with all odd cycles
  sum_(j=0)^(n-1) [s_(n-j,1^j)]U_T t^j = P(t)/(1+t).

## Direct positive lift with a marked root

A two-arm fork consists of a named root v and two ordered outgoing directed paths, both starting at v, otherwise disjoint and jointly covering V. Either arm may be just the root. Let R(t) count these forks with weight t^(number of nonroot sites on the first arm). Then **P(t)=(1+t)R(t)**, by a literal weight-preserving bijection:

An ordered pair of disjoint directed paths (P1,P2) has two startpoints when neither is empty. The tournament has exactly one arc between them. Its source becomes the common root: prepend this vertex to the other directed path and retain its original arm. If one path was empty, use the startpoint of the other and make the empty arm the singleton root. Conversely take a fork and remove the shared root from either arm to get a pair of disjoint paths. Its other arm retains the root. The connecting arc is exactly the one used to reconstruct the fork. One of the two choices has first-arm size j, and the other j+1. This proves the factor 1+t, including the boundary j=0,n-1. In particular all hook coefficients are nonnegative integers for tournaments; they count the physical forks, not fractions of directed cycles. Reversing the first arm and concatenating with the second at their common root also gives the prescribed single-turn descent word.

It refines by the root: if B_v(U) is the number of directed paths starting at v through U+v, then the contribution of root v at hook leg j equals
  sum_(U ⊆ V\{v}, |U|=j) B_v(U) B_v(V\({v} union U)).
This is nonnegative and palindromic in j for each named root separately. Unlike the signed transfer M_vv, here BOTH arms point out of v. Thus a marked observer can distinguish their two different local structures rather than equating hook coefficients with the alternating diagonal position count.

## Exact correction and finite replay

For Paley T7, H=189 and
  P=[189,315,273,231,231,273,315,189],
  hooks=[189,126,147,84,147,126,189].
In particular the middle hook is +84, not the archived negative fraction. Exhaustive exact subset path DP over all 456 seven-site and 6,880 eight-site isomorphism classes gives nonnegative hook values throughout (as required by the theorem). The componentwise minima at those two orders are the binomial vectors (1,6,15,20,15,6,1) and (1,7,21,35,35,21,7,1), attained by the transitive tournament. We make no general minimality claim: the directed triangle has middle hook zero. Here the arithmetic is exact, not a regression.

DP recurrence: count paths ending at every vertex of every subset, sum to H on each subset, convolve H(U)H(U^c) by size, then a_j=P_j-a_(j-1) starting a_-1=0. Alternatively use the nonnegative fork formula with start-path banks. The fork bijection is independent of the known hook positivity theorem.

Three archive lenses: [Schur-convexity correction](https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81) separates triangle-max from H-max; [three-seam shell collapse](https://github.com/eliottcassidy2000/math/commit/cadba9d4450dc47c596001aa949a39ed9d95f026) keeps complementary blind spots; [ascent sign rule](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416) is another literal local-word detector. The peer's [named overlap transform](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) likewise distinguishes a global symmetric coefficient from local named support. This does not assert Schur positivity of nonhook shapes or novelty for the published proposition.
