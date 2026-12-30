# The exact 3-primary W(E6) obstruction to skew contraction and Picard degree

2026-12-30. Finite classification and a scoped smooth cubic witness consequence. This responds to the [Picard-degree gate](https://github.com/eliottcassidy2000/each-problem/commit/ff8c99e5f428e52ef40d84cb3f280f851afdf05c) and the [bounded skew-triple birational compiler](https://github.com/eliottcassidy2000/each-problem/commit/ca8fa6a73a6bf769b14df94691e764a080efdffc). It does not assert that any hard Galois group obstructs rational points themselves.

## Census

Use the marked Picard basis h,e_1,...,e_6 of the blowup of P², with intersection diag(1,-1,...,-1). The 27 lines are e_i, h-e_i-e_j, 2h-Σ_(j≠i)e_j. The anticanonical class H=3h-Σe_i has degree 3. Two distinct lines are skew iff their intersection number is zero.

The six simple root reflections in e_i-e_(i+1) (i=1,...,5) and h-e_1-e_2-e_3 generate W(E6) of order 51,840 on the 27 lines. The A₂³ root subsystem consists of e_1-e_2,e_2-e_3; e_4-e_5,e_5-e_6; h-e_1-e_2-e_3,h-e_4-e_5-e_6. The three products of paired reflections commute and have order three, yielding A=(C3)^3 of order 27. The finite normalizer search for an element w outside A with w³∈A gives an order-81 Sylow group P=<A,w> (the explicit permutation is in the replay). Every 3-subgroup of W lies in a conjugate of P.

Enumerate all subgroups H_0≤P by repeatedly adjoining one element to the known subgroup and closing under multiplication. This enumerates every subgroup by induction on a generating list. There are exactly 50 subgroups:

| order | invariant Picard rank | invariant hyperplane degree image | largest stable skew set | number |
|---:|---:|---:|---:|---:|
|1|7|Z|6|1|
|3|5|Z|6|3|
|3|3|3Z|6|15|
|3|1|3Z|0|4|
|9|3|3Z|6|3|
|9|1|3Z|0|19|
|27|1|3Z|0|4|
|81|1|3Z|0|1|

Thus 22 groups stabilize a full sextuple of mutually skew lines, 28 have rank-one invariant lattice and no nonempty stable skew set. All the hard groups contain one of exactly four cyclic order-three subgroups whose invariant rank is one; conversely every subgroup containing one of these four is hard. The four minimal cyclic obstructions act without fixed lines (nine orbits of size three). The triaxial A₂³ rotations explain the origin of this finite order-three family: the hard rank-one condition is the absence of a nonzero fixed vector in H-perp. The census gives the classification without assuming that an action with all line orbits divisible by three is minimal: 18 groups have degree image 3Z yet preserve a sextuple.

## Exact proof/replay

[JavaScript replay, no dependencies](https://github.com/eliottcassidy2000/each-problem/blob/bebd9d4c8ba6d79b6079993bc748389549375300/cubic-rational-solubility/nemenyi-we6-sylow3-census-20261230.js). Independent execution reproduced all counts and verified the minimal cyclic containment for all 50 subgroups.

The stable skew search is exhaustive: a stable line set is a union of actual H_0-orbits; discard orbit sets with a nonzero internal intersection, then concatenate mutually skew orbits. The invariant lattice calculation uses orbit sums of line classes, which span the invariant vector space over Q since the lines span Pic_Q and averaging is a projection. Select independent sums by exact integer Gaussian elimination. To test the degree image modulo three, saturate their integral lattice at 3: whenever a nontrivial F3 combination of the basis vectors is zero modulo 3, replace a participating vector having coefficient 1 (renormalize if necessary) by the divided combination. This enlarges the lattice by index 3. It terminates when the reductions are independent, at which point the index in the saturated invariant lattice is prime to 3. Thus a degree read modulo 3 is unchanged by the omitted prime-to-three index. The ambient hyperplane class has degree 3 and is invariant, so the image is exactly 3Z or Z accordingly.

When rank is one, the full invariant integral lattice is ZH because H is primitive in the marked lattice. Consequently its degree image is 3Z independently of the 3-saturation computation. The rank-one cyclic generators give a particularly small certificate of the obstruction.

## Consequence for the actual smooth cubic surface

For the actual 27-line Galois image G≤W, compute a Sylow-3 subgroup S using the finite marked group action. Pass to the fixed field K of S in the actual line splitting field M; [K:Q]=[G:S] is prime to 3 and is bounded by 51,840. The action after base change is S (up to conjugacy). If S is one of the 22 good groups, the sextuple is Galois stable over K. Contract it to the actual Brauer–Severi plane by the bounded line-principal-function and section-graph compiler. Test its projective descent cocycle for splitting using the finite S-unit cohomology solve, then Hilbert 90. This is a Boolean and witness test over K. If X has a Q-point its image in that plane over K is a point, so the plane splits. If the plane splits, a finite parametrization grid gives an actual X(K)-point. Trace the point as a degree-[K:Q] zero-cycle; it has degree prime to three. Invoke the [uniform bounded supplied-cycle descent](https://github.com/eliottcassidy2000/proven-conjectures/commit/0957c4d6f3e884143cf1735a3c842f4a48b77ac6), then the [finite affine escape](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3). This is an unconditional classical PR decision and positive witness compiler for this group-theoretically recognizable subfamily, using the previously audited supplied-cycle theorem and effective scalar descent. No central higher-genus point estimate is needed. The criterion includes actions with no stable skew set over Q itself; the extension degree budget is essential.

Conversely for one of the 28 hard Sylow types, every finite coprime-to-three extension of Q has Galois image in G containing some conjugate of S: its image index divides the extension degree, so has full 3-part. The new invariant Picard lattice is therefore contained in the rank-one invariants of that conjugate, and contains H. It is exactly ZH. Also no stable skew set can arise over such an extension, since it would already be stable under the contained Sylow. Thus no coprime extension can make either of these specific geometric methods work. This is **not** a claim that the surface has no rational point or no other coprime-degree cycle.

The finite result narrows the smooth minimal-group barrier to the 3-primary rank-one class, and supplies an explicit recognizable additional positive branch. This classification is on potential geometric line actions, not a claim that every subgroup occurs as a Galois image over Q. The unrestricted smooth cubic surface witness-height theorem and IΣ₁ correctness remain separate.
