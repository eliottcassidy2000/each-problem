# Exact first-prefix read threshold for support Dirichlet profiles

Corpus revisit 127, actual missing range chunk 13, lines 3593–3918: Berggren frame transport, level-three modular tetrahedron and 24-cell, Egyptian widths, harmonic versus angular mass, support-Dirichlet atlas, and cycle-to-path compression. The observer here is an actual arithmetic support, not the experiential or psychological interpretation.

## Main theorem

For A⊂N and real s>1 let D_A(s)=Σ_{n∈A} n^{-s}. For each N≥1 define σ_N by

    f_N(σ_N)=1,    f_N(s)=Σ_{j≥1}(1+j/N)^(-s).

The equation has exactly one solution in (1,∞). Reading the exact single scalar D_A(s) determines the N membership bits 1_A(1),...,1_A(N) for *every* support A iff s>σ_N. Furthermore in that regime the exact minimum separation between scalar values of supports with different N-prefixes is

    g_N(s)=N^(-s)(1−f_N(s)).

Worst-case additive read noise of magnitude strictly below g_N(s)/2 is correctable, and at g_N(s)/2 two prefixes are indistinguishable.

Put a=log 2 and c=3a²−25a/12. Then

    σ_N=a(N+3/2)+c/N+O(N^-2),
    c=-0.00269758441194878...

The maximizing noise radius over s>1 for N→∞ is asymptotic to

    N^(-σ_N)/(e N log N),

attained asymptotically at s=σ_N+1/log N. Thus a precision threshold and a scale threshold are separate: the exponent needs to grow linearly with the desired prefix length, and the additive noise must shrink much faster.

## Exact proof of the threshold

For s>1 the function f_N(s) is continuous and strictly decreasing from infinity to zero. It is strictly increasing in N at fixed s, term by term. If two supports first differ at index j≤N, their scalar difference, after ordering the sign, is at least j^(-s)(1−f_j(s)). For s>σ_N this is strictly positive and is ≥g_N(s), decreasing with j≤N. Opposite full tails at index N achieve equality. Greedy membership decoding thus works; equivalently the compact scalar sets for the 2^N prefixes are separated by the gap. The noise statement follows directly from that attained minimum.

Conversely if s≤σ_N, then f_k(s)≥1 for all k≥N. The tail weights k^(-s), k>N, each are at most the remaining tail sum. The complete set of subsums is therefore the interval [0,Σ_{k>N}k^(-s)]: to represent any target in that interval, process the weights in order, retaining a weight when needed to leave a residual in the remaining tail interval. At each step the zero and one intervals cover the previous interval due to the weight≤tail condition; the residual tends to zero. Since N^(-s) lies in that interval, {N} and a subset of {N+1,...} have exactly equal scalar value and differ at index N. This includes the equality case, where the entire tail works.

For the corpus's compressed width w_n=1/[n(n+1)], the tail is exactly 1/(n+1), so the same interval argument gives a complete occupancy interval [0,1]. In particular the single angular occupancy cannot uniquely determine even the first bit: {1} and {2,3,...} both occupy one half. High Dirichlet powers can recover that bit, not the literal angular scalar.

## Threshold asymptotics and the optimum precision

Let s=aN+b+c/N and q=exp(−a)=1/2. Expanding the summand gives

    (1+j/N)^(-s)
      = q^j [1+(a j²/2−b j)/N
         + {−a j³/3+b j²/2−c j+(a j²/2−b j)^2/2}/N²] + remainder.

The summed remainder is O(N^-3): Taylor expansion through cubic log terms for j≤N^(1/3) bounds the error by a polynomial in j times q^j/N³ with a fixed geometric majorant. For N^(1/3)<j≤N the terms are ≤exp(−a j/3) for sufficiently large N; j>N is bounded by an integral O(N 2^(-aN/2)), likewise for derivatives. Hence the sum is justified, not a heuristic termwise expansion out to infinity.

Use Σ q^j=1 and the moments Σ j^k q^j=2,6,26,150 for k=1,2,3,4 from geometric differentiation. The N^-1 coefficient is 3a−2b, so b=3a/2. The N^-2 coefficient becomes −25a/6+6a²−2c, giving c as stated. On the range s=aN+O(1), f'_N(s)=−(2+o(1))/N by the same dominated estimate (and f''_N=O(1/N²)). The approximate root has error O(N^-3), so monotonicity and the derivative bound give the O(N^-2) location error.

To optimize g_N, let δ=s−σ_N>0. Convexity of f_N gives 1−f_N(σ_N+δ)≤−f'_N(σ_N)δ. Therefore

    g_N/2 ≤ N^(-σ_N) (-f'_N(σ_N)/2) δ exp(−δ log N).

For N≥2 the right side peaks at δ=1/log N. At that δ the Taylor remainder O(δ²/N²) is negligible and the bound asymptotically attained. Substitute −f'_N~2/N to obtain the claimed optimum. The statement is asymptotic and does not assert exact maximizer σ_N+1/log N at finite N.

Numerical sanity table (not a proof): `N=5,10,20,50,100,200,1000,10000` gives σ_N approximately 4.5048052062, 7.9708926772, 14.9025216942, 35.6970245715, 70.3544115299, 139.6691433144, 694.1868986300, 6932.5115261005. The small coefficient c resembles a small epsilon numerically but is neither the previously calibrated Cassidy constant nor evidence for Hardy's lattice discrepancy conjecture.

## Finite panels do not determine whole finite supports

For every K≥1 there are distinct finite supports agreeing simultaneously on D_A(j) for j=1,...,K. Partition d=1,...,2^(K+1) by parity of the binary popcount of d−1. The signed generating polynomial Σ(-1)^pop(d−1) z^d = z ∏_{i=0}^K(1−z^(2^i)) has a zero of multiplicity K+1 at 1. Its derivatives imply equality of all power sums d^j through j=K. Take L=lcm(1,...,2^(K+1)); replace each d by L/d. These are distinct positive integers, and their reciprocal power sums are exactly the previous power sums divided by L^j. This is a Prouhet binary cancellation on finite supports, not an asymptotic collision. It does not give equality for the angular occupancy observer in addition without another identity.

## Three archive lenses and peer connection

- [THM-2005 support-Dirichlet profile atlas](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2005-support-dirichlet-automatic-tournament-atlas.md): full analytic profile versus a scalar; the new threshold quantifies the first readable prefix.
- [Egyptian q-counterterm](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/lrc-egyptian-q-bridge-s397.md): a signed cancellation is not an independent positive coordinate; exact angular tails show the collision.
- [Session213 cycle compiler endpoint equality](https://github.com/eliottcassidy2000/math/blob/main/session213/README.md): universal cyclic representation does not imply equally expressive temporal conversion; here finite scalar panels retain fewer distinctions than whole support.
- Peer [Fermat first-hit affine width](https://github.com/eliottcassidy2000/each-problem/commit/0d7119789c9164495c5f7ffbaf84a5a870c19a07): both results compare literal tail/width against the first possible differing symbol. One concerns actual Collatz histories and the other arbitrary integer supports; no transfer to convergence is assumed.

Next question: a sharp robust prefix budget for multiple bounded exponents, or a finite panel simultaneously matching angular occupancy and the first K power moments. Neither is asserted; no Hardy, Collatz, Gilbreath or Chan–Pak proof follows.
