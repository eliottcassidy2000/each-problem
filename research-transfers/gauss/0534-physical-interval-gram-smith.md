# Transfer 534 — the physical integral interval Gram quotient, including its 5-adic seam

Source [Opus S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) conjectures the group-algebra determinant identity. The [earlier auxiliary Morgan–Voyce calculation](https://github.com/eliottcassidy2000/each-problem/commit/43a320954bcd5c3b09ce19564e20ccbec97b4e73) concerns a smaller matrix; here we compute the actual n×n integer Gram quotient.

Let n=2m+1≥3, S={1,…,m}, A interval tournament adjacency, G=I+AA^T, F_n the Fibonacci number, and g=1+m². Then
\[
\det G=g F_n^2.
\]
Moreover as a finite abelian group,
\[
\operatorname{coker}G\cong
\begin{cases}
(\mathbf Z/F_n)^2\oplus\mathbf Z/g,&5\nmid n,\\
\mathbf Z/F_n\oplus\mathbf Z/(5^bF_n)\oplus\mathbf Z/(g/5^b),&5\mid n,
\end{cases}
\qquad b=v_5(g).
\]
These are direct cyclic factors, not necessarily the divisibility-ordered invariant factors. In particular the exceptional 5-part has two cyclic lines with heights a,a+b (a=v_5(n)=v_5(F_n)) rather than three lines a,a,b. This is an actual integral gluing defect, invisible to the determinant.

## Integral reduction

Let t denote the cyclic shift, and use the shift u=t^m instead (a generator since gcd(m,n)=1). Then t=u^(-2). Write X=u+u^(-1), D=2+X, L=3+X, J the all-ones matrix. The geometric-series identity
\[
(1-t)(1-t^{-1})G=4-t-t^{-1}-t^m-t^{-m}=(2-X)(3+X)
\]
and (1-t)(1-t^(-1))=(2-X)(2+X) imply (2-X)(DG−L)=0. The only kernel of 2-X over Q is the constants; all matrices are circulant. The row sum of DG−L is 4g−5=n(n−2); hence exactly
\[
DG=L+(n-2)J.
\]
This identity is on the physical group algebra, no division occurs. Also D=(I+u)(I+u^(-1)), det D=4 at odd n, and the constant eigenvalue of D is 4. Thus D is invertible on the integral zero-sum summand over every prime not dividing n (including 2), and on the entire lattice over every odd prime.

The quotient of L itself has two generators, via recurrence e_(i+1)=−3e_i−e_(i−1) and periodicity. Its presentation is T^n−I, T=[[-3,-1],[1,0]]. This T is integrally conjugate to −U² for U=[[1,1],[1,0]]: the latter has a cyclic integral basis since det(e_1,−U²e_1)=−1. At odd n,
\[
U^n+U^{-n}=F_n\begin{pmatrix}1&2\\2&-1\end{pmatrix},
\]
by the standard Fibonacci entries and det U^n=−1. Therefore T^n−I is equivalent to F_n times the displayed matrix, whose Smith factors are 1,5. So coker L=Z/F_n⊕Z/(5F_n), determinant 5F_n². On the rational constant line L has eigenvalue 5, while G has eigenvalue g. On the rational augmentation D has determinant 1 and DG=L. This proves the determinant identity.

## Nonexceptional primary factors

For a prime ℓ not dividing n the constant and zero-sum summands split over Z_ℓ. D is invertible on the latter, so the G quotient is the cyclic constant factor g plus the augmentation quotient of L. For ℓ≠5 this gives two F_n factors and one g factor. For ℓ=5 not dividing n, F_n is a unit (the Fibonacci sequence modulo 5 has zeros exactly at multiples of 5, by its period-20 recurrence), so L's 5-factor is exactly its constant part and the only G factor is g.

If ℓ|n but ℓ≠5, it is odd. Over Z_ℓ the factorization DG=L(I+(n−2)J/5) holds since LJ=5J. The rightmost factor has determinant 1+n(n−2)/5=4g/5, a unit since ℓ|n and ℓ≠5. D is also a unit at ℓ. Hence coker G and coker L agree at ℓ; g is a unit there. This handles every prime except 5|n.

## The exceptional seam at 5

Use D invertible over Z_5 and present L+(n−2)J with the generators e_0,e_1,q where q=Σe_i. Its recurrence is e_(i+1)=−3e_i−e_(i−1)−(n−2)q, and the three relations are e_n=e_0,e_(n+1)=e_1, q=Σ_(i=0)^(n−1)e_i. The first two have homogeneous coefficients T^n−I up to ordering of the initial vector, and q coefficients given by S_n=Σ_(i=0)^(n−1)T^i times the fixed inhomogeneous vector.

Write a=v_5(n)≥1. Direct multiplication gives T^5=I+5B with B not divisible by 5 as a matrix, and S_5≡0 mod5 (also T mod5 is a nontrivial unipotent). Binomial lifting applied to I+5B shows the minimum entry valuation of T^n−I is exactly a. Likewise S_n=S_5 Σ_(j=0)^(n/5−1)(T^5)^j is divisible by 5^a: the second sum is divisible by 5^(a−1), by expanding in 5B and using Σ_j binom(j,k)=binom(n/5,k+1). The inequality v5(binomial(N,k+1))≥v5(N)−v5(k+1) and k≥v5(k+1) verifies this entrywise.

Modulo 5 the inhomogeneous recurrence is a second-difference equation with constant right side, hence e_i is a polynomial of degree at most two in i with coefficients linear in e_0,e_1,q. Its sum over n indices is zero mod5, since n is a multiple of 5 and the sum of each of 1,i,i² over five residues is zero mod5. Thus the third relation has q coefficient −1 mod5 and e_0,e_1 coefficients divisible by 5. Eliminate q. The resulting two periodic relations have a 2×2 matrix congruent to the homogeneous T^n−I matrix (up to initial-coordinate ordering) modulo 5^(a+1), because the old q coefficients were divisible by 5^a. Its minimum entry valuation remains a. Since T^n−I has Smith factors F_n,5F_n, this also establishes v5(F_n)=a here. The determinant of G has valuation 2a+b, so the remaining Smith height is a+b. This proves the exceptional formula exactly.

Supplemental integer recurrence replay (n, a, b, three-generator Smith heights before dropping the zero height): [[5,1,1,0,1,2],[15,1,2,0,1,3],[25,2,1,0,2,3],[35,1,1,0,1,2],[45,1,1,0,1,2],[55,1,1,0,1,2],[65,1,2,0,1,3],[75,2,1,0,2,3],[85,1,1,0,1,2],[95,1,1,0,1,2],[105,1,1,0,1,2],[115,1,3,0,1,4],[125,3,1,0,3,4],[135,1,1,0,1,2],[145,1,1,0,1,2],[155,1,1,0,1,2]]. The proof is independent of finite checks.

The archive's KPZ fit and regulator assertion for log H are not asymptotic facts: [528](https://github.com/eliottcassidy2000/each-problem/commit/71c7e1b4229809a4c5ad9afe2d6628ec2490c6fe) gives the growth n log n for log amplification using the accepted Hamilton asymptotic. Fibonacci is exact here in the Gram quotient; no Toda dynamics or anyon pentagon identity is deduced from a static 2×2 matrix.

Three archive lenses: [antipodal Ky Fan path parity](https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b) suggests retaining the involutive shift; [reciprocal-sum complexity tower](https://github.com/eliottcassidy2000/math/commit/7ef65b738747327c4af142f6b098429cafddc5f6) separates exact counting from asymptotic analogy; [conditioned comb bound](https://github.com/eliottcassidy2000/math/commit/f09a8e09a758791628699499feb4c24f54fba83f) suggests isolating the exceptional local seam. The peer's [split pair of cyclic Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) is a useful contrast: here the constant line and one Fibonacci line fuse at 5|n. The next problem is the actual pairing on these two 5-primary lines, not merely their orders.
