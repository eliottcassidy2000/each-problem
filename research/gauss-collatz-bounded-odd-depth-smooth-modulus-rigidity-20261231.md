# Smooth-modulus rigidity of bounded-odd-depth physical Collatz witnesses

2026-12-31. Extends [Cauchy's coherent fixed-chart stabilization](https://github.com/eliottcassidy2000/each-problem/commit/b4ee99c74fcd1f42ceb6d332f4999c8c048be698) and [the arbitrary-even-run physical count](https://github.com/eliottcassidy2000/each-problem/commit/2f59bf7c5a6f7457ac9eebe063fda1b0b209b62c). The input is the classical finite-place Subspace Theorem, NOT Plasma's specialized estimates. The threshold is ineffective.

## Sparse binary sum lemma

Fix a finite set P of odd primes, a fixed list of nonzero integer coefficients c_1,...,c_m, and epsilon>0. For a nonzero integer
    A=sum_i c_i 2^{e_i}, e_i>=0, E=max_i e_i,
its P-supported divisor satisfies
    D_P(A)=product_{p in P}p^v_p(A) <= K 2^{epsilon E},
where K depends only on the fixed data. This uniform assertion permits exact vanishing subsums, but excludes A=0.

Proof by induction on m, the one-term case being immediate. Let w=(2^{e_i}), S={infinity,2} union P. At infinity and at 2 use all coordinate forms. At each p in P replace the first coordinate by the sum with coefficients c_i and retain the others. The forms are independent since c_1!=0. The product of their normalized local absolute values on w is EXACTLY 1/D_P(A), since all w_i are powers of 2. Apply Schlickewei's rational finite-place [Subspace Theorem](https://doi.org/10.4064/aa-31-4-389-398), Theorem 4.1; see also [Evertse–Ferretti's formulation](https://math.leidenuniv.nl/reports/files/2010-17.pdf). If D_P(A)>2^{epsilon E}, the product is less than ||w||_infinity^{-epsilon}, so apart from bounded E (or using epsilon/2 for norm equivalence), w belongs to one of finitely many proper rational subspaces. Choose one nonzero integral relation sum a_i w_i=0 for each subspace. A relation with one term is impossible. Among its nonzero-coefficient indices take i,j with maximal and second maximal exponents, respectively. Then
    2^{e_i-e_j} <= (sum_{k!=i}|a_k|)/|a_i|.
Consequently some pair of exponents on the original list differs by a bounded nonnegative integer d, drawn from a fixed finite bank. Merge their *original* coefficients: c_i 2^{e_i}+c_j 2^{e_j}=(c_i2^d+c_j)2^{e_j}. If the new coefficient is zero, omit both terms. Otherwise this is a shorter fixed coefficient list from a finite family. Apply induction at the SAME epsilon and note that its largest exponent is at most E. Take the maximum of the finitely many constants and absorb bounded E. There is no assumption of nondegenerate S-unit tuples or of a uniform theorem in growing dimension.

## Eventual injectivity at any fixed polynomial height

Fix any finite positive seed set S0, any odd-step budget R, and any real C>0. Let B_R be the integers which enter the doubling rails {s*2^j:s in S0,j>=0} using at most R odd departures, with arbitrary even runs. Then for all sufficiently large P-supported Q the map
    B_R intersect [1,Q^C] -> Z/QZ
is injective.

Indeed extend a witness by its remaining halvings to its named seed. On a word of t shortcut steps with r<=R odd departures, 3^r x = s 2^t minus a sum of r powers of 2 each weighted by a power of 3 between 1 and 3^{R-1}. This is the exact affine inverse recursion, including even-only words. All exponents are between 0 and t, and 2^t s <= 4^r x by multiplying the actual forward factors. Thus t<=C log2 Q+2R. For distinct x,x' with x=x' mod Q, multiply their difference by 3^R, obtaining a nonzero sum of at most 2R+2 powers of 2 with coefficients from a fixed finite set (depending on R and S0 only) and exponents <=C log2 Q+2R. Its P-supported divisor is at least Q. The sparse lemma with epsilon=1/(2C) bounds that divisor by O(Q^{1/2}), a contradiction. The resulting threshold is uniform over Q with the prescribed prime support but not claimed effective.

In particular, the six-seed fixed odd-depth physical count is eventually also the count of different residue classes, not just an upper bound. In the 1 mod 7 lane, for Q=3^d 7^b and X=Q^C, at most three odd departures from odd starts give exactly (2/243) C^3(log2 Q)^3+O_C(log^2 Q) represented residue classes asymptotically, by the earlier physical count. Low precision collisions are genuine: 227 and 1109 are congruent mod441, and their accelerated trajectories to 1 have lengths 2 and 3 respectively. The proof does not assert a small threshold.

## Coherence and the topology of the missing seam

Let Q_i increase without bound through a nested ladder, one prime factor from P at each refinement. A coherent target is a compatible sequence of residues mod Q_i. If at every sufficiently fine level it has an actual B_R witness x_i<=Q_i^C, eventually x_i=x_(i+1): both are in B_R, agree modulo Q_i and their heights are <=Q_i^(C+1) for large i because Q_(i+1)/Q_i is bounded. Hence the target is exactly the ordinary positive integer x in B_R. Conversely every such integer supplies a witness at all sufficiently fine levels. This expands the fixed-suffix discrete-log stabilization to *all* bounded-odd-depth suffixes, even if their even waits and seed choices change at each rung.

Subsequences still fail dramatically. On the balanced Q_i=21^i ladder, use the inverse-chart lane 1 mod7 from [the fixed six-rail theorem](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85). Its fixed three-odd witnesses with seed 23 are dense in this lane of the inverse limit. For C>0 let G_i be the union of level-i cylinders with an odd B_3 witness <=Q_i^C. Each union of G_i over i>=N is open dense: choose a fixed chart integer in any cylinder and continue to a sufficiently large i that its height qualifies. Thus the infinitely-often target set is a dense G_delta (Baire theorem). However the general depth-three count is O((log Q_i)^3); with cylinder diameters 1/Q_i in the 21-adic ladder metric, the sum of s-powers of these diameters over all i is finite for every s>0. The limsup has Hausdorff dimension zero and Haar measure zero. Removing all ordinary integers still leaves a dense G_delta. So plentiful profinite addresses have polynomial-height witnesses at arbitrarily fine scales but not at every sufficiently fine scale. This gives a rigorous topological version of the discrete-versus-continuous barrier.

No general Collatz convergence or growing-depth rigidity follows. The remaining obstacle is to make the separation effective or uniform as R grows.

## Archive joins
- [Rough endpoint height via Subspace Theorem](https://github.com/eliottcassidy2000/math/commit/8f27d86ac1d7189e3c3544794846fcc203f536ef) treats two-term endpoint subtraction; here arbitrary fixed sparse sums are reduced by merging bounded exponent gaps.
- [Seven-address spanning-tree certificate](https://github.com/eliottcassidy2000/math/commit/26d69eb23947077ffe2d470cbef578afa3f08b1a) illustrates why fixed-dimensional joint observations can exceed pairwise tests.
- [Two Pollock orders per squareclass](https://github.com/eliottcassidy2000/math/commit/bad52b9f17a79ebed4d96cc338392bf102d6bf32) handles exceptional rational subspaces by retaining a second named order; here the relation forces a genuinely mergeable pair of power slots.
