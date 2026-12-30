# Conditional exit probabilities under rare heptagon cooling

Use the [16 : 13 : 99 owner theorem](https://github.com/eliottcassidy2000/each-problem/commit/59266cec33f0e2f2ad9bc34368640204b128abfe), [physical cooling walk](https://github.com/eliottcassidy2000/each-problem/commit/bcec5fff303596de9ce48b620a6c47b2aec9a537) and [late-image comparison](https://github.com/eliottcassidy2000/each-problem/commit/7df5171d34e285f0c2b246464b895a78c8542e22). The question here is what happens to *the individual exit weights* when a first drop is atypically fast or slow. They no longer have the ordinary values.

Take q uniform odd on [Q,2Q), k→∞, k≤log₂(Q)/1000. Write x=2q·2048^k−17, y=2q·2187^k−17. Condition on A: no smaller positive start than x ever visits y (equivalently any site on the marked segment from x to y). Let C=1,2,3 record respectively first loss at the next odd site, first loss at the second odd site, or protection through both. The incoming times used here are unrestricted. Let τ be the first shortcut time from y to below x, allowing infinity. Put

    α=log₂3,   g=7α−11,   μ=1−α/2,   s₀=g/μ.
    g<s≤40,  s≠s₀,    r=(1−g/s)/α,  t=1−r,
    I(s)=s[1+r log₂ r+t log₂ t].

Take E_s={τ≤floor(sk)} below s₀, and E_s={τ>floor(sk)} above it.

**Theorem.** At each such fixed s,

    Pr(E_s | A) ≍_s k^(−1/2) 2^(−k I(s)).
    Pr(C=1 | A,E_s) → t³,
    Pr(C=2 | A,E_s) → r[t³+(1+t²)t⁴].

The third probability is the complement. In fact any initial o(k) shortcut parity bits after the forced 10 converge in total variation to independent bits of one-probability r under this conditioning. At s=.2 the first two limiting probabilities are approximately .29799,.19453; at s=1 they are .07887,.06792. In the unconditioned fair-word case r=1/2 gives 16/128 and 13/128.

## Fair-word calculation

Since q is odd, the first two bits are 10. From then on the current site is an affine function of (q−1)/2 with odd slope. Thus the next N=floor(sk)−2 bits are in bijection with residues of (q−1)/2 modulo 2^N: fixing a prefix determines the start modulo its length in bits and the next input bit toggles the next parity.

Write S_j=j−α times the number of ones among the first j **free** bits, i.e. S_j=j−α O_j. The threshold is b=gk−(2−α)=vN+O_s(1) with v=g/s=1−αr>0. The first descent by N is exactly max_{j≤N} S_j>b for all large k. Indeed, up to and including the first crossing the additive logarithmic error is O(k/x) by the physical walk identity; also log₂(y/x)=gk+O(1/x). The gap between S_j and b compares distinct integers 2^(j+2+11k) and 3^(O_j+1+7k), so its absolute log gap is ≫2^(−51k) uniformly here. The tiny correction cannot reverse the sign. The first two prescribed steps cannot themselves drop below x for large k.

Now use a fair-bit experiment P, with tilted law R of one-probability r. If D is the natural-log relative entropy of r against 1/2 and λ=ln(r/(1−r))/α, the likelihood through j is

    dP/dR = exp(−jD + λ(S_j−vj)).

At S_j=b+O(1) it is within constant factors of exp(−ND) θ^(N−j), θ=exp(D+λv). For the fast case λ<0 and θ<1 since θ^(−1)=E_P exp(−λ S_1)>1 by Jensen. A first passage at j requires S_j in (b,b+1] and j≥b. The tilted binomial point mass is O_s(1/√N) there. Summing geometrically gives the upper bound, and taking S_N in (b,b+α] gives the lower bound by Stirling. For the slow case λ>0, summing tilted point masses for S_N≤b with the exponentially decreasing weight gives the same upper bound. For the lower bound take S_N in (b−α,b]. Given this total, a positive fraction of words have every partial sum ≤S_N, hence ≤b. To see it, reverse the increments. A circular word of positive total T and steps at most 1 has at least T good rotations with nonnegative partial sums: on the bi-infinite extension let m_i be the future minimum of the cumulative sums from index i onward, including i. Then m_(i+N)=m_i+T, each strict increase has size at most 1 and requires a good start at i. Here T/N→v. This counts rotations with multiplicity, exactly the uniform conditional experiment. Stirling finishes the two-sided bound.

## Why the early bits are tilted, not fair

In the fast case passage before N−L costs a relative O_s(θ^L) by the same sum. In the slow case the relative cost of removing all constraints except the last L+1 dates tends to zero for L=ceil(K_s log N) with K_s large. In fact when S_N≤b but S_j>b at an earlier date, the last N−j increments sum to a negative value. On S_N≤b the likelihood is O_s(exp(−ND)), and under R this reversed excursion of at least L steps has probability O_s(exp(−c_s L)) by the exponential moment of the bounded positive-mean increments. Divide by the lower bound. In the slow case we can also restrict S_N to [b−L,b] by the likelihood weight. For the fast case, requiring a crossing in the last L dates and restricting S_N to within L+2 of b loses only the early-passage error, since the increments have magnitude ≤1. The resulting event in either case depends only on S_N and the last L+1 bits.

Fix these data. The first M=N−L−1 bits are uniform with p'M ones where p'=r+O_s(L/N). A sample of l=o(k) initial bits has relative entropy against iid Bernoulli(r) at most

    O_s(l L²/N² + l²/N²) = o(1).

Indeed after i draws the next probability is the remaining fraction. Its mean is p' and its variance is O(i/(M−i)²) by sampling without replacement. Use the binary divergence bound (u−r)²/(r(1−r)) and sum by the chain rule. This proves the total variation assertion by Pinsker and mixing over the fixed data. It does not rely on an unproved cancellation of integer rounding effects at the last passage.

## Returning to actual starts and actual visitor tests

Use H=floor(.6 log₂Q) in the proof of the two-exit theorem. The early visitor test through y (J=7k inverse odd steps plus at most H extra) is exactly a ternary mask modulo 3^H for large Q. Before crossing the slope is ≥1, so a slope above 1 costs at least 3^(−H), more than the relative affine error O((21+H)/X), X=x+17. On a first strict slope passage a legal ancestor is positive and smaller: the multiplier is ≥2/3, at most 1−3^(−H), and the normalized subtraction lies between zero and 21+H/2. The ternary mask probability of protection stays bounded below. On **each** specified N-bit word the mask proportion differs from its full-period value by O(3^H 2^(N+1)/Q)=o(1). This uses .6 log₂3+.04<1.

The low-exit errors in Section 3 of the two-exit proof need a relative estimate here, not just o(1) overall. On each specified word the containing ternary masks of those new early losses have proportion O(R₀^(−2k)+3^H 2^(N+1)/Q), where R₀=(302/101)^7/2048>1. Their estimates apply unchanged: the first seven free bits already determine whether each high switch occurs, and in the remaining cases both low exponents are fixed. For a low first exit and a high second switch one only screens the first exit. This error is therefore o(1) *relative* on any collection of words, however rare.

Late arrivals not captured by these masks at y and the finitely many low charts cost O((1+log Q)(3^(7k)2^(−H/36)+2^H/Q)) as an **absolute** fraction, by the shortcut image argument cited above. This is O((1+log Q)Q^(−.0055)). It is negligible even against k^(−1/2)2^(−kI(s)): in the fast case I(s)≤s₀<.5; in the slow case I(s)≤40·D₂(2/3 || 1/2)<3.27, where D₂ uses base-two logs. Thus the conditioned word law transfers in total variation, and the probability estimates transfer multiplicatively.

Finally a=2 plus the number of initial free zeros, and b_exit equals one plus the run of zeros after the first free one. First loss at the high switch a≥5 costs t³. The three second switches are (a=2,b_exit≥5), (3,≥3), (4,≥5), contributing rt⁴, rt³ and rt⁶. The proof is a finite-window distribution result, not a claim of eventual descent for every q.
