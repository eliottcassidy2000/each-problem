# The extra orientation bit has an exact integral Smith spectrum at every quartic prime

Archive record 5902. [Source prime clocks 19 and37](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_clock_orientation_19_37_20261208/README.md) proves the minimal dyadic register and the p37 second moment 37I−J−6Q. Extend this to ALL p≡5 mod8 and read the integral torsion rather than just the real singular values. This complements [three physical prime clocks](../chan-pak/hadamard-archive-5896-three-prime-physical-clock.md), which addressed the distinct CRT selector problem.

Let p≡5 mod8, k=(p−1)/4 (odd), choose primitive generator g of F_p*, quartic character χ(g)=i, quadratic character η=χ². Orient the additive Cayley tournament positively on the quartic residues with exponent 0 or1 mod4. Let S be the skew sign matrix (diagonal zero), f(x)=S(0,x). Let Jχ=Σ_x χ(x)χ(1−x)=A+iB (characters zero at zero). Then A²+B²=p and A odd, B≡2 mod4. The full integral Smith normal form is
```
1 (2k copies), |A| (k+1 copies), p|A| (k−1 copies), 0 (one).
```
Repeated equal factors may of course be combined. Equivalently the cokernel is Z plus (Z/|A|)^(2k) plus (Z/p)^(k−1). The absolute Pfaffian of every (p−1)×(p−1) principal minor is p^((p−5)/8)|A|^((p−1)/4). Thus the integral comparison is controlled by the OTHER leg A of p=A²+B², not just the quartic spectral shear B.

## 1. All-prime real moment
For a nonzero displacement x, f(x)=aχ(x)+āχbar(x), a=(1−i)/2. Since χ(−1)=−1 the additive Gauss sums satisfy τ(χbar)=−overline{τ(χ)}. With the usual additive Fourier transform, at nonzero frequency u the value is
```
z−zbar, z=a·χbar(u)·τ(χ).
```
The elementary Gauss and Jacobi relations are |τ(χ)|²=p, τ(χ)²=τ(η)Jχ=√p Jχ (p≡1 mod4); these follow by expanding the two sums and collecting by the nonzero sum of their arguments, and the real quadratic Gauss sum evaluation. Hence |Jχ|²=p and
```
|hat f(u)|²=p−B√p η(u).
SSᵀ=pI−J−B Q_eta.
```
The two centered eigenvalues p±B√p have multiplicity (p−1)/2=2k each, are both positive, and the constant row has eigenvalue0. The common out-neighbor parameter for displacement x≠0 is λ(x)=(p−3−Bη(x))/4 by the sign inner product relation. Its integrality forces B≡2 mod4, hence A odd. Directed triangles per arc are (p+1+Bη(x))/4. The p37 shear is precisely B=6, A=−1 in this chart. The least eigenvalue is A²√p/(√p+|B|)≥A²/2. No assumption of p=a²+1 infinitely often is involved.

The determinant of S on the centered space has absolute value (p A²)^k, being the square root of the corresponding SSᵀ determinant. Both right and left integral null directions are the all-ones vector. Thus every maximal cofactor has absolute value (p A²)^k/p=p^(k−1)A^(2k), by the adjugate identity (or the coefficient of x in the characteristic polynomial). That is the product of all nonzero Smith factors; skew symmetry makes a principal cofactor a Pfaffian square, yielding the stated Pfaffian. In particular no 2-primary torsion is possible.

## 2. The integral p-primary branch
Modulo p the additive group algebra is F_p[T]/((T−1)^p). S acts by the circulant polynomial F(T)=Σ_{x=1}^{p−1} f(x)T^x (up to involutive row indexing, which does not change Smith). Evaluate the quartic character in F_p by sending i to a square root of −1 chosen consistently with g; then f(x)=c x^k+d x^(3k) with c,d nonzero in F_p. The first nonzero power moment Σ_x f(x)x^j is at j=k, since x^(3k+j) first reaches exponent p−1 there and the other exponent does not. Triangular conversion to falling-factorial moments (j! invertible for j<p) proves F(T) has root multiplicity exactly k at T=1. Therefore rank mod p is p−k, nullity k, one of which is the actual rational null direction. Exactly k−1 nonzero Smith factors are divisible by p. Their combined p-valuation is k−1 from the cofactor (p∤A), so each is exactly p-primary length1.

## 3. Every other prime, including the hidden companion leg
Every odd prime ℓ≠p dividing the cofactor divides A. Work over an unramified finite extension of Z_ℓ containing all p-th roots of unity and √p; separable reduction (p,2 are units) guarantees such an extension. The discrete Fourier matrix is invertible integrally there because p is a unit, so diagonalizes S. Its centered eigenvalues squared, up to sign, are p±B√p. Their product pA² has valuation 2v_ℓ(A); their sum 2p is a unit, so exactly one is a unit and the other has valuation 2v_ℓ(A). Consequently exactly 2k diagonal eigenvalues of S have valuation v_ℓ(A), and the other 2k are units; one separate zero is the constant direction. Étale base extension preserves Smith valuations. Combine across ℓ and the p branch, with factors ordered by divisibility: 2k ones, k+1 copies |A|, k−1 copies p|A|, and zero. This proves the all-prime Smith formula without a numerical determinant search.

## 4. Exact independent replay
Compute χ from a primitive generator and sum its Jacobi values as pairs of integers. Check every row inner product against −1−Bη(x), and find the first nonzero moment mod p. Every prime p≡5 mod8 through181 passes:
(p,A,B)=(5,−1,−2),(13,3,−2),(29,−5,−2),(37,−1,6),(53,7,−2),(61,−5,6),(101,−1,−10),(109,3,−10),(149,7,−10),(157,11,6),(173,−13,−2),(181,−9,−10).
The first nonzero moment is k at each. At p13, Smith has six ones, four 3s, two 39s and zero, Pfaffian 351. At p37, A=−1, Smith has 28 ones, eight 37s and zero. Thus a mere real second moment misses the exact non-p torsion at many quartic primes, but at the special 37 chart no such torsion remains.

## Structural joins
The [Berggren Cassini two sheets](../moore-degree-57/hadamard-archive-5892-berggren-fibonacci-scalar-fibers.md) retain a companion signed norm coordinate; [prime mesh projection](../moore-degree-57/hadamard-archive-5893-prime-mesh-projection-fundamental-group.md) has a quartic face allocation distinct from graph coverage; [Klein packet incidence](../moore-degree-57/hadamard-archive-5895-klein-packet-levi-girth.md) tests orthogonality before quotienting. Peer S228 factorial Smith horizon and S169 odd-prime receiver likewise show why a rational rank read is not the integral lattice. The exact Gaussian norm A²+B²=p controls this tournament's torsion. This is not an unrestricted Hamilton-path count formula or proof of a Fermat/prime cutoff.
