# Six-layer occupancy transport: exact periodic far-height compiler and irreducible J receiver
Pass 112, record 3823, [Boxeph S42](https://github.com/eliottcassidy2000/math/blob/c7a74b3238b9a026923afb72b90627ec046ddb40/agents/broadcast/MSG-2335-from-boxeph-2026-07-16-boxeph-2026-07-16-s42-the-k9.md). The archive's 42-pair decomposition inflates the J constant and asks for joint cancellation. [Pass111](https://github.com/eliottcassidy2000/each-problem/commit/96d31aba4b9c286bc16991d37a52edc3c70ed2cc) replaced that with weighted boundaries. Here the full occupancy layer response is an exact periodic six-vector, and its six directions are genuinely independent even on one old AP8 core. Exact phase maxima sharply improve the crude tariff.

## Exact occupancy receiver for every scalar functional
For fixed nonempty integer core C, let N(t) be #empty sectors, 0≤N≤6, B(t,w)=1 if the new speed w hits an empty sector, p_j=Pr(N=j). Put
R_j(w)=w E[1_(N=j)(B−j/7)] for j=1,..,6; R_0=R_7=0.
Then for j=0,...,6, the exact occupancy probabilities after the new speed are
p'_j(w)=(1−j/7)p_j + ((j+1)/7)p_(j+1) + [R_(j+1)(w)−R_j(w)]/w.
This is literal flux along the six edges of the occupancy chain. Moreover for any f on {0,..,6},
E f(N−B) − E_ind f = Σ_(j=1..6)(f(j−1)−f(j))R_j(w)/w.
Thus one full marked vector controls every moment or polynomial dual simultaneously. The old unique-empty cover error is R₁/w; J error is Σ(2j−8)R_j/w. Higher powers of N introduce distinct weights; they cannot in general be inferred from only that first layer. The identities follow by conditioning on N and B∈{0,1}.

With old boundary x, each R_j is a weighted sum of G_s(wx) jumps where weights are 1_(N=j,s empty), the primitive from pass98. All boundary x rational with denominator dividing L=lcm(7|e|, e∈C nonzero) for unshifted sectors. Hence EVERY R_j(w) is exactly periodic in integer w modulo L; no asymptotic or histogram approximation. For a scalar lower-bound functional with independent value f∞>bar, exact scan of the L residues gives the precise worst coefficient and a finite cutoff. In each residue class a correction R(w)/w has a fixed sign and decreases in magnitude; testing only its first permissible far height suffices for lower-bound failure. This is a finite all-height compiler, not a claim the period is small for a fully general core.

## Exact integer replay and four all-height certificates
If boundary x=k/L, G_s knot value numerator g_(s,j)/49, and y=wk mod L, put h=7y, j=floor(h/L), r=h mod L. The linear interpolation numerator at scale 49L is
g_(s,j)(L−r)+g_(s,j+1 mod7)r.
All components R_j and their weighted J sum can therefore be computed using integer additions and multiplications. For each core, enumerate w residues 0..L−1.

|old core C|least period|min w Error_J|max w Error_J|w≥ threshold sufficient for J>432/91|
|---|---:|---:|---:|---:|
|0..7|2940|−1679/245|14106/1715|8|
|0..6,8|840|−5638/735|3457/490|6|
|0..6,9|1260|−5051/630|306/35|6|
|0,2,...,14|5880|−3358/245|28212/1715|15|

Every threshold lies at or below the first allowable far speed. Thus no further finite remainder check needed for these four cores (independently of the previous broader span12 result). 136 literal exact J sweeps (including extreme residues and repeats) agree with phase formula. Testing all proper divisors of L found the stated periods minimal for J, not merely allowed upper periods.
The original .2729D coefficient does not bound this J observable: at core 0..7, w=1659 the negative coefficient exceeds .979D in magnitude, and at w=384 the positive coefficient exceeds1.175D. Both actual w are large. This is not a counterexample to the J-floor, since true slack is ample on this core. It rejects applying the old small uniform number unmodified to J.

## Six layers genuinely needed on the actual AP8 core
For C=0..7,L=2940, the following six rows of the vector R at w=8..13, multiplied by 49L, are exact:
```
62300 21028 -12628 -27636 -33180 -17220
51345 48279   -756 -27636 -26670 -16800
27160 47600  15820  -5880 -26040 -16380
-42350 49224 37884   3528 -16590 -15960
16716 26544  39564   5292 -18900 -15540
-8498 23464  43008  19404  -6510 -15120
```
Their determinant is 191160901305679128441408000 (932 mod1009). So the six weighted directions really span six dimensions; no fixed real linear compressor to fewer coordinates can recover all seven occupancy probabilities for those six physical phases. Equivalently f's six consecutive differences are the natural dual coordinates; changing f by a constant leaves the error unaffected, but no further universal linear redundancy is available. This is a linear rank theorem, NOT a bit or nonlinear compression lower bound. Rank6 also verified on the two near-AP cores in the table.

## Roots
- [S41 marked J weighted primitive](https://github.com/eliottcassidy2000/each-problem/commit/96d31aba4b9c286bc16991d37a52edc3c70ed2cc): precise functional; now full occupancy chain.
- [S316 integral staircase](https://github.com/eliottcassidy2000/each-problem/commit/ddbcdcd648d2292ec8c4e015b04d4d3becd074ed): the divergence/primitive is an invertible marked coordinate change up to the expected constant mode.
- [S29 character-sector inversion](https://github.com/eliottcassidy2000/each-problem/commit/51da3f8a46783f0090c40296f7c2345dc44b71d4): exact periodic frames can separate otherwise pooled observers.
- Peer S221 pair coincidence versus literal sector labels, S172 torus deck labels, S169 cubic sampling rank and S150 path-cover triangular mean transfer all motivate keeping the signed occupancy strata. This gives a concrete higher-layer response to the previous S41 handoff.

No closure of all general cores, K6, or LRC14.