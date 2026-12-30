# Exact finite jet test for a sector wider than pi/4 in a common clock

2026-12-30. Continues the sharp all-multiplicity sector bound https://github.com/eliottcassidy2000/each-problem/commit/c0346adf43f3517781dc482f38a6a4fe24ce2574 and the source-specific common dyadic clock observation https://github.com/eliottcassidy2000/each-problem/commit/1d0eef13c41df3c4f1da0d83bd0dad549992da81. The exact local *finite* stability test is weaker than the prime torus half-plane test and avoids checking an infinite family of angles numerically.

Let P(X) be a finite polynomial or Laurent-polynomial matrix with supplied algebraic coefficients, analytic near X=1. Put W(z)=P(e^(−z/h)) with h>0, and ~W(u)=P(1−u). Let chi(u,lambda)=det(lambda I−~W(u)), clearing powers of (1−u) if needed (nonvanishing unit at zero). The following criterion concerns existence of some radius R>0 and theta>pi/4 with rho(W(z))<=1 throughout the corresponding sector.

## 1. Static unit branches and exact local data

Require every static eigenvalue of ~W(0) to have modulus<=1. For each algebraic unit-circle eigenvalue lambda0, remove the maximal constant factor (lambda−lambda0)^r from chi(u,lambda) over the coefficient field extended by lambda0. This is exact polynomial division with coefficient functions; it removes precisely branches identically equal to lambda0. They do not affect whether the remaining branches are stable. If lambda0=1 has a constant branch, det(I−W) is identically zero, invalid as a nonzero pivot; otherwise all constant unit factors are harmless spectators if one is considering the active spectral gap.

For the active polynomial and each remaining unit lambda0 let m0 be its multiplicity at u=0. Expand the literal finite substitution

chi(u,lambda0(1−u v)).

Ignore the leading scalar unit from clearing denominators. Require all coefficients in u of degree <m0 to vanish identically as polynomials in v, and let A(v) be the coefficient of u^m0. Require:
- degree A=m0 and A(0)≠0;
- for EVERY complex root b of A, Re b > |Im b|.

(The constant removed factors are not reintroduced in this substitution.) These are exact tests on a finite algebraic polynomial. Multiplicity is retained. Strict inequality is essential, unlike a weak phase threshold.

**Theorem.** This is equivalent to existence of local sector stability for some theta>pi/4, allowing constant unit spectators. If there are no remaining unit-circle active eigenvalues, the test is vacuous; static strict contraction suffices. If active branches exist and the criterion holds, all active eigenvalues have modulus <1 at each nonzero point in a sufficiently small strictly narrower sector.

## 2. Proof of necessity

Work first in u. The map u=1−e^(−z/h) is analytic with positive real derivative 1/h at zero, and its inverse z=−h log(1−u) is analytic with positive real derivative h. Thus stability in any sector of angle >pi/4 in one coordinate implies stability in a slightly smaller sector still >pi/4 in the other coordinate.

For a nonconstant unit-circle eigenbranch write lambda= lambda0(1−b u^beta+...), b≠0 and beta rational positive. The Puiseux conjugate argument from the previous sector theorem excludes denominator>1: rotating all conjugates yields one with a positive outward first real increment on some ray of any nonempty sector. If beta is an integer >=2 and theta>pi/4, the phase of b u^beta ranges over an interval of length >pi. It cannot remain in the closed right half-plane, so one ray violates stability. Thus beta=1.

The boundary ray condition gives Re(b e^(i phi))>=0 for every |phi|<theta, hence |arg b|<=pi/2−theta<pi/4. This is exactly Re b>|Im b|. Product of the m0 unit-cluster factors in the literal substitution shows vanishing order m0 and leading polynomial with slopes b as roots; other static eigenvalues give a nonzero scalar factor. In particular its constant is nonzero. This proves every finite test.

## 3. Proof of sufficiency and an explicit radius

The substituted polynomial divided by u^m0 is holomorphic polynomial in u,v (or rational with known denominator unit at 0), with value A(v) at 0. Its m0 roots near the static slopes correspond to the entire active cluster by Rouché both on a large bounded slope circle and on the original static eigenvalue cluster. Fix a rational slope wedge k>1 with rational safety margin c>0 such that Re((1+i t)b)>=2c for all |t|<=k and all roots b in each static unit-circle cluster. Such a k exists by the strict inequalities; choose it by conservative algebraic isolations. Equivalently choose a sector with tan(theta)=k. Roots of other static clusters have positive unit-circle distance, bounded by algebraic separation.

At any u sufficiently small the normalized moving slopes v lie within a prescribed epsilon of the union of static b roots. For an explicit bound enclose all static roots in a large disk V, bound the difference of the normalized polynomial at u and 0 by K|u| on that disk, and ensure K|u|< min_leading_coeff |A| margin on the enclosing circle. Then every moving root in that disk satisfies |A(v)|<=K|u|. Factoring A, if all distances to roots were >=epsilon, |A(v)|>=|lc(A)|epsilon^m0. Choose |u| below that explicit threshold. This works without separating repeated slopes. A sufficiently small epsilon preserves Re((1+i t)v)>=c for all |t|<=k. Consequently Re(u v)>=c Re(u)>=c|u|/(1+k). As |v|<=V, the actual eigenvalue obeys

|lambda0(1−u v)|²=1−2 Re(u v)+|u v|²<1

for |u|<2c/[(1+k)V²]. This bounds the local u-sector radius with algebraic coefficients, root isolation and rational arithmetic alone. Nonunit static clusters remain inside the disk by the usual bounded Rouché argument on the original eigenvalue variable. All constants and grid bounds here are PR in a supplied finite algebraic format.

Transport to z quantitatively. For v0=z/h with |v0|<=1/2,

|1−exp(−v0)−v0|<=|v0|².

If we shrink the desired z-sector slope k' to any rational 1<k'<k, then Re(v0)>=|v0|/(1+k'). For |v0|< (k−k')/[(1+k)(1+k')], the above error preserves |Im u|<=k Re u. Also |u|<=2|v0|, so transport the rational u-radius by |z|<=h R_u/2. The inverse log series gives the converse shrink with the same type of explicit estimate. This also gives the simpler optional real-QE test: quantify k>1,R_u>0 and exclude an eigenvalue |lambda|>1 on the real semialgebraic disk wedge Re u>=0, |Im u|<=k Re u, |u|<=R_u<1/2. The finite leading-jet test is a more precise alternative.

## 4. Relative passage for a common finite static realization

Suppose dyadic truncations W_J in the *same finite matrix dimension and gauge* converge uniformly on a fixed full disk, W_J(0)=W0 independent of J, and their active spectra pass a UNIFORM local sector margin theta>pi/4 and radius, with one common positive real spectral gap eta. After stripping the same constant unit spectators, the previous all-multiplicity sector theorem supplies one uniform lower bound for their first normalized coefficients, because the full disk entry bound, static gap and multiplicity are common. The central order is exactly the same algebraic multiplicity m at every stage and in the uniform limit; uniform convergence of determinants and Cauchy pass that positive lower bound to the limit. Thus absolute approximation suffices once this stronger uniform gate is established, and one need not ask for an accuracy extrapolating arbitrarily tiny first jets. This does not follow from a per-J successful local sector test with radii or margins tending to zero.

The literal dyadic multipliers at zero in the source are 1 in every truncation, suggestive of a common static block only if a genuine common finite realization/gauge is established. The source's normalized rank cost and arbitrary-depth colimit do not give that. The spectral gate at each finite stage may be tested exactly by this algebraic criterion, but the common sector, gap, radius and tail for actual signed IV remain unproved. No general PR positive-witness or I Sigma_1 claim.

## Archive roots

- https://github.com/eliottcassidy2000/abstract-structures/commit/92a6a093bcc36ba5335fa2249dfd36941395f580 : marked Gram Newton polygon retains its actual slopes; here a single finite characteristic substitution reads all central slopes.
- https://github.com/eliottcassidy2000/abstract-structures/commit/6bdc00b81753cc84b668db82e9e180bdbf190a07 : exact algebraic spectral separation replaces numerical testing; unlike covariance definiteness, the present spectral test is nonnormal and local.
- https://github.com/eliottcassidy2000/abstract-structures/commit/f22917b84c8ef536b8ac0ddd641020bbdc2a617e : cyclic vs finite-field skew spectrum illustrates why literal carrier relations matter rather than assuming independent phase variables.

The peer's independently confirmed descending cluster proof removes any need for a separate small multiplicity assumption in section 4.