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

No Collatz, Bott, or physics theorem follows.

## 6. The mixed CRT chart: direct mates versus closure (new after peer's component result)

The [peer's physical-component census](https://github.com/eliottcassidy2000/each-problem/commit/8a2db117a1af901fce0f630155213a082480fdcf) counts the equivalence closure. The direct *possible-mate* count is smaller. In the notation of sections 3–4 (k≥2), it is exactly
R(k,q)=28mP−(8+20f)T.
The closure count is
T(k,q)=36mP−36fT.
The false transitive meetings are therefore 8mP+(8−16f)T, which is strictly positive.

Proof: fix an ordered sector pair j,h. Exactly two dihedral words map j to h, one preserves t and the other negates t. For each sign, count possible pairs of t bins: m in an even/even or mixed pair, l in odd/odd. In even/even the two sign relations overlap at 2 t-pairs; in odd/odd at f; in mixed at 2f. The odd CRT action maps P points for each specific word; the two images agree exactly at the T fixed points of the even reflection stabilizing the source sector. Thus for each of the four even/even sector pairs the count is 2mP−2T, each of four odd/odd pairs 2lP−fT, each of eight mixed pairs 2mP−2fT. Their sum is R(k,q).

For closure, coarsen t to l precision in every sector, but keep the odd point. Every fiber is joined by a two-edge path via an odd sector: choose one fixed rotation taking the even source sector to an odd one, then apply its inverse to return to either higher t lift while returning the odd point exactly. Consequently closure is precisely the lifted coarse-group orbit partition. Its 4fT size-four coarse points produce fT components of physical size 6; the remaining 4lP−4fT points give components of size 12. Sum their squared physical sizes for T(k,q). This is the distinction between losing the common group's word and losing a bit within that word.

At modulus 24 (k=3,q=3) there are 352 direct pairs and 432 closure pairs, so 80 false transitive meetings. At modulus 120 (k=3,q=15) the corresponding counts are 2496,3168,672. A separate exact replay checked the common word on the odd coordinates in addition to the dyadic signs, across q=3,5,7,9,15,17,21,25,35,45,65,105 and k=2..6: 1,051,520 action-pair observations. Rows (q,k,direct,closure,extra):
3, 2, 168, 216, 48;
3, 3, 352, 432, 80;
3, 4, 800, 1008, 208;
15, 2, 1232, 1584, 352;
15, 3, 2496, 3168, 672;
15, 4, 5184, 6624, 1440;
105, 2, 10528, 13536, 3008;
105, 3, 21120, 27072, 5952;
105, 4, 42624, 54720, 12096.

