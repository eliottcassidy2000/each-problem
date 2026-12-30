# S284 / archive transfer 654 — exact random switch-packet sector energy

Source: [S250](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S250.md), chronological index 5301, Nov 10 2026, frozen named-session lap. Read the [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/SYNTHESIS.md) and boundary recurrence. The inherited support theorem is not a new result. This extension is a proved finite-ensemble covariance law, not a fixed tournament variance or Chan–Pak proof.

Let T be a uniform labelled n-vertex tournament, with independent edge signs, and F_T(s)=2^(n-1)H(T^s)/n! the relative Hamilton-path count of its cut switch. The Fourier characters on the folded switch cube are indexed by even endpoint sets S. For 1<=j<=floor(n/3), write V_j=E_T sum_{|S|=2j} |hat F_T(S)|^2. Then exactly
```
V_j = (2^j/j!) sum_{r=j}^{floor((n-j)/2)}
      binom(r-1,j-1) (n)_{2r+j} / (n)_{2r}^2,
```
where (n)_k is the falling factorial. V_0=1; other sectors vanish. In particular for fixed j, V_j~2^j/(j! n^j), and uniformly in every allowed j,
V_j <= (6/5)(6/n)^j/j!.
For any two fixed switch states s,t with Hamming separation d (either choice of global representatives), their covariance under random T is exactly
```
Cov(F_T(s),F_T(t)) = sum_{j>=1} V_j K_{2j}(d)/binom(n,2j),
K_k(d) = sum_i (-1)^i binom(d,i) binom(n-d,k-i).
```
Thus uniformly in d the covariance is
```
(2/n) * ((n-2d)^2-n)/(n*(n-1)) + O(n^-2).
```
One star switch has mean-square relative H displacement 8/n times sum_j j V_j = 16/n^2+O(n^-3). A typical balanced cut nearly decorrelates the leading fluctuation, whereas one star changes it on the smaller 1/n scale. This is a random-board statement, not pointwise decorrelation.

## Proof

Expand the Hamilton path indicator product for every permutation. Components of selected edges with odd length cancel by reversing that component, as in the source. A forest of j even nonempty paths and total 2r edges contributes its signed edge monomial with magnitude 2^j/(n)_{2r}, and switching multiplies it by the character of its 2j endpoints. For given r,j, distribute the r positive half-lengths among j ordered paths (binom(r-1,j-1) choices), choose the ordered distinct 2r+j vertices, independently reverse each path and forget component order. This gives (n)_{2r+j} binom(r-1,j-1)/(2^j j!) forests. Distinct forests are distinct edge monomials. Independence of the edge signs separates them in expectation even when their switch endpoints coincide. Squaring each amplitude and summing proves V_j.

By vertex exchangeability each named endpoint set of a given size receives equal expected energy, V_j/binom(n,2j). More strongly distinct endpoint coefficients are orthogonal, since their edge monomials are disjoint. Constant coefficient is 1 for every board. The covariance therefore follows by the elementary Krawtchouk character sum; K_{2j}(d)=K_{2j}(n-d). In particular K_2(d)=((n-2d)^2-n)/2.

For the uniform tail, the ratio of successive summands in r is
```
[r/(r-j+1)] [(n-2r-j)(n-2r-j-1)] / [(n-2r)^2(n-2r-1)^2].
```
Whenever the next summand exists, n-2r>=j+2 and r/(r-j+1)<=j, so this ratio is <=j/((j+1)(j+2))<=1/6. For fixed j the first ratio is O(n^-2). The leading summand ratio (n)_{3j}/(n)_{2j}^2=(n-2j)_j/(n)_{2j} is at most (3/n)^j: the denominator is at least (n-2j+1)^(2j) and the numerator at most (n-2j)^j, with n-2j>=n/3. Geometric summation proves the bound and the fixed-j limit. Thus sum_{j>=2} j V_j=O(n^-2) and V_1=2/n+O(n^-2). The absolute normalized Krawtchouk ratio is at most one, so the covariance error is uniform. For a named star, the fraction of size-2j endpoint sets containing its root is 2j/n, and their characters change by a factor -1, giving the exact displacement identity.

## Finite verification

Independent integer subset-DP H count for each of the 2^binom(n,2) labelled tournaments at n=2..5, then exact Hadamard transform of all 2^(n-1) switch states, checked 16,932 coefficients. For each degree, sum its squared transforms over the boards and divide by number of boards and (n!)^2. Numerators prior to division by (n!)^2 are
```
n=2  4
n=3  36,12
n=4  576,192
n=5  14400,4560
```
All agree with the forest formula. For n=5 the only nonconstant sector energy is 19/60. The source Clebsch recurrence does not determine which of its actual packets has this energy; this is the ensemble average. For n=6 the formula first admits j=2.

Archive context: [Walsh–OCF factorization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-076-walsh-ocf-factorization.md) supplies the coefficient amplitudes; [edge-degree cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-259-walsh-degree-formula.md) is the grading before boundary projection; [cut/ordering resolution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-cut-side-is-classical-clebsch-and-the-permutohedron.md) identifies the folded cube versus permutation carrier. The [peer affine-reflection orbit count](https://github.com/eliottcassidy2000/each-problem/commit/a9544297f2b469330cb7544a4ab77262735135c0) retains fixed states rather than random board energy: combining them requires twisted stabilizer conditioning, not replacing fixed-point data by the isotropic ensemble covariance. Next test: conditional covariance at a fixed switching-class stabilizer, where edge signs are no longer independent.
