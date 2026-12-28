# Transfer 2668 — The exact parent-extension word orbit histogram and deletion mass transport

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45734, S221 enumerates 12 parents, raw384, rooted children296, unrooted56, ordered pairs1408. Derive the first two transitions using the actual parent group distribution, and give a weighted deletion conservation law at every order.

For an n-vertex parent E with group G, incident word orbits number (1/|G|)Σ_g 2^{cycles(g)}. For n=5, possible |G| divide5!=120 and are odd, hence 1,3,5,15. Order15 impossible: by Sylow arithmetic both Sylow3 and Sylow5 normal (counts divide5 and3 respectively, ≡1 mod3/5), so group cyclic of order15, requiring a permutation of order15 on five vertices, impossible. Let a,b,c count parents with groups1,3,5. U5=12 and total labeled tournaments2^10=1024 give a+b+c=12, a+b/3+c/5=1024/120=128/15. Thus 5b+6c=26, unique nonnegative solution b=4,c=1,a=7. No canonical labeling needed for this deduction.

Order3 nonidentity permutation is one 3-cycle and two fixed points, hence 8 fixed incident words; order5 nonidentity is one 5-cycle, hence 2. Word orbits:
```
parent | count | raw words | size1 orbits | size3 orbits | size5 orbits
Aut1      7        32          32            0              0
Aut3      4        32           8            8              0
Aut5      1        32           2            0              6
```
Totals raw384, orbit size histogram **258,32,6**, total296. Orbit sizes here are parent action, not child full automorphism classes. Since stabilizer of the marked new root equals stabilizer of the word, the marked child automorphism-order histogram is 262 of order1, 32 of order3, 2 of order5, total296. Weighted marked sum is 262+32/3+2/5=4096/15, equal to 2^15/5!, as expected for six labeled sites with a fixed marked root.

## General deletion mass conservation
For any fixed unlabeled E on n sites, consider all class types T on n+r vertices and let D_E^r(T) count **ordered** lists of r distinct vertices whose deletion leaves a tournament isomorphic to E. Then
    Σ_T D_E^r(T)/|Aut(T)| = 2^{rn+binom(r,2)}/|Aut(E)|.
Proof: fix r labeled added positions. Given a labeling of E on remaining n positions, there are 2^{rn+binom(r,2)} choices of all new arcs. There are n!/|Aut E| labelings; dividing resulting count by n! gives the right side. On left, for each class T and each ordered list of r vertices, the number of ways to label the remaining vertices is n!; quotient by Aut(T) accounts correctly for stabilizers (equivalently Burnside weighted orbit mass). This yields the left side. For unordered lists divide by r!, since the property depends only on deleted set.

For r1 this establishes exact weighted incoming mass to every parent type. Unlike an unweighted number of rooted-child word orbits, this mass depends only on |Aut(E)|. Summing over E recovers Σ_T (n+r)_r/|Aut T|=2^{binom(n+r,2)}/n!, consistent with all choices. The identity does not reconstruct an unmarked class's deletion deck; it is the correct conservation identity for ensemble counts, and can be applied before trying any marked incidence quotient.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/09ddb88cb62feebee475e9c0e3db44d00bd7874d — Single-scale rigidity check: exact small count and global statement are separate obligations.
- https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e — Lowness lemma: a simple control slice cannot substitute for an entire family.
- https://github.com/eliottcassidy2000/math/commit/3a16bd45f11711466da423cba59b81dc5109a0d1 — Spread-side variance: aggregate weights determine a bound without fixing every constituent.
