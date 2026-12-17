# A finite recurrent frontier for the 24-tile square-axis stretch

The fixed 24-tile layout has sides proportional to P=672 and Q=275. Require its two stretch multipliers to be squares x² and y²; budget X bounds x²y². This is not the growing square ladder. The [sharp gap and integral Pell step](https://github.com/eliottcassidy2000/math/blob/3b78489f082d9285ee3c6c3faf4eb0f52d64a096/research/mondrian-square-axis-scales-sharp-768-pell-gap.md) are due to Shannon's calculation, and [Heraclitus' two infinite subsequences](https://github.com/eliottcassidy2000/math/blob/21af361a2b462ff09090597a3bc905c6d9cc89ca/research/heraclitus_mondrian_square_axis_infinite_minimum_gap_interruptions.md) establish that the minimum gap both wins and loses infinitely often. The stronger statement here is that **the complete sequence of eventual record orbit labels can be computed by a single finite scan and repeats exactly**. That includes competitors not named by those two subsequences. The breakpoints themselves are not exactly geometrically spaced.

## Two registers and an exact comparison

Set D=PQ=184800, z=Px+√D y, N=P²x²−Dy²=P(Px²−Qy²), and λ=202119548401+470172621√D. This is an integral unit of norm 1, and the invertible map on (x,y) preserves gcd, so the argument works either unrestricted or with primitive roots. Denote d=N/P. For positive coordinates z>√|N|, with N≠0 because P/Q is nonsquare. The budget and aspect excess are
```
B(z,N) = (z² − N²/z²)²/(16P²D),
E(z,N) = 4r/(1−r)²,   r = |N|/z² .
```
Rank candidates by r, not by d. A simultaneous Pell step divides every r by λ², so *all comparisons and ties* persist exactly. Separate from that rank, the budget insertion order is eventually the order of z inside each period.

## Why only finitely many norms can ever compete

Take the known strict primitive reference orbit through (87,136), with |d₀|=32. Its consecutive budgets Bⱼ satisfy Bⱼ₊₁/Bⱼ→λ⁴, and its shorter normalized side sⱼ satisfies sⱼ/√(D Bⱼ)→1. If Bⱼ≤X<Bⱼ₊₁, any winning candidate has aspect excess |d|/s≤32/sⱼ, while s≤√(D X). Therefore |d|≤32λ²+o(1) uniformly for all sufficiently large budgets. In particular the explicit finite integer bound H=⌈32λ²⌉+1 suffices. This bound is for finiteness, not an efficient enumeration; tighter reference menus can shrink it.

For each 0<|d|≤H, reduce z by unique integral powers of λ to 1≤z<λ. Both z and its conjugate N/z are then bounded, so the possible integer coordinates are finite (they may be signed in the reduced chart). Advancing each representative far enough makes both coordinates positive. Along an orbit the stretch ratio is strictly monotone because N≠0, so the finite forbidden ratio list deletes only finitely many points; after a common threshold it has no effect. If requiring gcd=1, simply drop nonprimitive representatives. This is an effective reduction using exact quadratic-field comparisons.

## Compile one period, not a growing budget search

Let z₁<⋯<zₖ be the reduced coordinates and let Nᵢ be their norms. Distinct representatives have distinct z by irrationality. At level j, their budgets are exactly
```
Bᵢ(j) = [zᵢ⁴ λ⁴ʲ − 2Nᵢ² + Nᵢ⁴ zᵢ⁻⁴ λ⁻⁴ʲ]/(16P²D).
```
Leading coefficients are strictly ordered, also across the rollover since zₖ<λz₁. The finite set of correction terms gives an effective level beyond which the insertion order is 1,…,k in every block. This is a statement about integer budgets: each Bᵢ(j) is exactly (xᵢ(j)yᵢ(j))² for positive integer coordinates.

Set cᵢ=|Nᵢ|/zᵢ². The strictly earlier copies of a given orbit can be dropped. After inserting i at level j, the previously available candidates are represented by λ² cₕ for h>i and the new ones by cₕ for h≤i, with common factor λ⁻²ʲ omitted. Equivalently initialize with the best previous block at λ² min c, and scan against c₁,…,cₖ. Keep exact ties if desired. This is a fixed finite cyclic schedule of records, with bounded shifts from the geometric leading breakpoints. No claim is made that the scan has been enumerated for the huge conservative H above.

There is also a log-budget limiting law. In phase t=log X−4j log λ, the limiting breakpoint phases are log(zᵢ⁴/(16P²D)), modulo 4 log λ. Let m(t) be the winning coefficient from the corresponding compiled interval, including the λ² factor if it came from the previous block. Away from endpoints, √X·(aspect−1)→4e^(t/2)m(t). Consequently under a logarithmically uniform budget up to a growing cutoff, the limit is the pushforward of uniform phase on this one period. This is the multiplicative analogue of the additive CRT predecessor rounding law for independent linear multipliers, not the same distribution.

This note does not identify every record or improve the global Mondrian minimum. Exact integer spot check: advancing the two published seeds 25 periods preserves their gaps (−32,+5757), the ordering B₋<B₊<B₋(next), and the larger-gap seed's advantage over the preceding minimum-gap seed. The proof of a finite recurrent frontier does not use that finite check.
