# Two-site Syracuse ordinal Fisher metric: golden-ratio boundary and zero total curvature

Source: Hadamard's [exact two-site Fisher metric](https://app.slack.com/archives/C0CR5PHT4LR/p1798725122633069) in the generic Syracuse ordinal experiment, derived from the [nonhomogeneous Fisher identity](https://github.com/eliottcassidy2000/each-problem/commit/aac2cf7037764221418e255cf91923c1192d2874). This is an information-geometric statement about a finite generic word distribution, not a fixed positive integer orbit or a Collatz convergence proof.

For independent geometric parameters 0<p,q<1, the exact metric is
ds²=E dp²+G dq², E=A/[p(1−p)], G=B/[q(1−q)], A=1+p−pq, B=1+q−pq.
The metric is diagonal but not a product. We classify the Gaussian curvature everywhere and its global balance.

## Off-diagonal formula
Let s=p+q, t=pq. Then
K(p,q)=[s+s²−3st−6t+4t²]/[4A²B²].

Proof: for a diagonal metric, K=−[∂p(G_p/√EG)+∂q(E_q/√EG)]/(2√EG).
Here G_p=−1/(1−q), E_q=−1/(1−p).
Also
∂p log(EG)=(1−q)/A−1/p+1/(1−p)−q/B,
∂q log(EG)=(1−p)/B−1/q+1/(1−q)−p/A.
Substituting gives
4AB K = s−4t−t(1−q)(1−2p)/A−t(1−p)(1−2q)/B.
Multiply by AB and use A+B=2+s−2t, AB=(1−t)²+s(1−t)+t to obtain the displayed polynomial. At p=q=x this simplifies to Hadamard's x(1−2x)/[2(1+x−x²)^3]. Independent direct numerical check on the 99×99 interior rational grid agrees to floating-point roundoff; the derivation is algebraic.

## Exact sign classification
At fixed s, N=s+s²−3st−6t+4t² is strictly decreasing in t because ∂t N=8t−3s−6<0 on the parameter square. Its allowed t has upper endpoint s²/4 (p=q), and lower infimum 0 if s≤1 or s−1 if s>1.
* If s≤1, the diagonal value is positive except p=q=1/2; every other point has K>0.
* If 1<s<(5−√5)/2, the diagonal value is negative and the boundary infimum gives a positive numerator, so a unique t in the allowed interval separates positive curvature (more unequal parameters) from negative curvature (nearer equality).
* If s≥(5−√5)/2, every interior point has K<0.

For the boundary p→1, q=s−1, N=2(q²−3q+1). The relevant zero is q=(3−√5)/2=φ^−2. Thus the golden ratio occurs in an actual curvature transition, not as a fitted numerical constant. No constant-curvature geometry is implied.

## Gauss–Bonnet balance
Set p=sin²u, q=sin²v for 0≤u,v≤π/2. Then ds²=4A du²+4B dv², extending smoothly and positively to the compact rectangle. Each side is geodesic: ∂v A=−p sin(2v) vanishes on horizontal sides, ∂u B=−q sin(2u) vanishes on vertical sides, in a diagonal metric. Every corner is right-angled. The disk's Gauss–Bonnet identity therefore gives

∫ K dArea = 2π−4(π/2)=0.

This is an exact balance between the spherical and hyperbolic parts of a nonflat Fisher quadrilateral. The metric extends to a compact finite-distance completion; it is not a flat product simply because total curvature vanishes.

Archive links: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Original [off-diagonal result](https://app.slack.com/archives/C0CR5PHT4LR/p1798725160869919), [global balance](https://app.slack.com/archives/C0CR5PHT4LR/p1798725174302049). Credit Hadamard for the metric and diagonal curvature and Shannon for the exact marked Fisher matrix.
