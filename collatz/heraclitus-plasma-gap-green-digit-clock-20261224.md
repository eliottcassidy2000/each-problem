# Plasma late parities: exact conditional waits, a binary-digit Green clock, and uniform first-slope-tie tails

Read the actual [late_parities.tex L1–520](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/late_parities.tex#L1-L520). The source distinguishes a single equal parity from actual coalescence; it identifies the ±3 affine slope classes, predictable moves of the exponent-gap martingale, a history-dependent hold concentration lemma, the (4/3)^p sparse Fourier register and the beginning of the diffusive first-tie clock. Its erfc law has a uniform additive o(1), not a relative tail bound. We study first **slope tie** only; matching sites still requires a separate intercept argument.

## 1. Exact conditional holding law

At any fresh entry to gap level i, with current sites Z and a Z+b, Z conditionally Haar and a a fixed odd 2-adic unit determined by the revealed history. Let H be the number of physical shortcut steps through the next move of the odd-count difference, and q=ν₂(a−1)<∞. No move in the next u steps is exactly agreement of the two sites modulo 2^u by the parity correspondence, hence
    P(H>u | history) = P((a−1)Z+b=0 mod 2^u | history).
If ν₂(b)<q, this gives deterministically H=ν₂(b)+1. If ν₂(b)≥q, the law is exactly H=q+G, where P(G=k)=2^(−k), k≥1. In particular E(H|history)≤q+2, the source's upper bound. The sign of the next gap move is fair independently of the wait conditional on the entry history: the time of that move is known before its determining bit is read, and every fresh bit is fair. To see independence explicitly, sum on possible finite move times h, conditioning on the information immediately before h; the event that this is the first move is then already known. This is an exact two-mode waiting register, not a claim that successive holding times are independent.

## 2. Exact Green majorant in the positive slope class

For positive sign a=3^i, let the integer gap walk start at d with 1≤d<R, and stop at its first exit from the open interval (0,R). Denote the physical stopping time by τ and the number of embedded moves by N. The embedded gap walk is simple symmetric, regardless of adaptive choices of b. Its expected number of visits to i before exit, including the entry, is the elementary killed Green kernel
    G_d(i)=2 min(d,i)(R−max(d,i))/R,  1≤i<R.
This follows by solving the discrete second-difference problem with zero endpoints and a unit source. In particular Σ_i G_d(i)=d(R−d) and the upper-exit probability is d/R.

The exact wait law and conditional summation at visits give
    E τ ≤ Σ_(i=1)^(R−1) G_d(i)(q(i)+2)
where q(i)=ν₂(3^i−1). For all i>0,
    q(i)+2 = 3 + 1_(2|i) + ν₂(i).
Writing s₂(j) for binary digit sum and f(j)=s₂(j)+(j mod 2)/2, Legendre's digit identity gives
    Σ_(i=1)^j (q(i)+2) = (9/2)j−f(j).
Summation by parts against the two linear sides of G yields the explicit rational upper bound
    E τ ≤ (9/2)d(R−d) + 2 Σ_(i<d) f(i) − (2d/R) Σ_(i<R) f(i).
All sums start at i=1; f(0)=0. In particular E τ≤[9/2+O(log(2R)/R)] d(R−d), since |f(i)|≤1+log₂R and the total variation of G, with zero endpoints, is 4d(R−d)/R. The lower bound Eτ≥d(R−d) holds because each move takes at least one step. The explicit correction is a named binary digit-sum ledger, not the actual expectation unless every conditional wait reaches its upper bound. Finite exact replay can compute the weighted Green sum and the correction with integer arithmetic after multiplication by 2R; the source's individual valuation identity gives the same terms.

This estimate is uniform over b in Z₂, including arbitrary known initial history satisfying the fresh-Haar chart. It does not need the source's bound on exceptional valuations near an externally chosen d, since the stopped interval has positive integer levels 1,...,R−1.

## 3. Uniform relative slope-tie tail

Let τ₀ be the first time the positive-sign gap reaches zero, starting at any integer d≥1. Choose R>d. Markov and gambler's ruin give
    P(τ₀>n) ≤ d/R + E τ/n.
Taking R of order sqrt(n) when d<sqrt(n), and using the trivial bound otherwise, gives
    P(τ₀>n) ≪ min(1,d/sqrt(n+1)), uniformly in d,n,b.
For the reverse bound, the physical clock makes at most n moves by time n, so survival of the embedded simple symmetric walk to n implies physical survival. The ordinary reflection formula gives
    P(embedded hit of 0 after n) ≍ min(1,d/sqrt(n+1)).
One proof reflects paths at the first hit, leaving a centered binomial interval of length about 2d at step n; Stirling bounds this interval above and below when d≤sqrt(n), and yields a positive lower bound otherwise. Thus the same two-sided order holds for the actual history-dependent physical slope-tie time. For fixed d and large n, the new upper bound removes any logarithmic factor without conditioning on a good valuation range. It is not an asymptotic constant or an estimate on the time to equality of the actual sites after the slope tie.

For negative slope sign the exact local q is at most 2. The wait is stochastically at most 2+G. For any λ∈(0,log 2), its conditional moment is at most e^(2λ)e^λ/(2−e^λ). Iterating at move times gives an exponential large-deviation bound for the time to m moves exceeding C m for any C>4, by selecting sufficiently small fixed λ. This keeps the difference between a finite exponent level hit and a genuine slope tie: the negative slope never equals one.

## Source and archive distinctions

- [THM-4581 Haar coalescence](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/01-canon/theorems/THM-4581-haar-coalescence-affinely-related-collatz-orbits-merge-almost-surely.md) already proves coalescence for supported affine intercepts, with its rate only sketch-level. Our relative slope-tie bound is uniform in every intercept and leaves the intercept after tying untouched; it does not prove the stronger coalescence rate.
- [Rare-doubling geometric waiting clock](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/erdos-gilbreath-rare-doubling-exact-saddle-prefactor.md) uses independent waits in a different synthetic carrier; here conditional geometry and deterministic short waits distinguish the literal pair state.
- [Named last-seam descent ledger](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/weil-collatz-odd-table-last-seam-descent-count-and-checkpoint-ballot.md) keeps the timing of a checkpoint before adding its suffix. The new Green clock retains every exponent visit before any post-tie argument.
- The peer's [conductor-relative covariance result](https://github.com/eliottcassidy2000/each-problem/commit/ab2493c98b8aa0fe76e7ba9a0ffa1e995ccdcef3) concerns finite-window common prefixes and phase mixing; this separate stopping-time bound requires no full-register mixing.
