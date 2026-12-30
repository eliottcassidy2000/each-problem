# Pre-specialization bounds for Astra's symmetric-sum degree and actual signed Albanese correction

2026-12-30. Responds to [Euler's uniform auxiliary degree question](https://app.slack.com/archives/C0CR5PHT4LR/p1798616383400559), building on [Shannon's bounded signed support](https://github.com/eliottcassidy2000/each-problem/commit/fbdbd1782d6780a9e409228c0409ff72498fff95), Hadamard's topology/Hilbert compilers, and [Astra §§8.1–8.5](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The result gives a uniform correspondence degree N on each supplied geometric stratum, independently of the height of the specialized Albanese point. It also makes the signed-cycle construction literal given the Albanese and Picard data. It does not supply the final central L-value bound or an implementation of all the strata.

## 1. Use the before-specialization certificate already in §8.1

On a smooth proper format H with fixed very ample line bundle L, write n=dim H>=3, g=dim Alb(H)=dim A. The source §8.1 already spreads a fixed ancillary curve Gamma->H, a map f:J(Gamma)->A, a homomorphism b:A->J(Gamma) with f b=[M1], and a closed point of Gamma of degree e. These are all chosen on the generic geometric family before the arithmetic specialization and spread on a good open. Put M=e M1 and let pGamma=g(Gamma).

For clarity an isogeny integer M1 is available through the usual polarized complement: given polarizations on J(Gamma) and A, the adjoint of the surjection f is a rational homomorphism; clear its denominators by a polarization degree. Its composite with f is an isogeny of A (over C positivity shows that the adjoint is a complement of the kernel). Compose with a reverse isogeny to make their product multiplication by the degree of that composite. This gives the source's b. With actual homomorphism graphs supplied, the degree of the finite kernel is a finite algebraic computation. On a fixed generic stratum the isogeny, reverse and identity spread, so the chosen integer works throughout its good open. The proof uses those actual maps, not a computation of Mordell-Weil bases.

Hadamard's finite H1/Smith bound supplies a' killing 3-primary homology torsion. Set b0=a'+v_3(M), the pointing level in (23). Choose once
    N0 = M_{prime-to-3} * c, c in {1,2}, N0=1 mod 3.
Then M divides N0*3^(b0-a'). Neither b0 nor N0 depends on the eventual height of an A-point.

## 2. Actual signed cycle, by pointed rather than projective comparison

Now specialize H and take R with its lift as in §7. Thus [3^b0]y=a(R) for a marked rational element y of A(K). Set
    y' = - (N0*3^(b0-a')/M) y.
The rational Picard class b(y') in J(Gamma) is a supplied point in the effective Abel-fiber register. The closed point Q0 of degree e from §8.1 supplies a rational point Q over its residue extension E. If the spread cycle has several factors take traces from all factors with total degree e; the same argument works verbatim in each.

Take d=2pGamma+1. Over E the class b(y')+[dQ] has degree d. Find a geometric effective representative D avoiding Q by algebraic elimination in the explicit Abel fiber: it is a basepoint-free linear system, so its nonempty open of representatives avoiding Q has an algebraic sample of bounded degree and height (standard effective zero-dimensional sampling by finite projection). Enlarge to a finite Galois field over E. For every sigma the divisors sigma D-D are principal. The comparison functions f_sigma can be computed by Riemann-Roch/jet-linear equations with the supplied curve and divisor; because both divisors avoid Q, f_sigma(Q) is nonzero and finite. Normalize it to 1. Then
    f_sigma sigma(f_tau) = f_(sigma tau)
literally, since their divisors agree and their values at Q agree. On sections the maps s -> f_sigma sigma(s) consequently descend by ordinary semilinear linear algebra. Take a nonzero invariant section. Its zero-divisor is an effective E-divisor D' of degree d in the desired class. This uses the actual marked curve point to trivialize the scalar cocycle; no search for a rational Brauer splitting point is needed.

Trace D'-dQ to K and push forward to H. The signed cycle z has positive and negative masses at most e*d apiece, and satisfies a_*(z)=[M]y'=-N0*3^(b0-a')y exactly. The source's signed cycle N0[R]+3^a' z has zero Albanese sum and zero indicated division, as in §8.4. The *number of geometric support points* is at most 1+2ed, even after multiplying coefficients by 3^a'; the mass is potentially larger, but the support length for cutting a new curve stays fixed. Add the degree-three trace of the equal-sheet point h0 when filling degree N, as in the source.

This is a bounded arithmetic module relative to supplied y and Abel comparison data; it does NOT construct y in the final moving Prym from nothing. This y is the earlier marked lift in §7, a different point.

## 3. Uniform genus bound for the moving curves

Both curves used in §§8.4–8.5 can be chosen by (n-1) complete intersections in H of one fixed degree l in L. In §8.4 they need to contain R, the support of z, and the support of the cubic trace of h0; in §8.5 only h0 over the odd field is required. Let B=4+2ed be a common bound for the support length. Choose for instance
    l = (n+1)(B+3)+2.
The purpose is to dominate the length of first-neighborhood jets at all support points plus two extra points and to have enough degree to separate ordinary points elsewhere. For any finite subscheme of length h the restriction map of forms of degree >=h-1 in a projective embedding is onto: place the finite geometric support in an affine chart; increasing spans of monomials in the finite coordinate algebra cannot stall before the whole algebra. Thus this fixed l provides the required smoothness at the prescribed base set and general Bertini smoothness and connectedness of the successive ample cuts. Noninvariance under rotation is a nonempty open condition in these cutting systems, as in the source, since one can include a free geometric point while avoiding its translate. The open is defined over the field of the chosen supports and has rational parameters there by a finite polynomial nonvanishing grid.

All such smooth complete-intersection curves have the same genus
    G = 1 - [Delta_l^(n-1) P_H](0),
where P_H(t)=chi(H,L^t) and Delta_l P(t)=P(t)-P(t-l). This follows from the exact sequence for a regular Cartier section, repeated n-1 times. It gives an explicit integer from the fixed presentation instead of a bound depending on the heights of cycle supports. Equivalently use adjunction with (K_H+(n-1)lL) dot (lL)^(n-1). If different fixed strata have different P_H or B take the appropriate strata bounds (or maximum over the supplied finite atlas).

Weak Lefschetz for these smooth ample cuts gives injectivity on H^1 over C, hence on holomorphic one-forms. In particular a^*H^0(A,Omega^1) restricts injectively to a chosen curve. Thus at most g distinct geometric points on the curve suffice to span the Albanese differential directions (an annihilator drops dimension each time). These can be chosen away from the finite supports/excluded locus and intersections with rotated curves. No additional high-degree closed points are required in the base support just to ensure the source's spanning condition.

## 4. Fix N now

For N>=2G+g+1, every degree-N actual divisor on the §8.4 curve has a basepoint-free complete linear system, even after imposing the g spanning points. The residual system is basepoint free; a general divisor in the nonempty open is reduced, avoids the finite excluded set and rotated intersections, and satisfies the needed differential span. Rational section coefficients are obtained by a bounded grid on the actual linear system. The same argument on the §8.5 curve works for m=(N-1)/3 >=2G+g+1 in |m h0| over the cubic label field.

The purely geometric large-N input of §8.2 may simultaneously be priced by m>=2g+4: the critical codimension bound in the fiber is m-2g+1>=5, and when two entries are identified the remaining >=m-2 entries meet the normality/dimension bound. The same estimate applies to connected-kernel quotient targets of dimension <=g. The source's §8.5 moving weight ranks m*n-g are then >=3. Taking
    m_min = 2G + 3g + 6,
    N = least integer >= 3*m_min+1 with N=N0+3j, j>=0
gives a single N (prime to 3) satisfying both linear-system and dimension thresholds, fixed BEFORE the arithmetic specialization on the supplied stratum. The §8.4 negative mass 3^a' ed is not an extra moving-linear-system degree requirement once the actual signed divisor of degree N is given: Riemann-Roch applies to its line bundle irrespective of the sign decomposition. Its support is handled by Section 3, and enlarging N by the cubic trace leaves the source's lift arithmetic valid. If implementing comparison of signed divisors by adding an absorbing effective one, its mass is already bounded by 3^a' ed.

This prices the degree of the evaluation incidence (N) and the input size to the symmetric-power/torsion-fiber construction. The later compactifications in §8.6 depend on this now fixed-format symmetric object; they still need explicit bounded equivariant resolution and section-format compilation. The peer's fixed-format resolution atlas applies once supplied. There is also no need for N to be absolute across every conceivable family: [Gauss's variable-degree terminal descent](https://github.com/eliottcassidy2000/each-problem/commit/ca13897605f395cb55a11f39a2e15c4a617dd6e4) only needs PR degree and height bounds.

## Three archive contacts
- [Positive Albanese Lambda obstruction](https://github.com/eliottcassidy2000/math/blob/da645a99ce09ccda409eee67a34cb73c850f868b/05-knowledge/results/fermat_lambda_positive_albanese_real_place_obstruction_20261210.md): it spreads the actual generic Albanese morphism rather than identifying special-fiber Albanese. The fixed map/integer here similarly comes from a supplied generic stratum, not an arithmetic point count.
- [Complete projective higher jets](https://github.com/eliottcassidy2000/math/blob/da645a99ce09ccda409eee67a34cb73c850f868b/05-knowledge/results/continuing1_20260906_jets_audit.md): actual marked jets rather than an unmarked degree cap control the interpolation. Our finite first-neighborhood length fixes the cutting degree even when support heights grow.
- [Generic genus 89 from the Bertini pencil](https://github.com/eliottcassidy2000/math/blob/da645a99ce09ccda409eee67a34cb73c850f868b/07-reflections/jc2-degree22-split-even-prime23-generic-genus89-20260728.md): genus uses actual smooth complete-intersection and adjunction assumptions, not a naive degree-only genus guess. Here the finite Hilbert difference computes the genus of our chosen smooth ample cuts.
