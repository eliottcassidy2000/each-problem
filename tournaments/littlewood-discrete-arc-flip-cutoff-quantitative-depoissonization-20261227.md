# The actual discrete tournament flip clock: quantitative de-Poissonization (archive pass 892)

Source [Opus March 17 S91l Tournament Oracle](https://github.com/eliottcassidy2000/math/commit/c5a9c529ab7a5fd3ba609aa4a683a253fe6abcd9). Its /gap command calls the relaxation time m/4 an exact number of flips needed for mixing, where m=binom(n,2). The existing [Nemenyi continuous-time Gaussian profile](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/metagraph_arc_flip_gaussian_mixing_profile_20261210.md) proves the correct continuous-time cutoff from all deterministic starts. We extend it to the **nonlazy integer-step chain**, keeping the potentially troublesome negative eigenvalues, with an explicit uniform approximation bound.

## Theorem

Let P be the labeled walk flipping one uniformly sampled arc each integer step. Let H_t=exp(t(P-I)), continuous time with total flip rate 1. Project both walks onto ordinary isomorphism classes or classes additionally merging global converse, and write pi for the pushforward uniform labeled law. At integer t=(3/8)m log n+O(m), uniformly over starting tournaments x, the quotient likelihood ratios satisfy

|| dP^t([x],.)/dpi - dH_t([x],.)/dpi ||_(L²(pi)) = O_s(log n/m),

where s=(t-(3/8)m log n)/m remains in any fixed bounded interval. For lazy walk Q=(I+P)/2 the same holds with H_(t/2) and integer t=(3/4)m log n+O(m). In particular discrete nonlazy and lazy worst-start mixing times are respectively

t_mix(epsilon)=m[(3/8)log n -(1/4)log(6 sqrt(2) Phi^(-1)((1+epsilon)/2))]+o(m),

and twice this expression for the lazy chain, for each 0<epsilon<1. The stationary law is orbit-size weighted, not uniform on isomorphism classes and not the native Hamilton-backbone blue walk.

More generally the start-dependent limiting TV profile of the continuous result is inherited at the corresponding integer times:

TV=2 Phi(|A(x)| e^(-4s)/(2 sqrt(2)))-1+o(1),

where A is the average center-out wedge sign, equal to 1/3-(4/3) times the directed-triangle density. The continuous profile is an archived theorem, not claimed here as new; the uniform quantitative discrete transfer is the result of this note.

## Proof: low modes

On the uniform labeled cube let chi_S denote the signed Walsh character of support S (oriented with a fixed reference). If A_S=E_g chi_S(gx) over the quotient group, the likelihood coefficient of P^t is A_S (1-2k/m)^t, k=|S|, while that of H_t is A_S exp(-2tk/m). Parseval on the orbit-averaged labeled law is exactly the quotient L² norm because both likelihoods are invariant functions. Put z=exp(-4t/m)=Theta_s(n^-3/2).

We need uniformly bounded weighted sums of coefficients, including a fourth moment in k. There is a short independent bound that avoids enumerating all connected support graphs. For any 0<=u<1,

F(u)=sum_S A_S² u^|S| = E_sigma product_e(1+u x_e (sigma x)_e) <= E_sigma exp(u C_sigma),

where C_sigma=sum_e x_e(sigma x)_e. The group includes ordinary uniformly random vertex permutations, and with global converse also an independent overall sign. For every edge E_sigma(sigma x)_e=0, by exchanging that pair of vertices; consequently E C_sigma=0 even conditional on the converse sign. A transposition of image labels changes at most 2n-3 coordinates, and the sum C changes by at most L=2(2n-3). Reveal the random permutation sequentially. Two distinct candidates for the next revealed vertex can be coupled by swapping their image labels in each completion, so their conditional expectations differ by <=L. The Doob martingale conditional difference range is <=L. The elementary bounded-range exponential inequality applied successively gives

E exp(u C_sigma)<=exp(n L² u²/8).

This proves F(2z)=O_s(1) for large n, hence sum k^4 A_S² z^k=O_s(1), since sup_{k>=0} k^4/2^k is finite.

For 0<=k<=m/4, write v=2k/m<=1/2. Since 0<=-log(1-v)-v<=v² for this range,

0<=e^(-tv)-(1-v)^t <= e^(-tv) min(1,t v²).

Squaring and summing against A_S² bounds the low part of the L² difference squared by O_s(t²/m^4) sum k^4 A_S² z^k = O_s(log² n/m²). For m/4<k<=m/2 both multipliers are bounded in magnitude by e^(-2tk/m); their total squared contribution <=4*2^m z^(m/4), which is superpolynomially small. The entire continuous contribution above m/2 is even smaller.

## Proof: the high negative shell

For k>m/2 set U=E\S and j=|U|=m-k. The full-edge monomial chi_E transforms under vertex relabeling by sign(sigma): a transposition reverses the reference orientation of exactly that edge while permuting the others. Thus

A_(E\U)=chi_E(x) E_sigma[sign(sigma) chi_U(sigma x)]

for ordinary classes. With the extra global converse there is an extra averaging factor which can only delete coefficients, so the same support restriction holds. If U has two isolated vertices, their transposition fixes chi_U but changes sign(sigma); the coefficient is zero. Hence any nonzero coefficient in this high shell must have U covering at least n-1 vertices, requiring j>=floor(n/2). This is the actual cancellation of the labeled parity mode, not lazification.

Since |1-2k/m|=1-2j/m<=exp(-2j/m), the entire squared discrete high-shell contribution is at most

sum_{j>=floor(n/2)} binom(m,j) z^j.

Using binom(m,j)<= (em/j)^j and j>=floor(n/2), this is bounded by sum_{j>=floor(n/2)} (O_s(n^-1/2))^j = exp(-Omega(n log n)). Combine all modes to obtain the stated L² estimate. In the lazy walk the multipliers are (1-k/m)^t, all nonnegative; repeat the Taylor comparison with continuous time t/2, no negative shell at all.

As a finite byproduct, the largest present Walsh grade is exactly m-floor(n/2) and has multiplicity one: at the smallest allowed complement size a perfect matching (n even) or a matching missing exactly one vertex (n odd) survives the sign twist, since each edge-end swap reverses the support orientation and the global sign together, while interchanging two whole edges is even. For odd n a second support at the same minimal size could cover fewer vertices only by a shared endpoint; it then leaves at least two isolates and vanishes. For even n, floor(n/2) edges can also cover n-1 vertices by one wedge, disjoint matching edges, and one isolated vertex. That support has an odd transposition swapping the wedge leaves while preserving the wedge monomial orientation relative to the center, so its sign-twist orbit coefficient vanishes. Thus the matching alone supplies the top grade. The top grade is always even, so survives global converse. This is consistent with the earlier Pfaffian bottom-mode description in the [edit spectrum dictionary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md). The absolute discrete eigenvalue gap is min(4/m,2 floor(n/2)/m), whereas 4/m is the ordinary positive-side rate. At n=3 those are different.

Finally TV difference <=(1/2)||L_discrete-L_continuous||_2, so the continuous Gaussian profile transfers with the stated uniform quantitative error relative to its finite-n continuous counterpart. Its worst-start profile is 2 Phi(e^(-4s)/(6sqrt(2)))-1; solve for s. Monotonicity of worst-start TV in integer time and strict continuity of the limiting profile justify inversion for the epsilon mixing time. Rounding t by one changes the window by o(1).

## Exact finite replay

For n=3..6 and twenty founder boards each (transitive and deterministic pseudorandom masks), independently formed the integer coefficient vector n! A_k of the sum of squared orbit-average Walsh coefficients by
sum_sigma (1+u)^(m-d_sigma)(1-u)^d_sigma,
where d_sigma is Hamming distance between x and sigma x. All 80 vectors were nonnegative, constant n!, linear coefficient zero, and the 160 coefficients beyond m-floor(n/2) vanished exactly. Independently for n<=5 evolved orbit-initial integer counts on the labeled cube through t=0,...,9; verified 600 equalities by cross-multiplying integer denominators:

2^m sum_y N_t(y)^2 = n! sum_k (n! A_k) (m-2k)^(2t),

where N_0(y)=number of permutations sending the founder to y and N_(t+1)(y)=sum_e N_t(y^e). This checks the actual discrete likelihood energy including signs and the parity shell, not a floating approximation of the continuous chain. The transitive examples' top grades were 2,4,8,12 at n=3,4,5,6.

## Source audit and cross-index

The Oracle's /gap output is neither this TV mixing time nor sample complexity of comparisons. /rank lowercases the entire input, conflating distinct case-sensitive labels; tournament_h does not validate a binary square zero-diagonal tournament with exactly one direction per pair (e.g. it can accept an all-ones 3x3 input and report 6, contradicting the valid-tournament parity invariant). It is not even exposed by the listed commands. The API wrapper's external model request has no tool schemas or tool result exchange (commands are handled locally); no external API was invoked in this audit. The hardcoded forbidden-value rationale and fixed-prime lattice claims were addressed in [pass 887](https://github.com/eliottcassidy2000/each-problem/commit/c410e3fe305b228984e0b772f7d26caaccb64b77) and [pass 891](https://github.com/eliottcassidy2000/each-problem/commit/0a848e60ee597a50165f1bcc054b58666be9e0a7). The correct spectral conductor is m/gcd(m,2), not its odd part in general.

Three archive lenses:
- [Transitive arc-flip cutoff via inversions](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/lagrange_a000568_transitive_arc_flip_cutoff_20261211.md): an independent start-specific continuous profile; the integer-step error now preserves it.
- [Labeled switching-class profile](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/fermat_labeled_switching_tournament_exact_mixing_profile_20261211.md): a different quotient, retaining labels but forgetting switching, with different clock.
- [Vertex replacement worst/typical cutoff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_dictionary_vertex_replacement_worst_and_typical_cutoff_20261211.md): changing the physical update changes the profile even when the same A000568 carrier remains.

The previous [denominator-prime Fourier lift](https://github.com/eliottcassidy2000/each-problem/commit/b299193ef03ab255d8ce384680b65ef476151e63) retrieves multiplicities, but mixing additionally depends on marked projection weights A_S. A next question is the leading order of the discrete-continuous error itself (rather than its upper bound), and whether an analogous uniform transfer holds in the labeled switching quotient at its distinct transition. No native blue mixing theorem, Chan-Pak proof or consequential ranking calibration is implied.