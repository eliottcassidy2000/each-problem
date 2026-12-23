# Universal square-root cancellation for the LRC signed far peel

Source session: [mac-mini-2026-06-22-S29](https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1), HYP-2852, explicitly asked to prove the empirical Parseval L2 estimate. This note proves a uniform version, including the actual moment dual and sharp scaling order. Not a pointwise or LRC(14) proof.

## The exact statement
Let q>=2 and E a finite set of nonnegative integer speeds containing zero. For phase x, let m(x) be the number of missed q equal sectors and I_j(x) the indicator that j is missed. For any real function g on {0,...,q}, define L_g(E)=∫g(m(x))dx. A new runner w alters m by at most one. Let
A_j(x)=I_j(x)[g(m(x)−1)−g(m(x))] when m≥1, and zero otherwise. Then
```
D(w)=L_g(E∪{w})−L_g(E)−(1/q)∫Σ_j A_j(x)dx
    = Σ_j ∫ A_j(x) (1_[j/q,(j+1)/q)({wx})−1/q)dx.
```
Here the new speed can duplicate an old one: its actual effect is zero, still consistent. Write J_j(t)=A_j(t−)−A_j(t+) for actual jumps at t modulo one. All endpoints are rational. Let L be a common denominator and define B=Σ_(distinct t)(Σ_j |J_j(t)|)^2, the **physical squared boundary budget**, not a count of all grid cells. Let
```
C_q = 1/π² Σ_(n≥1) |sin(π n/q)| / n^(3/2).
```
Uniformly for all E and all g, averaging w over a complete period L of wD(w),
```
E_w |wD(w)|² ≤ C_q² B.
```
At the p0 indicator g=1[m=0], A_j=1_(B_j) for exactly-one-miss arcs. With V their total component count, B≤4V, hence E|wΔ_w|²≤4C_q² V. C_q≤ζ(3/2)/π²; the convergent explicit series gives approximately C_7≈0.161, so the coefficient is approximately 0.104 or smaller (the series, rather than its decimal, is the rigorous constant). This holds for every core, even highly resonant and dilated ones. It is the square-root-scale statement requested in S29.

## Proof via finite frequency collisions
Let F_j be the centered periodic primitive of sector_j−1/q, as in the preceding S28 proof. Integration by parts of a step function on a circle gives wD(w)=Σ_(t,j) J_j(t) F_j(wt); w=0 is interpreted by the right side, which equals zero because jumps sum to zero for every j. Its continuous Fourier series is absolutely convergent, with zero constant term and nonzero coefficient c_(j,n) of magnitude |sin(πn/q)|/(2π² n²). For fixed n≠0 put b_(t,n)=Σ_j J_j(t)c_(j,n). The n-term is Σ_t b_(t,n)e(nwt). In the finite cyclic Hilbert space of W uniform mod L, orthogonality of characters gives squared norm Σ_s |Σ_(t:nt=s mod1)b_(t,n)|². Each fiber has ≤gcd(|n|,L)≤|n| distinct t. Cauchy-Schwarz bounds this by |n|Σ_t |b_(t,n)|²≤|n| |c_(j,n)|² B. Now Minkowski across all nonzero n, justified by absolute convergence, yields ||wD||2≤ C_q √B. The even stronger core-specific constant replaces sqrt(|n|) in the sum by sqrt(gcd(|n|,L)); n divisible by q has zero coefficient. No assumption of independent Fourier modes across n, random endpoints, AP structure, or coprimality is needed.

For p0, disjoint one-miss arcs imply at most two nonzero endpoint events at a physical location and total 2V endpoint incidences. Thus B≤2·2V. For a general g, let K=max_m |g(m−1)−g(m)|. Each A_j value is bounded by K and each distinct endpoint jump is at most 2K per sector. Consequently B≤4q²K² · #distinct breakpoints; this closes the uniform square-root-in-cells estimate for every moment polynomial from THM-534. In practice use actual named jump weights, not this worst bound.

## Optimal order and limits
Under physical dilation E→mE, labels pull back along the m-fold circle cover. Its arc count V multiplies by m, and for w=mu, D_(mE)(mu)=D_E(u) by change of phase. In a complete period mL, the fraction 1/m divisible by m alone contributes m E|uD_E(u)|² to the full second moment. Any base with nonzero deviation therefore gives a linear-in-V lower bound on the second moment for its dilations; the exponent cannot improve uniformly. It also shows a uniform pointwise O(√V) bound false: one resonant residue with nonzero D creates wD of order V. Those exceptional residues must be handled separately for hp0cap. For a target η and w≥R, the proportion of bad residues is at most C_q² B/(Rη)² plus a partial-period fringe for actual finite intervals, not a certificate that all w satisfy the cap. The result is valid for the *actual* L_y functional and not just p0.

## Finite verification
378 complete-period cases: q=3,5,7; every nonempty subset of speeds 1..6 plus zero, g indicator and g(m)=(m−2)^2. Computed F_j using integer numerator scale 2q²L; all passed the estimate. 1,944 individual dilated residue replays, m=2..5 and consecutive core 0..q−1, confirmed wD=m·uD and linear lower bound. Largest tested moment²/B≈0.009997976861831457. At q=7, m=5, second moment 0.41181230444105077 vs base 0.08064973699230259; boundary budget 58→290. Numerical display of exact-scaled sums, not exact decimal claims.
Series truncation at 100000 with elementary tail ≤2/√100000 before division by π² gives approximate upper estimate 0.1609727250738664; analytic series is the certified bound.

## Three independent archive connections
1. [THM-2306 owner-normalized first collision shell](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2306-owner-normalized-disjoint-support-and-first-collision-shell.md): disjoint-support gluing needs the actual first overlap, not just labels. Here the physical fiber nt=s is the collision register; the exact gcd tariff shows which harmonic dilations lose orthogonality.
2. [THM-2421 all-clock septimal ancestry endpoint detector](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2421-all-clock-septimal-ancestry-endpoint-event-detector.md): weighted endpoint carry histogram is stronger than integrated zero tests. Our B retains all labeled jump weights; an arc count alone cannot price the L_y functional.
3. [THM-2510 truncated Radon tight frame and integral dipole boundary](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2510-truncated-radon-tight-frame-and-integral-dipole-boundary.md): exact Parseval on the actual receiver rather than all inputs at once. Here each dilation has a tight character frame on *its image*, with explicit preimage multiplicity; obtain L2 by summing norms, not asserting mutually orthogonal n layers.
Peer bridge: [Euclid's marked signed Petersen double-cover spectrum](https://github.com/eliottcassidy2000/each-problem/commit/7264714d8c7f019397d4e0b475d47683f495b8e0) loses a negative alternating mode under quotienting. The present physical fiber compression likewise must not erase the phase weights; it controls their norm rather than reconstructing them.

S29's empirically suggested L2 subproblem is proved. The remaining deterministic resonance discharge and scalar extremality remain open.
