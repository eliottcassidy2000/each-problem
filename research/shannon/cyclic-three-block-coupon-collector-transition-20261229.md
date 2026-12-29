# Unequal cyclic triple: a coupon-collector transition in the leading coefficient

Refines the [cyclic triple run formula](https://github.com/eliottcassidy2000/each-problem/commit/cbf63738c33a6087d9ea3aaae707310d9130cea3) and [unequal circulation logarithmic estimate](https://github.com/eliottcassidy2000/each-problem/commit/3c4bfee207da70eb6e1a6784c5d082204bc38511). The three blocks A→B→C→A are transitive with sizes m,n,p (m≤n,p). No other quotient vertices. Let M=m+1 and Q(t,r)=r! S(t,r), surjection count. There is one run word with A used m times and both B,C used M times: (B C A)^m B C. Its contribution is exactly m! Q(n,M) Q(p,M).

Define delta=exp(-min(n,p)/M), tau=exp(-(n+p)/M). Then

0 ≤ H/(m! M^(n+p)) − Q(n,M)Q(p,M)/M^(n+p)
  ≤ 8 delta + 9[(1+tau)^(m−1)−1].

Indeed every path compresses to a cyclic word; for fixed number r=m−d of A runs, there are at most 9 words (start/end types determine length). For d=0, all except the distinguished word omit at least one B or C run compared with M. Their counts divided by the baseline are ≤delta each, since Q(t,s)≤s^t. For d≥1, both B,C have at most M−d runs. Also Q(m,m−d)≤m! binom(m−1,d) by mapping a permutation and positive composition of m to the ordered set partition; every such partition has at least one preimage. Divide and use (1−d/M)^(n+p)≤tau^d. Sum over d. The bound is nonasymptotic.

The top factor Q(t,M)/M^t is the probability that t uniform throws hit every one of M boxes. Consequently:

* If m grows and min(n,p)/M−log M→+∞, H∼m! M^(n+p), by union bound and the explicit remainder.
* At the sharp coupon-collector scale n=M(log M+u)+o(M), p=M(log M+v)+o(M), for fixed real u,v,
  
  H/(m! M^(n+p)) → exp(−exp(−u)−exp(−v)).
  
  For completeness the unseen-box count has factorial moments (M)_k(1−k/M)^t→exp(−ku), so Bonferroni truncation of inclusion-exclusion gives probability of no unseen box →exp(−exp(−u)). The remainder above goes to zero (delta=O(1/M), tau=O(1/M²)).
* For fixed m and n,p→∞ the same elementary bound gives H∼m! (m+1)^(n+p). The exact top coefficient is m!, not a free adjustable port coefficient.

Thus the change in leading coefficient occurs when the two long blocks actually cover the reusable short-shore run slots. In the symmetric critical window u=v=0 the limit is e^(-2)≈0.135335, not 1. This is not a general SCC phase theorem; it is a sharp asymmetric triangle refinement.

Replay: use Q(0,0)=1, Q(t+1,r)=r[Q(t,r)+Q(t,r−1)], all out-of-range entries zero. Enumerate start types and lengths 3..3m+2; compute run multiplicities and sum products Q. For m=1..7 and m≤n,p≤m+10, 847 integer counts tested against the bounds (numeric comparison only for exponential envelopes). Critical sample exact ratios rounded down to 12 decimal places: [{"m":4,"n":8,"v":0.2297504128},{"m":8,"n":20,"v":0.183519417049},{"m":16,"n":48,"v":0.149055910734},{"m":32,"n":115,"v":0.139442951749},{"m":64,"n":271,"v":0.137394667193}].

Three archive lenses: [first-return currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) (first complete coverage rather than a typical count), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) (separate conditional slots before multiplying), [Fubini/partition weighting](https://github.com/eliottcassidy2000/math/commit/146b7752ecb3b83cd8fbd742ad015d948df1cd93) (surjections versus unmarked blocks). No unrestricted Chan–Pak implication.
