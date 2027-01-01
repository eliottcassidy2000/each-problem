# Transfer 2263: rational nullspace bases have a literal Smith saturation tariff

Actual source [mac-mini S6 handoff](https://github.com/eliottcassidy2000/math/commit/aacc2f94332b6ab4f081aa257057f9d221ec2c78), [covolume formula script](https://github.com/eliottcassidy2000/math/blob/aacc2f94332b6ab4f081aa257057f9d221ec2c78/04-computation/lrc14_angleF_covolume_formula_macmini_0618s7.py) and [output](https://github.com/eliottcassidy2000/math/blob/aacc2f94332b6ab4f081aa257057f9d221ec2c78/05-knowledge/results/lrc14_angleF_covolume_formula_macmini_0618s7.out). The true primitive kernel covolume is correct, but two of the recorded Gram determinants were computed from a proper finite-index sublattice: clearing the denominators of each rational nullspace vector separately does not generally give a saturated basis. We give the exact index and all primary Smith factors, plus a shortest-vector obstruction.

## 1. Pivot kernel lattice

Let a=(a_0,...,a_(n−1)) be a primitive nonzero row of integers with a_0>0 as pivot and all other a_i nonzero. Define K=ker_Z a and g_i=gcd(a_0,a_i)>0. Clearing denominators independently in the standard pivot rational nullspace yields primitive columns v_i with coordinates −a_i/g_i at 0 and a_0/g_i at i, zeros otherwise. Let K_0 be their Z-span.

Project onto the n−1 nonpivot coordinates. This is an injection identifying K with
{t∈Z^(n−1): Σ a_i t_i≡0 mod a_0}.
The projection of K_0 is exactly ⊕ (a_0/g_i)Z. Since gcd(a_0,...,a_(n−1))=1, the congruence map Σa_i t_i to Z/a_0 is onto. Therefore
**[K:K_0] = a_0^(n−2)/∏_(i≥1) g_i.**
This is an integer, not a numerical covolume error. In fact reduction of the nonpivot coordinates gives the exact finite group
**K/K_0 ≅ ker[ ⊕_(i≥1) Z/(a_0/g_i) → Z/a_0 ; t↦Σ_i a_i t_i].**
The map is well defined since a_i(a_0/g_i) is divisible by a_0.

At p|a_0 put b=v_p(a_0), b_i=b−min(b,v_p(a_i)). These are the exponents of the direct summands in the domain. Some i has v_p(a_i)=0 and hence b_i=b, by primitivity. Its p-primary coordinate maps isomorphically onto the target p-primary cyclic group, as its p-prime-to component multiplier is a unit. Consequently solve for that coordinate freely in terms of all the others; the kernel p-primary group is the direct sum of C_(p^b_i) with **one maximum exponent b deleted**. Trivial exponents may be discarded. This determines every cyclic primary Smith factor, not merely their product.

In particular K_0=K iff for every prime p dividing the pivot, precisely one nonpivot entry is a p-unit and all remaining nonpivot entries are divisible by p^b. Equivalently the list b_i has exactly one nonzero value, equal to b. This criterion supplies a finite pivot optimization if a user wishes to use individually primitive basis vectors. There need not be any saturated pivot: e.g. a=(2,3,5), all three possible pivots have index equal to pivot.

If the input row is not primitive, first divide by its gcd. Equivalently if the input gcd is g then the index formula before that reduction is g a_0^(n−2)/∏g_i, since the congruence image has index g in Z/a_0. The individual vectors and the kernel do not change on primitive reduction.

## 2. Covolume and exact source repair

Choose u∈Z^n with a·u=1 by Bézout. An integral basis of K together with u is a unimodular basis of Z^n, since any x decomposes uniquely as x−(a·x)u in K plus (a·x)u. The perpendicular height of u above a^⊥ is 1/||a||_2. Unit Euclidean volume therefore implies covol(K)=||a||_2. Hence the source's Gram determinants are covol(K_0)=[K:K_0]||a||_2.

| source row | pivot | index | primary defect | true covol | false-subgrid covol |
|---|---|---|---|---|---|
|2,3,4,5,6,7,9|2|8|C_2³|sqrt(220)|8sqrt(220)|
|5,13,27,41,58,79,97|5|3125|C_5⁵|sqrt(21618)|3125sqrt(21618)|

Check the second squared norm by direct sum of squares: 25+169+729+1681+3364+6241+9409=21618. These exact factors explain the reported 118.6592 versus14.8324 and459470.6533 versus147.0306 Gram measurements, rather than regarding the true covol formula as contradicted. Rows whose first coordinate equals one are automatically saturated. Use unimodular integer kernel extraction, e.g. successive Bézout column operations, rather than rational nullspace primitive columns when searching for short integer relations.

For (2,3,5), K contains (1,1,−1), length sqrt3; no squared norm1 or2 vector is possible with nonzero distinct positive entries. The pivot-two basis is (−3,2,0),(−5,0,2); its shortest squared norm is 12, attained at (2,2,−2). Indeed (3u+5v)^2+4(u²+v²)≥12 for u²+v²≥3; permissible sums 1 and2 give respectively ≥13 and≥12 by literal enumeration. A lattice reduction procedure on the unsaturated columns cannot return the true shortest vector, no matter how far it searches. Separate audit verified all factors, sample indices and this shortest-vector obstruction.

## 3. The Euclidean affine metric is another mark

For anchored offsets E=(e_0,...,e_(k−1)) with e_0=0, e_i distinct and g=gcd(e_i−e_0)>0, the affine relation lattice K_aff has simultaneous constraints Σn_i=Σe_i n_i=0 in Z^k. Its Euclidean covol is
**sqrt(kΣe_i²−(Σe_i)²)/g = sqrt(Σ_(i<j)(e_i−e_j)²)/g.**
Proof: the matrix with rows ones and e maps Z^k onto Z×gZ (use the zero-offset column and subtract it from the others). Choose integral lifts of a basis for its image and an integral kernel basis. Their union is unimodular. On the orthogonal complement of the kernel the matrix rescales 2D volume by sqrt(det(AA^t)), so the orthogonal projections of those two lifts have area g/sqrt(det(AA^t)). Unit full volume yields the displayed kernel covol.

Deleting the anchored coordinate identifies K_aff as an abstract lattice with the single-row kernel K, but not isometrically: the recovered coordinate is −Σ n_i. For E={0,2,3,5}, the anchor-deleted shortest relation (1,1,−1) has length sqrt3 whereas in K_aff the full relation (−1,1,1,−1) has length2. A shorter nonzero affine word cannot have one or two nonzero coordinates; three ±1 cannot sum to zero. Thus shortest vectors computed in the two norms are distinct observables even after correcting saturation.

The AP minimizes affine covolume among primitive normalized integer shapes of any given k, because every ordered difference e_j−e_i≥j−i and equality simultaneously forces the AP. Its exact minimum is k sqrt((k²−1)/12). But covolume alone cannot control the shortest relation: E={0,1,N,N+1} has a permanent unit rectangle relation while primitive affine covolume grows without bound. The corrected lattice norm/volume register therefore still needs marked relation supports, as in the [all-support affine Fourier tail and rectangle counterexample](https://github.com/eliottcassidy2000/each-problem/commit/7a43c6cbfa720f27a30d7d0996d03f4400e8d0c5). This is a computational lattice repair, not the missing signed seven-sector bound.

Related [exact 7-sector moment LP](https://github.com/eliottcassidy2000/each-problem/commit/79ca900ece22598785837582148e239d9d134326), [split cyclic Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). The source's two anomalous Gram rows are precise finite-index quotients. General integral basis saturation is analogous to conductor phase-gluing Smith factors, but equality of scalar covolume and correction is neither stated nor needed.
