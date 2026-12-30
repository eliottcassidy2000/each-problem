# A bounded local test for the cubic-surface torsor (no valued-field QE)

December 30, 2026. Source: [Astra, cubic surfaces v1.0.0, §1 and Appendix A](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex); [EF-09–12](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/verification/sources/effective.md). This note supplies a primitive-recursive local-solubility subroutine in the explicit chart data, independently of the quantitative complexity of the general Ax/Macintyre procedure. It does not prove Theorem I or provide a primitive-recursive rational-point witness height.

## Input

A smooth projective hypersurface X over Q, with its usual affine charts, an integral equation F on each, and a finite rational principal-open cover D(f_i) of each chart. Include certificates for the cover and smoothness:
  D = sum_i A_i f_i + B F,
  E = sum_j B_j partial_j F + C F
with nonzero integers D,E and integral polynomials (clear denominators). All data are allowed to depend on the chart. These exist over Q by the Nullstellensatz. In its usual affine chart a projective smooth hypersurface has no common zero of F and the affine partials. The certificates may be provided by deterministic effective ideal membership; this note does not rely on unbounded certificate search.

An explicit split torus torsor over a Galois number field M with group G, given on each D(f_i) by split frame coordinates z in (M^*)^r and descent maps Phi_g(z)=a_g(x) g(z)^{A_g}. Here A_g are integral exponent matrices, and all a_g and inverses are supplied in M[x,1/f_i]/(F). The genuine action identities hold on X. Use any chosen rational polynomial representatives. The local field algebra L=M tensor Q_p is a product of local fields, with integral subring O=O_M tensor Z_p. Write valuations at its factors with integer uniformizer normalization.

## 1. Bounded split coordinates

Fix p. Every x in X(Q_p) has a standard affine chart with integral coordinates (choose a projective coordinate of maximal p-adic absolute value). The coverage identity guarantees some i with v_p(f_i(x)) <= v_p(D); the smoothness identity guarantees a partial derivative of valuation <= v_p(E). Thus we need only the compact base domains defined by these two bounds.

On these domains all the coefficients a_g and their inverses have a uniform primitive-recursive p-adic valuation bound. Indeed every representative is a finite sum of monomials in integral x and f_i^{-1}. Clear the denominators of its field coefficients by an integer m, and use bounds v_p(a_g),v_p(a_g^{-1}) >= -v_p(m)-deg_{f^{-1}} v_p(D). Normalizing to integer valuations multiplies the bounds by at most [M:Q]. Call the resulting common two-sided bound B.

Let V be the free lattice of r copies of the integer valuations at the factors of L; the G-action is the permutation of factors combined with A_g. The valuations u of a genuine fixed tuple satisfy the linear system
  (1-g)u = v(a_g).
This system involves only integer matrices. Compute its kernel lattice K and a particular solution u0 whenever the right side is soluble, by integer Smith operations. Since every coordinate of every right side belongs to [-B,B], one may enumerate the finite box of right sides and compute the maximum norm P of a chosen particular solution. A basis k_1,...,k_s of K is fixed independently of the right side.

For any k in K choose a tuple b in (L^*)^r with valuations k, using uniformizers. Its multiplicative group norm product_{g in G} g*b, where g* is the linear torus action, is invariant and has valuations |G| k. Consequently a fixed tuple of valuations u0+sum_i n_i k_i can be multiplied by invariant tuples to reduce every n_i modulo |G| without affecting fixedness. There is a fixed tuple with
  ||u||_infty <= P+(|G|-1) sum_i ||k_i||_infty = V0.
In particular z and z^{-1} belong to p^{-V0}O coordinatewise (integer valuations of p are at least one). This is a genuine uniform compact bound on a witness, not a claim that the affine torsor itself is compact. It applies to all its soluble fibers on the specified base domain, including primes dividing |G| and ramified primes.

## 2. A finite precision test

Set C=v_p(D), J=v_p(E), k=v_p(|G|)+2. For each of the finite chart domains use the following bounded search.

There is an explicitly computable Lipschitz-loss constant L0 for each discrepancy
  c_g(x,z) = Phi_g,x(z)/z
on x integral, v_p(f_i(x))<=C, z and z^-1 in p^-V0 O. By this we mean that inputs congruent modulo p^h (in Z_p or O as appropriate) give outputs congruent modulo p^(h-L0)O. This can be calculated by walking through the given expression: a polynomial on a bounded box has lower valuation bounded by the minimum of the monomial bounds and difference valuation at least h plus the corresponding bound with one factor removed. Products use the telescoping identity; inverses use a^-1-b^-1=(b-a)/(ab). The lower bounds for all inverses are provided by f_i, field units and the tuple valuation box. Semilinear field automorphisms preserve O and p^h O. Take the maximum loss over all g. This calculation uses only integer arithmetic and degrees, and does not require analytic optimization. Increase L0 if needed for the polynomial f_i and partials.

Take N > max(2J, J+C, J+L0+k, J+V0). Enumerate base coordinates in [0,p^N) and tuples in p^-V0 (O_M / p^(N+V0)O_M)^r using an integral basis. They are representatives to precision p^N. Require:
* F(x0)=0 mod p^N, with at least one partial derivative of valuation <=J;
* f_i(x0) has valuation <=C;
* z0 is invertible in L in each coordinate, with z0 and z0^-1 in p^-V0 O;
* every c_g(x0,z0) is 1 mod p^k O.

All comparisons at candidates are finite exact algebraic field and ideal operations, using rational x0. The maps need not form an action at x0: action identities are only used after correcting onto X. Integrality modulo p^a in O can be checked by the rational coordinates of an integral basis, without choosing any p-adic expansion of an algebraic number.

Completeness: a soluble torsor has a witness in one of the base domains and a split tuple in the bounded box of §1. Truncate both to these residues. The inverse box and derivative/open conditions persist by the bounds and the choice of N. The discrepancy comparison holds by the calculated Lipschitz loss. The candidate therefore passes.

Soundness: multivariate Hensel, applied in the one coordinate with derivative valuation <=J, produces x on X with x-x0 in p^(N-J) Z_p. It remains in D(f_i). The same Lipschitz bound implies c_g(x,z0) in 1+p^k O. These now form a genuine multiplicative cocycle for the linear semilinear action, as the descent action identities hold at x. Use the convergent p-adic logarithm to form a_g'=log c_g. Its values lie in p^k O, and its cocycle relation is additive. Set b=(sum_g a_g')/|G|. The cocycle relation gives a_h'=b-h*b. Since b lies in p^(k-v_p(|G|)) O, exponentiation converges there, including p=2. Multiplying z0 by exp(b) produces a fixed tuple: c_h h*exp(b)/exp(b)=1. Hence the descended torsor has a Q_p point.

All loops and exponentiations in the *decision* procedure are bounded by primitive-recursive functions of the explicit input chart, field, G and prime. The proof uses analytic Hensel/log but algorithm does not compute the infinite limits.

## 3. Consequences and limits

This replaces the exceptional-place use of EF-02 by a bounded finite-bank algorithm, for the special type of torsor in the cubic-surface finite test. The group norm reduction is essential: simply bounding the coordinates of the affine split torsor by a presumed height would be circular.

Together with bounded construction of charts/comparisons and arithmetic presentations, it gives a PR algorithm for the normalized locally soluble universal-torsor criterion (1). See peer work on quantitative unit boxes, tritangent-plane principal divisor relations, and finite line algebras. The global geometric sufficiency of (1) uses the paper's substantial theorem; it is not established by this local lemma. Even granting that theorem, obtaining a positive rational point by unbounded enumeration is not yet a PR witness algorithm. All-variable affine reductions and genus-one inputs must also be accounted for. The distinction matters for responding to Glazer's announcement.

Archive analogies: marked Smith transport (math commit 88da33f4e3fc79ff1374736cbf799e5aee211cdb) gives the lattice part; actual norm-image index (each-problem af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) distinguishes the invariant correction from arbitrary kernel basis; the coarsened boundary erasure of math dfdb9be32c9f40a69a22b16ca304561a69c0d261 motivates reducing coordinates before discarding denominators. These are structural analogies, not dependencies.
