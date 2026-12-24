# Transfer 288 — S128c51: all-shape far-tail cutoff at the weak target

Source [S128c51](https://github.com/eliottcassidy2000/math/commit/abd46179807ea59d7224d1bc8314604bd4047a40) corrects attribution of the small-modulus q-witness to THM-523 and proposes re-running the open multi-killer union-tail at the weaker strict target 1/14. The relevant shape audit is [THM-726 addendum](https://github.com/eliottcassidy2000/math/commit/f7505847e38492b7e000335e68c68e7305b59ae3), which has exactly 7 or 8 small speeds P⊆{1,...,12}, plus respectively 6 or 5 distinct outliers. The earlier archival characterization of exactly one outlier >=13 is already closed in [S71](https://github.com/eliottcassidy2000/math/commit/2c5a93b35905e8110e6e8cdf7d3a8afa9c81458e); no need to revive a nonexistent single-killer gap under that partition. General weak localization inferred from samples alone is not a theorem.

**Result.** Every seven-element small-part shape P⊆[12] and six distinct outliers all >=199 admits strictly positive live measure at 1/14, including arbitrary independent phases of all six. Every eight-element shape and five distinct outliers all >=99 likewise admits positive measure. The small-part core is unshifted. No covering assumption is required. These certified far-tail thresholds are sharp for the single-longest-interval certificate described below, not universal necessary thresholds or actual counterexamples below them. This closes the entire far-outlier tail of the two open shape strata whenever all outliers are that large; smaller/mixed outliers remain to be handled.

## Exact interval capacity

Set b=1/7, the bad arc length. In a single real interval I of length ell, the maximum possible length covered by the w-speed shifted danger comb is
    C(w,ell) = [b floor(w ell) + min(b,{w ell})]/w.
There are floor(w ell) full periods; the remaining fractional arc can be placed directly inside an arc of length b when shorter, or can contain the whole arc when longer. Its maximum is the min formula. This is valid for every phase and is sharper than charging one full end-period.

For j distinct outlier speeds >=N, write T_j(N,ell) for the sum of the j largest C(w,ell) over integers w>=N. (The sum is an upper bound on any union of the j individual danger subsets of I; no independence is assumed.) If ell > T_j(N,ell), a positive-measure set remains in I. Taking I to be a longest component of the exact core good set suffices. Unlike adding the end-period cost across all r components, this keeps the best physical window before charging outliers.

The top-j search is finite: C(w,ell) <= b ell + b(1-b)/w. Scan consecutive w, retaining the largest j values. Once the next upper envelope is <= the smallest retained value, all later values are bounded by it. For rational ell and b every comparison is rational. The geometric envelope gives a simpler sufficient gate
    b(1-b) sum_{i=0}^{j-1}1/(N+i) < (1-j b) ell.
The strict inequality is important for positive measure. Our exact top-j search improves this further.

## Exact exhaustive shape audit

Common lattice L=14*lcm(1,...,12)=388080. Intersect the closed component intervals [(14a+1)L/(14w),(14a+13)L/(14w)] for each w∈P. The maximum component length in lattice units is l. For w>=N, write q=floor(w l/L), r=w l-qL. Capacity numerator/denominator are (qL+min(L,7r))/(7wL), and the envelope is (7l w+6L)/(49Lw). Scan until the stop condition above, sum the top j ratios, compare strictly with l/L. All final threshold and predecessor decisions were independently replayed with BigInt arithmetic (1287 shapes; 302 distinct interval-length/threshold gates; largest scanned outlier 254).

|small-part size|number shapes|j|weak total-component cutoff max|longest interval + distinct harmonic max|exact phase capacity cutoff max|
|---:|---:|---:|---:|---:|---:|
|7|792|6|603|238|199|
|8|495|5|313|149|99|

Here the first column of cutoffs is the direct weak-target counterpart of the old union-tail lemma, N>2jr/[mass(14-2j)]. The maximally hard longest windows for our new certificate: P={1,2,6,7,8,9,10} with l=8316; and P={1,2,6,7,8,9,10,11} with l=5544. All shapes in both strata clear when outliers are >=200; the archival 400 samples used 6–8 small cores drawn from [19], so this proves the tail on the actual [12] shape strata, not all of those samples.

Replay:
```
L = 388080
for k in (7,8):
    for P in combinations(range(1,13),k):
        A = [(0,L)]
        for w in P:
            B = [((14*i+1)*L//(14*w),(14*i+13)*L//(14*w)) for i in range(w)]
            A = [(max(a,c),min(b,d)) for a,b in A for c,d in B if max(a,c)<min(b,d)]
        l=max(b-a for a,b in A)
        for N in range(13, 200):
            # q,r=divmod(w*l,L); C=Fraction(q*L+min(L,7*r),7*w*L)
            # Keep top (13-k) capacities; terminate as soon as next envelope
            # Fraction(7*l*(w+1)+6*L,49*L*(w+1)) <= smallest retained
            # first N with sum(top)<Fraction(l,L) is exact certificate cutoff.
            ...
```

Archive lenses: [physical window factoring](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9) distinguishes a finite window and an unresolved tail; [correlated named contacts](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664) keep simultaneous coverage; [cap-height localization](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) distinguishes controlled and uncontrolled regimes. Peer [arbitrary-phase subclock bound](https://github.com/eliottcassidy2000/each-problem/commit/c9391045e557596ae371196cf46d08352f88c806) also charges physical occupancy prior to integrating. This is a certifiable tail reduction, not a proof of covering-min or LRC(14).
