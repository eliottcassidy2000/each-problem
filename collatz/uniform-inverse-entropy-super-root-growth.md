# Uniform super-root growth across the inverse entropy window

**Theorem.** Put theta=log_2 3 and f(a)=a log_2 a-(a-1) log_2(a-1). There is a unique a0>theta with f(a0)=log_2 3 (a0=1.64179412077...). Fix theta<a<a0, 0<epsilon<1/2, and 0<=delta<1. For any named odd residue modulo 2^k with 1<=k<=delta log_2 X, let T=X/2^k and

    h=floor((log_2 T+(1/2-epsilon)log_2 log_2 T)/f(a)).
    
Choose an integer L=L(X) tending to infinity with L=o(log X) (for example ceil(log log X)); assume L<=h. Apart from o(T) positive odd roots y<=X in the named cylinder, **every literal odd inverse word** of depth L<=r<=h satisfies E>a r and its positive endpoint w satisfies

    w >= (y/2) (2^a/3)^r.

Here odd inverse letter b>=1 means (2^b y-1)/3, with intermediate states integral odd positive; E is the sum of letters. The exceptional count is uniform in the named cylinder. This includes the odd-unit subpopulation. No independence of successive legal letters is needed.

## Proof

An r-letter word with sum E<=floor(ar) is one of binom(floor(ar),r) compositions with total at most floor(ar), by the positive-parts hockey-stick identity. Stirling gives O_a(2^{f(a)r}/sqrt(r)); floors can only reduce the count. Iterating the actual inverse maps gives

    w_j = (2^{E_j} y-A_j)/3^j,  A_j=2^{b_j} A_(j-1)+3^(j-1), A_0=0.

For fixed word, integrality at its endpoint fixes exactly one residue y modulo 3^r, since 2 is invertible. This is an upper bound on all literal realizations, regardless of intermediate/unit restrictions. CRT with the named dyadic cylinder gives at most T/3^r+1 actual roots per word. Thus the total exception for all r in [L,h] is bounded by

    O_a(T sum_{r>=L} (2^{f(a)}/3)^r/sqrt(r) + 2^{f(a)h}/sqrt(h))
      = O_a(T (2^{f(a)}/3)^L/sqrt(L) + T/(log T)^epsilon).

The ratio is <1, and h is comparable to log T uniformly. Roots y<sqrt(X) cost at most T/sqrt(X)+1, negligible. For any surviving word of depth r, apply the same simultaneous exclusion to every prefix j>=L, which is itself a literal word. The full normalized carry is

    A_r/2^{E_r} = sum_{j=1}^r 3^{j-1}/2^{E_j}
      <= (1/3) sum_{j<L}(3/2)^j + (1/3) sum_{j>=L}(3/2^a)^j
      = O_a((3/2)^L) = X^{o(1)}.

Since y>=sqrt(X), the parenthesis y-A_r/2^{E_r} is >=y/2 for large X. The endpoint formula and E_r>ar prove the asserted growth. Even prefixes with E_j<=theta*j below L are covered by the deterministic carry bound; there is no assumption of absence of shallow drops.

For example a=1.63 gives f(a)=1.568884349817, h~1.010248142832 log_3 T, and w/y>=2^{0.0450374992788 r}/2. On unconditioned roots, at depth floor(log_3 X), this is a polynomial growth factor X^{0.028415...}/2 for every reachable odd ancestor. The depth-dependent exclusion is stronger than just absence of a smaller preimage, but only beyond the growing lower cutoff L. It can coexist with a profitable word E<2r: the two slope thresholds differ.

## Reproducible finite audit

All compositions E<=floor(163r/100) for r=1..10 were enumerated: counts 1,3,4,15,56,84,330,1287,2002,8008. For each, the unique ternary residue was lifted to a positive odd root and the affine formula checked at every prefix: 11,790 words, 111,567 prefix checks. This verifies the literal recursion, not the asymptotic theorem.

## Source and boundaries

The pinned [Plasma L284 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallk/L284_diagonal_exact_mu/_proof.md) uses the same exact affine margin and composition count at E=r for the anchor 1. Here the anchor varies through actual positive integers and all deep prefixes are controlled together. The older [first-spill slope/carry optimization](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-first-spill-exact-odd-budget-negative-tree-optimization.md) separates an eventual slope gap from the accumulated carry; our entropy margin bounds it simultaneously. The [cap-free inverse credit compiler](https://github.com/eliottcassidy2000/each-problem/commit/ab67f378283fcf4410a66d3bd092c1d6fc2d71ed) concerns E<2r, not multiplier contraction. None proves ordinary Collatz or all-depth exclusion.

## Approaching the exact entropy transition with only logarithmic debt

The fixed-a theorem can be improved simultaneously at every depth, rather than merely near the critical window. Write a0=1.64179412077..., d=f'(a0)=log_2(a0/(a0-1))=1.35509074722..., and choose any K>1/(2d)=0.36897897873.... Put b=1/2+Kd>1, R=log_3 T, and for any fixed epsilon>0 take

    H=floor(R+(b-epsilon)log_3 R).

For L growing as before, apart from O_K(T L^(1-b)+T R^(-epsilon)+T/sqrt(X)+1) roots, **all literal words of depths L<=r<=H** obey

    E_r > a0 r - K log_2 r,
    w_r >= (y/2) (2^a0/3)^r r^(-K).

Indeed set a_r=a0-K log_2(r)/r. For large r this stays in a fixed compact interval of (1,infinity). Concavity of f gives r f(a_r)<=r log_2 3-Kd log_2 r. Thus the word count is O_K(3^r/r^b). CRT and summation cost O(T L^(1-b)+3^H/H^b), with 3^H/H^b=O(T R^(-epsilon)). The same bound holds for every prefix beyond L. Its carry contribution is bounded by the convergent sum (1/3) sum_{j>=L} j^K (3/2^a0)^j. Early prefixes are bounded as before. The stated endpoint factor follows.

For instance K=1 buys a (1.85509-epsilon) log_3 R extension beyond R, simultaneously with E_r>a0 r-log_2 r. At r=floor(R) on unconditioned roots the lower endpoint factor is at least a fixed positive constant times X^0.03585676003/log X. This large-depth statement holds on a density-one set, not just on the fixed positive-density bank with no first multiplier crossing. Intersecting with that bank leaves its lower density unchanged. It rules out inverse convergence toward a small root in this named finite address range, not ordinary forward Collatz.
