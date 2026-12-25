# Ballot observers can restart with a reserved parity interval

This is a finite-window result for one *actual* Collatz seed sampled uniformly from a long odd-step progression. The windows have separate position marks. It is not a renewal statement along an individual unbounded orbit.

Let N=m+L, sample u uniformly in {0,...,2^N-1}, and put x=x0+3^K u with x0 positive and K=O(m). Assume L=O(m) and L-q>=zeta N for some fixed zeta>0. At time m use the local position U_m=(u mod 2^m)/2^m, a deterministic pairing profile of the first m parity letters, and a first adaptive observer that reads only those profile data, bits of U_m, and at most q subsequent parity letters. The profile may reveal arbitrarily many details of the first m letters. The first observer must not read the global position u/2^N or any separate function depending on the unrevealed letters beyond m+q.

At time N use the new position U_N=u/2^N and a second pairing profile, pairing a fixed, evenly spaced bank wholly within [m+q,N). The second observer can depend on the entire first transcript, on the second profile, and on its own previous answers. It adaptively reads high position bits and forward parity bits at time N, within floor(bN) total reads along every branch, with b from the [Plasma profile theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L119-L164) for the reserved fraction and spacing.

Then the joint law of the first transcript, second profile and second transcript is within O_H(N^(-H)) of the rule which keeps the **real joint law** of first transcript and second profile, but generates the second answers from fresh independent fair streams. In particular the approximation is averaged over the retained data, not uniform for every second profile. Constants are uniform for a fixed lower bound on the reserve fraction and fixed pairing spacing.

## Proof

The parity bijection identifies the entire N-letter parity prefix with an iid uniform word. Moreover, its first m letters determine u mod 2^m. First observer randomness can be fixed. Its complete input is then a function of the first m+q letters, so after conditioning on those letters the reserve [m+q,N) is still iid fair. The condition does not constrain any order of a reserved pair.

Apply the profile theorem at m_source=N, with the first m+q letters prescribed, the reserve playing the role of the random interval, kappa=1/2 and no count restriction. The first transcript is fixed on this conditioning atom. Apply the [adaptive transcript argument](https://github.com/eliottcassidy2000/each-problem/commit/3455bd8d90f721e5c85503f11caf45ed47906056): every second leaf with ell parity and j position reads has fair weight 2^(-ell-j), and those weights sum to one. The profile-summed error is therefore O_H(N^(-H)), uniformly in the prescribed prefix. Average over it. This proves the advertised law, and even allows the entire first m+q parity letters to be retained in the comparison.

For the first stage separately, conditioned on the first m letters, its q available future letters are exactly independent fair bits by parity bijection. The m-letter profile theorem with ell=0 controls the local position stream, with a floor(b_1 m) cap on position reads alone. One may condition on the q future letters for that comparison, bounding total variation by O_H(m^(-H)). This yields a separate first-stage cap. It does not say that the second profile is independent of the first stream.

## Why this is a different restart

The [pulled-back observer](https://github.com/eliottcassidy2000/each-problem/commit/971c8c6debd40cd94c98209a7d28acf01e38a3b8) transports the same position digits and budget to later times; here the two physical normalizations use different seed digits and the reserve permits a separate budget. For uniform u the upper position digits of U_N lie above all digits used by U_m, provided their depth is at most L (decrease b if necessary). This does not make them independent of the first forward trajectory without the theorem.

If q=L and the first observer reads all available future parity bits, revealing the first m letters as well determines u outright. An independent replacement for even one deterministic second position bit then has TV 1/2 after retaining that information. And the proof cannot treat an examiner reading the global position at stage one as a prefix-measurable examiner. This is a reset by allocated, previously unobserved seed randomness, not evidence for perpetually regenerating it.
