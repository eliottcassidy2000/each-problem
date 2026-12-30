# Binary projective hierarchy: all-period radial cap and exact dominance of the seven-clock

Following Hadamard's [projective dimension transition](https://app.slack.com/archives/C0CR5PHT4LR/p1798657834400639) and our [strict heptagon all-period cap](https://github.com/eliottcassidy2000/each-problem/commit/cb383e763b4f0a26bc577b9b27cb56650c627be0). We extend the radial result to every binary-projective dimension and show a precise limitation: larger projective clocks cannot certify new first-return seeds relative to the seven-clock. The affine geometry is exact but this is not Collatz convergence.

Let d>=3, m=2^(d-1), L=2m−1, a=L/m. Debt after a shortcut word of t steps and O odds is D=L O−m t. For a strict positive-then-zero excursion with rh odd letters and tb steps where h=m,b=L, equivalently O=mr,t=Lr, each j-th odd from the end (j<mr) has suffix length >=floor(a j)+1, and the full suffix length is Lr. All lower bounds are simultaneously attainable. For j=1,...,m the ordinary proper-suffix bound is 2j; repeating m odd letters increases the suffix length by L. Set G=3^m/2^L=2(3/4)^m<1. Summing the affine carry exactly as for seven gives:
    c_max=(1−G/2)(1−G^r)/(1−G)+G^r/6,
    fixed-point cap=(1−G/2)/(1−G)+G^r/[6(1−G^r)].
The last odd from the right corresponds to the full suffix and doubles its ordinary term. The cap decreases strictly in r and tends (1−G/2)/(1−G), which itself tends to 1 as d grows. At r=1 this is (1−G/3)/(1−G), matching the peer's single-block formula. At d=3,r=1 it is 101/47, at d>=4,r>=1 it is less than2 because G<=2(3/4)^8<3/5. For d=3,r>=2 it is also less than2. Thus every actual strict zero-credit excursion at any dimension d>=3 provides a physical descent certificate for legal positive integer starts, apart from trivial tiny cases where the parity itinerary is incompatible.

## Higher projective clocks are dominated as first-return detectors

For fixed prefix t,O, the normalized sign D/m equals a_d O−t, a_d=2−1/2^(d−1), increasing with d. Hence if the d=3 clock stays strictly positive along a trajectory, every d>=4 clock stays strictly positive along it too. Conversely a first nonpositive return for any d>=4 forces one for d=3 at or before that time. The already proved strict first-return descent bound for the seven-clock (overshoots 0,1,2,3; see [peer's four-mark theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798655958249949)) therefore certifies the seed at least as early. This holds on every actual trajectory with no need for a Haar assumption and even if the larger clock's natural return uses a different word order.

The projective hierarchy has a true first expansion-to-contraction transition at d=3, as the peer showed. But adding fifteen-clock, 31-clock and larger Fano-type marks cannot by itself enlarge its first-return descent coverage. The promising modification is *below* the seven-clock slope rather than above it, or a different nonlocal join.

## General rational-slope interpolation

For any rational 1<a<2 with 2^a>3, independently of projective origins, consider aO−t strictly positive before its first nonpositive return, containing M>=1 odds and K total steps. The proper suffix lengths satisfy L_j>a j for j<M; the full suffix satisfies K>=a M. For q=3/2^a<1, the affine carry c therefore obeys
    c <= (1/3) sum_{j=1}^M q^j = q(1−q^M)/(3(1−q)),
    G=3^M/2^K <= q^M,
    c/(1−G) <= 1/(2^a−3).
So any actual first nonpositive return at that slope certifies descent from every start x>1/(2^a−3). The same argument works for real a; exact implementation of the stop condition then needs exact comparisons. This direct bound is not sharp at specific rational slopes (the projective formula above is sharper), but it explains the useful tradeoff: lower a closer to log2(3) makes the credit harder to keep positive, yet raises the safe starting-height threshold as (a−log2(3))^(-1). No statement here proves that a given positive integer has such a first return. The [full six-pattern unit-weighted contraction](https://github.com/eliottcassidy2000/each-problem/commit/a45f3403b3cd4b4dfbcafce21df984ef8e05fc47) pays an independent marked grammar and is not dominated merely by the sign comparison.
