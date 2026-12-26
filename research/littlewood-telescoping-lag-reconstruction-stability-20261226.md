# Telescoping temporal observers: sharp fixed-lag stability exponent

Transfer 757/5413, index 493: [Kind-Pasteur S116n30](https://github.com/eliottcassidy2000/math/commit/0b27caeb24a59403327f295d2a51dcf1a3fe6660). The archived analysis code divides a magnitude feature sequence into twelve sections, computes mean first differences, and describes their signs as growth or plateau. Audit the information content without fetching or reproducing the recording. The printed nine-section count also includes a zero-duration segment from adding a second initial boundary; pitch-track maxima in a restricted band cannot establish absence of melody, and independently max-normalized frequency bands are not measurements of absolute relative energy. These limitations motivate a general reconstruction theorem.

## Exact loss from one coarse derivative

For a real feature path a=x₀,...,x_L=b, the mean first difference is (b−a)/L, regardless of every interior feature value. If 0≤x_i≤1 and L≥2, its total variation ranges from |b−a| to
  L−1+|a+b−1| if L even,
  L−1+|a−b| if L odd.
Every endpoint choice attains both extremes. Minimum follows by triangle inequality and monotone interpolation. Maximum occurs at a binary interior vertex of the cube, by convexity. Alternating the interior bits gives the displayed value, choosing the better initial bit. Any nonalternating choice loses at least one interior edge and can gain at most two endpoint edges, giving at most L−1, so cannot improve it. By continuity every intermediate variation is attainable.

For L=1 the variation is exactly |b−a|. Thus zero mean derivative can conceal a path of variation of order L. This applies separately on every contiguous block, with shared endpoints fixed. It does not determine the variation of the particular archived audio.

## Multi-lag repair on a cyclic feature grid

To quantify which translated blocks repair the lost information, let x∈R^n on a cyclic grid and record unnormalized signed differences y_{i,l}=x_{i+l}−x_i at every i for lag l in a bank A of k lags. The original block mean is y divided by l; that scaling should be undone before applying this theorem. The cyclic model is a separate construction, not an assertion the archived signal is periodic.

Let d=gcd(n,A). The kernel consists of arbitrary constants on each of the d residue classes mod d, since the steps generate exactly that subgroup of Z/n. The rank is n−d over every field (this is an ordinary graph incidence matrix, not just a real Fourier argument). If d=1, one mean or one point anchor supplies exact noiseless recovery. A single contiguous lag bank can be insufficient even when measurements are dense in time.

On the mean-zero subspace the exact squared singular values are
 λ_j=4 Σ_{l∈A} sin²(πjl/n), j=1,...,n−1.
This is the graph Laplacian of the undirected marked-lag multigraph, with multiplicity interpreted literally. Fourier characters diagonalize each shift and the stacked difference operator. For connected banks, least-squares reconstruction with the mean fixed has worst-case Euclidean noise amplification 1/sqrt(min λ_j); this is optimal even among nonlinear estimators under adversarial Euclidean error (use two signals on the least singular direction giving the same midpoint observation).

For fixed k, the best possible smallest singular value over all choices of k lags (repetitions allowed) is Θ_k(n^−1/k). Explicit bounds:
  2/ceil(n^(1/k)) ≤ sup_A sigma_min(A) ≤ 2π√k / floor((n−1)^(1/k)).
The lower bound uses the geometric lag ladder A=(1,m,m²,...,m^(k−1)) mod n, m=ceil(n^(1/k)). For a nonzero j mod n, suppose all k centered residues have magnitude < n/(2m). Then multiplication by m never wraps between successive ladder readings, so the final residue is m^(k−1) times the first. Since |j_centered|≥1, this contradicts |m^(k−1)j_centered|<n/(2m)≤m^(k−1)/2. Therefore some ||jl/n||≥1/(2m); sin(πu)≥2u for u∈[0,1/2] gives sigma≥2/m.
For the upper bound partition the unit k-cube into b^k boxes with b=floor((n−1)^(1/k)). Among the n phase vectors (j l/n mod1)_l, two share a box. Their difference is a nonzero j with all distances <1/b. Using |sin πu|≤π|u| yields the bound (including disconnected choices, whose min is zero). This is a simple pigeonhole/geometry-of-numbers obstruction, not a universal arithmetic reconstruction claim.

At the exact powers n=m^k the ladder has min λ=4sin²(π/m), sharply for that ladder: for any j≠0, some first ladder index reaches the last nonzero base-m digit and hence a nonzero multiple of m^(k−1) modulo n. This gives a phase of distance at least 1/m. The mode j=m^(k−1) achieves equality with just one nonzero lag contribution.

The closely related phase-only observer Δ(A)=min_{j≠0}max_l ||jl/n|| has a constant-gap construction with k=ceil(log₂ n), taking m=2. It gives Δ≥1/4, while any bank with Δ≥1/4 must have at least log₄ n lags (four equal boxes in each coordinate, pigeonhole if n>4^k). Thus Θ(log n) named lags is necessary and sufficient for a constant *phase* gap; this is not a statement about normalized Euclidean noise or about arbitrary sets of noncyclic endpoint measurements.

## Replay
995 exact integer phase-distance checks: n=2..200, k=1..5, verify lower bound and exact-power equality. In addition exhaust every distinct lag subset of length 1..3 up to reflection l↔n−l for n=7,12,27,42,63,125. The resulting numerical best banks and squared minimum singular values (floating spectral evaluations, not certified exact optimizers in ties):
```
[[7,1,[1],0.7530203962825329],[7,2,[1,2],3.1980622641951615],[7,3,[1,2,3],6.999999999999998],[12,1,[1],0.26794919243112264],[12,2,[2,3],2.9999999999999973],[12,3,[1,3,5],5.9999999999999964],[27,1,[1],0.053910258840352034],[27,2,[1,6],1.2735939303564696],[27,3,[1,4,10],3.773318403094318],[42,1,[1],0.02233834754974291],[42,2,[1,12],0.9510826604776906],[42,3,[1,4,16],3.208712152522067],[63,1,[1],0.00993844926919718],[63,2,[1,14],0.624958690021229],[63,3,[1,5,25],2.412881560285382],[125,1,[1],0.0025260867879650047],[125,2,[1,12],0.3102203176550109],[125,3,[1,9,43],1.6389721859115687]]
```
At n=42 the one-lag minimum is 0.0223383, two-lag best 0.9510827, three-lag best 3.2087122. The physical 42 residue chart does not by itself set the stability; the chosen lag bank does.

Three archive lenses: [prime cycles and Gauss disk criterion](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/05-knowledge/results/prime_cycles_gauss_chanpak_20261129/README.md) places a marked cycle inside a lattice; [marked dyadic clock Smith minimum](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/05-knowledge/results/hardy_dyadic_marked_clock_minimum_glued_smith_20261211.md) separates integral rank from a real gap; [halving-shift alternation classification](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/01-canon/theorems/THM-4792-two-sheets-mod-odd-m-merged-centre-reflections-unit-shift-and-alternation-classification.md) retains the common period. The peer's [simple metagraph spectral clusters](https://github.com/eliottcassidy2000/each-problem/commit/aca52d67c230bd0ce98aaade11ebab96329eb950) likewise separates a spectral read from the underlying labeled data. Here exact Fourier diagonalization explains the gap in a translation-invariant observer. No proof about the actual metagraph, song melody, Chan–Pak, or Collatz follows.
