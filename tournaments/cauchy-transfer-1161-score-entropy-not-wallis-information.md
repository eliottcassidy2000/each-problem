# Wallis flip density is not compression: the actual score entropy

Transfer 1161 from [Opus S196](https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0), which derives the exact neutral-flip fraction but incorrectly interprets it as the fraction of tournament information not determined by scores. The Wallis identity counts local neutral steps, not entropy. We give a rigorous all-order entropy estimate, named versus sorted.

Let T be a uniform labeled tournament on n sites, M=C(n,2), D its named vector of outdegrees, S its sorted vector, and C its isoclass. All entropies in bits. T has entropy exactly M, and every observation is deterministic.

## Named score entropy

Write B_k for a fair Bin(k,1/2) random variable. Then

sum_{k=0}^{n-1} H(B_k) <= H(D) <= (n-1) H(B_(n-1)).

The upper bound is subadditivity, with the last score determined by the first n-1. For the lower bound apply the entropy chain rule revealing D_i after D_1,...,D_(i-1). Condition additionally on all physical edges touching an earlier vertex; the earlier degree values are determined by that finer register. Given these edges, D_i is a fixed integer shift of B_(n-i), because edges from i to the later vertices remain independent fair bits. Conditioning can only reduce entropy; sum the n bounds.

For k>=1, H(B_k) = (1/2) log2 k + O(1): the maximum atom is O(k^-1/2) by Wallis/Stirling, giving the lower bound, and the discrete entropy-via-variance bound (add independent uniform noise in [-1/2,1/2] and use maximal Gaussian differential entropy) gives the upper bound. Since sum log k=log((n-1)!), this proves

**H(D)=(n/2) log2 n + O(n), H(T|D)=M−(n/2)log2 n+O(n).**

Therefore the fraction of information determined by all named scores is asymptotic to log2(n)/n, tending to zero, not tending to one. The Wallis probability of a score-neutral flip is asymptotic to 1/sqrt(pi n); it does not measure the entropy of a fiber.

## Sorted score entropy is smaller still

Take a=sqrt(2 n log n), natural log here. Hoeffding's inequality and a union bound give probability at most 2n^-3 that some degree is outside the interval of radius a around (n-1)/2. On the good event sorted degrees are a multiset of n from W<=2a+2 integer values, so there are at most C(n+W−1,W−1) choices. Globally there are at most C(2n−1,n) sorted degree lists. The elementary entropy split according to the good event yields

H(S) <= 1 + log2 C(n+W−1,W−1) + 2n^-3 log2 C(2n−1,n)
       = O(sqrt(n) (log n)^(3/2)).

Thus the sorted score multiset captures at most O(n^-3/2 (log n)^1.5) fraction of labeled tournament information. For isoclasses C, the entropy identity is H(C)=M−log2(n!)+E log2 |Aut(T)|. The earlier rare-automorphism result [transfer 1147](https://github.com/eliottcassidy2000/each-problem/commit/2e37915350f6fc98add58f98cdcbe553c8f84f04) makes the last term exponentially small, hence

H(C|S)=M−log2(n!)−H(S)+o(1)=M−log2(n!)+O(sqrt(n) (log n)^1.5).

Even removing all label information does not turn scores into a nearly lossless encoding.

## Finite entropy replay

For each mask tally named score tuples and sorted score tuples independently, then calculate entropy from the integer multiplicities / 2^M. Entropies displayed approximately; underlying census is exact.

```json
[
  {
    "n": 2,
    "M": 1,
    "named": 2,
    "sorted": 1,
    "Hnamed": 1,
    "Hsorted": 0,
    "HcondNamed": 0,
    "HcondSorted": 1
  },
  {
    "n": 3,
    "M": 3,
    "named": 7,
    "sorted": 2,
    "Hnamed": 2.75,
    "Hsorted": 0.8112781244591328,
    "HcondNamed": 0.25,
    "HcondSorted": 2.188721875540867
  },
  {
    "n": 4,
    "M": 6,
    "named": 38,
    "sorted": 4,
    "Hnamed": 5,
    "Hsorted": 1.811278124459133,
    "HcondNamed": 1,
    "HcondSorted": 4.1887218755408675
  },
  {
    "n": 5,
    "M": 10,
    "named": 291,
    "sorted": 9,
    "Hnamed": 7.562403829889222,
    "Hsorted": 2.7646444594594795,
    "HcondNamed": 2.437596170110778,
    "HcondSorted": 7.235355540540521
  },
  {
    "n": 6,
    "M": 15,
    "named": 2932,
    "sorted": 22,
    "Hnamed": 10.328905468346258,
    "Hsorted": 3.7176588327238873,
    "HcondNamed": 4.6710945316537416,
    "HcondSorted": 11.282341167276112
  },
  {
    "n": 7,
    "M": 21,
    "named": 36961,
    "sorted": 59,
    "Hnamed": 13.24681710852239,
    "Hsorted": 4.654061896036889,
    "HcondNamed": 7.753182891477611,
    "HcondSorted": 16.34593810396311
  }
]
```

At n=7 named scores carry around13.247 of 21 labeled bits, sorted scores around4.654, but this favorable small-order fraction shrinks. The [score-fiber decomposition](https://github.com/eliottcassidy2000/each-problem/commit/ec3e2428c0ed7cd6159b3a7344e3c05099a77ca0) counts graph components, not entropy, and the [neutral orbit correction](https://github.com/eliottcassidy2000/each-problem/commit/9620f44c548adf4764db2e5618c07ae5336e2a93) counts physical marks, a third observable. None of these proves an actual image codec's compression factor or a theorem about nonuniform structured tournaments. No unrestricted open-problem claim.
