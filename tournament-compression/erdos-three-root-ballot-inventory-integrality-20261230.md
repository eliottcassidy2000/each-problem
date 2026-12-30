# Three-root ballot inventory: 26 exact cuts, and a repaired determinant-two seam

30 December 2026. The [one-root theorem](https://github.com/eliottcassidy2000/each-problem/commit/1fba165bac52112e625566716567ef78667d5f0d) is extended by the independently established [two-root common sum gate](https://github.com/eliottcassidy2000/each-problem/commit/07f6f864ea9d8079523bad362192f14846ca04dc) and [Lagrange's interval proof](https://github.com/eliottcassidy2000/each-problem/commit/c6d7e7dcd34cef6140b7335c75d7746b6dc15a5c). I independently reproduced the two-root rule in 69,000+ small profile comparisons before reading those matching results; the new statement below is about three roots and a fixed integer order inventory, not an unconditional LP for the unknown inventory.

## Theorem

Fix three marked names A,B,C and an outsider j in N strict-ranking ballots. Suppose the six permutation types of A,B,C have already been allocated to the ballots, with their champions fixed (an order must agree with a marked champion if there is one). Each ballot allows the outsider j to have above it an initial segment of the three roots, hence an indicator vector in {0,1}^3. Its admissible slots are:
* all four prefixes if the champion is neither j nor a marked root;
* the three nonempty prefixes if the champion is a marked root;
* only the empty prefix if j is champion.

For each of the resulting types tau let n_tau be its integer multiplicity and V_tau its allowed prefix indicator vectors. A prescribed integer vector y of wins of the roots over j is realizable if and only if
```
d dot y <= sum_tau n_tau max_(v in V_tau) d dot v
for every nonzero d in {-1,0,1}^3.
```
Thus 26 linear cuts suffice, with NO local integrality gap. This condition holds for every outsider independently once the global inventory is fixed. A root-order inventory indexed jointly by champion and permutation is an exact integer formulation with only six variables per outsider champion and two per marked champion; global root-pair counts are linear, and each outsider contributes the 26 cuts. This is not a claim that relaxation of those shared integer inventory variables is integral.

## Proof of the 26 directions

The aggregate real polytope is the Minkowski sum P = sum n_tau conv(V_tau). Every edge of a simplex conv(V_tau) points along a difference of nested prefixes, i.e. a nonzero binary indicator up to sign. Every edge of their Minkowski sum has one of those directions: an exposed face of a Minkowski sum is the sum of the corresponding exposed faces, and if the sum is one-dimensional each nontrivial face is parallel to it.

In dimension three, each facet contains two independent edge directions. Cross products of binary 3-vectors have entries in {-1,0,1}; hence every facet normal appears among the 26 directions. If P has smaller affine dimension, add an arbitrarily small coordinate cube, whose edge directions are also binary, apply the full-dimensional argument and take cube size down to zero. The support function is additive, proving the exact real feasibility cuts.

## The determinant-two exception is repairable

Introduce nonnegative variables z_(tau,v) with sum_v z_(tau,v)=n_tau and sum_(tau,v) z_(tau,v) v=y. Take a vertex of this bounded nonempty polytope. The positively supported columns of its equality matrix are independent (otherwise perturb in the kernel in both directions). Remove one base column in each nonempty type by eliminating the row sum. At most three further independent columns remain.

Order the positive-support prefixes within each type and take consecutive differences instead of differences from the first. This is a unimodular change of variables to remaining cumulative counts, with integral right side after subtracting base contributions. Each difference is the indicator of a nonempty set of roots, and distinct differences in the same type have disjoint supports.

For one or two independent columns there is a nonzero minor equal to ±1. For three independent 0/1 columns the determinant is 0,±1,±2: if a row or column has a single one, expansion bounds the determinant by 1; if a row is all ones, and no row has a single one, the other two rows are all ones or weight-two rows and direct expansion bounds by 1. The only remaining nonsingular determinant-two pattern is the matrix with the three weight-two columns 110,101,011 up to order. Therefore either the cumulative counts are integral or the entire obstruction consists of these three pair indicators. The three difference columns must be in three distinct types, since two pairs overlap. Each of these types has precisely two supported positions.

In the latter case, the fractional parts of the three counts are all 1/2, since their pair sums are integers and the determinant is 2. Keep the integer parts of all slot counts. There remain exactly three fractional ballots, one in each of the three types, half at the earlier prefix and half at the later prefix. Relative to the three earlier prefixes their required total is (1,1,1). Crucially EVERY intermediate prefix is allowed: in one chosen type, take the intervening slot, whose increment is a singleton i. In the other type with the complementary pair of roots take the later slot; in the remaining type take the earlier slot. The three increments sum to (1,1,1). This rounds the residual exactly while preserving each type multiplicity.

This local repair handles the same determinant-two triangle that obstructs arbitrary balanced-footprint decompositions. It is the physical intermediate slot, not total unimodularity of the original bank, that makes the integrality theorem true.

After solving the local vector for each outsider j, on every ballot order the three roots as specified and place every outsider in its specified slot, ordering outsiders within a slot arbitrarily except that the named champion outsider is placed first. The champion and all marked wins are preserved. No outsider-to-outsider comparison was prescribed.

## Exact replay

Enumerated every multiset of 1..6 prefix-chain types drawn from the twelve types (six full prefix chains and six with the empty prefix removed); forced empty chains contribute the zero vector and can be ignored. For each multiset compute its exact integral sumset by adding each chain's four or three slot masks, and the 26 support maxima additively. Test every point in [0,N]^3. All 18,563 banks, 5,384,579 point comparisons agreed; 1,715,843 points were attainable. This independently checks both the cuts and the no-hole statement. Replay: depth-first generate nondecreasing type indices, start sumset {000}; each child replaces S by {x+v:x in S,v in chain}; all coordinates encoded in base 7 to avoid carry for at most six slots. Update each support bound by the maximum over the new chain and compare all integer triples. Separately the prior two-root census here gave 69,187 comparisons (three contenders through seven ballots, four through five, five through three); the two-root result is credited to the peers, not claimed as a new result.

## Three separate archive lenses

* [Universal budget lift and TU](https://github.com/eliottcassidy2000/math/commit/86755539b4061dc5c8a33213a7ccee633f61442e) gives the exact determinant-two obstruction 110,101,011 in arbitrary balanced margins. Our actual intermediate slot repairs that same fractional seam; deleting the slot would invalidate the proof.
* [Three-shadow integral trade decoder](https://github.com/eliottcassidy2000/math/commit/e51033ec7654a16ac2e3efb9230d0b1ff46c38b6) uses triangular unimodular recovery of mixed marks. The cumulative-count change of variables here similarly isolates the actual remaining nonunimodular core, but a separate combinatorial repair is needed.
* [Ferrers decomposition diagrams](https://github.com/eliottcassidy2000/math/commit/5a24e2a1f5b22e2ae5b165fe2138d9263c7e3945) preserve intermediate integer rows rather than total area alone; the prefix chains here are literal nested three-cell diagrams, so skipping the intermediate shape would lose integer feasibility.

The next challenge is whether the shared champion/permutation inventory can itself be made integral using these cuts, or if the 3-to-4 transition yields a genuine fractional obstruction. This is a finite-dimensional ballot theorem with arbitrary numbers of ballots and outsiders, not a claim about unrestricted tournament Hamilton counts or ordinal Erdős 592.
