# Conversation segment 15 — relative Mertens energy at a sharp square-root read budget

Read lines 4973–5548 of the authorized conversation. It gives the relative interval-energy and compressed-loop inverse-zeta characterizations of RH, plus Pollock's local factorization and Fermat's three-field signatures. Extend the relative interval criterion to a sparse finite observer with a sharp information-theoretic budget. This is an equivalence, not a new RH proof.

## 1. A square-root sparse observer

Let f(0),...,f(N) be a real walk with |f(j+1)-f(j)|<=1. In particular Mertens f(j)=M(j)=sum_{k<=j} mu(k), M(0)=0. Define the unnormalized centered energy V_f= sum_{j=0}^N (f(j)-bar f)^2 = min_c sum (f(j)-c)^2.

Choose h=ceil(sqrt(N+1)). Partition the sites into consecutive blocks of length h except the final shortened block. Let t_i be the first site of the i-th block, w_i its exact size. The compressed observation is only f(t_i)-f(t_0), equivalently relative interval distances (absolute distances suffice via pairwise variance identity, below). Define

    S_N = min_c sum_i w_i (f(t_i)-c)^2
        = [sum_(i<j) w_i w_j (f(t_i)-f(t_j))²]/(N+1).

There are ceil((N+1)/h) = O(sqrt N) checkpoints. The second expression shows invariance under translating the whole walk, or changing the sign of every height. One may read signed increments relative to one anchor (one call each), or all pairwise distances if only unsigned data are available; these are different query costs and must not be conflated.

Extend the sampled value as a constant f_h(j)=f(t_i) inside each block. Then ||f-f_h||_2 <= h sqrt(N+1); orthogonal projection onto the zero-mean subspace is a contraction. Consequently

    |sqrt(V_f)-sqrt(S_N)| <= h sqrt(N+1) = O(N).

Thus for dyadic N the condition S_N=O_eps(N^(2+eps)) for every eps>0 is equivalent to the original relative Mertens energy condition V_M=O_eps(N^(2+eps)). No use of arithmetic independence in the sparse reconstruction.

## 2. The RH equivalence, including the converse

The classical Mertens bound under RH gives M(n)=O_eps(n^(1/2+eps)); hence both energies have the claimed size (rename epsilon).

Conversely assume the sampled relative energy bound. By the inequality above obtain the full relative energy bound. Let B_N be the average of M on {0,...,N}. Comparing the first N+1 coordinates of the 2N+1-site centered vector to its mean gives

    |B_N-B_(2N)| <= sqrt(V_M(2N)/(N+1)) = O_eps(N^(1/2+eps/2)).

Telescope dyadic scales from 1; B_N has the same bound. Absolute energy E(N)=V_M(N)+(N+1)B_N² is O_eps(N^(2+eps)), and monotonicity of E extends this from dyadic to every N. This suffices analytically: for every sigma>1/2, sum over dyadic shells shows integral_1^infty |M(x)|² x^(-2sigma-1) dx<infty (choose eps<2sigma-1). Cauchy-Schwarz then makes integral M(x)x^(-s-1) dx absolutely convergent and holomorphic on Re s>sigma. As sigma can approach 1/2, the Mellin transform extends 1/(s zeta(s)) holomorphically throughout Re s>1/2 using the original identity in Re s>1. Thus zeta has no zero there; the functional equation gives RH. This direction uses no pointwise inversion of sparse samples.

Equivalently one bit per dyadic scale and fixed epsilon can report whether the internally computed S_N exceeds N^(2+eps). Such a bank for every rational epsilon>0, with eventual no exceedance, characterizes RH (the big-O constants are absorbed by slightly enlarging epsilon). This aggregate bit is NOT a single primitive Mertens evaluation; computing it still needs the checkpoint bank.

## 3. Sharp deterministic black-box budget for Lipschitz walks

This is an information lower bound, not a lower bound for algorithms using the number-theoretic definition of mu.

Suppose an arbitrary deterministic adaptive observer requests values at sites (or differences between any two sites), with q distinct queried sites total. Include 0,N as known endpoints, so there are at most q+1 gaps, of integer lengths g_i summing to N. Run the observer on the alternating integer walk f_0(j)=j mod2, which satisfies increments ±1 and V=O(N). After its transcript is fixed, create a second integer ±1 walk agreeing at every queried site: on each gap take all +1 steps followed by all -1 steps, with numbers of steps chosen to match the prescribed endpoint difference, 0 or ±1. The observer has the identical adaptive transcript on the new walk, even with arbitrary relative or threshold queries.

For any gap g>=6 the first ell=floor(g/3) sites give a consecutive ascending integer sequence. Its squared deviation from any common real center is at least ell(ell²-1)/12 >= g³/3456. These selected sites in different gaps are disjoint. Thus the full centered energy, not just absolute height energy, is at least (1/3456)sum_(g>=6) g³. If q+1<=N/10, the large gaps carry at least N/2 total length (small gaps cost <=5 each). Jensen gives

    V_new >= N³/[27648(q+1)²].

In particular for q=O(N^(1/2-delta)) for a fixed delta>0, the new walk has V>=constant N^(2+2delta) while the first has O(N). No deterministic adaptive observer limited to that power of sites can certify the RH-scale energy for arbitrary bounded-step walks (even the ±1 sublanguage). This finite-scale indistinguishability holds even when the observer receives endpoints for free. It is a sharp exponent barrier: the square-root mesh achieves the N² additive energy scale. It does not establish a randomized lower bound or exclude arithmetic-specific shortcuts for Mertens.

## 4. General power tradeoff and compressed-loop view

Use step h=ceil(N^gamma), 0<gamma<1. The absolute error in the square root of centered energy is at most O(N^(gamma+1/2)); the read count is O(N^(1-gamma)). The adversarial lower bound above gives energy Omega(N^(1+2gamma)) at the same count. Thus the 1/2 threshold for the walk-height problem is the exact balance of approximation error and physical observation budget, not an arbitrary 2-adic numerical echo. The Egyptian loop weight n^-alpha-(n+1)^-alpha has dyadic shell scale N^(-alpha-1); multiplication of the N^(1+2gamma) error-energy by this scale gives O(N^(2gamma-alpha)), summable over dyadic scales iff alpha>2gamma. At gamma=1/2 the observer can test every compression exponent alpha>1 with no new assumption. Anchoring the dyadic means still matters, exactly as in Section 2.

## Context links

- [Archive marked Walsh 64-column ambiguity](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): read budgets depend on the function class and allowed observer.
- [Archive relative first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): literal heights need not be stored when paired differences retain the relevant energy.
- [Archive finite selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourier_compression_selector_20261207/README.md): a fixed observer must distinguish admissible carriers; generic Lipschitz counterexamples do not automatically meet prime/Mobius constraints.
- [Peer lossless reciprocal tube](https://app.slack.com/archives/C0CR5PHT4LR/p1798499002780459): exact rational kinks retain actual adjacent primes, while this L² observer intentionally discards local information.
- [Prior exact Legendre Goldbach deck](https://github.com/eliottcassidy2000/each-problem/commit/2ecb2788a49d7a28075e071b8273e23612d8fe02): prime-specific algebraic constraints may beat a generic information budget.

No proof of the desired sparse Mertens energy bound, RH, Pollock, or Fermat cutoff. The result is an exact RH equivalence using sparse samples and an optimal worst-case exponent for deterministic generic relative observations.
