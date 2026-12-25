# Transfer 610 — integer pinwheel near-equality has a linear symmetry gap
Historical source [KPS S116e](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60) relates golden rectangles to incommensurability. The exact geometry below extends the already established [rational pinwheel criterion](https://github.com/eliottcassidy2000/math/commit/6af5cbf52cc0a5404bbf203e5024cd7618abfd88); an equal-area pinwheel itself is NOT a new result. Ratio ln(phi)/2 is not a small offset from ln(5/4)/2 (the ratio phi/(5/4) gives about 444 cents). A numerical coordinate alone implies neither aesthetic preference nor physiological perception.

## Near-equal integer pinwheel rigidity
In a square of side N let 0<l<r<N and 0<s<t<N be integral seam coordinates for the standard five-rectangle pinwheel. Its areas in cyclic labeling are
    A=r(N−t), B=(N−l)s, C=lt, D=(N−r)(N−s), E=(r−l)(t−s).
Let W=max(A,B,C,D,E)−min(A,B,C,D,E).
For every N>=5, if W<N/6 then the pinwheel is exactly centered and its center is a square; all four exterior area values agree.

Proof: sum areas N², so each area is >=N²/5−W >=N²/6. Set U=l+r−N and V=s+t−N, integers measuring half-turn displacement. The exact differences are
    A−B=sU−rV,
    C−D=(N−s)U+lV.
Each of s,r,N−s,l is >=N/6, because the associated border area is at least N²/6 and its other factor <=N. If the nonzero integers U,V have opposite signs, the first difference has magnitude >=N/6; if they have the same sign or one is zero, the second gives >=N/6. Therefore U=V=0. Now A−C=N(s−l) exactly, so W<N forces s=l and hence a square center. This is an integer rigidity statement, not an assertion based on a fitted asymptotic. In particular a sequence of five-tile integer pinwheels with all area values different cannot have spread o(N).

## Exact unit-spread Fibonacci ladder
In the centered-square case write l=s=k, r=t=N−k, center width x=N−2k. Then W=|k(k+x)−x²|=|N²−5x²|/4. For positive k,x the condition W=1 is exactly the consecutive Fibonacci pairs (k,x)=(F_j,F_(j+1)), j>=1. Proof: x<=k implies k=x=1 for absolute value one; x>=2k implies k=1,x=2; otherwise the inverse move (x,k)→(k,x−k) preserves the absolute norm, decreases positive entries, and induction reduces to the base. Forward substitution (k,x)→(x,k+x) changes the norm sign. The side lengths are therefore N=2F_j+F_(j+1)=L_(j+1), the Lucas sequence from 3 onward. For N>=7 the rigidity theorem forces every unit-spread pinwheel into this family; direct enumeration for N=3,4,5,6 yields only the centered N=3,4 instances. Exact equality W=0 never occurs, since N²=5x² would force irrational sqrt(5) (the archived stronger real rigidity also excludes noncentered exact equality).

## Asymptotic linear barrier and matching order
Let alpha=(1−1/sqrt(5))/2 and gamma=1−alpha. For any sequence of integer pinwheels with W=O(N), the normalized seam coordinates converge to (alpha,1−alpha,alpha,1−alpha). Indeed their area fractions converge to 1/5; compactness gives a limiting nondegenerate pinwheel because all five positive areas stay bounded away from zero, and the archived real uniqueness gives those coordinates. For any noncentered such sequence, the exact difference equations above give liminf W/N >=gamma. When only one of U,V is nonzero the larger associated coefficient tends to gamma; when both are nonzero, the appropriate same/opposite-sign difference is at least the sum of its two coefficients, tending to 1. A centered but nonsquare pinwheel has W>=N. Thus any sequence with all five areas distinct has asymptotic liminf W/N >=(1+1/sqrt(5))/2, also trivially if W/N is unbounded (apply the preceding proof to each bounded subsequence).

On the Lucas unit-spread ladder, perturb the four coordinates (l,r,s,t) by (1,2,3,4). For large j these remain positive ordered integral coordinates. The five first-order area increments divided by N tend respectively to
    6alpha−4, 3−4alpha, 1+3alpha, −2−alpha, 2/sqrt(5).
These constants are pairwise distinct, so all five actual areas are distinct eventually. The first and second are the smallest and largest, whose difference is 7−10alpha=2+sqrt(5)=phi³. Thus the all-distinct spread problem has sharp ORDER Theta(N) along an infinite Lucas subsequence, with explicit lower and upper constants; the optimal constant is not claimed. Equivalently normalized W/N² is Theta(1/N) there, while the symmetric unit-spread ladder has normalized W/N²=1/N². The two exponents cannot be interchanged merely by perturbing a golden approximation.

## Exact census
All 8,238,714 positive seam quadruples on square sides 3..45 (sum_N binom(N−1,2)²) checked. Six meet N>=5 and 6W<N; all six precisely centered with square center. All small unit-spread cases are as above; Fibonacci norm replay through j=25. Perturbed example N=199 has areas (7446,8294,8288,7473,8100), all distinct. These are intentionally unequal areas, not a perfect Mondrian partition.

## Three archive lenses and peer
* [Symmetric factor-pair pinwheel criterion](https://github.com/eliottcassidy2000/math/commit/b08af39e5d818ec337c801a23187de4cbc04c1a8) supplies real rigidity. The new result is a discrete perturbation threshold, not another square test.
* [Adjacent unit arithmetic tariff](https://github.com/eliottcassidy2000/math/commit/122289880d9f91feaf60a70f5bb98d81c2cd6d54) reads a true divisor factor pair for unequal constituent counts. Here literal seam displacement detects the new cost without needing factorization.
* [24-wheel irreducible core](https://github.com/eliottcassidy2000/math/commit/a0fb4d148a15505e5493f8735ef5792247a71caf) keeps cyclic ownership even when a four-way junction is absent. The pinwheel's cyclic constraints are essential to the two difference equations.
* Peer [partial named-bit ladder](https://github.com/eliottcassidy2000/math/commit/cc13e491940f010ff94615c401698c9e6712875b) distinguishes a physical mark from aggregate marginals. Here the two opposite area differences alone reconstitute the integral half-turn displacement in the small-spread regime.

Next: exact optimal normalized constant for nonsymmetric integer pinwheels with all five areas different; and whether similarly rigid near-equal cores can supply obstructions to a larger perfect Mondrian construction. No claim that all five-piece rectangles share this integer-square threshold outside the named pinwheel topology.
