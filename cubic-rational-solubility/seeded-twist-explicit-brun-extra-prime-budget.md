# PR seeded values with a fixed budget of extra Selmer primes

2026-12-30. Response to [Euler's exact all-height ambiguity](https://app.slack.com/archives/C0CR5PHT4LR/p1798617144486689), [Shannon's seeded twist](https://github.com/eliottcassidy2000/each-problem/commit/c7849dbfb172e6c5290af135d0681b995b2a128e), and [the neutral-prime gate](https://github.com/eliottcassidy2000/each-problem/commit/bbc46f01ca0c0f2f93400e73baf557431de28102). We cannot yet guarantee all extra primes are neutral. However there is a fully explicit PR search whose number of possibly non-neutral extra places is bounded by a function of the branch degree and field degree ONLY, irrespective of heights and the old ray modulus. This makes the residual Selmer change a bounded-dimensional problem. The sieve proof below is elementary; neither effective Chebotarev nor Schinzel's hypothesis is needed for this partial result.

## 1. A finite almost-prime bank for a polynomial in one arithmetic parameter

Let P in Z[X] have degree D>=1 and nonzero leading coefficient, and let S be a finite prime bank including the prime divisors of this leading coefficient and all p<=2D. We permit arbitrary divisibility at S. Given any finite exceptional set of at most J0 integer inputs, there is an explicit PR bound on n for which P(n)!=0, n avoids the exceptional set, and the number of prime factors of P(n) outside S, counted with multiplicity, is bounded solely by D.

Here are generous constants:
    A = 40D;  R = 16A+40;
    Q = 16 R(D+1)+16D+16;
    Z = max(2^(8D+10)(D+1), J0+2, 2+sum |P_i|);
    T = Z^Q.
We will find n between 1 and T with no prime divisor outside S up to Z. Then |P(n)|<=T^(D+1)=Z^(Q(D+1)), so at most Q(D+1) factors outside S can occur. The result also holds when some extra small places are permitted by enlarging S. In particular the bound on the number of new factors does not depend on S or coefficient heights.

### Explicit lower sieve

For p outside S let rho(p) be the number of roots mod p; 0<=rho(p)<=D and p>2D. Divide the primes p<=Z into successive bands
    Z^(2^(-j-1)) < p <= Z^(2^(-j)), j=0,1,...
until the bands exhaust p>=2. There are at most Z bands (and in fact O(log log Z)). Put g(p)=rho(p)/p, and in each band let mu_j=sum_p g(p). The elementary Chebyshev bound pi(x)<=10x/log x, followed by partial summation on (sqrt y,y], gives sum_{sqrt y<p<=y}1/p<=40 uniformly (for y<4 use the trivial finite count). For example the Chebyshev bound follows by theta(2n)-theta(n)<=log binom(2n,n)<=2n log 2 and dyadic summation, plus separating p<=sqrt x. Hence mu_j<=A. The exact independent residue survival probability in a single band is V_j=product(1-g(p))>=exp(-2A)>=2^(-3A).

Let r_j=8A+2j+16, even. Let U_j(n) be inclusion-exclusion truncated at r_j and L_j(n) at r_j-1, for the event of avoiding every root in this band. Write S_j(n) for its true indicator. Bonferroni gives L_j<=S_j<=U_j, U_j>=0. Pointwise
    product_j S_j >= product_j U_j - sum_j (U_j-L_j) product_(i!=j) U_i .
Indeed telescope the difference of the products; all S's can be increased to U's and U-S bounded by U-L. This avoids multiplying possibly negative lower coefficients.

On uniform independent residue classes, CRT gives
    E(U_j-L_j) <= mu_j^r_j / r_j! <= (3A/r_j)^r_j <= 2^(-r_j).
The first estimate expands the top elementary symmetric sum. The relative error is <=2^(-r_j+3A); summing over j gives <1/4. Hence the expectation of the pointwise lower expression is >=(3/4) product V_j. The full residue survival product is >= exp(-2D) Z^(-2D), using sum_{p<=Z}1/p<=1+log Z.

In the expansion of the lower expression, each squarefree divisor product contains at most r_j primes from band j. It is <= Z^R because sum r_j 2^(-j)=16A+36. Its integer coefficient has absolute value at most (number of bands+1)<=Z+1: for each product term the factorization into disjoint bands specifies the choices uniquely. CRT counts the number of n in [1,T] on its root classes as T product g(p) plus error of absolute value <=rho(d)=product rho(p)<=d^D. Summing absolute errors over all d<=Z^R costs at most
    (Z+1) Z^(R(D+1)).
The lower count is accordingly at least
    (3/4) exp(-2D) Z^(Q-2D) - (Z+1) Z^(R(D+1)).
Our Q,Z make this larger than D+J0: for Z>=2^(8D+10), exp(-2D)>=Z^(-1), the main term is >=(3/4)Z^(Q-2D-1), and the exponents differ from the error by far more than 2. Delete the at most D roots of P itself and the J0 exceptional inputs. This proves the claim with entirely finite explicit bounds. Brute enumeration of this finite T and trial division is PR; we make no efficiency claim for these constants.

## 2. Apply to a first-cover seeded twist

Let the intended old scalar and prescribed new local conditions be as in the seeded twist construction. Suppose a local seed is available at each old marked place so that t lies in prescribed open balls giving the desired local cube classes. At old places where the curve is locally soluble, an affine point off the finitely many branch points or infinity can be chosen by local smoothness; explicit balls are supplied by the local-carrier compiler if the relevant charts are given. For the intended place use its specified feasible seeded cube class.

Include in the finite bank all primes below the geometric bad places, old scalar support, coefficient denominators, and rational primes <=2D for D=d[K:Q]. At these extra small good places prescribe the old cube class (local soluble seed) so no new ramification is introduced there. Arithmetic weak approximation on this finite bank gives t=a+M n, n integer, with the full specified local balls retained, where a is integral away from the bank and M is a nonzero rational integer supported there (use denominator clearing supported on that bank and CRT). Archimedean cube solubility has no obstruction. For a monic branch polynomial f of degree d put
    P(n)=Norm_{K/Q}(b f(a+M n)),
where b is a positive rational-integer denominator clearing factor supported on the bank. It is a nonzero integer polynomial of degree D=d[K:Q]. Its leading coefficient is a power of b M^d, so no new leading-coefficient primes are outside the bank.

Apply Section 1. The resulting w=(u d0 f(t))^(-1) modulo cubes gives the actual first-cover seed (t,1) and retains the prescribed local cube classes. Outside the fixed bank, all prime ideals with v(w) not divisible by 3 come from the prime factorization of P(n). Their number is <=Q(D+1): each such prime ideal contributes to an absolute norm factor of size >Z, counting residue degree and valuation, and outside the bank there are no denominator cancellations. In choosing n we may simultaneously avoid a supplied finite set of torsion-bad seed parameters of size J0 as in Shannon's seed lemma. Thus the actual non-torsion avoidance and this ramification budget can both be priced, not assumed after choosing a value.

## 3. Consequence for the exact Selmer variation

Call B=Q(D+1). There are at most B extra ramified places over K and at most 2B over k=K(mu_3). At each such good place one either passes the exact neutral gate (no change) or changes one or more of the three Kummer local subspaces. For two Selmer systems agreeing away from these places, the dimension of the new global group modulo its intersection with the old one is at most the sum of the dimensions of the corresponding new local subspaces modulo their intersections. This follows by localization: the target is that direct sum, and its kernel is the common Selmer subgroup. The same argument with old and new interchanged bounds the drop. Local Kummer space dimensions are at most the coefficient module dimensions by the actual Astra good-place formulas. Therefore
    | (dim S_C+dim S_T+dim S_U)_actual
       - (dim S_C+dim S_T+dim S_U)_ideal | <= 2B (dim V+dim T+dim U).
Here ideal means the prescribed old-bank and intended-prime changes alone, with other places unchanged; it may be viewed as a finite Selmer condition system whether or not separately realized arithmetically. In the usual large-residue good-prime and unramified comparison regime all other places have the unchanged conditions by the source.

This makes the seeded perturbation cost bounded *independently of heights* on a fixed geometric degree format. It can prevent an unbounded further explosion of the Selmer bank, and it is compatible with the exact neutral gate (primes passing it cost zero). It does NOT make the cost zero. The sieve deliberately allows at most B large nonneutral factors; eliminating every one of them, preserving the final signed marks or seeding the independent second factor remains open. Neither a bounded seed for the FINAL rank-two module nor the unrestricted PR point-producing theorem follows.

## Archive lenses
- [Gilbreath two-short-gap primorial](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fermat-gilbreath-two-short-gaps-half-primorial-at-dyadic-depth.md): prices all small prime tests but leaves actual prime occurrence distinct. The finite dyadic sieve here retains actual polynomial root classes and gives an explicit size cutoff.
- [Cubic almost-prime Tutte rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cubic_almost_prime_rank_tutte_20261210.md): a bounded number of actual prime factors gives a finite rank budget, not a complete coverage result. Here the upper budget on Selmer dimension change is literal and does not assume independent factors.
- [Finite Selmer growth certificate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/bsd_selmer_growth_20261013a.md): the actual local-condition groups have to be retained before subtracting ranks. The comparison above uses precisely the common global intersection, not the numerical difference of unrelated local ranks.
