# Exact cost of protecting every suffix in a shrinking physical Collatz window

Use the notation and [elementary centered killed-walk bound](https://github.com/eliottcassidy2000/each-problem/commit/70571123736e02ad91daef61ad6628f8f760fb18). For shortcut bits let Z_j=K_j ln 3−j ln 2, K_j the number of ones so far, S=(1/2)Σ_{j:bit j=1} exp(−Z_j), p=ln2/ln3, c₀=ln(3/2), h(q)=−q ln q−(1−q)ln(1−q). Concatenation gives S(wv)=S(w)+exp(−Z_end(w)) S(v).

**Theorem.** Let H≥1 and q=p(N+H)/N≤1−η for fixed η>0. For any fixed B>1, the number of length-N prefixes w with

    1 < S(wv) ≤ B  for EVERY length-H suffix v

is, uniformly as N grows,

    Θ_{B,η}((1+H) N^(−3/2) exp(N h(q))).                  (A)

The same order holds if the strict lower test is dropped. Thus even the polynomial factor changes from N^(−3/2) at bounded H to N^(−1/2) at H proportional to N. There is no log N preparation loss. This is a matching upper and lower estimate on the protected-prefix method, not on unrestricted physical starts.

## Killed estimates with drift

Use Bernoulli(q) as an enumeration tool. Put d=(q−p) ln 3, D=nd. Write K^q_n(u,v) for the probability of staying nonnegative for n steps from u≥0 and ending exactly at v≥0. At q=p the earlier elementary estimate is

    K^p_n(u,v) ≤ C(1+u)(1+v)(1+n)^(−3/2).

At q≥p, with q bounded away from one, we will use

    K^q_n(u,v) ≤ C(1+u)(d+n^(−1/2)) n^(−1/2),             (1)
    K^q_n(0,v) ≤ C(1+v) exp(v/2) (1+n)^(−3/2).             (2)

All constants are uniform on that compact q range, n≥1. The likelihood ratio on length j and displacement z is exp(θ z−j D_KL(p||q)), θ=ln(q(1−p)/(p(1−q)))/ln3=O(d). To bound survival for the first half of n steps when d>0 is small, stop on crossing below zero, reaching height 1/d, or completing min(floor(n/2),floor(d^(−2))) steps. For u≥1/d the desired survival bound is trivial. Otherwise the stopped likelihood ratio is bounded above by a constant, since the overshoot is bounded. Under p the chance of reaching the upper height before ruin is O((1+u)d) by the stopped mean, and survival until the time cap costs O((1+u)(d+n^(−1/2))) by the centered estimate for survival. The second half has any atom O(n^(−1/2)) by Stirling. This proves (1), including d=0 by the centered survival estimate and d bounded below by the atom bound. For (2), if θ≤1/2 apply the likelihood ratio at v to the centered bound. Otherwise d is bounded below. If v<nd/2 the binomial lower tail is exponentially small by exponential Markov; for v≥nd/2 the RHS dominates a constant after adjusting C.

## Many bridges with bounded charge

For n=N use the event E of staying nonnegative and having exactly k=ceil(qn) ones, giving terminal V∈[D,D+ln3), D=H ln2. Its probability is at least c(1+D)n^(−3/2). The central binomial atom is ≫n^(−1/2). Moreover any such word admits ≫1+V good cyclic starting indices. Indeed for each level y in [min Z,min Z+V) take the last index i with Z_i≤y. It precedes the end and is a good rotation, since wrapped values increase by V. Each such i accounts for at most the largest positive step c₀ of levels. Rotation at a minimum always supplies one index. Counting shifts with multiplicity is legitimate even for periodic words.

On E the conditional mean of Σ_{j=0}^n exp(−Z_j) is uniformly bounded. To see this, sum

    e^(−v) K^q_j(0,v) K^q_{n−j}(v,V)

over j and v. At j≤n/2 use (2) on the first part and (1) on the second. The sum is O((1+D+√n) n^(−3/2)), sufficient if D≥√n. At j>n/2 use (2) then the unrestricted atom O((1+n−j)^(−1/2)); summing gives O(√n n^(−3/2)), also sufficient when D≥√n. The exponential sums over v converge uniformly because the spacing is ln3. **If D<√n**, instead compare the entire path on E with p: the ratio is at most exp(O(dV))=O(1). The centered bounds on both halves give O((1+V)n^(−3/2)) by the same convolution as in the fixed-budget proof. The zero-length endpoints are interpreted by identity kernels. This proves the claim in all cases.

Thus at least a fixed fraction of E has charge ≤C_η. All words in E have equal probability ≍exp(−nh(q)). Every H-letter suffix costs ≤2^H before multiplication by exp(−V)≤2^(−H). To ensure a strict excess and fit any B>1, first construct the bridge at n=N−r−3 with q'=p(n+H)/n, then prepend 1^r 011. Indeed S(011)=10/9 and exp(−Z_3)=8/9. The r initial ones multiply excess over one by (2/3)^r. A sufficiently large fixed r works uniformly (use compactness with η/2), and n h(q')=N h(q)+O_{B,η}(1). This proves the lower side.

## Matching upper bound

A suffix with its only one last costs 2^H/6, so Z_N≥H ln2−ln(6B). Every earlier Z_j≥−ln(6B): at a pre-odd step use its own charge, and between ones the height decreases. Under the same q tilt, (1) bounds each admissible terminal atom with this ceiling shift by O((1+H)N^(−3/2)). The reciprocal probability of a word of weight k is exp(N h(q)−(k−qN)ln(q/(1−q))). Sum the geometric tail from k≥qN−O_B(1). This proves (A).

## Application to actual starts

Fix b>0, Y=b2^L and ε→0. Count positive n<Y with 1<S≤(1+ε)n/Y. Put

    a=ceil(ln(2/ε)/c₀),   H=ceil(log₂(16/(bε))),  N=L−a−H.

If N→∞ and q≤1−η, the physical count is at least a constant times (A). Prepend a ones to the protected prefixes with B=2. The whole charge is in (1,1+ε/2] for all completions. Each prefix of total length L−H has a representative in [(1−ε/4)Y,(1−ε/8)Y], since its modulus is 2^(L−H). This proves the claim even for real b. For ε=exp(−λL), fixed 0<λ<(2/c₀+1/ln2)^(−1), the lower bound is a constant times

    L^(−1/2) exp(L u h(p(1−λ/c₀)/u)),    u=1−λ/c₀−λ/ln2.

There is a useful physical **upper** bound too: O_b(exp(N h(p)) N^(−3/2)). A supercritical word starts with at least A=ceil(ln(1/(9ε))/c₀) ones: after the first zero a positive excess needs tail charge ≥5/9, as two immediate ones minimize the cost among two or more, and one delayed one costs ≥2/3. Strip A ones, leaving budget ≤7/6. The next N bits alone then satisfy this fixed budget. Each prefix of length A+N has only O_b(1) representatives in the permitted top strip of width ≤εY, since a−A=O(1). Apply the fixed-budget theorem. For ln(1/ε)=o(L) the lower and upper exponential rates therefore coincide; at linear scale the forced physical suffix can still be much cheaper than its worst case. No claim of global descent.
