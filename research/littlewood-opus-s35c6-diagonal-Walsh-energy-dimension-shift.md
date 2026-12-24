# Opus March S35c6 transfer: diagonal Walsh energy and exact dimension shift

2026-12-24 · pass 373/5,413 · manifest index 109/raw 110. [S35c6 source](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093). The archive derives the odd-order off-diagonal transfer coefficient from a restricted two-rooted-block calculation, then asks for the diagonal spectrum and n=7 degree-three replay. This note supplies the replay (a counterexample to the no-component-dependence generalization), the diagonal covariance spectrum, and an unexpected exact dimension-shift identity.

## First correction: the two amplitudes at n=7

Let x_ij=+1 for i→j when i<j, −1 otherwise. For M[0,1] the archived universal prediction at n=7,d=3 is 1/16 in absolute value. The [all-order signed-cut contraction](https://github.com/eliottcassidy2000/each-problem/commit/f50996aa3c5ad913e91a9a6087e5d29480af9d25) instead predicts 2^f times this value, f the number of unrooted positive even paths. The archive's n=5 bank has f=0 at nonzero degree three, so cannot test the factor.

Directly enumerate all 7! permutations, retaining those with consecutive 0,1 and placing the cut between them. Each contributes (−1)^t times the sign product of selected noncut edges, t the cut index (zero-based).
* S={02,34,45}: one rooted edge and one free two-edge path gives integer coefficient 4, hence +1/8 after dividing by 2^5.
* S={02,23,34}: one rooted three-edge path gives integer coefficient 2, hence +1/16.

Both have the same degree and valid anchors. Exact replay confirms the extra unrooted-block orientation factor, not the all-size no-r-dependence claim. The source's symmetry theorem remains correct.

## Diagonal definition and coefficients

Let D_v(T)=sum over directed Hamilton paths P of (−1)^pos(v,P), position zero-based. For odd n, sum_v D_v=H; for even n this sum is zero. Write d=|S|, m=n−d, for a support S. Let C_v(S)=2^(n−1) hat D_v[S]. A path union includes singleton blocks. Choose a traversal for each block, let epsilon be their joint sign relative to increasing labels, and let j_v be the marked vertex index within its block (starting at zero).

* Odd n: only all-even-edge-length blocks are allowed. If r positive-length blocks occur, C_v=epsilon (−1)^j_v 2^r (m−1)! for every v. The sign is orientation-independent.
* Even n: exactly one odd-edge-length block is necessary; it must contain v. With r positive even blocks, C_v=epsilon (−1)^j_v 2^(r+1)(m−1)! on that odd block, zero off it.
* All other coefficients vanish.

These are the one-mark cases of our [multipoint position-character transfer](https://github.com/eliottcassidy2000/each-problem/blob/e37428501e4488b2e836b9006a8cba986c471693/research/littlewood-opus-s35-multipoint-position-character-Walsh-shuffle.md). For clarity, the proof is direct. Contract every selected path; unmarked odd-edge blocks cancel on reversal, while reversing a marked odd block flips both its orientation sign and marked position parity, so contributes the same signed term. Each remaining unmarked block has an odd vertex count. In the signed position sum, placing the marked block after j other blocks gives an additional (−1)^j, with (m−1)! orders for each j. Summing j=0,…,m−1 gives 1 if m is odd, 0 if m is even. Hence all-even supports survive only at odd n, and the single marked odd block only at even n. This proves the source's diagonal trace identity and corrects its uniform-amplitude extrapolation (e.g. at n=7,d=4 the rooted amplitudes for P4 vs P2+P2 are 1/16 vs 1/8).

## Exact energy and pair covariance

For d≥0 let
    H_(n,d) = sum_{|S|=d} (hat H[S])²,
    D_(n,d) = sum_v sum_{|S|=d} (hat D_v[S])².

The degree-d expected Gram matrix G_(n,d) of the vector of diagonal Fourier pieces is invariant under all relabelings. (For d>0 it is literally covariance of that degree.) Write A(t)=(1+t²)/(1−t²).

First, for every n and d, the unrooted energy is
    H_(n,d) = n! m! / 4^(n−1) · [t^d] A(t)^m.
Only even d contribute. To see this, each singleton block contributes 1; an even nontrivial block on ell+1 labels contributes 1/2 in the labeled EGF, multiplied by 4 for the square of its two orientations. With x tracking blocks and t edges, these per-block weights form x A(t). Distinct blocks have exponential assembly factor 1/m!; multiply by n! and by (m!)²/4^(n−1). This counts actual named supports.

**Odd n, even d:** For each valid unrooted support, all n diagonal coefficients have magnitude |hat H[S]|/m; they sum to hat H[S] because an alternating odd-vertex block has signed sum 1, and there are m such blocks. Consequently
    D_(n,d) = n H_(n,d)/m².
The two eigenvalues of G_(n,d) are
    trivial direction: H_(n,d)/n,
    standard subspace (multiplicity n−1): (n²−m²) H_(n,d)/(n(n−1)m²).
Equivalently every diagonal entry is H_(n,d)/m². At distinct vertices the entry is (H_(n,d)−D_(n,d))/(n(n−1)). These are signed correlations, not a statement of independence. At d=0 this is a second moment with zero standard sector; centered covariance starts at d>0.

**Even n, odd d:** The unique odd-edge block of size ell+1 contributes squared two-orientation weight 4 times the labeled factor 1/2, and its coefficient vector has squared norm multiplied by ell+1. Its block generating series is therefore
    x · 4t/(1−t²)² = x A'(t).
Every other block contributes x A(t). After the (m−1)! assembly denominator and squared amplitude, the result is
    D_(n,d) = n! (m−1)! / 4^(n−1) · [t^d] A'(t) A(t)^(m−1).
The total diagonal coefficient sum is zero (an even-vertex odd path alternates to zero), so the trivial eigenvalue is zero and the standard eigenvalue is D_(n,d)/(n−1). No other degrees contribute.

Use A' A^(m−1)=(A^m)'/m to obtain the **exact dimension shift**
    D_(n,d) = 4(d+1)/((n+1)m²) · H_(n+1,d+1),    n even, d odd.
Thus the whole diagonal vector energy in even order is read from the ordinary scalar Walsh energy in the *next odd order*. This is a degreewise norm identity, not a deterministic bijection of the actual tournament values.

## Exact replay

For n=2,…,7 enumerate all n! permutations, then all subsets of their n−1 consecutive edges. Accumulate the signed integers 2^(n−1)hat H[S] and 2^(n−1)hat D_v[S] for every v. Separately compute the coefficient formula for A(t)^m using integer polynomials. Compare the total H energy, total vector D energy, one diagonal Gram entry and one off-diagonal Gram entry in every degree. All 108 exact comparisons pass. The distinct supports visited are 2,7,34,206,1486,12412 for n=2,…,7. The n=7 signed-cut counterexample above is independently replayed from 7! permutations, no background sampling.

As reproducible check, scaled by 4^(n−1), the D energy arrays at n=6 and n=7 are respectively (0,69120,0,34560,0,8640) and (3628800,0,1693440,0,423360,0,70560). The n=7 scalar H array is (25401600,0,6048000,0,544320,0,10080); for n even, the scaled D array equals (d+1)/((n+1)m²) times the scaled n+1 H array at degree d+1.

## Cross-index

* [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): a fixed-span read can fail when the degree grows. The diagonal energy's m-dependent conversion explicitly retains degree.
* [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): the derivative here is an exact marked-block transition between neighboring sizes, not an approximate flow.
* [Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): low-degree score reads and higher-cycle contributions are separated by the degree formula.
* The [peer dyadic covariance spectrum](https://github.com/eliottcassidy2000/each-problem/commit/055f6dfc250641c5b67e0c7f20f2accd73596b25) prices a distinct complete translation register. The recent shared-prefix observable result distinguishes an observable forgetting phase from a joint register; likewise here sum_v D_v loses the whole standard sector. (This link proves the register mixing-scale result, not a tournament covariance theorem.)

Next test: can one recover the diagonal standard modes from a small named tournament deletion bank, with the exact energy conversion as a baseline?