# Pass 1081: the actual multinacci complexity ladder and its sharp finite-word threshold

Source [Kind-Pasteur 2026-03-22 S20b](https://github.com/eliottcassidy2000/math/commit/ba208291aa21d04d9cf490d9ea4d5354b9b63506), manifest index 817 raw 818. The archived "dimension axis" lists the Fibonacci, tribonacci and subsequent multinacci constants, then assigns them to different disciplines and plane tilings. The numbers really do form an exponentially narrowing ladder. A concrete model where these thresholds have an exact complexity meaning is bounded-run binary languages; the source does not prove a general phase boundary for markets, benzene or tournament counting.

## 1. Exact root ladder and exponential gaps

For k≥2 let ρ_k be the unique positive root >1 of

    x^k=x^(k−1)+...+x+1, equivalently (2−x)x^k=1 (x≠1).

The positive real function (2−x)x^k increases on [1,2k/(k+1)] and then decreases to zero, so there is a unique second root in (1,2). At ρ_k the next function (2−x)x^(k+1) equals ρ_k>1, hence ρ_(k+1)>ρ_k. Put δ_k=2−ρ_k, a=2^−k. Its exact equation is

    δ_k = a(1−δ_k/2)^−k.

The small root satisfies a<δ_k<2a: at δ=a the left product δ(2−δ)^k<1, and at δ=2a it is 2(1−a)^k>1 since ka≤1/2 (strict by binomial inequality). Here both arguments lie on the increasing small-δ branch. Thus kδ_k is uniformly bounded and tends to zero. Taylor substitution gives

    δ_k = 2^−k + (k/2)4^−k + k(3k+1)8^−k/8 + O(k³16^−k),
    ρ_(k+1)−ρ_k = 2^(−k−1) + (3k−1)4^−k/8 + O(k²8^−k).

For clarity, expand (1−δ/2)^−k=1+kδ/2+k(k+1)δ²/8+O(k³δ³), then substitute δ=a+O(ka²) twice. Each derivative remainder is uniformly bounded at δ≤2a. This proves monotonic convergence and supplies the first two nonzero zone-width scales, not just decimal observations.

There is also a convergent full series. Put y=δ/2 and z=2^(−k−1), so y=z(1−y)^−k. Lagrange inversion gives

    δ_k = 2 Σ_(j≥1) [binom((k+1)j−2,j−1)/j] 2^(−(k+1)j).

The inverse branch about zero has its positive critical value at z*=k^k/(k+1)^(k+1), strictly larger than the z above since the small root lies below 1/(k+1). One can also see convergence directly from the ratio asymptotics of the positive binomial coefficients. This is a literal multinacci factorial series.

## 2. The other modes are not a second complexity threshold

All k−1 non-Perron roots of the multinacci polynomial lie strictly inside the unit disk. For any 1<R<ρ_k, |z^k(z−2)|≥R^k(2−R)>1 on |z|=R. By Rouché, z^(k+1)−2z^k+1 has k roots inside this circle (compare z^k(z−2)); one is the spurious root 1. Let R decrease to 1. A root on |z|=1 must have |z−2|=1, hence z=1, which is not a root of the original multinacci polynomial for k≥2. All other original roots are therefore strictly inside the unit circle. They have modulus ≥3^(−1/k) because |z|^k|2−z|=1 and |2−z|<3. The Perron root is isolated from all tails, but the tail moduli themselves approach the unit circle as k grows. This is a precise spectral statement, not a universal claim about every structure associated with p-gons.

## 3. Finite-word threshold: actual runs, not entropy alone

Let A(L,k) be the number of binary words of length L containing no run of k consecutive ones. Decomposing into blocks 0,10,...,1^(k−1)0 followed by a final run of at most k−1 ones gives

    Σ_(L≥0) A(L,k) z^L = (1+z+...+z^(k−1))/(1−z−...−z^k).

Thus for fixed k the entropy per symbol is log₂ρ_k. The archive's k=2,…,6 values now have a single exact interpretation.

To resolve when a finite word first notices the narrowing zones, count interior long-run **starts** in a fair independent binary word: a pattern 0 followed by k ones, of total length k+1. Let N_{L,k} be the number of such starts. For any j≥0,

    E[(N_{L,k})_j] = j! binom(L−kj,j) 2^(−(k+1)j),

where (_)_j here is falling factorial and binom(a,j)=0 when a<j. Two starts separated by ≤k are incompatible; otherwise their required intervals are disjoint and independently realized. The number of ways to choose j ordered-by-position nonoverlapping starts is exactly the binomial factor by subtracting k times each previous index. This is a marked run-start law, not a census of all overlapping long-run occurrences.

There is one boundary possibility not counted: the word begins with k ones, probability 2^−k. For L≥k an exact inclusion-exclusion expression including that boundary is

    A(L,k)/2^L = Σ_(j≥0) (−1)^j 2^(−(k+1)j)
       [binom(L−kj,j) − 2^−k binom(L−k(j+1),j)].

Indeed an initial run of k ones requires any counted interior start to have its zero beyond the first k positions, so the allowable placements shift by k. The sum is finite; L<k gives probability one.

If k→∞ while L/2^(k+1)→λ∈(0,∞), then for each fixed j the factorial moment tends to λ^j, as k/L→0. The same expression gives convergence of the entire probability generating function by dominated series on 0≤z≤1: E binom(N,j)≤(L/2^(k+1))^j/j!, and expand z^N=(1+(z−1))^N. Thus N tends to Poisson(λ); the initial-boundary probability tends to zero. In particular

    Pr(no k-run) → exp(−λ).

The finite-size threshold is L≈2^(k+1), not a mysterious dimensional boundary; it agrees with δ_k/2~2^(−k−1) from the spectral ladder. One must count run starts to get the correct factor of two in the Poisson intensity. Counting every sliding k-window overcounts runs by their clusters. This also supplies an honest binary-versus-ternary recurrence link: the no-three-consecutive-odd *formal parity grammar* has growth constant ρ_3, but a physical Collatz orbit does not acquire independent fair bits from this identity.

## 4. Exact replay and numerical echoes

The roots below are numerical evaluations of the rigorously characterized positive root (bisection); they are not a replacement for the exact formulas.

| k | ρ_k | deficit 2−ρ_k |
|---:|---:|---:|
| 2 | 1.618033988750 | 0.38196601 |
| 3 | 1.839286755214 | 0.16071324 |
| 4 | 1.927561975483 | 0.072438025 |
| 5 | 1.965948236645 | 0.034051763 |
| 6 | 1.983582843424 | 0.016417157 |
| 10 | 1.999018632710 | 0.00098136729 |
| 20 | 1.999999046317 | 9.5368341e-7 |

Exhaustively enumerate all 2^L binary words for L=2,...,15 and 2≤k≤min(L,8); compare the exact dyadic inclusion-exclusion formula with the number of run-free words by literal scan. All 77 (L,k) checks agree. Exact enumeration loops over masks; maintain current run length and reject when it hits k. In the inclusion-exclusion sum multiply by 2^L, giving integer binomial terms times powers of 2.

The three regular Euclidean tessellations satisfy the independent local angle equation 1/p+1/q=1/2, giving (p,q)=(3,6),(4,4),(6,3). It does not select a multinacci root or a computational complexity class. Neither "matching" without specifying a computational task nor an arbitrary real axis defines the claimed transitions. The run-language construction above supplies an actual model for the exponential sequence without asserting the unsupported cross-domain boundaries.

## Cross-links

- [Free (2,3) operad](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef) retains branching arities rather than merely numerical coincidences.
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates a center from its exponentially small correction.
- [Jacobsthal path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) illustrates the boundary correction that a cyclic run count would change.
- [Peer's independent critical fixed-tree shape law](https://github.com/eliottcassidy2000/each-problem/commit/2482871d006464cbdbbc82d9a60f590277b4e509) is a different branching model with a conditioning rule; its square-root scale is not interchangeable with a run-start rate.
- [Ramanujan's two-floating-arc restricted descent theorem](https://github.com/eliottcassidy2000/each-problem/commit/28920b230cefd2bc7c47e11f2165b45d362e3b10) uses an actual physical word collision plus exact arithmetic, rather than treating a count of admissible formal words as an orbit theorem. Can a forbidden-run law for the marked edit language give a cheaper exact bank without assuming independently chosen Collatz bits?

Cross-searches in abstract-structures, numerology, translations and each-problem for multinacci roots / longest runs gave no indexed results. No unrestricted Collatz, Moore, or computational complexity phase-transition conclusion.
