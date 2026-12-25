# Erdős #142: uniform local rank-deficit bounds by residue-band packing

Sharpen the [stationary ranked-gap population bound](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b) using the literal [affine-strip capacity](https://github.com/eliottcassidy2000/each-problem/commit/e29eec35b54ec7ab742fdea7b1e64b0236717b46). Let L_j be the minimum span of an integer nondecreasing sequence with j gaps and no equal index/value midpoints. Write σ for its critical mean and B_j=σj−L_j. On a stationary critical gap sequence take centered partial sums D_j. Then E D_j=0, D_j≥−B_j and E|D_j|≤2B_j. Every allowed realization has the following stronger named capacity property: in a half-open residual band of width 1/2 the indices from any finite S form a 3-AP-free subset of S. Write R=α₃(S) for the largest such subset, M=|S|, and assume S nonempty. In particular R=r₃(M) if S is an arithmetic progression of M positive ranks, no matter its start or common difference.

## Uniform one-sided population bound

If B_j≤b for all j in S, every D_j lies in [−b,∞). Group residuals into consecutive half-unit bands starting at −b. To minimize their summed height above −b under cap R per band, fill the lowest bands first. With M=qR+r, 0≤r<R, the deterministic lower bound is
```
Σ_(j∈S)(D_j+b) ≥ R q(q−1)/4 + qr/2
                  = M²/(4R)−M/4 + r(R−r)/(4R).
```
Taking expectations puts Mb on the left, so M≤(4b+1)R. This replaces the earlier Markov constant by the packing constant, and remains valid at b=0.

For an arbitrary arithmetic progression P of N positive ranks, apply the bound to S={j∈P:B_j≤b} and use α₃(S)≤r₃(N). Therefore
```
#{j∈P : B_j≤b} ≤ (4b+1) r₃(N).
```
Uniformity in both progression parameters is literal. In particular the low-deficit ranks have zero upper Banach density and cannot occur with positive density even within a moving arithmetic progression of ranks. No uniform convergence of B_j to infinity is asserted.

## Lorenz bound for arbitrary selected ranks

Without a common cutoff b, use the two half-unit bands at each absolute-distance layer from zero. At most 2R points lie in each layer [i/2,(i+1)/2) in absolute value (resolve negative boundary points by placing them in (−(i+1)/2,−i/2]; the point zero is counted once). Rewrite M=2R q+r, 0≤r<2R. Filling lowest layers gives
```
Σ_(j∈S)|D_j| ≥ (2R)q(q−1)/4 + qr/2 ≥ M²/(8R)−M/4.
Σ_(j∈S) B_j ≥ M²/(16R)−M/8.
```
This also controls the sum of the M smallest deficits anywhere in a given ambient progression by using its r₃ as the capacity. For example every progression of N positive ranks has average B_j at least N/(16r₃(N))−1/8, with neither random positions nor uniform mixing required.

The cap uses the actual arithmetic obstruction: if i,j,k are equally spaced and all three residuals lie in a half-open or half-closed band of width 1/2, then D_i+D_k−2D_j is strictly between −1 and 1 and is an integer, because the affine part cancels. Thus a midpoint is forbidden. The greedily filled bins are sharp for the *capacity relaxation*, not asserted to be achievable by the stationary gap process.

Archive lenses: [the Farey collapse-rate envelope](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf) suggests keeping the physical progression when moving parameters; [dual resonance sectors](https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881) motivate charging each sector to one capacity rather than bounding a moment by a single cutoff; [fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) is a separate geometry where the width of a band matters before aggregate counting.

This is a constraint on ranked-gap deficits derived using r₃; it neither evaluates the critical mean nor supplies either signed power mean for r₃ itself. The [fixed-length asymptotic](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remains open.
