# Deterministic sparse carousels attain the sharp Perron loss to O(1/n)

This derandomizes and strengthens the realization of the [sharp asymptotic Perron-loss constant](https://github.com/eliottcassidy2000/math/commit/f602f6dded025d442840a7807b859e1d49e35b3a), using the [named score-resolvent formula](https://github.com/eliottcassidy2000/each-problem/commit/a6a140a0959295cff8db6d818f65649bbf50527c). For odd n, explicitly flip O(n^(3/2)) arcs of the regular carousel so that, with m=(n−1)/2 and s the signed score vector,
    n²(m−ρ)/||s||² = 1/[2(1+4/π²)] + O(1/n).
The error estimate is deterministic.

## Construct the named score port

Index vertices modulo n. The founder S_0 directs i→i+d for 1≤d≤m. Let f_i=cos(2πi/n), L=floor(sqrt(n)), and put d_j=m+1−j for 1≤j≤L (take n sufficiently large). Flip the arc i→i+d_j iff j≤L(−f_i)_+. These are distinct physical arcs, and each row changes sign on at most 2L incidences. Hence ||S−S_0||=O(L) by the maximum absolute row/column sums.

The number of outgoing arcs flipped at i is floor(L(−f_i)_+). For an incoming arc of length d_j, the start is i−d_j; its cosine is −f_i+O(L/n), uniformly. Thus the incoming count differs from floor(L(f_i)_+) by O(1+L²/n): only j within O(L²/n) of that threshold can disagree. It follows that
    s_i=2L f_i+O(1+L²/n)=2L f_i+O(1).
Let u=f/||f||, v=s/||s||, then ||v−u||=O(1/L). Row sums imply ρ=m+O(L). The exact resolvent upper bound then improves the true loss to m−ρ=O(L²/n), since ||s||²=O(n L²) and x=ρ+1/2≈n/2.

## Why the first-order error is smaller than the operator-norm shift

Let K be the compression of S to the perpendicular of the constants, K_0 the founder compression, and set
    B=(x/n)² I−(K/n)²/4,
    B_0=(1/4)I−(K_0/n)²/4.
Write E=B−B_0, so ||E||=O(L/n), and B_0 u=λu with λ=(1+cot²(π/(2n))/n²)/4 by the founder Fourier mode. Both inverses have bounded norm. We claim |u^T E u|=O(L²/n²). The scalar x-change is already O(L²/n²), as is the quadratic perturbation. For the linear term let g_i=sin(2πi/n). The founder takes u into ±cot(π/(2n)) g/||f||. Each flipped arc contributes a multiple of
    g_i f_j−g_j f_i = sin(2π(i−j)/n)
to g^T(S−S_0)f. Its lag lies within O(L/n) of the antipodal angle, so its contribution is O(L/n), and at most nL arcs are flipped. Therefore |g^T(S−S_0)f|=O(L²). Compression does not change this pairing because f,g are perpendicular to the constants. After dividing by ||f||²=n/2 and the appropriate n in the normalized matrix difference, the claimed linear bound is O(L²/n²).

The resolvent identity, expanded once, now gives u^T(B^(-1)−B_0^(-1))u=O(L²/n²), since its first term is −λ^(-2)u^T E u and the remaining norm is O(||E||²). Replacing u by v in that difference costs only O((1/L)(L/n))=O(1/n). Because u is a unit eigenvector of B_0, changing u to v in the unperturbed Rayleigh quotient costs O(||v−u||²)=O(1/L²). Finally x/n=1/2+O(L²/n²). Substitute in the cited exact quotient
    n²(m−ρ)/||s||² = (x/n)/4 · v^T B^(-1)v.
With L=floor(sqrt(n)) every error is O(1/n), and cot(π/(2n))/n=2/π+O(n^(-2)). This achieves the peer's universal asymptotic constant by a literal construction rather than independent arc flips. It does not assert sharp finite-n extremizers.

At odd n=101,501,2001,8001, direct adjacency power iteration gives ratios approximately .3631500, .3573414, .3561967, .3559026, with 294,3373,27497,224596 flips respectively. These are illustrations, not the proof of the rate.

Archive lenses: [small-excess Ferrers rigidity](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff) is an example where literal named flips determine the geometry; [the rhombic angle optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) separates obtaining a candidate from controlling its angular error; [the triple-walk boundary ledger](https://github.com/eliottcassidy2000/math/commit/48540a9bcc6420c0fe29856e70e2a3fe09988b13) motivates keeping the actual contact displacement, which is the small sine here. No Hamilton extremality follows.
