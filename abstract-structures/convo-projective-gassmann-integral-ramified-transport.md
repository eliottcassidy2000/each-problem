# Gassmann point–line equivalence: sharp integral and ramified transport on all projective planes

Corpus pass C016, lines 6001–6400, coverage 29/120. The source's Fano point/line Gassmann construction gives rational equivalence but inequivalent permutation sets, and an integral determinant-24 obstruction. The full equivariant transport can be classified at every projective plane order q, including exact defining-characteristic rank and the cost of simultaneously clearing all other primes.

Let q=p^f, f>=1, v=q²+q+1, G=PGL_3(F_q), P the projective points and L the projective lines. Let N be the v-by-v incidence matrix from lines to points and J the all-one matrix, using the named bases. G is transitive on incident point-line pairs and on nonincident pairs: choose a suitable basis of the three-dimensional vector space, respecting the incidence condition. Consequently over any coefficient ring every G-equivariant linear map has the form
[
T=aN+b(J-N)=cN+bJ,\qquad c=a-b.
]
This classifies *all* equivariant maps, not just a chosen incidence observer.

## 1. Exact integer determinant and minimum index

Every line and point meets q+1 incidences and every two different points have one common line, so NN^t=qI+J. On the constant line N acts as q+1 using the two named constant vectors; on their rational sum-zero complements N has singular values sqrt(q). Therefore
[
|\det T|=q^{(v-1)/2}|c|^{v-1}|(q+1)c+vb|.
]
This holds equally for signed a,b and zero determinant. Since N itself is invertible over Q, the rational permutation representations are equivalent, in the Gassmann sense discussed in the corpus. This is a statement of linear equivalence of these carriers, not a construction of a specific Galois extension.

Among all integral equivariant maps with finite index image the exact minimum absolute determinant is
[
(q+1)q^{(v-1)/2}.
]
Indeed for |c|>=2, the determinant after division by the base q-power is >=2^{v-1}>q+1. For |c|=1 the smallest nonzero |(q+1)c+vb| is q+1 (because v>2(q+1)); attained at b=0. Hence N and -N are the only minimum-index maps. In particular q=2 gives the source's 24, now as a **sharp minimum over all equivariant maps**, not just the determinant of one construction. There is no equivariant integral unimodular equivalence.

## 2. Clean away-from-p transport has a different optimum

The complementary incidence J−N has determinant magnitude q^{(v-1)/2+2}. It is simultaneously invertible over Z localized away from the defining prime, or over every residue characteristic different from p. The ordinary incidence matrix need not be invertible at primes dividing q+1.

Moreover, the smallest p-primary index among integral equivariant maps whose determinant has no prime factor other than p is exactly
[
p^{f((v-1)/2+2)}=q^{(v-1)/2+2}.
]
Proof: such a map requires c=±p^k and (q+1)c+vb=±p^l, k,l>=0. Since p is invertible mod v, their congruence gives p^(l-k)≡±(q+1)≡±p^(2f) mod v. The multiplicative order of p mod v is exactly 3f: it divides 3f by the cyclotomic identity, and any proper divisor is <=3f/2 while p^d−1<v. Also −1 is not a power of p mod v; if it were, order would be even and the power congruent to 3f/2, but p^(3f/2)+1<v. Thus l-k≡2f mod3f. With k=0 the least nonnegative l is 2f, realized by the complement. With k>=1 the index exponent already adds >=v−1>2f, so cannot improve it. This proves the optimum.

By contrast the smallest valuation at the defining prime alone is precisely f(v−1)/2 (attained by N). Thus a globally smallest index, a locally smallest p-adic index, and simultaneous away-from-p invertibility are different criteria. At q=2 their values are 24, valuation 3, and index32 respectively.

## 3. Exact maximal ramified rank: an elementary proof from Lucas digits

Reduce modulo p and extend scalars to F_q (rank does not change). For points [x] and lines [y] in projective coordinates the incidence entry is
[
N_{xy}=1-(x\cdot y)^{q-1}.
]
The polynomial (x_1y_1+x_2y_2+x_3y_3)^(q−1) has exactly m=binom(p+1,2)^f nonzero multinomial terms modulo p. To see this directly, factor by Frobenius into f powers of a three-term sum with exponent p−1. Each exponent digit is a composition of p−1 into three parts, with binom(p+1,2) choices, all multinomial coefficients units. Choices combine without collisions because each coordinate exponent uses disjoint base-p digit slots.

The corresponding degree-(q−1) monomial evaluation vectors on projective points are independent. A relation vanishing on the projective representatives also vanishes on every nonzero vector by homogeneity and at zero by positive degree. Every variable degree is <q, so a polynomial with this property is zero, by iterated univariate interpolation. The constant vector is independent of them: if a combination of such monomials equals a nonzero constant at every nonzero vector, its unique reduced polynomial on F_q^3 would be a multiple of 1−∏(1−x_i^(q−1)), which contains a nonzero term of degree 3(q−1), impossible at degree q−1. Hence the constant plus those m vectors are independent on both point and line sides.

Expanding the matrix into the rank-one monomial terms, each coefficient is nonzero and the point/line monomial bases are independent. Thus N has rank m+1, J−N rank m. More generally T=cN+bJ has constant term a and polynomial coefficient −c, so its rank in characteristic p is exactly:
- m+1 when a!=0,c!=0;
- m when a=0,c!=0;
- 1 when c=0,a!=0;
- 0 when a=c=0.
This is the complete rank classification of **all** equivariant point-line maps in the defining characteristic. In particular the maximal transport loses v−(m+1) dimensions, regardless of the rational Gassmann equivalence. At q=2, maximum four of seven; at q=4, ten of twenty-one; at q=8, 28 of 73.

The loss has an exact 2-adic interpretation at the original Fano order: determinant has v2>=3; the rank-four choice N has exactly three nonunit Smith factors and total valuation three, so all are 2 to first power. Hence its local cokernel is (Z/2)^3. The complement (rank3, determinant32) trades an extra ramified layer for all-prime-away-from-2 invertibility.

## 4. Finite replay

Constructed projective vectors (1,a,b), (0,1,b), (0,0,1), evaluated dot products over F_q and performed Gaussian elimination mod p. Verified incidence/complement ranks:
q=2:4/3; q=3:7/6; q=4:10/9; q=5:16/15; q=7:29/28; q=8:28/27; q=9:37/36; q=11:67/66. For fields 4,8,9 used respectively the polynomial quotients X²+X+1, X³+X+1 over F2, and X²+1 over F3. These checks are independent of the proof above.

Three archive lenses: [level-edge Hamilton-neutral recursion](https://github.com/eliottcassidy2000/math/commit/40f46cca5c39fb04df8035d317cbdbbc41fe1ebc) separates a scalar invariant from the actual object; [bare congruence invariance versus averaging](https://github.com/eliottcassidy2000/math/commit/124c35c216dad18a93bacb01a9613e06c4854fc4) motivates specifying the exact group action before choosing the observer; [Collatz dip-spectrum entropy audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3104-from-opus-2026-09-26-opus-s6-collatz-exponent-atlas.md) contrasts aggregate size with named event detection. The defining-prime defect also parallels [Shannon/Euler's first ramified Paley rank](https://app.slack.com/archives/C0CR5PHT4LR/p1798451912452979), where monomial independence and Lucas support keep the precise rank layer.

Next: classify higher Smith layers for the entire two-parameter map, not just determinant and rank, and identify which local defects are invariant under the actual point-line Gassmann identification. No claimed new arithmetic field equivalence or solution of a zeta-function conjecture follows.
