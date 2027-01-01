# Three marked time offsets recover the signed zero divisor locally

2027-01-01. Source: [OpenAI Math December 31 release, arithmetic tensor curve XX, actual TeX lines 205–340](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L205-L340). The source pairs each ordinate y with its reflected partner after the shift by 1. It explicitly discusses the resulting collision y versus -y-2, resolving it by the global Landau/Satake inverse. This note gives a separate finite-local inverse from three marked shifts, without any automorphic hypothesis. It does not independently establish the source's arithmetic tensor curve or show that its actual quartic construction produces the three new marked channels.

## Exact minimum for arbitrary locally finite discrete divisors

Let m : R -> nonnegative integers have locally finite support. For a center a define R_a(x)=2a-x and the marked fold

    F_a(x) = m(x)+m(R_a(x)).

A symmetric pole line with offsets ±(y-a) gives exactly this read after translating the ordinate back by a; at the center its multiplicity is twice m(a).

**Two distinct folds are insufficient**, even for simple locally finite divisors of bounded density. For centers a,b put d=2(b-a). Choose u such that 2(u-a) is not a multiple of d. The two distinct combs

    m_1 = 1_(u+dZ),  m_2 = 1_(2a-u+dZ)

are interchanged by BOTH reflections: R_b differs from R_a by a full period d. Thus each of the two folded reads is identical. A single fold is also insufficient.

**Three folds suffice** if (c-a)/(b-a) is irrational. Indeed the difference h of two candidates satisfies h(R_a x)=-h(x) and likewise for b,c. Composing reflections yields two periods 2(b-a), 2(c-a). Their generated subgroup is dense. Any nonzero value of h would occur infinitely often in a compact interval, contradicting local finiteness. The same proof works for signed locally finite discrete divisors. If the ratio is rational, the common translations generate one discrete period, and the preceding two-comb example using that fundamental period shows three folds fail. More generally the exact criterion for a finite bank of centers is density of its generated difference subgroup. A single shift can nevertheless suffice with strong automorphic priors, as in XX; the minimality here concerns prior-free divisors.

## Constructive fixed-width local inverse, no asymptotic Fourier mean

Choose centers 0,1,sqrt(2). At a requested real x define

    x_n = x + 2(n sqrt(2) - floor(n sqrt(2))),  n>=0.

The x_n are distinct and lie in [x,x+2). If at most M support points of F_0 lie in this interval, at least one of x_0,...,x_M satisfies F_0(x_n)=0. Since m is nonnegative, this certifies m(x_n)=0. A local bound is not required for termination, only for the operation count.

From x_n to x_(n+1), first translate by +2sqrt(2), then by -2 exactly d_n=floor((n+1)sqrt(2))-floor(n sqrt(2)) times, where d_n is 1 or 2. Each translation is a composition of two available reflections (R_c R_0 for +2c; R_0 R_1 for -2). Thus each step needs at most six reflection edges. On any edge from v to R_a(v), the exact identity

    m(v) = F_a(v)-m(R_a(v))

propagates the known count backwards. Starting at the certified zero and reversing the walk gives m(x) exactly. All intermediate queried points have absolute value <= |x|+7: the untranslated x_n differs from x by at most 2, the positive displacement is at most 2sqrt(2), and an intermediate reflection at 1 adds at most 2 in absolute value. Directly, before each -2 translation the displacement is in [0,2+2sqrt(2)] and its reflected displacement is in [-2,2sqrt(2)]. Hence a 7-unit enlarged centered height window suffices.

At most M+1 zero tests and 6M additional fold queries are needed (repeated reads can be cached). In a model with exact multiplicity queries and a unit-neighborhood O(log(2+|x|)) spectral count, the local reconstruction costs O(log(2+|x|)) such reads, rather than a limit over arbitrarily high ordinates. This does not assert a computable exact pole oracle from noisy heights, nor that one can enumerate the unknown constituent labels by a finite count. It identifies precisely the extra marks sufficient once the three labeled lines are supplied.

## Integration

- The source's paired time character is one reflection fold. Three incommensurate offsets implement a finite read with a local zero anchor; two commensurate offsets leave a translation comb.
- [Marked pole-line jitter threshold](https://github.com/eliottcassidy2000/each-problem/blob/main/arithmetic-tensor-curve/cauchy-pole-line-jitter-threshold-20270101.md) prices approximate *locations* in a single-line inverse. This result instead assumes exact location/multiplicity access and prices the number of independent reads. Neither implies the other's stability.
- [Actual first-defect parity address](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [independence by cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), and [common named endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) provide the structural parallel: a local mark breaks a global alias only once its composition creates an independent return. The new proof uses dense additive periods, not a numerical analogy.

Next: examine whether XX's signed lattice sums can realize these three time shifts on separate vertical labels in one unweighted quartic graph, with the same holomorphic error region. That is a specific source-dependent construction problem. Neither this note nor the published count alone supplies a primitive-recursive witness-height bound for arbitrary cubic rational solubility, or an individual prime-square representation theorem.
