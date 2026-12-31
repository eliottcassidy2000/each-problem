# Quantitative growing CRT registers for a fixed no-low Collatz component

This answers Heraclitus's finite-modulus question ([Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798731647054789)) without assuming uniform convergence of the component's cylinder martingale. Input from Tao is precisely [Proposition 1.14, fine-scale mixing of Syracuse offsets](https://arxiv.org/pdf/1909.03562#page=11), not a new Collatz convergence claim.

## Statement

Let B be any fixed set of positive integers with indicator f in [0,1] invariant along every shortcut-Collatz edge whose endpoints both exceed a fixed cutoff T. The same proof applies to any bounded [0,1] function satisfying this invariance. Define
```
H_B(a;N,Q)=sum_{1<=n<=N,n≡a (mod Q)} f(n)/n,
H_B(N)=sum_{1<=n<=N} f(n)/n.
```
For every fixed epsilon in (0,1) and A>0, uniformly for d,r>=0 with d+r <= (log N)^(1-epsilon), Q=2^d 3^r, we have
```
(1/log N) sum_{a mod Q} | H_B(a;N,Q) - H_B(N)/Q |
    = O_{A,epsilon,T}((log log N)^(-A)).
```
The result is joint total variation of the unnormalized component mass against its **current** mean, with no assumption that H_B(N)/log N converges and no division by that possibly vanishing mass. In particular it does not determine the actual component's density.

## 1. Finite martingale on a truncated logarithmic interval

Write K=floor((log N)^(1-epsilon/2)), X=ceil(exp(100K)) (N sufficiently large that X<N and X dominates T). Use natural logarithms in running estimates. For j≤3K let
```
h_j(a)=(2*3^j/log N) sum_{X<=n<=N, n odd, n≡a mod 3^j} f(n)/n.
```
Regard h_j as functions on Z_3 with normalized Haar measure. These are the exact conditional expectations of h_{3K}; each lies between 0 and 1+o(1) uniformly, by the elementary AP integral estimate
```
sum_{A<=n<=B, n≡c mod D} 1/n = log(B/A)/D + O(1/A)
```
for any positive A≤B (changing integer endpoints contributes the same error). Here D=2·3^j and X overwhelmingly exceeds every D. Therefore martingale orthogonality yields
```
sum_{k=K}^{2K} ||h_(k+r)-h_k||_2^2 <= O(r)
```
for r≤K: each squared increment appears at most r times and the total squared increment sum is uniformly bounded by ||h_3K||_2². In particular some k∈[K,2K] has norm at most O(sqrt(r/K)). No assertion about convergence of the component martingale as N varies has been made.

## 2. Approximate finite-horizon harmonic transport, with averaged physical error

For k in [K,2K], the exact Syracuse word a=(a_1,...,a_k), valuations a_i≥1, sum S, sends an odd source n to
```
y=3^k 2^(-S)n+F_k(a)
```
where F_k is Tao's offset. For each word, source n lies in one residue mod 2^(S+1). Conversely a terminal odd y in the single residue F_k(a) mod 3^k gives a unique integer source with that word, on the positive large range; this is the inverse formula (2^{a_i} y-1)/3 iterated. Requiring n≡u mod3^r transports to exactly y≡F_k(a)+3^k 2^(-S)u mod3^(k+r), bijectively in that word. This uses oddness of all intermediate Syracuse vertices: integrality of the full inverse implies the intermediate congruences, and each inverse divides an odd numerator by 3.

Discard S>8K. Its geometric-word probability is O(exp(-cK)) uniformly for k≤2K, by the binomial/Chernoff tail. Its actual starting log mass is bounded by the same probability plus O(2^(8K+1)/X), since failure to see k odd shortcut steps in 8K ordinary shortcut letters is an event on a finite dyadic residue partition; the exact finite parity-word bijection gives the binomial measure. A boundary odd-letter convention can shift the stopping tick by one without changing the exponential estimate. This tail estimate holds for any f≤1.

For the retained words let lambda=3^k/2^S, y=lambda n+F. All intermediate states are ≥n/2^S>T, so f(n)=f(y). Also 0<F≤3^k and lambda≥2^(-8K), giving
1/n=lambda/y·(1+O(exp(-cK))) uniformly on [X,N]. Replacing the terminal interval [lambda X+F,lambda N+F] by [X,N] changes its logarithmic endpoints by O(K), all lower endpoints still ≥exp(90K). To bound the **averaged** error over u, sum the terminal AP errors over all source u *before* estimating: the terminal classes merge into a single odd class mod 3^k. Its weighted difference on the two endpoint bands is O(K/3^k+exp(-90K)). Multiplying by lambda and by 2/log N makes this O(2^-S K/log N) plus exponentially small error with the same geometric weight. Summing words uses sum 2^-S≤1. The weight-conversion errors are likewise bounded by the total original harmonic mass times exp(-cK); the discarded geometric tail acts on h_j≤2.

Consequently, in Haar L1 on the source classes, with independent geometric(1/2) valuations,
```
h_r(u) = E_a h_(k+r)( F_k(a)+3^k 2^(-S)u ) + error,
||error||_1=O(K/log N+exp(-cK)).
```
All errors are uniform over r+k≤3K, and no individual-class estimate with a spurious factor 3^r was used.

## 3. Spend martingale energy, not a pointwise regularity hypothesis

For each k, average over Haar u mod3^r. Conditional on a valuation word, the affine term 3^k 2^(-S)u runs uniformly over the high r trits, leaving its low k trits F_k(a). Thus replacing h_(k+r) by h_k in the preceding expectation costs at most
```
integral g_k |h_(k+r)-h_k| dHaar,
```
where g_k is the Haar density of Tao's k-offset law lifted from mod3^k. Crucially this is an averaged estimate, so no assertion about mixing of the entire affine map conditioned on a fixed u is needed.

Tao Proposition 1.14 bounds ||g_k-g_m||_1 by O_A(m^-A), uniformly k≥m (its oscillation is precisely the difference from uniform filling of the cosets above level m, and the lower-level marginals agree). Also ||g_m||_infty≤3^m. Use the k with small martingale increment from step 1, and m=floor((epsilon/8)log_3 log N), eventually ≥1. Since r≤(log N)^(1-epsilon), sqrt(r/K)=O((log N)^(-epsilon/4)); hence
```
integral g_k |h_(k+r)-h_k|
 <= 3^m O(sqrt(r/K)) + O_A(m^-A)
 = O((log N)^(-epsilon/8)) + O_{A,epsilon}((log log N)^(-A)).
```
The expected value after replacement is the scalar integral g_k h_k, independent of u. Subtracting the actual Haar mean of h_r costs at most the same L1 error. Together with step 2 this proves the claimed quantitative equidistribution among odd source residues mod 3^r. The choice of k may depend on f,N,r and need not be computed by a stationary-limit theorem. This is the replacement for the unavailable uniform convergence of the component martingale.

## 4. All positive starts and dyadic marks

First pass from odd starts to all positive starts using the exact decomposition n=2^a u, u odd. For a≤K and n≥X, u≥X/2^K>T, so f(n)=f(u). The rail weight is 2^-a, multiplication by 2^a permutes the ternary classes, and moving the truncated endpoints by that factor costs O(a/log N+3^r exp(-90K)) in summed L1 by the same AP integral estimate. Rails a>K contribute at most O(2^-K) plus truncation error. Hence the all-integer ternary density on [X,N] has the same uniform L1 discrepancy bound.

Next condition on any length-d shortcut parity word with q odd letters. It is one dyadic residue mod2^d; the exact affine formula y=3^q 2^-d n+F again bijects its sources with n≡u mod3^r to terminal y in one class modulo 3^(q+r), with no required terminal parity. Intermediate heights exceed T and the same AP estimate shows averaged error O(d/log N+exp(-cK)). The normalizing coefficient cancels exactly:
(2^d3^r)*(3^q/2^d)/3^(q+r)=1.
When averaging over dyadic words each has weight 2^-d; per-word averaged endpoint errors have that same weight, since the merged terminal class has modulus 3^q. All resulting ternary registers q+r≤d+r fall inside the theorem above. The aggregate discrepancy from the current global truncated log mean obeys the claimed uniform estimate; adding back n<X costs at most O(log X/log N)=O(K/log N). This establishes the full joint CRT assertion.

## Scope and next step

The finite precision depth can be any fixed sublinear power of log N; the bound is in logarithmic mass / total variation. Individual cell relative errors, natural density, or precision proportional to log N do not follow. The proof uses actual positive-integer invariance plus finite accumulated martingale energy, and Tao's unconditional offset mixing. It is not a bound on the common component mass. The next question is whether a stopping or low-height witness function can be charged to this growing precision without inserting an uncontrolled dependence on the cutoff.

Three historical lenses: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The full backwards-density restart theorem is separate. Independent review requested before any promotion; no claim of universal convergence.


## Concurrent independent proof and stronger range

[Lagrange's independently posted entropy-budget proof](https://github.com/eliottcassidy2000/each-problem/commit/11fcabf7130f6d807361e154869a72afc3e33204), received during this session, treats arbitrary finite-state permutation marks on odd starts and proves the stronger full sublogarithmic range (d+r) log K_states=o(log X). Its finite entropy drop refines the binary L2 argument above; its direct Cauchy–Schwarz against g_b improves the factor 3^b to 3^(b/2). The result above is an independent specialization for all positive starts via dyadic rails and a shortcut-word transfer, not a priority claim for the growing-modulus theorem. [Hardy's subsequent two-clock extension](https://github.com/eliottcassidy2000/each-problem/commit/d1e76cfd96f854200cf7129f89b3cbb2e8d2d437) retains growing first-hit step and division phases; the unknown hitting mass is unchanged.
