# Corpus 44: the whole one-apex Hamilton spectrum omits a positive fraction

Source coverage: convo.md lines 23285–23638, bytes [578306,587137), SHA256 4a5feb48ab6b4c5bdd7f09404669271ce97c187c11b020c8b267753b4ab99589. Entire passage read/hash checked. It proposes the 23-height from a two-block apex and a general actual-port realization route to Chan–Pak.

## Theorem

Among the odd integers in [2^m,2^(m+1)), the fraction realized as Hamiltonian path counts of **any tournament with a vertex whose deletion is transitive** is at most log 2 + O(2^(-m/2)). Thus this entire family asymptotically misses at least 1−log 2 = 30.68528...% of the odd integers in every dyadic shell. This is stronger in scope than a single compact subsequence; it does not rule out other tournament constructions or settle Chan–Pak.

### Exact path count without any spectral assumption

Order the transitive chain 1,...,n with arcs i→j for i<j, and write b_i=1 when the apex beats i, 0 otherwise. Leading zeroes and trailing ones are global source/sink vertices successively and can be removed without changing H (every Hamilton path starts/ends there). A nontransitive core therefore has b_1=1,b_n=0; the transitive case gives H=1.

A Hamilton path through the apex splits the chain into two increasing subsequences. Two paths place the apex at an end. For any nonempty subsequences, put i=min(second), j=max(first); then b_i=1,b_j=0. If i<j, every intervening vertex freely chooses a subsequence, giving exactly 2^(j−i−1) paths. If i>j, the only possibility i=j+1 gives one path for every adjacent 01. Since the word begins with 1 and ends with 0, #10=#01+1. Thus, with c=#10,

    H = 2 + Σ_{i<j} b_i(1−b_j) 2^(j−i−1) + #01
      = 1+c+Σ_{i<j} b_i(1−b_j) 2^(j−i−1).

Equivalently H=1+2Σ b_i(1−b_j)w(j−i), where w(1)=1 and w(d)=2^(d−2) for d≥2. This directly proves the source's two-block formula H(1^a0^b)=(2^a−1)(2^b−1)+2, including the 23 example: a=2,b=3.

### Endpoint product and independent half-bits

Define A=Σ b_i 2^(n−i), B=Σ(1−b_j)2^(j−1), i.e. B is the reverse-complement binary word. Since A B / 2^n equals the forward sum in H plus

    R=Σ_{i>j} b_i(1−b_j) 2^(j−i−1), 0≤R<n/2,

we have the exact identity H = A B / 2^n + 1+c−R. Hence H/2^n differs from (A/2^n)(B/2^n) by O(n2^(-n)).

Under a uniform word with fixed endpoints, let l=floor(n/2). The first l bits of A and B occupy disjoint physical ends; each integer represented by those l bits is uniform on {2^(l−1),...,2^l−1}, independently. Truncating each normalized coordinate makes error <2^-l. Couple these discrete uniform variables with independent continuous U,V uniform on [1/2,1], by filling the remainder of each dyadic interval with independent uniform digits. Their products differ from H/2^n by O(2^-l+n2^-n). The product density is bounded by 4log2 (integrate 4/x over x∈[1/2,1]), so the CDF error is uniformly O(2^-l). In particular,

    q=P(UV≤1/2)=4∫_{1/2}^1 (1/(2u)−1/2)du = 2log2−1.

This is a joint binary-address law, not independence of the actual entire A and B.

### Span selection and reflection correction

For n≥3 the first-last pair alone contributes 2^(n−2), so H>2^(n−2). H<2^n for n≥2: for fixed number of ones and zeroes, swap any adjacent 01 to 10 (with fixed endpoints). Contributions from all outside 1s and 0s weakly increase since w is nondecreasing, and the new 10 pair strictly increases H by at least 2. Repeating yields the two-block formula, strictly below 2^n. Therefore only n=m+1,m+2 can contribute in the shell [2^m,2^(m+1)) for m≥2.

For n=m+1 the normalized threshold is 1/2 from below, and the occurrence count is 2^(m−1)(1−q)+O(2^(m/2)). For n=m+2 the threshold is 1/2 from above and the count is 2^m q+O(2^(m/2)). Converse the whole tournament and reverse the chain: the word becomes its reverse complement b'_i=1−b_(n+1−i), with identical H by reversing every path. This involution has at most 2^(ceil(n/2)) fixed words (none at odd n) and preserves the shell. Divide occurrences by two with O(2^(m/2)) fixed-word correction. The number of distinct integers is bounded by number of orbits:

    #distinct ≤ 2^(m−2)(1−q)+2^(m−1)q+O(2^(m/2))
              = 2^(m−1) log2 + O(2^(m/2)).

There are exactly 2^(m−1) odd integer targets in the shell. This proves the theorem.

### Further exact minimum within a fixed number of marks

For fixed a,b≥2, with a ones and b zeroes, the minimum word with endpoints held is 1 0^(b−1) 1^(a−1) 0. Every interior inversion can be removed by an adjacent 10→01; the same calculation strictly decreases H. Summing the first/last contributions gives H_min=(2^(a−1)+1)(2^(b−1)+1). The unique next word at fixed a,b is created by swapping the middle 01, since all other words are reached by at least two increasing swaps. Its increment for a,b≥3 is exactly 2+2^(a−2)+2^(b−2), from the new adjacent pair and the shifts relative to the two fixed endpoints. Thus the smallest fixed-span targets have a genuine exponential gap between their first two ranks; they are not equally spaced arithmetic observations. No primality conclusion follows.

### Finite replay

Enumerated 98,280 endpoint words across lengths m+1,m+2, m=4,...,15, tested exact product decomposition and direct path formula. All integer counts agree. Shell results (occurrences, reverse-complement orbits, distinct H, odd capacity):

    m=8    176      91     71      128
    m=10   711     362    276      512
    m=12  2842    1434   1050     2048
    m=14 11353    5703   4115     8192
    m=15 22715   11395   8204    16384

The limiting orbit bound ln2 is not necessarily the limiting distinct proportion: the m=15 actual distinct count is only 8204, indicating further self-collisions. No asymptotic for the self-collision multiplicity is asserted.

Independent replay (integer version):
```python
for m in range(4,16):
    occurrence=orbits=0
    heights=set()
    for n in (m+1,m+2):
        for x in range(1<<(n-2)):
            A=(1<<(n-1))+2*x
            b=[(A>>(n-1-i))&1 for i in range(n)]
            B=sum((1-b[j])<<j for j in range(n))
            f=sum(1<<(j-i-1) for i in range(n) for j in range(i+1,n) if b[i] and not b[j])
            c=sum(b[i] and not b[i+1] for i in range(n-1))
            H=1+c+f
            # R scaled by 2^n: all exact even for reverse terms
            Rscaled=sum(1<<(n+j-i-1) for i in range(n) for j in range(i) if b[i] and not b[j])
            assert A*B==(f<<n)+Rscaled
            C=sum((1 if j-i==1 else 1<<(j-i-2)) for i in range(n) for j in range(i+1,n) if b[i] and not b[j])
            assert H==1+2*C
            if 1<<m<=H<1<<(m+1):
                occurrence+=1
                orbits+=A<=B
                heights.add(H)
    print(m,occurrence,orbits,len(heights),1<<(m-1))
```

## Connections and limits

- The [exact Chan–Pak port fiber](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-wedge-double.md) has multiple exact physical witnesses. This proof shows why the entire one-apex family, not just a particular indexed subfamily, cannot by itself cover the target spectrum. Joint ports genuinely have to enlarge the model.
- The [eleven-sheeted Catalan torus](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/catalan_carmichael_torus11_runner_20261129/README.md) anchors H(2,3)=23 as a finite two-block example; the numeric equality of determinant 11 and odd-cycle count does not realize a correspondence.
- The [odd-function floor law](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md) records its zero-residue correction; here the exact correction 1+c−R is controlled linearly while the endpoint product is exponentially large. A controlled correction is not identically zero.
- The peer's [compact Chan–Pak occurrence-mass obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3a77910623358f9bd50280f2b37e29dddb2c8f3d) concerns particular parameter families. The present result applies to every arbitrary binary apex attachment to a transitive chain. The shared issue is distinct values versus parameter mass, not the same counting formula.

Next: a second apex removes the one-apex bottleneck, and already one mixed port provides interactions not expressible as a single endpoint product. Count its actual two-dimensional fiber collisions rather than inferring coverage from increased occurrence mass. No claim about a universal prohibition or solution of Chan–Pak.
