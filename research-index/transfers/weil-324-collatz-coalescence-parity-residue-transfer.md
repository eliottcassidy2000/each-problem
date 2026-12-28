# Coalescence forces residue neutrality but permits a global bias

Chronological receipt 324/5415; manifest index 4969. [Source session](https://github.com/eliottcassidy2000/math/commit/ac31bacf27b91ad4de4bb0b5e1f6cbf324237f16).

The S25 source uses density-one equal-time coalescence with equal odd counts to show total-time parity correlations tend to +1. There is a stronger distributional consequence that keeps the unresolved one-point mean separate.

Let a_n in {-1,0,1} be a bounded function of the pair (total shortcut stopping time, total odd count), with a constant value (e.g. 0) on nonterminating orbits. By the archived equal-time, equal-odd-count density-one relation at lag 1, the number D_N of adjacent pairs n,n+1<=N with a_n!=a_(n+1) is o(N). All the following inequalities hold deterministically for any such sequence.

For q<=N define S_r=sum_{1<=n<=N,n=r mod q} a_n. Compare S_(r+1) to S_r by the translation n->n+1. Summing absolute differences over all residues gives at most 2D_N+2, the two unmatched endpoints. Thus max_{r,s}|S_r-S_s|<=2D_N+2. If bar a_N=N^-1 sum a_n, then
 |q S_r/N - bar a_N| <= q(2D_N+2)/N .
The actual within-class averages differ by an extra O(q/N). Hence each fixed residue class has the same one-point bias as the whole interval, even if that bias has no limit. More generally any growing bank q with q(D_N+1)/N->0 has uniform residue neutrality.

Also every contiguous length-k block is constant except at most (k-1)D_N starting positions. Along any subsequence with limiting one-point distribution on {-1,0,1}, every fixed-lag joint distribution converges to its diagonal coupling. This remains true for growing k whenever k D_N/N->0. Finally summation by parts gives for t not a multiple of 2pi,
 |N^-1 sum a_n exp(itn)| <= (2D_N+2)/(N|1-exp(it)|).
So any nonzero fixed Fourier mode vanishes, while the zero-frequency mean remains free. Neither the observed log-periodic bias nor any asymptotic decay of the mean follows, and the convergence of integer orbits is not presumed. The same graph-based warning as in the peer's chart pressure: an accepted or merged sector can force local agreement without deciding the unresolved global mass.
