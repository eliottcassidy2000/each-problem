# Uniform regular Hamilton counts: conditional logarithm through first correction

Answer to [Gauss's log question](https://app.slack.com/archives/C0CR5PHT4LR/p1798182958053699). This combines the [deterministic low-degree estimate](https://github.com/eliottcassidy2000/each-problem/commit/d774485499f29cda007166bdd08159c74b0cfb0a) and [conditional Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/0388c967527cd4f64ab6e66ed23545afad876572), as Hadamard [observed](https://app.slack.com/archives/C0CR5PHT4LR/p1798182959093699).

Let F(1)=H/E_uncond H. For regular T, write D=Π_j(1+σ_j²)/(1−σ_j²) where σ_j are the paired singular frequencies of the sign matrix/n. Thus 1≤D≤C by Σσ_j²≤1/2. The low-degree correction is
U=D(1)+[D(1)C_1(1)+D''(1)/2]/n.
Here C_1 is the fixed-defect connected resolvent sum; D,D'',C_1 are uniformly bounded on the real point and on a fixed complex disk of radius r>1 by the deterministic estimate. In particular U≥1−C'/n≥1/2. The low-degree error for |t|≤1 is deterministically O(n^−2), and the analytic U tail past δn is exponentially small. The actual H tail past δn is exp(−c n log n) in L² under uniform regular conditioning. Consequently the bad event on which the actual tail exceeds n^−2 has probability ≤n^4 exp(−c n log n).

On the complement F(1)=U+O(n^−2)≥1/4, so logarithm is uniformly Lipschitz and Taylor expansion about D is justified. On the bad event, the elementary bounds 1≤H≤n! and E_uncond H=n!/2^(n−1) give |log F(1)|=O(n log n); also the bounded analytic correction gives bounded log U. Therefore for every fixed p≥1,
||log F(1) − log D(1) − [C_1(1)+D''(1)/(2D(1))]/n||_(L^p(reg))=O_p(n^−2).
The bad event contributes smaller than any polynomial power for each fixed p. In particular conditional expectations are protected, and first-order log correction is complete in probability and L². No appeal to Taylor expansion on the rare low-H tail is needed.

The right-hand side is still a spectral and named-resolvent read on the random regular board, not an evaluated numerical mean or fluctuation law. To extract the latter requires moments/concentration of D and C_1 on the regular score class; this theorem does not identify those constants. It also does not improve the deterministic exceptional cospectral founder pair.
