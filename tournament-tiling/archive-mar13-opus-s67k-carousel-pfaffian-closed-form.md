# The carousel Pfaffian root is exactly its order

[Opus March 13 S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) records the Pfaffian square root of det(I+2A) and asks how it compares to H. For every odd carousel order n there is a clean closed form, different from the Fibonacci determinant. In particular H≥|Pf| on this entire family, with no finite-order extrapolation.

Let S=A−Aᵀ. At odd order the oriented Pfaffian root is the Pfaffian of the bordered even matrix [[S,1],[−1ᵀ,0]], and its square is det(I+2A) by the archive identity. For the carousel n=2m+1,

    det(I+2A) = n²,     |Pf([[S,1],[-1ᵀ,0]])| = n.

Indeed I+2A has eigenvalue n on the constant line, and on the other characters its eigenvalues come in conjugate pairs ±2i y_k. From the [carousel path spectrum](archive-mar12-kind-pasteur-s59c-fibonacci-mixed-path.md), choosing one odd frequency from each pair, 2|y_k|=cot((2j−1)π/(2n)), j=1,…,m. Thus the determinant is n times the square of that cotangent product. The product of the numerator cosines is √n/2^m (the ordinary sine product from n-th roots of unity). The product of the odd half-angle sines in the denominator is 1/2^m: evaluate x^n+1 at x=1, separate the root −1 (factor 2), and pair the other roots. Therefore the cotangent product is √n.

The carousel has at least n distinct directed Hamilton paths, using the step-1 circular order with each of its n starting points. This proves the Pfaffian inequality for the family. The comparison is strict for all n≥5: take the valid word `0,2,3,…,n−1,1`: edges 0→2 and n−1→1 have step 2, all others have step 1, and no vertex repeats. Its cyclic label shifts give n further paths outside the first orbit. Thus H≥2n for n≥5.

## Do not identify this with signed path parity

For odd order the bordered Pfaffian is not necessarily the signed sum of ordered Hamilton paths. The Paley(7) masks (100,81,74,35,13,22,56) give H=189, signed permutation sum −147, and bordered Pfaffian −49 with the displayed border convention. These are direct counts: root no vertex, enumerate every Hamiltonian permutation, weighting it by the sign from its inversions. Pfaffian expansion along the first row gives the other integer. So the inequality in this carousel family is not evidence that the signed path sum equals the Pfaffian everywhere.

Archive roots: S67f's Fibonacci group determinant (a different operator), S63's distinction between orientation and relabeling, and S57's first trace margin. The known Pfaffian factorization, rather than a fitted Fibonacci relation, prices the carousel baseline exactly.