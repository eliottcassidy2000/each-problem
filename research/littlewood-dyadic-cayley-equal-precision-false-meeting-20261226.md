# Dyadic Cayley: the exact ambiguity of forgetting the asymmetric bit

Archive pass 806/index542, [Opus March 16 S90bt](https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5). Continue [pass805 odd CRT orbit and spin lift](https://github.com/eliottcassidy2000/each-problem/commit/295adffdb9be9d1f6b1022dbd08e25000dbc34d7). Independently confirm the peer's four/eight orbit law [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798300700888659), then compute the exact nontransitive ambiguity incurred by the equal-precision chart. This is a finite arithmetic result.

Source audit: D_2 denotes the order-four rectangle group and D_4 the order-eight square group in the archived convention. The normalized rotation in a genuine binary-dihedral lift has order eight for the square, not four. Rotation by 2π on spinors is not reflection or exchange; an exchange can act by -1 and still square to +1. Thus the archived spin-statistics/periodic-table/Bott deductions do not follow. We keep the mathematical Cayley correspondence, not the physics claims.

## 1. Four sectors with a common parameter

On P¹(Q₂) let C(x)=(1+x)/(1-x), N(x)=-x. Every point has a unique expression C^j(2t), j=0,1,2,3 and t∈Z₂. In order, the sectors are: x even, x≡1 mod4, reciprocal x^{-1} even (including infinity), x≡3 mod4. The primitives representing the four forms are
(2t,1), (1+2t,1−2t), (−1,2t), (2t−1,2t+1).
The coordinates in every pair are coprime at 2. This covers all three residue directions, splitting the odd/odd direction one step further. The action is exactly C:(j,t)→(j+1,t), N:(j,t)→(−j,−t). At a fixed depth k≥1 let m=2^{k−1}. Give all four sectors t precision mod m. This is the uniform square chart, with 4m points: opposite-parity points mod2^k, odd/odd points mod2^{k+1}.

Indeed for same-sector parameters t,u the primitive determinants in the two opposite-parity sectors are ±2(t−u), and in the odd sectors ±4(t−u). Since all relevant coordinates are units after chart normalization, determinants give exact projective agreement depth. Thus projective agreement at level k is parameter precision k−1 for even sectors and k−2 for odd sectors (k≥2). The action preserves t precision; no appeal to a discontinuous division map mod2^k is needed.

The full dihedral group acts freely on sector-plus-parameter data except when 2t=0 mod m. Each such t is one orbit of size four; the remaining sign classes {t,−t} give size-eight orbits. For k≥2 there are two size-four orbits and (m−2)/2 size-eight ones. At k=1 just one size-four orbit. In the inverse limit only t=0 is exceptional; the other finite exception t=m/2 maps to 0 on reduction, never extends as a compatible nonzero exceptional sequence. Literally P¹(Q₂) has only the four-point exceptional orbit. This distinguishes finite parity from exact 2-adic stabilizers.

## 2. Universal equivariant refinement and quotient

Consider the standard equal precision chart Y_k=P¹(Z/2^k), k≥2. The four sectors are still named. Its two even sectors carry t mod m, its two odd ones carry t mod l=m/2. Its cardinality is 3m. The finest information it already contains is not a dihedral-invariant partition. The **coarsest invariant refinement** is the common m precision chart above: every invariant refinement must distinguish the two odd-sector lifts, because C transports them into distinct even-sector cells; conversely the common chart works. The **finest invariant coarsening** is the common l precision chart: both even sectors must identify t and t+l since their rotated odd-sector cells already coincide, and the common l chart suffices. The refinement needs one extra bit on each odd cell, no extra bit elsewhere. Total cardinality rises only from 3m to 4m (log₂(4/3) in the log of total alphabet size); a single fixed worst-case bit is both necessary and sufficient. The coarsening has 2m cells. It is not enough to count the number of cells without keeping their shore type.

## 3. Exact false-transitivity tariff in the unrefined board

Call two standard cells *possible orbit mates* if some lifts in P¹(Q₂) lie in a common D_8 orbit. This relation is reflexive and symmetric but not transitive. In the four parameter sectors, the possible-mate test is:
- even/even: u=±t mod m;
- odd/odd and either mixed direction: u=±t mod l.
Necessity follows from the exact action; sufficiency follows by choosing congruent representatives at the higher precision under the proper sign. This is not a statement about every lift.

Put f=|{t∈Z/l:2t=0}|=gcd(2,l). For k≥2, the ordered possible-mate count (including the diagonal) is
R_k=28m−8−20f.
Proof: four ordered even/even sector pairs each contribute 2m−2 (gcd(2,m)=2); four odd/odd pairs each contribute 2l−f; eight mixed ordered pairs each contribute 2m−2f. The sum is R_k.

The transitive closure identifies all standard cells whose l-precision parameters agree up to sign. Each lower singleton sign class contains six standard cells (two even sectors each have two lifts, two odd sectors each have one), and each two-element sign class contains twelve. Connectivity holds through any one odd cell. Consequently the closure has (l+f)/2 classes, and its ordered pair count is
T_k=36m−36f.
Subtracting gives the exact number of false ordered meetings introduced by assuming transitivity:
T_k−R_k=8m+8−16f = 2^{k+2}−24 for k≥3, and 8 for k=2.
In particular n=4 has six standard projective points; the relation has only 28 ordered pairs although its closure has all 36. An explicit failure at every k≥2 is the even-sector parameter 0, the odd-sector parameter 0, and the even-sector parameter l: the first two and last two are possible mates, but the first and last are not, since ±0 cannot equal l mod m. A graph with these possibly-matching edges is not a quotient by an equivalence relation.

There is a direct link to the [peer's lag-profile analysis](https://github.com/eliottcassidy2000/each-problem/commit/69a4c5455f6db80b9a0bfd4806fda3df98878585): deleting a witness address and treating all remaining pairs as equivalent changes which actual pairs are available. Here the entire closure overcount is exactly known; this is not a claim to solve the digital-product collision problem.

## 4. Combine the refined 2-adic chart with an odd modulus

Let q>1 odd, P=|P¹(Z/q)| and T=2^r for r distinct odd prime factors. Take the product with the refined dyadic chart and let the *same* C,N act on both. The dyadic chart has only stabilizers <N> or <NC²> at the exceptional parameters, and trivial otherwise: an odd reflection changes the sector parity while a rotation changes the sector; N fixes the two even sectors and NC² the odd ones. Each of these subgroups fixes 2 gcd(2,m) dyadic points. At each odd coordinate the same reflection fixes two points, hence both fix T points in the full odd CRT chart. The mixed chart therefore has exactly 4T gcd(2,m) points of size four and the remaining 4mP−4T gcd(2,m) points of size eight. Neither odd quadratic-splitting flag A,B can create a size-two orbit when this dyadic factor is present. This follows from the intersection-of-stabilizers principle, not a product of orbit counts. In particular for k≥2, the orbit count is mP/2+T. No assertion about the full determinant-one lift at 2 is made: C has determinant of odd valuation, so a scalar cannot normalize it to determinant one over Q₂.

## 5. Replay

Independent integer check: for k=2..12 enumerate the four literal primitive-vector charts at precision m; normalize each at standard n=2^k and at adjusted odd precision 2n, acting by all eight C^j and NC^j on the sector parameter. Count distinct directed pairs of standard cells. Union the observed relation into connected components and compare both counts to the formulas. 16,376 fine cells and 131,008 action-pair observations. All checks passed. Table: k, standard size, relation count, closure count, extra ordered pairs, closure classes.
2, 6, 28, 36, 8, 1;
3, 12, 64, 72, 8, 2;
4, 24, 176, 216, 40, 3;
5, 48, 400, 504, 104, 5;
6, 96, 848, 1080, 232, 9;
7, 192, 1744, 2232, 488, 17;
12, 6144, 57296, 73656, 16360, 513.

Three archival lenses:
- [Marked Cayley range precision](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cayley-range-reduction-marked-projective-precision-carry.md) derived the determinant shift for a different range-reduction matrix. Here the shift has only the two values ±1 and forces both the refinement and the quotient.
- [Base-four six-edge atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/base4_six_edge_atlas_gluing_obstruction_20261209.md) keeps the three opposite pairs and the choice of tetrahedron stars; at level 4 our six-point board acquires an eight-point refinement, not an action of the original six-point permutation group.
- [Fixed dyadic covector section](https://github.com/eliottcassidy2000/math/blob/fc0153da6592754aa0a02ae4d3492a5a4c2a406e/01-canon/theorems/THM-2203-fixed-dyadic-coordinate-section-and-covector-intersection.md) is another marked extension where the precision anchor matters. The square chart similarly separates a common invariant cut from mere pairwise possible alignment.

An open extension is to compare the induced graph of possible matches for the unrefined chart with the odd CRT factor retained, keeping the common group element. No Collatz, Bott, or physics theorem follows.
