# Transfer 591 — Codex S67: large-flat necessity and the adaptive cubic comparison

[Archive S67](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3128-L3143) carefully separates the fixed-grid observer, harmonic finite horn, sampled moment LP and genuine Covering-restricted sufficient target. This transfer uses a different exact moment polynomial and the literal direction geometry of transfer 590 to strengthen the low-rank comparison. It does not assert the original six-killer horn is closed.

## Main results

For 13 distinct positive integer speeds with M<=1/14, let R_K be the span of integer relations of coefficient sup-norm <=K, and consider the rational matroid of the coordinate characters on its connected annihilator. **At K=26754:**

1. If rank R_K<=8, the matroid has a proper flat containing at least eight names.
2. If rank R_K=9 and the matroid has no such flat, then it has at least two distinct minimal circuits of size 2 or 3.
3. In any comparison rank (matroid dimension) >=4, any six-name flat forces a proper flat of size >=8. This reduces the hexagonal residual of transfer 590 without the enormous rank-iteration cutoff.

A computationally conservative conditional consequence: granting the ordinary 11-speed lonely runner bound 1/12, at K=80,216,699,561,229,488,121,446 any low board with relation rank <=8 must have a proper flat of exactly twelve names. Granting the 12-speed bound 1/13, at K=60,099,111,638,298,696,135,837,636,608 a low board must have relation rank >=9. These are explicit reductions with stated smaller-count inputs, not new proofs of those lower-count bounds. The rank-nine alternative also holds with the same geometric/moment constraints.

## I. Six directions imply a planar affine carrier

From transfer 590 at K=26754, a seven-flat is excluded, and any six-flat F in a hypothetical low board is a hyperplane. Its seven exterior characters are pairwise nonparallel and after normalization by their nonzero quotient coefficients, their pair differences lie in the at most six directions of the named F characters.

Elementary lemma: over Q (or R), seven distinct points that determine at most six unoriented directions have affine dimension at most two. If four points were affinely independent, transform them to 0,e1,e2,e3. Their six pair directions are all distinct, so they exhaust the direction bank. A fifth point must be on a ray from 0 in one of these directions. If it is t e_i, t not 0 or 1, then its difference from e_j, j!=i, is not parallel to any of the six directions. If it is t(e_i-e_j), t!=0, its difference from the remaining e_l has three nonzero coordinates, also impossible. Directions from 0 force every other point into that 3-space even if the ambient dimension is larger. Thus no fifth distinct point is possible in this case. The seven points therefore have affine dimension <=2.

The seven exterior characters themselves consequently have linear rank <=3, and their span contains at least one actual F character because every exterior pair span contains a named F direction. Hence their closure includes at least eight names and is proper whenever the ambient character rank d>=4. This proves result 3. At the stated cutoff, in character rank d>=4 the absence of an eight-or-more proper flat now forces ALL proper flats to have at most five names.

## II. New two-row overlap credit from three columns

Keep the notation b=1/7,s=6/7,u=1/6,v=b(1+u^3)=217/1512 and E=23/1296 of transfer 588. Two dependent characters whose 2-by-d coefficient matrix contains two disjoint spanning column pairs have conditional bad intersection at least E after conditioning the free basis all good.

There is a second sufficient geometry: if any three columns are pairwise linearly independent, their pair overlap is at least
```
b^2(1-3b)/s^3 = 1/54 > E .
```
Indeed fix the other free coordinates. The two target characters are independent of any one of these three free coordinates, since the remaining two columns span; the relevant joint projection is full rank, so Haar uniformity gives b^2 for the pair and b^3 for its intersection with each individual bad free event. Union bound removes the three such events, and division by s^3 conditions all three good. This works with arbitrary shifts from the fixed coordinates and the finite covering of the free projection. It credits pairs having a three-column support whose directions are all different, previously charged as missing.

If both dependent rows have support >=3 and are nonparallel, either they have two disjoint bases or three pairwise independent columns, unless there is a minimal circuit of size <=3 involving two dependent names and one free name. To see this, group the nonzero columns by their parallel lines. With >=4 nonzero columns, failure of two disjoint bases forces all but one into a single line. With 3 nonzero columns, absence of the new credit likewise leaves two on one line. Combining the two rows to kill this line gives a relation using at most one free coordinate. With <=2 nonzero columns the density hypothesis is impossible.

For a parallel pair of dense dependent characters, use the rank-one common primitive direction. Its support in the free basis is also >=3. The convolution density formula of transfer 588 gives a lower bound 1-u^2: for even support t the deficit is at most u^t; for odd t>=3, bound the convolution of the bad densities by b^(t-1), giving deficit <=u^(t-1). Finite lift preserves the bound. The pair's unconditioned overlap is >=1/98 by transfer 590, so its conditional overlap is >=P=5/504. This is more useful than assigning zero to a parallel pair.

## III. Rank <=8 and the large proper flat

Suppose there are no proper flats of size >=8. At comparison dimension d>=4 every proper flat then has at most five names by I. For d>=7 this is impossible because an independent six-set spans a proper flat. For d=6 (relation rank7) there cannot be any minimal circuit of size <=3: extend its rank-r flat to rank5, keeping at least one extra named coordinate over rank. That would be a proper flat of size >=6.

For d=5 (relation rank8) every proper flat has nullity <=1. If it had two extra names over rank, extend to rank4 with independent coordinates and obtain a proper flat of size >=6. In particular at most one minimal circuit of size 2 or 3 exists: the union of two different such circuits would have at least two independent relations supported on at most six coordinates, hence rank <=4 and nullity >=2, infringing this condition.

If there is a unique small circuit, choose the free basis from its complement: the complement contains at least ten names and spans the full space (otherwise a proper flat would contain them). This avoids any small circuit involving a free coordinate. Every dependent has support >=3. All nonparallel dependent pairs get at least E by Section II. Triple overlap upper bounds from transfer 588 are u^3 for rank 3, 1/48 for a simple rank-two triple, 1/72 for a non-simple rank-two triple or a triple containing a parallel pair. The latter uses the unconditioned b^2/2 cap (distinct slopes) and density cap s^-2, as proved in that transfer.

For seven dependent characters with no small circuits, the conditional third-order Bonferroni lower bound is
```
B7=1-7v+21E-35u^3=89/432.
```
For eight with no circuit it is B8=1-8v+28E-56u^3=29/324. With one size-three circuit subtract at most 21/1296. With one parallel pair subtract at most E for the missing pair and 6*12/1296 for the triples containing it (even discarding the positive credit P). The smallest full good mass across these cases, multiplying by s^d, is 18/2401. It is strictly larger than the positive Jackson comparison upper bound 39/(26754+2). Thus no hypothetical low actual board has relation rank <=8 and no large proper flat. This proves result 1 at the same practical cutoff as transfer 590.

## IV. Rank nine: a different third-order moment polynomial

For relation rank9 (d=4), suppose there is no large proper flat and at most one minimal small circuit. The complement of a unique circuit again spans and supplies a basis avoiding it. Thus all nine dependents are dense and every nonparallel pair gets E. A single parallel pair gets P.

For the number C of bad dependent phases, the cubic
```
p(C)=(1-C)(3-C)(4-C)/12
    =1-C+(5/6)binom(C,2)-(1/2)binom(C,3)
```
is at most 1[C=0] at every nonnegative integer. This uses adjacent roots 3,4, not the usual 2,3. Thus without any small circuit the conditional good mass is >=
```
B9=1-9v+(5/6)*36E-(1/2)*84u^3=5/108.
```
A unique size-three circuit costs at most (1/2)*21/1296. For a unique parallel pair, substitute P for E and charge seven dependent triples each excess at most 12/1296, half weighted. The resulting conditional bound is 401/54432; multiplying by s^4 gives 401/100842 >39/26756. This is why the named rank-one pair credit matters: charging that pair zero would make this particular cubic fail. All cases contradict the frequency comparison, proving result 2. No claim for arbitrary many short circuits at rank nine.

## V. Conditional lower-count peel and explicit constants

For any proper flat F of m>=8 names, outsiders restrict nontrivially to the identity component of the block projection kernel, so on each block fiber each outside bad marginal is b. Their conditional union <=(13-m)/7 leaves factor (m-6)/7. This retains the actual named block, not just its score.

Suppose the ordinary lonely runner assertion for L speeds (L=11 or12) at threshold 1/(L+1) is granted. For a block of size m<=L, choose a generic integral one-parameter direction in its image torus where the absolute values of these nonzero characters are all distinct; the excluded directions are a finite union of proper rational hyperplanes. Padding to L distinct speeds if necessary gives a point on that torus with all distances >=1/(L+1). Put Q=84 when L=11 and Q=182 when L=12, so 1/Q=1/(L+1)-1/14. Partition the m-dimensional phase cube into Q^m equal boxes and use two independent Haar samples on the block torus. Probability of falling in the same box is >=Q^-m by Cauchy-Schwarz; their difference is Haar and has all norms <1/Q on this event. Translating by the given good point yields block good mass >=Q^-m. Hence full good mass >=(m-6)Q^-m/7. For 8<=m<=11 this is minimized at 11, for 8<=m<=12 it is minimized at 12. The explicit floors are respectively 5/(7*84^11) and 6/(7*182^12); choose even cutoffs 2 floor((39/2)/floor) as displayed in the statement. The positive Jackson comparison is strict there. The Section I–IV arguments also apply at any bigger even cutoff (no loss from enlarging the relation span because the combinatorial/density estimates apply to that actual comparison torus afresh).

## Replay and connections

[Exact replay](https://github.com/eliottcassidy2000/each-problem/blob/1fd84fc10a17937bf72d921d801c9357e3510486/research-ledgers/riemann-math-archive-20261223/591-codex-S67-large-flat-moment.py) checks 10,710 rational simplex-ray cases for the elementary direction lemma, the uniform pair credits and every rational moment/cutoff constant. The ray proof itself is universal rather than relying on the finite check.

Three archive lenses: [24-cell and D4 triality](https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231) asks how a genuinely 3D direction carrier first escapes the six-ray chart; [common-ray cone](https://github.com/eliottcassidy2000/math/commit/3b810ca734f7718a872e06816421778414ddf503) contrasts alignment with the exact positive multilinear refund; [Yoneda probes](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073) asks whether the small basis-independent flat closures serve as a sufficient family of local tests. The peer's [two-layer rooted-graft separation](https://github.com/eliottcassidy2000/each-problem/commit/ea690d9eb08bb918502cf0cf31b8139e0660040b) makes the parallel especially precise: one marginal test loses an internal state that a second named direction recovers. Here the third independent column and the new cubic recover enough mass to eliminate a whole sparse-circuit branch. No Chan–Pak equivalence or general LRC proof is claimed.
