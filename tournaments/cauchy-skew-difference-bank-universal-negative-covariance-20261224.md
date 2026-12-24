# All distinct skew-difference reads have exactly the same negative covariance

Extends the [missing-difference criterion](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b), [single-direction histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), and peer [d,2d two-state transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60).

Let G be any finite odd abelian group of size n>=5. Uniformly select a skew set S (one member of each nonzero antipodal pair). For nonzero d define A_d=|S intersect(S+d)|=A_-d. Then for any two distinct antipodal directions d,e,
 
 E A_d=(n-3)/4,  Var(A_d)=(n-3)/8,
 Cov(A_d,A_e)=-1/4.
 
This covariance identity does NOT require equal orders or common translation cycles. It is an exact negative dependence at the level of pair covariance, not full negative association.

## Proof
Let f(x) be +1 on S, -1 on -S and 0 at zero, so f(-x)=-f(x). Choose independent signs on antipodal classes; write f as their signed lifts. Membership is (1+f(x)-1[x=0])/2. Expanding the product and summing gives
 
 A_d=(n-2)/4+(1/4) sum_x f(x)f(x+d).
 
Cross terms with f vanish because f sums zero and f(d)+f(-d)=0. In the autocorrelation omit x=0,-d; pair x with -x-d. The unique fixed x=-d/2 contributes -1. All other terms occur in pairs, hence
 
 A_d=(n-3)/4 + (1/2) sum_{(n-3)/2 named pairs} f(x)f(x+d).
 
Each term is a signed product of two distinct independent antipodal signs, and the unordered antipodal pair types are distinct: two different edges between representatives of the same two antipodal classes can only realize the two different step directions represented by their sum and their difference; these cannot equal up to sign unless one endpoint is zero or the two classes coincide (already excluded). Thus the individual mean and variance follow by orthogonality of distinct quadratic monomials.

For d not equal +/-e, the two quadratic expansions overlap in exactly one unordered antipodal pair, represented by x=(e-d)/2 and y=(e+d)/2. Both are nonzero, and x is not +/-y. Their difference y-x is d, while y+x=e. The d read contributes f(x)f(y), and the e read contributes f(-x)f(y), negatives of one another. All other monomials are orthogonal. Multiplying the coefficients 1/2 and -1/2 gives exactly -1/4. The construction is valid in any odd abelian group because division by two is unique. The covariance matrix on m=(n-1)/2 directions is (m/4)I-(1/4)J, with one constant null direction. This agrees with the deterministic sum over antipodal directions, m(m-1)/2. Correlation of distinct reads is -2/(n-3).

## First higher mixed correction for d and 2d
Write ell=ord(d)>=5, g=n/ell, L=(ell-3)/2, h=(g-1)/2. Let A=A_d and B=A_2d, with each mean mu=(n-3)/4. Then
 
 E[(A-mu)^2(B-mu)] = (n-5)/8   for every ell>=5;
 E[(A-mu)(B-mu)^2] = -1/4     for ell>=7;
 E[(A-mu)(B-mu)^2] = 5h/4     for ell=5.
 
Proof using the peer's equality-bit transfer: On the central coset the L equality bits are free. In Rademacher coordinates r_i=2e_i-1, the centered counts doubled are X=sum r_i and Y=sum_{i<L} r_i r_(i+1)-r_L. Then E[X²Y]=2(L-1) and E[XY²]=-2 when L>=2, or 0 at L=1. The terms are found by orthogonality: adjacent pair terms in X² contribute to the first, and the cross product of the last edge with the negative last bit contributes to the second. Divide by 8. On a paired noncentral coset, cyclic equality signs r_i have product +1, all proper-subset products have mean 0, and doubled centered counts are X=sum r_i and Y=sum cyclic adjacent products. E[X²Y]=2ell. In E[XY²], the only possible surviving monomials involve one site and two disjoint edges whose union is the whole cycle. At ell>=7 none can cover all ell; at ell=5 the cycle has exactly five unordered disjoint edge pairs, each with one remaining site, and the factor two gives 10. Independent coset contributions add after centering; (L-1+h ell)/4=(n-5)/8. When ell=3 the two reads coincide, so the formulas above deliberately exclude it. This gives the first asymmetric mixed moment that distinguishes order five from all higher orders even though all pair covariances are identical.

For a generator the central equality-word formula also gives B=L-2r+e_1, with r the number of runs of ones. The first and last equality marks are not interchangeable if the starting seam is held fixed. The two-state transfer with terminal (Y,1) counts the joint law, while the cubic ledger sees one seam and, at order five, an entire parity cycle.

Three roots: [folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477), [reflected folds](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). The [random cyclic spectral energy](https://github.com/eliottcassidy2000/each-problem/commit/3c171934dd1ee56f0419ab94d5f0db5caa72fc) similarly has constant negative off-diagonal covariance from a conservation law; here the named shared monomial proves the coefficient exactly even for noncyclic carriers. No independence, homology, or Hamilton extremum assertion.
