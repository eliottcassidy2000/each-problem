# The tournament-angle Poisson register is lossless at π

Corpus revisit 129, missing chunk71 lines26369–26837: literal ternary correction r_n, angle 2πρ/arccosρ, Banach contraction, discriminant −23, and the three rank/Euclidean-tiling correspondences. This extends the user's Cassidy constant investigation without claiming transcendence of the literal constant.

Define for a binary tape b=(b_3,b_5,...) and x>0

    W_x(b)=4 e^(-x) Σ_{k≥3 odd} b_k x^k/k!.

The corpus's literal ρ is W_π(r_(k+2)), since sin π=0. The word is an infinite binary register, not just a scalar probability.

## Exact lexicographic threshold and precision

There is a unique positive x_* satisfying

    sinh x_* = x_* + x_*³/3,
    x_* ≈3.76260024566913.

For 0<x<x_* the map W_x is strictly lexicographic, one-to-one on ALL infinite binary tapes. At x=x_* the tape 1000... and 0111... collide, and for x>x_* lexicographic ordering fails. The latter does not mean injectivity fails everywhere beyond x_*.

Write w_k=x^k/k! and f_k(x)=Σ_{j≥1}w_(k+2j)/w_k. Each term increases strictly in x and decreases in k. The condition f_3(x)<1 is exactly strict dominance of each bit over its tail; its equality is the displayed sinh equation. This proves existence, uniqueness, and all ordering claims. In particular π<x_*: already the consecutive ratio π²/20<1/2 by π<22/7, and later ratios are smaller, so f_3(π)<1.

For recovering the prefix through odd index K≥3 at x=π, the exact minimum gap is 4e^(-π)(w_K−Σ_{j≥1}w_(K+2j)). This decreases in k because subtracting the next gap from the current one gives w_k−2w_(k+2)>0. Opposite full tails attain it. Half that gap is the sharp absolute adversarial-noise radius. As K grows the tail ratio is O(K^-2), so the required binary precision is

    log2(1/radius) = log2(K!)−K log2 π + π/log 2−1+O(K^-2).

It grows like K log2 K, not linearly in the number of visible bits. Greedy subtractive decoding recovers every bit from the exact real scalar; no finite precision recovers the infinite tape. The numerical closeness of ρ to 1 is not a loss of its exact information.

Contrast [preceding support Dirichlet prefix proof](https://github.com/eliottcassidy2000/each-problem/commit/94564e7542261cfeb0a7db90b5281e390389625e): reciprocal-power weights eventually fail tail dominance for every fixed exponent. Here factorial weights become *more* separated.

## Exception parameters have Hausdorff dimension zero

Even beyond the lexicographic threshold, W_x is injective for almost every x, in the stronger sense that the set of noninjective positive parameters has Hausdorff dimension zero. This is not a claim about transcendence or about any particular x>x_*.

Proof: fix first differing index k (odd), normalize the difference by its first coefficient and x^k/k!. Up to sign, every collision is a zero of an analytic function

    F(z)=1+Σ_{j≥1} ε_j k! z^(2j)/(k+2j)!,     ε_j∈{−1,0,1}.

Fix a compact real interval [a,b]⊂(0,∞). The family and all its truncated prefixes are compact in locally uniform analytic topology, by the summable factorial tails and diagonal extraction. All limits have constant term 1. Consequently some integer R and c>0 satisfy max_{0≤r≤R}|F^(r)(x)|≥c for every family member and x∈[a,b]: otherwise a sequence of functions and points with more and more derivatives tending to zero converges to a function flat at one point, contradicting its constant term. Uniform derivative bounds on an expanded interval then allow a common finite real mesh such that on each mesh interval some derivative of order ≤R is bounded below in absolute value by c/2, with the order allowed to depend on the prefix polynomial and mesh interval.

For any prefix polynomial P and ε sufficiently small, on that mesh interval its ε-sublevel set has at most 2R+1 components: each level P=±ε has at most r roots by Rolle if the r-th derivative is bounded away from zero; r=0 gives no sublevel. Each component has length O(ε^(1/R)), since the divided difference at r+1 equally spaced points on the component bounds the r-th derivative by a constant times ε/length^r. Thus on the whole fixed compact interval the sublevel set is covered by O(1) intervals of diameter O(ε^(1/R)), uniformly in the prefix.

After retaining m digits, any zero of F lies in the ε_m-sublevel set of a prefix polynomial with ε_m=Σ_{j>m} k! b^(2j)/(k+2j)!; there are only 3^m prefix polynomials. For every d>0, the sum of the d-th powers of the cover diameters tends to zero, because the factorial tail decays superexponentially while the number of prefixes grows exponentially. The collision set for fixed k and compact interval has Hausdorff dimension zero. Take the countable union over k and intervals [1/l,l]. Likewise for each x the image set of W_x itself has Hausdorff dimension zero by covering 2^m cylinder images with the tail widths. These are two distinct thin-set results: one concerns collision parameters and the other code values.

## Literal numerical certificate

For the corpus rule c_n counting distinct pairwise coprime positive odd triples and r_n=(c_n+(1−(2/n))/2) mod2 for odd n≥5, enumerate a<b<c with c=n−a−b, gcd(a,b)=gcd(a,c)=gcd(b,c)=1. The Jacobi correction is 1 precisely when n≡3,5 mod8. Direct integer enumeration through n=81 gives the accepted tape needed for the following 60-place outward-rounded computation.

Use S=10^60. For π use Machin 16 arctan(1/5)−4 arctan(1/239), alternating terms through counts 50 and 20; enclose each term by floor/ceiling on scale S and add the next-term remainder on its proper side. This gives pi_lo,pi_hi below as scaled integers. For weights start w=1 and enclose each recurrence w_k=w_(k−1)π/k by floor/ceiling, separately with π endpoints. Sum all weights through K=79 for enclosures on exp π and the accepted weights for numerator. Bound both tails by the geometric majorant starting with the upper w_80, subsequent ratios <4/81. Divide the numerator intervals by opposite exp endpoints with outward rounding.

```json
{
  "pl": "3141592653589793238462643383279502884197169399375105820974496",
  "ph": "3141592653589793238462643383279502884197169399375105820975348",
  "lo": "996939139550014247889844804774795604490649578550559818785274",
  "hi": "996939139550014247889844804774795604490649578550559818787057",
  "K": 79,
  "tail": "2"
}
```

All values except K and tail are scale-S integers. Thus

    0.996939139550014247889844804774795604490649578550559818785274
    < ρ <
    0.996939139550014247889844804774795604490649578550559818787057.

The reference tape b_k=1 iff k≡3 mod4 has W_π=1−e^(−2π). The actual first mismatch is k=11 (n=13), where r=0 instead of 1; k=13 is the opposite mismatch. Tail dominance certifies the sign of the residual exactly, without needing a large prime search: ρ<1−e^(−2π), hence 1−ρ>e^(−2π). It says nothing about the sign at every x>x_*.

## Arithmetic and geometric scope

- [Binary erasure islands and marked Poisson law](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/cauchy_binary_erasure_island_length_marked_poisson_20261211.md): the literal marked Poisson observation may retain a whole history rather than just its expectation.
- [Silent joint marked Poisson shoulders](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/shannon_silent_tournament_joint_poisson_shoulders_20261212.md): name the accepted event; numeric probability alone does not establish independence.
- [Support-Dirichlet reciprocal atlas](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2005-support-dirichlet-automatic-tournament-atlas.md): moment weights set the information threshold, not the mere use of a scalar.
- [Littlewood's translated lattice variance bridge](https://github.com/eliottcassidy2000/each-problem/commit/9f4ccd4325e4d0d01e7591360167ee29d6c9b1b5) keeps the oscillatory lattice phases. Our scalar can represent an infinite mask exactly, but no map from the mask to the centered circle discrepancy has been proved. The cubic discriminant −23 and class-group clock are separate exact structures. No unconditional Hardy circle bound or transcendence proof of the literal ρ or 1−ρ follows. The earlier calibrated transcendental constant must not be conflated with this literal series.

Next: exploit the actual arithmetic structure of the parity tape to prove a nontrivial transcendence criterion at π, rather than relying on the generic thin-set theorem. The latter is not an arithmetic classification of the point π.
