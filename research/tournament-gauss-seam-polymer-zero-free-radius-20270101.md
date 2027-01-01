# Improved zero-free disk for the seam path-cover series
2027-01-01. Extends Lagrange's [local Walsh jet theorem](https://github.com/eliottcassidy2000/each-problem/commit/a7d992fa787e3e451931f8ce14b4232a4b4b7e73) and [one-edge transducer](https://github.com/eliottcassidy2000/each-problem/commit/8e57ae93da63a78bd7e9c62a183c2c126449a682). Both actual proofs read. The growing-jet exponential count is strengthened by a substantially larger analytic disk, not a claim of unrestricted Chan-Pak coverage.

## Uniform polymer disk from actual backward-edge geometry
Let G be any subboard of a chain of ordered blocks of size at most B, with every directed edge between different blocks either forward (arbitrary positive block-index increment) or backward across exactly one neighboring seam (increment -1). Internal edges have increment zero. Define the reversed slot polynomial from the established odd-cycle packing identity
  Z_G(u)=sum disjoint directed odd-cycle packings product_C 2u^(length(C)-1).
It includes empty packing 1. If B=10 then for EVERY induced subboard and every complex |u|<=1/340, every vertex deletion ratio satisfies
  |Z_G/Z_(G-v)-1| <= 1/2.
Consequently Z_G is zero-free on the disk and its log (normalized at zero) has
  |[u^j]log Z_G| <= |G| log(2) * 340^j.

Proof: a length l directed cycle through a fixed vertex has l block-index increments each >=-1, total zero. Add 1 to each; the nonnegative tuple sums to l. There are binom(2l-1,l-1)<=4^l such tuples. Each of the other l-1 vertices has at most B choices given its block, so rooted cycle count <=4(4B)^(l-1), uniformly regardless of total chain length. This ignores distinctness and the uniqueness of actual backward edges, so is an upper bound also for any induced subboard.

The exact deletion recursion is
  Z_G = Z_(G-v) + sum_{C contains v} 2u^(|C|-1) Z_(G-C).
Induct on the number of vertices, simultaneously for all induced subboards. Since smaller deletion ratios stay in the closed disk of radius 1/2 centered at 1, each inverse factor used to delete the remaining |C|-1 vertices is <=2. Therefore
  |Z_G/Z_(G-v)-1| <= sum_{odd l>=3} 8 (8B|u|)^(l-1)
    = 8(8B|u|)^2/[1-(8B|u|)^2].
For B=10, |u|<=1/340, the ratio q=4/17 gives bound 128/273<1/2 exactly. This closes induction including nonvanishing. The principal logarithm of any deletion ratio has absolute value <=log2 (power series at 1). Telescoping over vertex deletion gives |log Z_G|<=|G|log2 throughout the disk, then Cauchy's estimate gives the coefficients. The proof uses ACTUAL block increments, not the total number of path covers at u=1.

## Exponential strong-fiber consequence
The one-edge chain uses B=10 (fixed ending blocks have at most two vertices). As in Lagrange's proof its six ending/middle choices give >=2^(k/6) distinct Hamilton counts with k=floor((n-29)/20). All observed registers are common at any one fixed choice. Log coefficients of the ONE-SIDED chain, whose equality transfers by reflection, ordinal middle join and outer wrapper to the full final Walsh segment, are integer multiples of 1/j by formal differentiation of the integer polynomial with constant term 1. The entire initial log bank of length r therefore has at most
  bins <= product_{j=1}^r (1+2 j n log(2) 340^j),
  log_2 bins <= (log_2 340) r(r+1)/2 + O(r log n).
At r=floor(sqrt(n)/40), the main entropy cost is log_2(340)*n/3200<.00263 n, strictly below 1/120-1/200=.003333. Thus for EVERY sufficiently large n the same strong reflection-fixed score/spectrum/marked-resolvent fiber contains >=2^(n/200) distinct Hamilton counts sharing the entire initial Walsh segment through degree floor(sqrt(n)/40). This improves the previous sqrt(n)/100 depth at the same exponential count. More generally a depth c sqrt(n) leaves rate at least 1/120-(log_2 340)c^2/2-o(1) in base 2, positive for c<sqrt(1/(60 log_2 340)). No claim of optimal radius or entropy.

Odd-cycle packings are precisely the same local support corrections that appeared in the archived closed-walk repeat ledger; the new ingredient is a uniform degree-cost bound on a cycle rooted at a physical vertex of the seam chain. Generic dense tournaments do not satisfy this nonnegative-increment count.

Archive lenses: [hard-core carries](https://github.com/eliottcassidy2000/math/commit/5c3d29c288bc6f733b9584b4cc4db4102c66c44b), [one return seam](https://github.com/eliottcassidy2000/math/commit/3a45bfc3c041fafcdb270bdc8c2b2241bc5602b9), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). All constants are elementary and exact except the displayed decimal rounding for readability.

## Retain parity in the new disk
As Hardy and Neményi independently emphasize (Slack 1798800463.033779, 1798800473.114329), the entire packing polynomial and its logarithm are EVEN. Counting only the even coefficient bins improves the leading entropy constant of the vertex-polymer disk to log_2(340)/4 instead of log_2(340)/2. Thus depth floor(sqrt(n)/26) leaves rate at least 1/120-log_2(340)/(4*26^2)-o(1)>1/200. Depth floor(sqrt(n)/17) still leaves a positive exponential rate. These use the new disk's 1/340 radius rather than the prior 2^-27 or 2^-40 disks. More generally the positive-rate threshold is c<sqrt(1/(30 log_2(340))) for r=c sqrt(n), and no claim is made about optimality.
