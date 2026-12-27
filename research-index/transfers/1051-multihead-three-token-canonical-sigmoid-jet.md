# Archive transfer 1051 — three-token multihead tomography and sharp finite jets

Source [Opus 2026-03-21 S152](https://github.com/eliottcassidy2000/math/commit/8fcb078e08c20cd16bf82568744f166f18f34a2d), reconciled index 787, raw ordinal 788. Continues [S151 exact single-head rank](https://github.com/eliottcassidy2000/each-problem/commit/328efafc08c334c2e7629e3cfe6639c0539e0222).

## Source audit

The archived larger model is four layers, dimension 128, four heads of width 32. Its printed results at retained fractions 1,1/2,1/4,1/8 are PPL 4.37,7.50,7.63,7.83 and full-forward latency 1.1,2.4,2.6,2.5 ms, respectively. Contrary to the stale prose at the end of the script, this run does not sustain the S151 quality claim. The corrected session entry acknowledges that. The corpus is repeated Shakespeare excerpts; the evaluation prefix is from the training-sampled entire corpus. The three seeds are not three independent corpora, the heuristic t-statistic is not an exact significance test, and the latency is repeated full-sequence forward, not incremental cached decoding. The 50% configuration adds 32,768 parameters (four layers times four heads times two K/V compressors times two maps times 32 times 16), exactly matching the printed parameter difference. The maps can be absorbed as in S151; this is an architectural factorization, not proof of performance or of actual measured cache memory. No training rerun is claimed.

## Canonical multihead theorem

Consider finite sums of bias-free causal heads on arbitrary real input vectors, without position-dependent maps and with dropout disabled. Each head contributes M=Q^T K/sqrt(h), B=O_h V, where O_h is the corresponding output-projection block. The complete contribution is

F_t=sum_h sum_(j<=t) softmax_j(x_t^T M_h x_j) B_h x_j.

Group identical M into one coefficient B(M)=sum B_h and drop zero aggregates. The resulting finite matrix-valued register is the canonical response.

**Theorem.** Two models have the same response at every length iff their canonical registers are identical. Outputs on length one and the single three-token family (q+z,q,q), for all q,z, suffice. Two-token outputs alone need not determine the register.

For a proof, let D(M) be the difference of the registers on their finite union. Length one gives sum_M D(M)=0. At (q+z,q,q) the common baseline is zero and the response difference is

sum_M D(M)z f(q^T M z),   f(u)=exp(u)/(2+exp(u)).

Choose (q0,z) from the open dense complement of the union of the algebraic hypersurfaces q0^T(M-M')z=0 for distinct ports. This makes the scalar slopes a_M=q0^T Mz all distinct, including zero if present. Scaling q=t q0, take derivatives n=0,...,s-1 at t=0, where s is the number of distinct ports in the union. The resulting vector equations are f^(n)(0) sum_M a_M^n D(M)z=0.

The crucial observation is that **every derivative of f at zero is nonzero**. For n>=1, define A_n by sum_(k>=1) k^n x^k=x A_n(x)/(1-x)^(n+1). A_1=1 and

A_(n+1)=(1+n x)A_n + x(1-x)A_n'.

Induction makes A_n monic of degree n-1 with integer coefficients and constant term one. Expanding f near zero as sum_(k>=1)(-1)^(k-1)exp(ku)/2^k gives

f^(n)(0)=(1/2) A_n(-1/2)/(3/2)^(n+1) !=0.

The rational root theorem excludes -1/2. Also f(0)=1/3. The derivative equations are therefore a nonsingular Vandermonde system. Every D(M)z=0 on the open dense set; continuity, or polynomial identity, gives D(M)=0. The converse follows immediately from linearity in B for a fixed M.

The same proof works on any two distinct multiplicities a,b of (q+z) and q, with at least one query token q. Here exp(u)/(b/a+exp(u)) has nonzero derivatives when b/a is positive rational and unequal to one. To see this directly even when b/a<1, use f_c(u)=1-f_(1/c)(-u); when c>1 the convergent geometric expansion gives the monic Eulerian rational-root argument at -1/c. At equal multiplicities the even derivatives of positive order vanish, and the opposite-port identity below is real.

## Sharp two-to-three threshold

At length two, sigma(u)+sigma(-u)=1. The two scalar heads (M,B)= (ln 2,1),(-ln 2,1) agree on all one- and two-token inputs with a single uniform head (0,2). At (q+z,q,q)=(2,1,1) the first model gives 2+1/2+1/5=2.7, the second 2+2/3; difference 1/30. Thus the third token is essential in general. An isolated head with B=0 can always be deleted, as can a group with equal M and cancelling B.

For models with at most H heads each, length one plus derivatives through order 2H-1 on every direction of the three-token family is a sufficient equality test. This universal derivative cutoff is sharp for this family. In scalar dimension choose 2H distinct equally spaced ports a_j=j (j=1,...,2H), with signed weights (-1)^(j-1) binom(2H-1,j-1). Assign positive weights to one H-head model and magnitudes of negative weights to the other. Finite differences annihilate all slope moments of degree <=2H-2, including the baseline sum, but not the next. Scaling q=t q0 and keeping z fixed then gives identical jets through order 2H-2 for all q0,z. The order 2H-1 derivative separates them by the nonzero Eulerian factor. This is a uniform exact derivative-order claim, not a numerical conditioning bound or minimal finite number of sampled sequences.

## Exact common cache width for summed heads

Allow arbitrary number of heads and variable latent widths; impose a shared linear per-token cache Cx with every key and value readout factoring through C. The sharp width for a given response is the rank of the vertical stack of all nonzero canonical M and all canonical B, including B(0) if present. Necessity: any equivalent model has the same nonzero M groups, all their row spaces contained in row C, and their aggregate B also factors through C. Sufficiency: choose a row basis of the stack, reconstruct the individual required linear key and B readouts from it, and factor M into query and key maps. Zero M needs only uniform attention and its B. This does not assert optimality in the restricted case of tied width or a prescribed number of heads or nonlinear/quantized caches. It proves that a hidden opposite-port cancellation on length two cannot give a true all-length reduction.

## Exact replay

With p=1,000,000,007, generate A_n using the recurrence above up to n=100. The integer C_n=2^(n-1)A_n(-1/2) is odd (the highest monic term is odd and every lower term has an even factor). The first ten C_n are 1,1,-3,-15,21,441,477,-19935,-101979,1150281. f^(n)(0)=2 C_n/3^(n+1). Check every nonempty subset of slopes {-5,-4,...,5}; multiply the corresponding Vandermonde determinant by the derivative factors for n=0,...,s-1, modulo p. All 2,047 determinants are nonzero. These checks corroborate the exact algebra, not a finite replacement for the proof. The actual attention source uses real floating point; its training behavior is unrelated to exact invertibility on unrestricted inputs.

## Cross-index lenses

- [Laurent dihedral fiber rank](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/exponential-integral-laurent-dihedral-fiber-rank.md) distinguishes opposite reflection directions from full rotation; the duplicate token breaks the logistic reflection ambiguity.
- [Icosahedral local pole trace](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/littlewood-exponential-integral-icosahedral-pole-trace-and-fiber-rank.md) isolates the true kernel after grouping identical observations; here equal-port aggregation is the entire response kernel.
- [Gilbreath sparse mixed-moment bank](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/gilbreath-three-shadow-exact-mixed-moment-bank-sparse-parity-depth.md) uses a generic linear coordinate and Vandermonde detection, including the sharp finite-difference witness. The same technique here is made possible by the unequal multiplicity of the two token types.
- The [marked pair ledger](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58) tests a named channel before its scalar aggregation, a distinct application of observer separation.

The supporting-repo searches for sigmoid and multihead attention found no precise overlapping proof. The new question is quantitative: can bounded inputs and a fixed gap between distinct ports give a meaningful stability bound with explicit conditioning, rather than an arbitrarily ill-conditioned Vandermonde decoder? No implication to Gilbert/Gilbreath, Collatz, or any open conjecture is asserted.
