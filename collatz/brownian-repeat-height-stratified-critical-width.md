# Height stratification strengthens the critical-width Collatz repeat test

Use the shortcut Collatz map T(x)=x/2 for even x and (3x+1)/2 for odd x. Let β=log₂3, α=1/β, H=H₂(α), and g=π²(β−1)/(2 ln 2). Consider k steps whose cumulative log₂ slope S_j lies in [0,B] for 0≤j<k, with S_k=−δ<0 and δ≥k^(−(1/H−1)). Suppose the terminal step fails to descend below the initial positive integer. Then for large k there is a physical repeat before k whenever

    B ≤ c(log₂ k)^(1/3),     c < 5.774035420… .

Precisely the constant is (g/(H T_*))^(1/3), where T_*=(1−H)λ_* and λ_* is the unique point in (0,1) solving

    (1−H)λ_* = (4H/27)(1−λ_*)³.

Numerically λ_*=0.455066212482… and T_*=0.022773548698…. The proof combines the [carry-weighted bin count](https://app.slack.com/archives/C0CR5PHT4LR/p1798394798477559) with an **unweighted stratification that discards rarely visited low levels**. The output is a repeat; it does not exclude a positive cycle or prove ordinary Collatz.

## Common estimates

We may enlarge the containing strip to B=c(log₂ k)^(1/3), so B tends to infinity. Write U=log₂ k and define λ∈[0,1] by

    W = Σ_(t<k) 2^(−S_t) = k 2^(−λB).

In normalized coordinates the additive contribution at an odd step t is 2^(−S_t)/3. The terminal failure implies x₀≤C W/δ by the affine formula and 2^δ−1≥(ln 2)δ. At a time t with S_t≤hB, x_t≤C' W 2^(hB)/δ. Thus at such starts a parity word of length

    L(h)=ceil(U/H+(h−λ)B+C₀)

determines x_t uniquely: the bound is strictly below 2^L(h), and each shortcut parity word fixes a unique residue modulo 2^L(h), by induction on the parity length. This holds uniformly for all h∈[0,1], and with O(1) rounding for a unit bin whose upper bound is at most B+1.

Under Bernoulli tilt α, a word of length L and log-slope displacement D has probability 2^(−HL+κD), where κ=log₂(α/(1−α))/β>0. We use the [Brownian killed-strip count](https://app.slack.com/archives/C0CR5PHT4LR/p1798394717071469): for fixed ε>0, width b→∞, survival of L steps costs at least (g−ε)L/b² bits, up to O_ε(1). To make the language estimate apply to words with an *unspecified* starting height, cover the starting strip by a grid of O_ε(1) points, round the start, and expand the strip by a relative O(ε) amount. For a fixed start the functional CLT on blocks of length ceil(T b²) gives the Brownian survival upper bound uniformly over that compact interval of starting positions. The Dirichlet sine series bounds Brownian survival by C exp(−π²(β−1)T/2). Fix large T, then multiply block bounds using the Markov property; absorb the grid expansion by enlarging ε. Hence for D≥−O(log B), the number of surviving words is at most 2^(HL−(g−ε)L/b²+O(log B)), uniformly for the finitely many widths used below.

## Two banks

**Weighted bank.** Apply the earlier carry-weighted selection by unit height bins, with the padded lengths L_j=ceil(U/H+j−λB+C₁) for starts in [j,j+1). Discard the final O(log k) possible start indices; their total weight is o(W). Keep starts whose endpoint reciprocal weight is at most 4(J+1) times their initial weight, with J=1+floor B. Every endpoint has at most J preimages (one per bin), so bad starting weight is at most W/4. Some bin has Ω(W/J) good weight and thus Ω(W2^j/J) good starts. Their words satisfy D≥−O(log B); survival width is B. The log₂ ratio of possible words to available starts is at most

    (1−H) λB − (g−ε)U/(H B²) + O(log B).

Indeed log₂(W2^j)=U+j−λB and j≥0. A strictly negative leading term implies a physical repeat.

**Stratified bank.** Fix a large integer m independent of k and let v_i=i/m (i=0,…,m). Choose P=(1+U)^3 and thresholds T_i=k/P^(m+2−i) for i=1,…,m. Let i be the first index at which at least T_i of all preterminal sites have S_t≤v_i B. Such an index exists since v_m=1. Put u=v_(i−1), v=v_i and L=L(v).

Among the length-L windows with both endpoints preterminal, the number A of starts below or at vB is at least T_i−L. The sum of displacements over these starts is at least −L B. To see this, truncate S_t from above at vB and telescope the sum of its L-step shifts over all starts; the end effect has magnitude at most L B. A start above vB has nonpositive truncated shift. Below or at vB the true shift is at least its truncated shift. Therefore at least (A−LB)/(B+1) of the low starts have true displacement ≥−1.

If i>1, fewer than T_(i−1) visits lie at or below uB. A visit spoils at most L+1 windows. Discard every window meeting those visits, at cost at most (L+1)T_(i−1), negligible versus T_i/(B+1) since P≫(L+1)(B+1). When i=1 no such discard is needed. The surviving starts number at least k/poly(U), and each corresponding word stays in width b=(1−u)B. In this bin the log₂ ratio of allowed words to starts is at most

    H(v−λ)B − (g−ε)U/[H(1−u)² B²] + O_m(log U).

After multiplication by (1−u)², the positive coefficient is at most

    max_(0≤s≤1) H(s−λ)_+(1−s)² + O(1/m)
    = (4H/27)(1−λ)³ + O(1/m).

The maximum occurs at s=(1+2λ)/3. This second bank is strongest when λ is large: the reciprocal carry mass is then small relative to k.

## Combining the banks

At each k we use whichever bank has the smaller required coefficient. Uniformly in the actual λ, the coefficient before B after the respective rescaling is at most

    min{(1−H)λ, (4H/27)(1−λ)³} + O(1/m) ≤ T_*+O(1/m).

The first term increases and the second decreases, giving the unique stated crossing. Because c is strictly below the claimed constant, first choose m large and ε small using that fixed margin. The winning ratio is then exponentially small in U^(1/3), dwarfing all polynomial-in-log losses. Two physical starts have the same length-L parity word and both actual integers are below 2^L, so they are equal. This is a deterministic implication about every failed crossing in the stated sector, not a random model for an actual orbit.

## Archive cross-index

- [Finite parity-pair witness frame](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9528-L9540) separates named witnesses from their quotient. Here the count must leave two literal integer states, not merely duplicate phase words.
- [Signed Fourier far-element cutoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32903-L32915) keeps the size of the discarded piece explicit. Here each rare low visit spoils at most L+1 actual starts.
- [Protected branch sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70807-L70819) separates the carrier, the discarded branch, and the exact exit. The weighted and unweighted banks protect different branches of the same carry profile.
