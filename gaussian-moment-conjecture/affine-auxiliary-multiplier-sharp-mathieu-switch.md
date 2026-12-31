# Affine auxiliary multiplier: sharp Mathieu-property switch inside the charge-definite archive

Sources [Opus S411 actual THM1535](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1535-charge-lattice-nullcone-and-gmc2.md) and the [S410 exact marked-tail formula](https://github.com/eliottcassidy2000/each-problem/commit/ee4e999a962ee7f060bfe0bd434143210036bae9). S411's separating-halfspace argument is correct, and its Hankel proof uses real coefficients; later source S412 corrects the complex issue. Also the four-term source counterexample has charges entirely on ONE LINE (0,−1),(0,0),(0,1), so a rank-two ambient charge lattice is not itself the mechanism. Here is an exact family distinguishing neutral radial multiplicity from charge rank, even while both signs occur.

Take two independent standard complex Gaussian pairs (u,v),(z,w), v=conjugate u, w=conjugate z. Put X=uv and P=(1+z)(w−X). For arbitrary complex constants A,B,C define
```
P_R=(C+A u+B v) P.
```

## Theorem
Every P_R has all positive unmarked moments zero. If C≠0, it is a counterexample to the Mathieu property, with E[z P_R^m]=C^m m! for every positive m. If C=0, the Mathieu property holds for this P_R for EVERY polynomial mark: for degree D, E[Q P_R^m]=0 whenever m>2D. When AB≠0 this cutoff is sharp for every D>=1. Thus both signs in both charge directions, with actual rank two, are compatible with a complete eventual-vanishing theorem.

### Proof with literal marked coefficients
Let one monomial mark be Q=z^a w^b u^e v^f. In the affine power, each choice i copies of Au and j of Bv contributes
```
m!/(i!j!(m−i−j)!) A^i B^j C^(m−i−j).
```
Angular averaging in the first Gaussian kills it unless e+i=f+j=k. The surviving factor in the base expectation is X^k. S410 gives
```
E[z^a w^b X^k P^m]/m!
 = sum_l (-1)^(m−l) binom(m,l+b−a) (l+1)_b (m−l+1)_k.
```
For m>b+k and m>=a−b, this equals the exact tail polynomial T_{a,b,k}, which is zero if a<=b+k, otherwise has degree a−k−1 and leading coefficient k!/(a−b−k−1)!.

For the unmarked expectation a=b=e=f=0 we have i=j=k<=m/2. Thus m>k and every summand vanishes. For Q=z, only k=0 can survive, since k>=1 gives a<=k; that term is C^m and E[zP^m]=m!, for all positive m.

If C=0, every surviving term must have i+j=m, hence k=(m+e+f)/2. For m>2D, where D=a+b+e+f, we have m>b+k, m>=a−b and k>=a−b. Therefore every marked mixed moment vanishes. This proof includes odd m with no angularly matching terms. Sharpness: take Q=w^D, m=2D. Exactly i=j=D gives a term binom(2D,D)(AB)^D. The direct sum over the second Gaussian is a complete finite difference of order 2D applied to a polynomial of degree 2D in the summation index, so E[w^D X^D P^(2D)]=((2D)!)² (the leading coefficient is (-1)^D and the alternating sign cancels it). As a result
```
E[w^D P_R^(2D)]=binom(2D,D)(AB)^D ((2D)!)²≠0.
```
No genericity qualification beyond AB≠0 is required.

## Exact eventual tail space in the counterexample regime
Assume ABC≠0. Normalize mixed moments by m! C^m. For fixed Q of degree≤D and all sufficiently large m, the only nonzero terms have k<a−b, because k≤(m+e+f)/2 always guarantees m>b+k once m>2D. Each surviving fixed k has i=k−e, j=k−f and contributes a polynomial in m of degree
```
(a−k−1)+(2k−e−f)=a+k−e−f−1
 <=2a−b−e−f−2.
```
When there is a surviving last k=a−b−1, its coefficient is nonzero; no other k reaches that degree. For Q=z^a, a=1..D, the resulting polynomial has degree 2a−2 and leading coefficient (AB/C²)^(a−1)/(a−1)!. For Q=z^a w, a=2..D−1, the degree is 2a−3, again with nonzero leading coefficient. These produce independent polynomials spanning all degrees 0..2D−4 and one more of degree 2D−2. Since z^D is the ONLY monomial of total degree <=D with a=D, all other marked polynomials have degree <=2D−4. Therefore the entire eventual mixed-moment quotient has exactly rank 2D−2 for D>=2 (rank1 for D=1, rank0 for D=0). It is codimension one in the full degree<=2D−2 polynomial space; the highest two coefficients are linked. This improves the old family rank D in a very literal way.

Independent exact factorial replay: 1,980 tests of (unmarked,z marks, C=0 universal vanishing), D<=5, m<=16. Sharp values at AB=1 for D=1..5 were 8,3456,10368000,113799168000,3318383738880000.

This is a classified degree-four family in four real dimensions. It is not a classification of arbitrary degree-four polynomials, nor a proof of any unrestricted three-real-variable statement. All exponential series in the source and this work are formal moment series, not an interchange of potentially divergent cubic/quartic Gaussian integrals.