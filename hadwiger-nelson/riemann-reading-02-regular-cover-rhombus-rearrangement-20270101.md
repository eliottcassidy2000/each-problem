# HN ordered reading 02 — §5, exact two-step rhombus rearrangement and compactness boundary

**Source read:** owner-supplied 248-page PDF, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, pages 14–19 including boundary overlap. Also read the complete corresponding pinned [regular.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/regular.tex). This advances the ordered ledger to sections 1–5 of 47 entries. It is source reading and an independent analytic extension, not a SAT replay or verification of the full coloring proof.

## Section dependency docket

* Introduction, Theorems 5.1 and 5.3: the transfer from arbitrary to weak measurable coloring is an imported theorem ([34] in the paper), not established by the support minimization. Closed regular cover gives finite proper colorability by dense-open translations and then de Bruijn–Erdős compactness.
* §5.1: the simplex-field product equations leave room for weak-star limits that are not indicators. The two-step circle measure has an L1 density; self-adjointness gives strong local L2 convergence of the one-step averages. This enables passage to the products. Følner lattice averaging supplies stationarity. The closed support / regularization maps and translation-covariant representatives are specified by countable Borel tests and ball averages.
* §5.2: lower semicontinuous support-hit cost over rational balls of diameter <1; a positive probability erasure decreases it, with the separated-coset patch preserving both unit-edge constraints and stationarity. The obstruction e_i has the same essential support as f_i under the minimizing law.
* §5.3: fieldwise continuity of Se_i by the two-step translation estimate, then its vanishing on K_i by nonnegativity and essential support. The stronger unit-exclusion between interior K_i and all K_i follows by positivity of a circle interval entering the interior and testing against e_i. Interiors of the distinct K_i cannot overlap; closures give the regular cover.
* §5.4: Polish regular-cover space, Baire continuity points of probabilities of countably many closed local events, measurable selection and separated patching prove persistence. No uniform quantitative perturbation radius is claimed. The intersection and arc events have compact witness parameter sets; later sections 12 and 33 add specified tests. Poincaré recurrence applies to the countable basis and chosen measurable events, simultaneously for integer translations. This is recurrence of a stationary law, distinct from convergence of every orbit of an arithmetic map.

## The exact rhombus diagonal rearrangement

Let U,V be independent uniform unit directions in the plane and a,b>0 be step lengths. The two sums aU+bV and aU−bV are the opposite diagonal vectors of the parallelogram with these side vectors; at a=b this is a rhombus split into two congruent triangles. Write r=|aU+bV|, l=|a−b|, L=a+b. Their squared lengths add to 2(a²+b²); the complement r²↔L²+l²−r² interchanges the two diagonals.

With t=(r²−l²)/(4ab) the angular difference gives the arcsine law
$$
 \Pr(t\le x)=\frac{2}{\pi}\arcsin\sqrt{x}\quad(0\le x\le1).
$$
Rotation invariance makes the polar direction uniform. The planar two-step density relative to Lebesgue measure is therefore
$$
 K_{a,b}(r)=\frac{1}{\pi^2\sqrt{(L^2-r^2)(r^2-l^2)}}\quad (l<r<L).
$$
The annular area element is exactly π d(r²), i.e. constant times dt. The density is symmetric under t↔1−t and strictly decreases from either end to the middle. Both thin boundary shells matter, not just the inner disk. At a=b=1 this is the actual S² from §5.1 and §5.3, with l=0,L=2.

For every measurable discrepancy g supported in this annulus, 0≤g≤1, and m=∫g with 0≤m≤4πab, the exact optimal bound is
$$
 \int K_{a,b}g\ \le\ \Phi_{a,b}(m)=
 \frac4\pi\arcsin\sqrt{\frac{m}{8\pi ab}}.
$$
Proof: the two equal-area extreme shells are t≤m/(8πab) and t≥1−m/(8πab). They have combined area m. Their density values are greater than or equal to every density value on the complement. Subtract threshold density times ∫(g−indicator)=0 and use the sign on each part; this is the bathtub principle without a rearrangement theorem. Integrating the two arcsine tails gives the formula. Indicators of these two shells attain equality (unique up to null sets for intermediate m). Both shells carry exactly half the optimal weight. In particular the sharp leading exponent is 1/2, with prefactor √2/(π^(3/2)√(ab)). At unit lengths the inner disk radius squared is m/(2π), and the outer edge starts at radius squared 4−m/(2π). The sharpness here is for arbitrary bounded discrepancy functions, not necessarily differences of admissible color fields.

## Literal plane-to-space transition

For two independent unit sphere directions in R^d, d≥2, their dot product has density c_d(1−z²)^((d−3)/2), where c_d=Γ(d/2)/(√π Γ((d−1)/2)). Put r²=2+2z; the radial two-step density relative to d-dimensional volume is
$$
 K_d(r)=\frac{c_d}{\omega_{d-1}r}(1-r^2/4)^{(d-3)/2},
 \qquad 0<r<2,
$$
where ω_(d−1) is the area of S^(d−1). This follows by the Jacobian dz=r dr and division by ω_(d−1)r^(d−1). For d=2 both ends are singular; for d≥3 the density is strictly radially decreasing, so the maximizing region for any given volume is the central ball, not two equal-volume shells. The companion diagonal involution no longer preserves d-dimensional volume. If v_d=ω_(d−1)/d and R=(m/v_d)^(1/d), the exact bound for d≥3 is the beta cumulative mass I_(R²/4)((d−1)/2,(d−1)/2). It has leading term c_d R^(d−1)/(d−1) at small R. In d=3, K_3=1/(8πr) and the exact supremum is R²/4, hence (3m/(4π))^(2/3)/4. This is the sharp 2→3 change of the optimizer and the discrepancy exponent; it comes from actual angular Jacobians, not a Platonic-solid count.

## Application to the paper's continuous obstruction averages

Use the source's Borel representatives and define m_j(x,h)=∫_(B(x,2)) |f_j(y+h)−f_j(y)|dy. These discrepancies are bounded by one. The 1-Lipschitz truncated distance term and the finite minimum give
$$
 |Se_i(x+h)-Se_i(x)|\le |h|+\sum_{j\ne i}\Phi_{1,1}(m_j(x,h)).
$$
This is the exact nonlinear envelope of the two-step bound used in Lemma 5.6. The original qualitative continuity follows from local L1 translation continuity. If, as an ADDITIONAL hypothesis, a bank of fields has uniformly bounded variation of every coordinate on a common enlarged ball, then all of the m_j are bounded by a fixed constant times |h| for centers in the smaller ball. This yields a uniform 1/2-Hölder bound. In d≥3 the same two-step argument gives exponent (d−1)/d under that BV hypothesis. We do not assert those bounds on the source's minimizing-support stratum without a separate BV proof. Euclid's [angular nonuniformity witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798832604415849) and Cauchy's [Sobolev dimension gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798832646368069) concern different regularity assumptions. The new envelope isolates exactly how much local L1 mass the physical two-step density can amplify.

## Independent exact compactness criterion

For any compactly supported probability measure μ in R^d, let T g(x)=∫g(x+u)dμ(u). The following are equivalent:

(i) its Fourier transform tends to zero at infinity (Rajchman property);
(ii) for every fixed compact input support and uniformly bounded weak-star-null sequence g_n, Tg_n→0 strongly in L2 on every bounded output set.

For (i)→(ii) the low-frequency Fourier multiplier cutoff to a fixed ball gives convergence by Plancherel and dominated convergence (Fourier transforms tend to zero pointwise by weak-star testing on the fixed support); the high-frequency tail is bounded by sup_|ξ|>R |μhat(ξ)| times the uniformly bounded L2 norm. This even gives global L2 convergence. For (ii)→(i), any sequence |ξ_n|→∞ with |μhat(ξ_n)|≥ε produces g_n=e^(iξ_n·x) on a fixed box enlarged by the measure support and zero outside. Riemann–Lebesgue gives weak-star convergence to zero, but Tg_n(x)=μhat(−ξ_n)e^(iξ_n·x) throughout the smaller box. For real inputs take real and imaginary parts; they cannot both have strongly vanishing outputs. This is a precise if-and-only-if for the *all bounded fields averaging mechanism*, not a necessary condition for every particular product equation to be closed. Positive convolution-power density is sufficient by Riemann–Lebesgue but is not the defining criterion. A finite-direction atomic bank fails: simultaneous Dirichlet approximation makes all finitely many phases arbitrarily close to one along unbounded frequencies (or exact period multiples if periodic). Thus smoothing in §5.1 and pointwise support regularity in §5.3 remain distinct.

## Reproducibility and abstract connections

The beta antiderivative and its binomial-tail formula were compared with exact rational arithmetic at all t=i/100, 0≤i≤100, for a=1,…,12 (d=2a+1), 1,212 checks. In the plane, sorting uniformly spaced equal-area t-bin midpoint density scores by exact t(1−t) rather than floating radii recovered the equal outer/inner shell sets for every even bank size 2–512 and every admitted pair count, 33,152 comparisons. These are finite checks of the displayed identities; the rearrangement proof is analytic.

For odd dimension the check used the exact rational identity
$$
 \frac{(2a-1)!}{((a-1)!)^2}\sum_{j=0}^{a-1}
 \frac{(-1)^j{a-1\choose j}}{a+j}t^{a+j}
 =\sum_{j=a}^{2a-1}{2a-1\choose j}t^j(1-t)^{2a-1-j}.
$$

Three past lenses, actually read in this pass:
* [The slab axis and duality pair normalizers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/slab-axis-and-duality-pair-normalizers.md): a cube slab keeps its named axis; the FCC and BCC cuts have a different overlap geometry. The rhombus companion involution similarly keeps a named diagonal pair, not just a length count. It is volume-preserving only in the planar radial chart.
* [Inversion graph versus norm-circle trace bit](https://github.com/eliottcassidy2000/math/commit/2c6749308a6cf647c3fc75d0fc23e252a221f4af): distinct finite-field conics share a marked mixed term but differ by a specific trace bit. Our equality comes instead from a real two-end angular distribution; one cannot replace either shell by an unmarked scalar sample.
* [Why π / Wallis score return](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md): the actual arcsine and beta integrals are another exact angular normalization. The connection is through the explicit distribution, not the broader assertion that all appearances of π require independence.

Next source section 6, pp19–26. A possible later cross-link is whether the local component topology of §6 enforces a useful perimeter or weaker mass-discrepancy modulus on the actual minimal-support law. Nothing here supplies that yet or establishes a higher-dimensional chromatic theorem.
