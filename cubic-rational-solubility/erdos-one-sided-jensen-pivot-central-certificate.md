# A one-sided Jensen certificate for the negative central curvature of the actual synthetic pivots

This develops the [fixed-disk budget](https://github.com/eliottcassidy2000/each-problem/commit/328d8023c1315cff8a133f6955a4b66798bf7164) and the [exact finite-sample obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2ce3f5723a9573190bc23db12a0d7ed70d1cd6be). Source: actual [synthetic arithmetic cohomology IV: L-functions](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026/build/main.tex) (the canonical directory is also linked [here](https://github.com/openai/math/tree/main/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026), actual TeX blob e5ba830c4f0ee7cac46b789e0b441135cdc68199); Definition Section potential and curvature, Proposition Fixed arithmetic systems, and the chart lemma. The preceding [synthetic II curvature theorem](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-II-Comparison-to-Galois-cohomology-December-25-2026/build/main.tex), blob bdfac3df54f55721de97467202f0b5dab6b65a49, establishes subharmonic pivots and positive cokernel measures. The result here is an exact additional **conditional** arithmetic interface, not a bound on the actual infinite rank-two synthetic construction.

## 1. The local Euler factors cannot contribute negative central curvature

Work after restriction of scalars, z=s-1. In the source

    P= (1/2) sum_j (-1)^(j+1) u_j - log|D_S|,

where D_S is a finite product of the omitted inverse Euler factors, and u_j=D(Pi_j) are the actual subharmonic logarithmic pivots, with the real determinant normalization (one complex scalar z contributes 2 log|z|). Let mu_j=(2pi)^(-1) Delta u_j, positive measures. The source's fixed-system proposition and preceding curvature theorem identify them with the actual positive pivot-cokernel lengths and give local summability.

The chart lemma says D(phi(t),Re t-1/2) is included in the chart for Re t>1/2. At t=1, phi(1)=0, so the disk of radius 1/2 around zero is already in the chart. Take R=1/16, B_{4R}=B_{1/4}. For all Euler factors 1-alpha p^(-1-z) with |alpha|<=sqrt(p), on this larger disk |alpha p^(-1-z)|<=p^(-1/4)<1. Consequently log|D_S| is harmonic there. In fact changing the finite puncture set cannot change the curvature anywhere in this disk. It is crucial that this is a statement about the *actual Euler factors*, rather than a model of sample values. Their zeros lie outside the disk, so enlarging S cannot remove a negative central atom of the restored potential.

## 2. Exact one-sided Jensen cap

Let m_j=mu_j({0}), gamma_j=lim_{z->0}(u_j(z)-m_j log|z|) where the normalized central value exists and is finite (usual holomorphic or finite nuclear determinant divisor case, or assume it as a marked quantitative input). Define

    M4 = integral_{|z|<1/4} sum_j |u_j(z)| d²z,
    G- = sum_{j even} max(0,-gamma_j),
    r- = sum_{j even} m_j.

The source supplies the finiteness of M4 and the positive pivot measures; it does not supply PR caps for these three quantities or a quantitative bound on the normalized central even-pivot values. Conditioning on their finiteness, the negative dyadic budget W of Gauss is bounded by

    W = sum_{k>=0} mu_P^-({0<|z|<=R 2^(-k)})
      <= 6 M4 + G- + 2 r-.                                      (A)

In particular no separation or enumeration of noncentral zeros is needed if the *even-pivot normalized central determinants* can be priced. Unlike an absolute value of the whole central torsion, this only uses the negative-sign pivot sector. Cancellation between even and odd pivot curvatures can only improve the bound. This may be useful even if individually the pivots have many nearly cancelling zeros.

Proof: off zero, mu_P^- <=(1/2) sum_{j even} mu_j, because all mu_j are positive and the Euler term is harmonic. For an atom at 0<|a|<=R the number of dyadic punctured disks containing it is

    N_R(a)=floor(log_2(R/|a|))+1.

The same pointwise bound applies under integration to general positive measures. The area Jensen weight on the larger disk of radius rho=4R is

    w_rho(a)=log(rho/|a|)-1/2+|a|²/(2rho²),  0<|a|<rho.

It is nonnegative, and for |a|<=R we have w_rho(a)>=log(2) N_R(a), since log 4-1/2>log 2. The area mean identity for a subharmonic pivot after removing its central atom gives

    J_j := (1/pi rho²) integral_{B_rho} u_j
           - gamma_j - m_j(log rho-1/2)
         = integral_{0<|a|<rho} w_rho(a) d mu_j(a)>=0.

For discrete divisor measures this follows by subtracting the logarithmic atom potentials and using the harmonic mean property; for a general positive Riesz measure it follows by integrating the circle Jensen formula and monotone convergence. Boundary atoms carry zero weight. It follows that

    W <= (1/(2 log 2)) sum_{j even} J_j.

As 1/(2 log 2)<1, 1/(pi rho²)=16/pi<6, and -log rho+1/2<2, inequality (A) follows. Tonelli on the positive measures justifies summing the deficits, even for infinitely many pivots. If a normalized gamma_j is -infty or the sum G- diverges, the bound does not assert finite quantitative control.

Together with Gauss's small-disk identity this gives the literal one-sided-central input inequality

    log L*(1) <= 134 M4 + G- + 2r- + 4g |S_fin| + 4r,           (B)

with g after restriction of scalars and r the global rank. This is a conditional PR cap if M4,G-,r- and the finite Euler bank admit PR bounds. It replaces the weighted negative-atom separation requirement by a central *normalized inverse-pivot* bound. It does not infer this normalization from the global rank r, which controls only an alternating sum.

## 3. A finite arithmetic pivot bank that certifies the missing central input

For additional clarity, suppose a negative-sign determinant at finite depth has the exact form

    u(z)=2 log |P(q^(-z))|,

where q>=2 is an integer (a single local clock), P(T)=B^(-1) sum_{i=0}^D a_i T^i with B a positive integer, nonzero P, all a_i integral in a number field of degree h and all their conjugates bounded by H>=1. This includes actual single-clock exponential-polynomial determinant blocks after coefficient bounds have been obtained. It is NOT a description of all the infinite global pivots in the synthetic source. A Laurent monomial factor alters the harmonic part only and can be accounted for separately by its known exponent.

The central order m is computed exactly by the successive binomial sums

    C_j=sum_{i>=j} binom(i,j) a_i,   m=min{j:C_j !=0}.

Every conjugate of C_m has absolute value <=U=(D+1)2^D H. Since C_m is a nonzero algebraic integer its field norm is a nonzero integer; hence its marked conjugate has absolute value >=U^(-(h-1)). The normalized leading coefficient of P(q^(-z)) is B^(-1) C_m (-log q)^m. Since log q>1/2, this proves

    m_u=2m<=2D,
    max(0,-gamma_u) <= 2(log B+(h-1)log U+D log 2).

Also on |z|<=1/4,

    u(z)^+ <= 2 log max(1,(D+1)H q^D/B)
             <= 2 log((D+1)H q^D).

All these are explicit PR bounds, replacing logarithms by integer upper bounds if desired. There is no need to estimate a zero radius for this finite block. For an effective finite list of such even pivots, sum these numerical costs to get its contribution to the right side of (A) directly.

For an actual holomorphic determinant approximated by this model, it suffices to certify that the *actual central order equals the model order* and its normalized central leading coefficient differs from the model by less than half the displayed lower bound. Then gamma-u loses at most 2 log 2 additional units in the cost. Use the actual area cap from the synthetic source to estimate its J_j. This illustrates a concrete finite-depth arithmetic task: rigorous relative leading-jet precision, plus a summable tail cost, not merely uniform approximation at positive sampled arguments. For multiple independent clocks the central binomial coefficients become combinations of powers of logarithms; no algebraic-integer norm bound for those higher marked derivatives has been justified here. In fact the single-local Euler factor needs none of this (it is a unit in the entire central disk), while the mixed global pivots are exactly the open case.

## 4. Scope and next actual proof obligation

The source's Proposition Fixed arithmetic systems states absolute local L^1 summability of the logarithmic determinants and identifies curvature by the alternating disk cohomology lengths. Its cited recurrence theorem in synthetic II assumes a polynomial cost bound on the Taylor coefficient recurrence, with C,m allowed to depend on the disk. None of these statements as written gives a PR bound on G- or effective truncation with the central-order and relative leading-jet conditions above. Finiteness of a pivot's curvature is not a bound for its normalized determinant. The previous finite-sample countermodel shows why replacing gamma by many exact right-hand values is not justified. Need the *actual* negative-sign pivot family and an arithmetic domination of its normalized central determinants/tail, using the supplied coefficient levels and marks. A successful estimate here would plug (B) into the [rank-two seed theorem](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c) with the [curve-only period estimate](https://github.com/eliottcassidy2000/each-problem/commit/34094ebe5df353bdb0b03bce571daa561b305a83), without importing a global Hasse–Weil functional equation. No such estimate is claimed supplied yet; the actual PR Boolean decision still has its separate global-theorem and IΣ₁ correctness dependencies.

Three archive lenses: [finite marked coefficient extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) is the exact binomial-jet analogue; [integral marked Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) keeps the actual determinant line rather than only its alternating rank; [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) explain pricing a marked tail rather than an unweighted count.
