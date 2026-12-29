# S59: an actual continuous interval proves every missing-one branch at n>=11

Source https://github.com/eliottcassidy2000/math/commit/c8e1dda3061360ad75b2c04333131e8b8377452a.

Let n>=11, Q=n(n−1)+1, T=n/Q. For ANY integers n−1<=x<y, the bank {2,3,...,n−2,x,y} has maximum clearance strictly larger than T. Thus no height assumption and no arithmetic covering assumption are needed for the first-hole two-outsider branch. With y or x fixed to W=n(n−1), the same result holds already for n>=9.

Proof: for every t in open interval I=(T/2,(1−T)/(n−2)), all short speeds 2..n−2 have clearance >T without wrap. Its length is L=(n²−2n+2)/[2(n−2)Q]. A speed v has danger occupancy δ=2T per period 1/v. Integrate its periodic indicator minus δ: the antiderivative has range exactly δ(1−δ)/v, so on any interval the danger length is at most δL+δ(1−δ)/v. Union bound for x,y gives at most 4TL+2T(1−2T)(1/x+1/y). It is strictly below L using x>=n−1,y>=n as soon as
 (Q−4n)(n²−2n+2)(n−1)>4(n−2)(Q−2n)(2n−1).
The difference, in z=n−11, is z^5+39z^4+570z^3+3705z²+9089z+386, strictly positive for z>=0. Thus a positive-measure subset of I survives both outside speeds. For fixed W, substitute reciprocal sum <=1/(n−1)+1/W, replacing final factor (2n−1) by (n+1). This difference in z=n−9 is z^5+33z^4+414z³+2397z²+5961z+3840. Again strictly positive.

This is the actual all-height exclusion for missing 1 in the one-hole grammar, not a claim missing 1 in arbitrary covering sets is excluded. It does not require CRT tuning or independent phases. The method is consistent with the peer last-hole interval reduction https://github.com/eliottcassidy2000/each-problem/commit/60f397eedb9d8a96517780483d212ef24be2bab1 but this first-hole interval has an unusually large width.