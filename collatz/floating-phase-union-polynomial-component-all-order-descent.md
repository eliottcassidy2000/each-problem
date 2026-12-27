# Common floating phase unions: an all-order Collatz extension with growing component allowance

This extends the [one floating arc theorem](https://github.com/eliottcassidy2000/math/commit/3fbac8dfe841b49adaca7cf2f8b0f1ff2c73e865). It inherits that theorem for the small-height range and the independently archived [explicit Padé bound](https://github.com/eliottcassidy2000/math/commit/d020f4eb39009ba606adbc266712f9d7d6e52c28). The cut is arbitrary and the union is common to the whole word. This is NOT unrestricted Collatz, nor a proof for signed forward and backward edits.

Write β=log₂3, δ=β−1, and use any cut a∈[0,1]. For r odd steps the unedited positions are b_j=max(j, floor(βj−a)), 0≤j<r; directions are either no edit or a backward shift by one. The resulting positions i_j must increase and satisfy j≤i_j≤floor(βj). Every edited rank has phase {βj−a} inside a single prescribed union of circular intervals of total length at most 0.30. Let x be a positive realization, k=ceil(βr) the first coefficient crossing, and L=ceil(log₂(64(x+1))). The allowed number M of connected components is

    M(L)=1                      for L<2^28,
    M(L)=3                      for 2^28≤L<2^1024,
    M(L)=floor(L^(1/8))         for L≥2^1024.

Then the ordinary shortcut orbit of x first drops below x at time k, except for seed 1,r=1 as in the original theorem. The thresholds are analytic safety cutoffs, not a practical finite certificate for two arcs at small heights. Crucially M is a function of the **seed-window** length L, not merely of the whole word length r: a hypothetical very long tape on a small seed must not be permitted to use arbitrarily many independent local intervals.

## Count names separately from occupancy

A length-L physical factor, including one slot of padding at either end, has at most L+3 unedited mechanical patterns and at most n=ceil(.631(L+2))+1 rank positions, as in the pinned floating-arc source. In cyclic order of those distinct phases, a union of M intervals has at most 2M transitions between membership bits. Thus its supported indices can be described in at most 2 Σ_{i≤2M} binom(n,i) ways (choose cyclic transition locations and an initial bit; the formula deliberately overcounts). For each support of size at most B(n), a factor has at most 2^B(n) independent backward edit subsets. This already counts jointly legal subsets without using any presumed legal separation. A factor may start at any rotation phase and need not start at one of the marked odd steps.

If |δ−p/q| is small with p,q coprime, a block of q consecutive rotation points is a translate of the q-grid up to displacement e=q|δ−p/q|. Enlarge each allowed interval by e on both sides. A circular interval of length w contains at most qw+1 grid points. Consequently one q-block hits at most .30q+(1+2qe)M named ranks, uniformly in rotation start. Partition the n positions into q-blocks and an arbitrary remainder, giving

    B(n) ≤ .30n +(2e + 1/q)Mn+q.

### Three free intervals after the first safety cutoff

Use the existing certified convergent 9126/15601 with |δ−p/q|<1683/10^12. Then 1+2qe<1.82, hence for M≤3, B(n)≤.30035n+15601. The support factor has base-two logarithm at most log₂14+6log₂n. Together with the mechanical factor, n≤.631L+4 and L≥2^28 give, with margin,

    log₂ P(L) ≤ .18960L.

For example the linear term is .30035×.631=.18952085; the remainder and logarithmic terms are each maximized relative to L at the lower endpoint, with combined contribution <.000061L.

### Polynomially many free intervals in the far tail

For Q=floor(n^(5/6)), Dirichlet's elementary pigeonhole argument gives a reduced p/q with q≤Q and |qδ−p|≤1/Q. In the current range q≥2 because δ is between 1/2 and 3/5. Apply the pinned Padé bound to q ln3−(p+q) ln2 (H≤2q). Upon dividing by ln2 and weakening the constants,

    |qδ−p| ≥ 2^−80 q^−5.

Hence q≥2^−16 Q^(1/5)≥2^−17 n^(1/6), while e≤1/Q. With n≥L/2, M≤L^(1/8), the block estimate gives

    B(n) ≤ .30n + 2^19 L^(1−1/24) + L^(5/6).

At L≥2^1024 the two error terms total <2^−22 L. The logarithm of the support and mechanical factors is at most 5 L^(1/8) log₂L, less than 2^−20 L on that range. Thus even this growing bank again has log₂P(L)≤.18960L. The binomial bound rather than a grid-position count is the exact combinatorial description, though the displayed cutoff only needs the simpler upper estimate for that binomial sum.

## The repetition is an actual integer state, not a Phase recurrence

For L<2^28 use the complete single-arc proof, including its finite prefix. Otherwise suppose the first crossing fails. The usual affine parity formula, with j≤i_j≤floor(βj) and i_j≥floor(βj)−2, gives x≤T^t(x)<16(x+t) before k. For clarity, the next odd position bounds the coefficient below by one before that position (and k does so after the final odd step); the earliest bound on the leading position of the most recent odd step bounds the coefficient above by 16. The additive carry inside the scaled state is Σ 2^(i_j)/3^(j+1)≤t/3. The same terminal calculation and pinned Padé estimate give x<2^70 r^5.27, so L≤78+5.27 log₂r. Every actual positive cycle of period q≥2 has minimum below 2^65 q^5.27 by the pinned product argument.

For the new ranges, 5.27×.18960=.999192<1 and L≥2^28 give P+L+12<r, P+6<x (using x>2^(L−8)), and 65+5.27 log₂P<L−8. Consider P+1 overlapping windows of size L starting at physical times 6 through P+6. All their starting states are below 32x<2^L. Two windows have the same parity word. Parity modulo 2^L determines the starting residue injectively (solve the affine parity formula with its odd multiplier); these equal residues are equal positive integers. The resulting cycle has period ≤P and minimum at least x, since all times before the crossing stayed at or above x. Its minimum is instead <2^(L−8)<x by the cycle bound; a period-one cycle is impossible. This contradiction proves the restricted assertion.

The extension is strict. For the latest cut a=0 and any r≥7, ranks 2 and 6 have individually legal backward shifts, and their phases differ by about .33985 on the shorter circle arc, so no single .30 arc contains them. Two arbitrarily short arcs suffice. Prescribing that full finite parity word fixes one residue modulo 2^k, which admits arbitrarily large positive realizations. This proves more than just an increase in the number of names for identical words.

## Three historical analogues

- [Two-plus-one ownership tree](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10923-L10931) separates a charged named assignment from its raw cover; here the transition code and occupancy have distinct costs.
- [W-band residual capacity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30933-L30942) shows why a cutoff belongs next to its quantitative margin. The earlier finite bridge is used only where the language is unchanged.
- [Polygon apex seam](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58577-L58584) separates a cyclic boundary choice from a local linear order. Closing the phase circle counts support changes; it does not certify a repeat of physical states.
