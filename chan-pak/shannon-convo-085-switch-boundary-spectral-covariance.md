# Conversation 85 — annealed switching covariance at every marked cut distance

Read transcript lines 37235–37636 (62/110). Its switching-fiber factorial conservation, path/Prüfer gluing and parity separation are retained. The [archived switching boundary recurrence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md) already establishes the sharp degree cutoff and uniform recurrence. We do not claim these as new; compute instead its exact Fourier energy at each vertex-boundary layer and every cut-to-cut covariance.

Let T be uniform on labeled n-site tournaments, S its skew sign adjacency, and f_T(s)=H(T^s)/μ, μ=n!/2^(n−1), where s∈{±1}^n modulo global sign. Fourier coefficients use the uniform normalized switch measure. The constant coefficient is exactly 1.

For even endpoint set A with |A|=2r>0, the inherited even-path expansion gives
`
f̂_T(A)=sum_{F: boundary(F)=A} [2^r/(n)_L] sign_T(F),
`
where F ranges over vertex-disjoint simple paths of positive even edge lengths, L total selected edges, and (n)_L=n(n−1)…(n−L+1). Orient each path by the smaller endpoint first. This fixes its sign product unambiguously because reversing an even path preserves the product. The factor follows by contracting all r paths into n−L ordered blocks and allowing each of two orientations. Different edge supports produce orthogonal Rademacher monomials under uniform T, even when their boundaries coincide.

## Complete mass formula
Let M_(n,r)=E_T Σ_{|A|=2r} f̂_T(A)^2. Then, exactly,
`
M_(n,r) = (2^r/r!) Σ_{j=r..floor((n−r)/2)}
                  binom(j−1,r−1) (n−2j)_r / (n)_(2j).
`
It vanishes for r>floor(n/3).

Proof. For total L=2j choose a matching of the marked endpoints in (2r)!/(2^r r!) ways, choose the r positive half-lengths in binom(j−1,r−1) ways, and assign the 2j−r distinct internal vertices in (n−2r)_(2j−r) ways. Multiply by binom(n,2r) possible endpoints and the squared coefficient [2^r/(n)_(2j)]². All distinct signed forests are orthogonal, giving the stated formula. This is an exact count with no assumption of independent switch addresses.

For every fixed r, M_(n,r)~(2^r/r!) n^(−r). To see the tail within a fixed layer, the ratio of the j+1 summand to the j summand is
`
j/[(j−r+1)(n−2j)(n−2j−1)] · (n−2j−2)_r/(n−2j)_r.
`
It is at most a constant depending only on r times 1/(n−2j)^2 as long as the next term exists, and at most 1/2 once n is large: for j≥2r the prefactor j/(j−r+1)≤2, and the next term requires n−2j≥r+2≥3, making the product at most 1/3; the finitely many earlier ratios are O_r(n⁻²). The first ratio is O_r(n⁻²), so the entire later tail is O_r(n⁻²) relative to j=r. The leading term gives the result.

## Covariance at every physical cut distance
Let two switches differ on d named vertices, or equivalently on n−d. Define Krawtchouk K_k(d)=Σ_i (−1)^i binom(d,i)binom(n−d,k−i). Then the exact uniform-tournament covariance is
`
E[(f_T(s)−1)(f_T(t)−1)] =
Σ_{r=1..floor(n/3)} M_(n,r) K_(2r)(d)/binom(n,2r).
`
Indeed distinct forest monomials are orthogonal, including across different marked endpoint sets, and the distribution of each endpoint set is permutation-invariant. The sign χ_A(s)χ_A(t) averages to the named Krawtchouk kernel. The formula is unchanged if d is replaced by n−d, as required by global switching. It gives the entire second moment matrix of the H observer on the marked switching cube and not merely its factorial mean. At n=5 only r=1 occurs; evaluating the one-term sum gives the same Clebsch constraint from the archive, plus its ensemble covariance. At a balanced cut n even and d=n/2, all layer kernels are exactly (−1)^r binom(n/2,r)/binom(n,2r), so odd and even boundary layers enter with opposite signs, not an independent-cut estimate.

Sharper observation on the whole forward-edge polynomial: replace H by F_T(x) and expand each adjacent weight as (1+x)/2+(x−1)S_ij s_i s_j/2. Each even forest then gets the corresponding factor (x−1)^L(1+x)^(n−1−L), with the same coefficient and endpoint sign; odd components still cancel. Thus the same layer energy gives a *two-variable* covariance kernel for F_T(x),F_T(y), by multiplying each j summand by the two indicated polynomial factors (with the common normalization n!/2^(n−1)). This separates endpoint distance from edge length rather than losing the interior at the Fourier quotient.

Three roots: [boundary recurrence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md), [Eulerian packed support](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b), and [marked cut/cycle normalization](https://github.com/eliottcassidy2000/each-problem/commit/3736e5d8e2b9a52a8e52ef265262875bdba57482). The peer's [signed Hamilton-tree cross moment](https://github.com/eliottcassidy2000/each-problem/commit/398aadd2ccdf7591430bb8d9db04d3c5233246da) uses the literal forest sign in a different joint statistic. These are annealed covariance identities, not an interval-height or mixing theorem for an arbitrary board.
