# Transfer 930 — sharp real witness energy and its parity census

Source [Opus S51c](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) identifies the detecting cochain with the H1 class after the outer flip, via finite SVD tests. The [all-order three-bad classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/b6c5b9b0f75bb86bd7c8d8d487d803b9fd93a2f1) now proves the identification integrally. Here we compute the exact real least-squares norm of that witness, its sharp extremes, and the complete parity-dependent maximum census. This extends the [unweighted carousel energy result](https://github.com/eliottcassidy2000/each-problem/commit/ffa71ad11e83eff439746e95979edf55ba87881c) to unequal physical module sizes and the bad TT residual.

## 1. Norm and rank-loss price

For any H1-zero tournament T with exactly three positive deletion cards, let B be the bad transitive triple. Its primitive detecting cochain f reads +1 on the oriented boundary B and zero on all other transitive triangle boundaries. Use fixed unordered-edge coordinates (sign flip for reversal), so the Euclidean edge norm is unambiguous. Let zeta be the unique representative orthogonal to vertex gradients. It is the projected real H1 dual of the repaired positive board P, as established in transfer929.

For a real antisymmetric edge array f, write r_i=sum_j f_ij. The complete graph triangle identity, by expanding squares, is

    sum_{i<j<k}(f_ij+f_jk+f_ki)^2 = n sum_{i<j} f_ij^2 - sum_i r_i^2.

The orthogonal gauge is exactly r_i=0. In P the primitive class evaluates ±1 on every live directed cyclic triangle and zero on every TT and dead cycle. Thus if L(P) counts cyclic triangles meeting three distinct canonical carousel blocks, then

    ||zeta||_2^2 = L(P)/n.

Equivalently for q=2m+1 blocks with positive integer sizes a_i, let d_ij be the representative of j-i modulo q in [-m,m]. Use f_ij=d_ij/q, zero within interiors, and gauge-project by the complete-graph Laplacian. The explicit numerator equality is

    n sum_{i<j} a_i a_j d_ij^2 - sum_i a_i (sum_j a_j d_ij)^2 = q^2 L(P).

Furthermore the squared Euclidean distance of boundary B to the span of all other TT boundaries in T is exactly n/L(P). Indeed that span has codimension one in the signed cycle lattice over R, its orthogonal direction there is zeta, and <zeta,B>=1. This is the actual geometric rank-loss price, not just a coloop bit.

## 2. Sharp extremes

In the repaired chart q>=5 and block m+1 is a singleton; ordinary and marked endpoint block interiors otherwise arbitrary. Write a_i=1+e_i. Then

    L = sum_{directed cyclic coarse triples i,j,k} a_i a_j a_k.

Its constant term is q*m*(m+1)/6, and each extra physical vertex contributes the root cyclic degree m(m+1)/2 to the linear term. All remaining terms are nonnegative; since every pair of carousel vertices belongs to a cyclic triple, if two distinct blocks have extra vertices the quadratic term is positive. For q>=7 the linear lower bound at n=q already exceeds 3n-10, and its slope is >=6; for q=5 it is exactly 3n-10. Consequently the global minimum is L_min=3n-10, with equality exactly q=5 and at most one enlarged block. For n>5 this is precisely the giant-block leading family (for n=5 every block singleton).

Maximum L cannot exceed all cyclic triangles. From the outdegree sum of binom(outdeg,2), convexity of integer degree scores gives the maximum n(n^2-1)/24 at odd n (regular), n(n^2-4)/24 at even n (near-regular). Both bounds are attained among repaired boards: pure carousel for odd n, carousel of order n-1 with one transitive two-site block not at the forced singleton for even n. Therefore

    3 - 10/n <= ||zeta||^2 <= (n^2 - (1 if odd, 4 if even))/24.

Any equality at the upper bound must have all interiors transitive (otherwise dead cyclic triangles would contribute to total but not L) and parent scores regular or near-regular. An interior transitive block of size s has score range s-1, since all its exterior contacts are identical. At odd n every block must consequently be singleton. At even n every block has size 1 or 2. Let D be the coarse double blocks, d=|D|=n-q, positive odd. A double block's two scores are m+d_i and m+d_i+1, d_i=count of D in its next m coarse positions. These are balanced exactly when d_i=(d-1)/2 for every i in D, i.e. the induced tournament on D is regular (including d=1). This also ensures singleton scores balanced: while moving the origin between consecutive D sites the next-m window loses no D until the final step, when it loses at most one. Its count therefore lies between (d-1)/2 and (d+1)/2. Thus this criterion is necessary and sufficient, provided the marked third block is a singleton.

## 3. Exact count of maximum-energy boards

The odd-n maximum has n! labeled boards: canonical carousel with marked directed adjacent pair and therefore fixed cyclic rotation. Even n=2M>=6 admits an exact count of 3*2^(M-2)*n! boards, as follows.

For q odd, d odd, multiply D's labels by 2 modulo q, obtaining D'. Induced regularity means the marked sites and their antipodes alternate on the physical circle: between consecutive D sites there is exactly one antipode, because each start's forward open semicircle contains (d-1)/2 other marks. Conversely that interleaving forces the same count. On the doubled circle 2q the sites occupy even labels, antipodes odd labels; the selected positions form the full lifts of D' modulo q. Alternation is equivalent to all circular gaps of D' being odd (including the wrap, with q odd). This is a literal equivalence, not merely a count.

Put k=(q-d)/2=M-d>=1. Circular odd-gap compositions of q into d positive parts have binom(k+d-1,d-1) ordered gap vectors. Counting each support d times with a marked initial label gives q/d times this count. The forced singleton b=m+1 maps to label 1 in D', so exclude it: rotational symmetry yields (q-d)/d times the same binomial = 2 binom(M-1,d).

The endpoints at coarse 0,1 map to 0,2. Since 1 is excluded, those two cannot both lie in D' (they would give a gap of length 2). Their mark-choice multiplier is hence 1+1_{0 in D'}+1_{2 in D'}. The number with 0 included but 1 excluded counts odd gap compositions starting at 0 with first gap >=3: binom(k+d-2,d-1)=binom(M-2,d-1). The count for 2 with 1 excluded is the same by reflection. For each D, its block labels cost n!/(2!)^d and its transitive two-vertex interiors offer 2^d choices, canceling exactly. Fixed q thus contributes

    n! * 2 ( binom(M-1,d)+binom(M-2,d-1) ).

Sum over odd d=1,...,M-1 (q>=5 automatic for n>=6 within this range). Binomial parity sums give n! (2^(M-1)+2^(M-2)) = 3*2^(M-2)*n!, claimed. There is no orbit overcount: the marked bad triple determines the flip and the unique rotation of the canonical repaired chart.

## 4. Validation and interpretation

Independent integer exact checks over all 16,278 ordered positive block compositions with forced singleton, q>=5, n=5..16, verified the quadratic identity and both sharp extrema. An independent 21,840 odd-subset checks of q=5,7,...,15 verified the induced-regular/odd-gap equivalence and the marked-singleton count. Direct enumeration of maximum-energy weighted coarse supports gave factors 6,12,24,48,96,192 of n! at even n=6..16, matching the formula. The minimum is attained with probability 1-O(n 2^-n) under the uniform three-bad parent distribution by transfer929's giant composition estimate. Thus although the maximum squared witness norm grows quadratically in n, the typical squared norm is exactly 3-10/n, and the typical squared residual is n/(3n-10). The variance escape in the physical flip size established by Shannon is NOT seen by this witness norm at leading scale, because marked and unmarked giant locations have identical L.

Three lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [weighted shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [finite spectral gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peers' recent near-regular skew-spectrum determinant penalties distinguish the equality score class from an actual spectral optimizer; here the integer score equality is precisely the correct extremizer for this DIFFERENT norm, and the doubled antipodal gap read supplies its count. No Hamilton maximum or higher path homology theorem follows.
