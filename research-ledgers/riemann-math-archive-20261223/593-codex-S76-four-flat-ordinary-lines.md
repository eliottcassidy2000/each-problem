# Transfer 593 — Codex S76: four-name flat exclusion by ordinary lines and a new cubic

[Archive S76](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2750-L2766) replaces a falsely rigid balanced ratio by the actual cyclic gap polytope, and retains named seam charges. We likewise replace the ambient free-basis count by the actual phase measure in a named rank-two block and the cross-cut projection. This extends transfers 590–592.

## Main theorem

At K=26754, suppose thirteen distinct positive speeds have M<=1/14, comparison relation rank9 (character rank4), and no proper flat with >=8 names. Then **every rank-two flat has at most three names**. Consequently there cannot be two double parallel classes, or any projective triple containing the unique double line. Moreover an arbitrary remaining three-name rank-two flat must satisfy a new weighted constraint on the pairs and triples of its ten exterior names (below). No unrestricted LRC or general comparison-rank exclusion is claimed.

## I. Input and a whole-block moment

Recall b=1/7, and from transfers 590–592 every proper flat in this case has at most five names, no parallel class has three names, and at most two double classes exist. Good means ||x||>1/14. Let F be a rank-two flat with m names, and G its all-good region in the connected block image torus, g=|G|. The r=13-m outside names all have nonzero restriction to the connected fiber kernel. Thus their bad masses over G are exactly gb. For any two with independent restrictions (equivalently independent quotient classes mod span(F)), their pair mass over G is exactly gb^2. If a triple of outside names is globally independent, its bad mass over G is at most its unconditioned b^3. For a global rank-two triple the upper bound is 3b^2/4 if its three primitive relation coefficients have absolute value 1, and b^2/2 otherwise (including a parallel pair); transfer 588 supplies the proof by the triangular convolution and finite-root cap. Rank-one triples cannot occur here (no triple class).

For every integer C>=0 and k>=2,
```
p_k(C)=(1-C)(k-C)(k+1-C)/(k(k+1)) <= 1[C=0],
p_k(C)=1-C+c2 binom(C,2)-c3 binom(C,3),
c2=(4k-2)/(k(k+1)), c3=6/(k(k+1)).
```
The sign is immediate at integer C, since no integer lies strictly between k and k+1. Let S,C' count simple and other globally rank-two triples among the outside names. Define W=17S+10C': their aggregate triple excess above the product baseline b^3 is exactly bounded by 2W/2744. (Each simple triple excess <=3b^2/4-b^3, each other <=b^2/2-b^3.) For any usable pair-refund bank the integrated lower indicator is therefore g-rgb+c2*(pair mass lower sum)-c3*(binom(r,3)b^3+2W/2744). Crucially no condition on the triple correlations after fixing G is needed: their global upper bound suffices.

The comparison upper bound at this even K remains 39/(K+2)=39/26756<1/686.

## II. Every possible four-name rank-two block has g>=1/2

For four singleton directions, pair mass is b^2 each, and at most two of the four rank-two triples are simple. Indeed two different simple triples share a pair U,V; their distinct remaining directions must be U+V and U−V after signs. Then either remaining triple has the coefficient 2 on the common base, hence is not simple. Third Bonferroni gives
```
g >= 1-4b+6b^2-(2*3/4+2*1/2)b^2=1/2.
```
For one double plus two singleton lines the parallel pair overlap p>=b^2/2; all five other pairs are independent. Each of the two triples containing the whole double has mass pb. Of the other two triples (one member of the double, both singleton directions), at most one is simple: the two singleton bases have two possible simple sums/differences, and those are nonparallel. Thus
```
g >= 1-4b+5b^2+p-2pb-(3/4+1/2)b^2
   >=703/1372>1/2.
```
For two doubles the common lines are independent and each double is jointly good with mass >=1-2b+b^2/2, so g>=5041/9604>1/2. These exhaust the profiles.

On the outside nine, all quotient pairs are independent: otherwise the block plus the two exterior names would span rank <=3 with at least six names, impossible. In particular these nine outside projective points are distinct. Their global rank-two flats contain at most four names. If there is a four-line among them, no *other* line containing three or more points can meet it, since their union would contain >=6 names spanning rank at most three. Thus any outside four-lines are pairwise disjoint, and all other triple lines use only the complementary names. A four-line itself has at most two simple triples and total charge <=54. With two such lines the charge is <=108. With one line the five remaining points have at most two three-lines: distinct three-lines share at most one point, and three such lines would occupy at least six names. This gives W<=54+34=88.

If there are no four-lines, apply Kelly–Moser's [ordinary line theorem, 1958, Theorem 3.6](https://doi.org/10.4153/CJM-1958-024-6): n noncollinear real projective points determine at least 3n/7 ordinary lines. A generic central projection to a plane preserves exactly the named dependent triples of these finitely many projective points (and the statement is recorded for projective spaces via projection in the original paper). Nine points not all collinear therefore determine at least four ordinary lines. Since every triple line spends three of the 36 unordered pairs and no line has >=4 names, at most ten triple lines occur. Hence W<=170 in this case as well.

Now take k=5, with c2=3/5,c3=1/5. The full good measure is >=
```
g*(1-9b+(3/5)*36b^2) -(1/5)*(84b^3+2W/2744)
>= 1/35 -(2/5)*170/2744
=13/3430 > 1/686.
```
The coefficient of g is positive. This contradicts the comparison upper bound. Thus no four-name rank-two flat exists. Two double classes would have exactly such a flat; a projective triple involving a double line likewise gives four names in a rank-two span. All rank-two flats therefore have size at most three.

## III. Three-name block: literal cross-owner classifications

For a rank-two flat F of three names we have g>=121/196: three singleton directions give this by pair/triple Bonferroni, and a double plus a singleton gives at least (1-2b+b^2/2)s=213/343>121/196. A triple parallel class was excluded in transfer 592. The ten exterior names project to lines in the rank-two quotient. Each quotient line can have at most two names, since adding three such names to the block would create a forbidden rank-three flat of size six. Thus q, the number of quotient-parallel pairs, is at most five.

Partition these q pairs into:
* p globally parallel pairs (p<=1, since only one double can remain), with overlap over G at least gb^2/2, by independence of their line image from the block;
* c globally independent pairs whose rank-two span contains a named block character (actual cross owner). Give these no lower refund;
* q-c-p other pairs. Each is independent of every individual block character by definition. Their unconditioned bad intersection b^2 loses at most 3b^3 upon excluding the three block bad events, so their overlap on G is at least b^2(1-3b). This improves the unnamed marginal loss, regardless of the sizes of coefficients.

For the other 45-q quotient-independent pairs the full mass is exactly gb^2. The cubic lower bound becomes, when the multiplier of g is nonnegative,
```
L_k = (121/196)[1-10b+c2(45-q+p/2)b^2]
      +c2(q-c-p)b^2(1-3b)-c3[120b^3+2W/2744] .
```
Thus a hypothetical low board must have W strictly greater than every nonnegative threshold
```
J_k(q,c,p)=(2744/(2c3))*(L_k at W=0 - 1/686)
```
because W<=J_k implies L_k>=1/686>comparison. Since W is integer, use the floor. Optimize k over 2..9 in the replay (a finite menu of valid lower polynomials, not a global claim of optimality).

For p=0 the maximizing floors at q=0..5 (entries indexed by c=0..q) are:
```
q0: 118
q1: 115 78
q2: 112 75 37
q3: 109 72 34 0
q4: 106 69 31 -3 -29
q5: 103 66 28 -5 -31 -58
```
Negative entries are vacuous. For instance even with five quotient collisions but no named cross owners and no exterior parallel pair, the exterior triple charge must exceed 103; six simple exterior triples have charge 102 and are excluded. For a pair of disjoint three-circuits with generic remaining columns, q alone does not imply the obstruction: the measured c and W determine the inequality. This answers the peer's useful observation that two disjoint three-circuits can span all four dimensions. No assertion is made that such disjoint circuits alone create a large flat.

## Verification and lenses

[Exact replay](https://github.com/eliottcassidy2000/each-problem/blob/6467394d565d864c9571c1b6251db9cf4af57ffd/research-ledgers/riemann-math-archive-20261223/593-codex-S76-four-flat-ordinary-lines.py) checks the block masses, ordinary-line charge arithmetic, all pairs q,c,p in the allowed finite menu, and the adaptive cubic certificates. The real ordinary-line theorem is a cited mathematical input, not a computational assumption.

Three archive lenses: [PSL(2,Z) cycles of lengths 2 and 3](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f) asks which named short directions remain after quotienting; [BIBD cycle maximization](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf) separates the pair budget from actual triple blocks; [complete tiling enumeration](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266) suggests bypassing an enormous basis census via a small exact geometric template. The peer's [one-sided AP defect law](https://github.com/eliottcassidy2000/each-problem/commit/71eaac5461eaee9dae879d6506d6b04d1bd3dd7c) also retains both named shore owners. Here the quotient-collision count becomes significantly informative only after charging actual named cross owners. Next: combine these charges across all rank-two triple blocks, using the incidence graph of projective line intersections; do not infer that all rank-nine matroids contain a four-flat.
