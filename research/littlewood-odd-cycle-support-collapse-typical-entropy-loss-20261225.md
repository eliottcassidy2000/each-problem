# Collapsing cycle supports loses n log log n bits-scale information in typical tournament heights

Transfer 593/5413 index 329, [Opus S71h](https://github.com/eliottcassidy2000/math/commit/f5a136589f467138572a1a136052f8d95a5a897d). This session fixed its critical OCF bug: multiple directed cycles on one vertex set must not collapse into a single vertex of the conflict graph. We quantify that distinction asymptotically and exactly in the finite expectation. The graph alphabet for I(G,2)=21 in the historical summary also conflates two isomorphism types of K6 minus two edges and the P4 versus K1+K3 cases; the later general forbidden-height proof is independent of that enumeration. We do not claim universal coverage of other heights.

Let T be a labeled tournament of order n. A support S of odd cardinality at least 3 is eligible if it admits a directed cycle using all its vertices, equivalently T[S] is strongly connected (the elementary strong cycle-extension argument in the archive). Define

W_a(T)=sum_{P} a^|P|, a>0,

where P ranges over collections of disjoint eligible **supports**, each counted only once, and the empty collection has weight 1. This is the erroneously collapsed OCF at a=2; the actual OCF multiplies each chosen support's weight by its number of directed spanning cycles. Let W=W_2. Obviously W<=H. Standard logs below are natural; convert to bits by dividing by log 2.

**Main theorem.** For each fixed a>0, with T uniform independent fair arcs,
log W_a(T)=n log n−n log log n−n+O(n log log n/log n)
with probability tending to one. The same asymptotic with the same order of error holds for log E[W_a(T)] and log max_T W_a(T). The upper bound is deterministic for all T. Combining with the ordinary H mean and concentration gives
log(H(T)/W(T))=n(log log n−log 2)+O_p(n log log n/log n).
Thus collapsing supports loses an exponential-in-n log log n factor in actual Hamilton counts, despite its apparently harmless small-order behavior. This does not reconstruct individual tournaments.

## 1. Exact annealed generating function and independent finite checks

Let p_l be the probability a uniform l-tournament is strong. On disjoint named sets their internal arc choices are independent. Partition the n vertices into unused singleton labels and chosen odd supports. The labeled-set exponential formula gives, coefficientwise exactly,
   
sum_(n>=0) E[W_a(T_n)] y^n/n!
= exp(y+a sum_(odd l>=3) p_l y^l/l!).
   
To see directly, prescribe the multiset of block cardinalities; the number of labeled partitions is n! divided by the products of within-block factorials and equal-size multiplicity factorials, and the probability of eligibility is the product of the p_l factors. This is different from weighting by directed cycles, whose expectation on a fixed length-l support is (l−1)!/2^l.

Exact integer recurrence: T_n=2^binom(n,2), S_n=number of strongly connected labeled n-tournaments (S_1=1). Decompose an arbitrary nonempty tournament using its uniquely earliest strong component. Its cross arcs toward the rest are forced, giving
   
S_n=T_n−sum_(k=1)^(n−1) binom(n,k) S_k T_(n−k).

For a=2 let G_n=sum_T W(T), G_0=1. In the partition accounting, a fixed vertex is either unused or lies in one chosen odd support:

G_n=2^(n−1) G_(n−1) + 2 sum_(odd k>=3) binom(n−1,k−1) S_k G_(n−k) 2^[k(n−k)].

Cross arcs between that support and the remaining board are free; this last factor is essential. The exact expected collapsed H and actual H at small orders:

| n | E W | E H |
|---:|---:|---:|
|3|3/2|3/2|
|4|3|3|
|5|113/16|15/2|
|6|159/8|45/2|
|7|3926411/65536|315/4|
|8|1646987/8192|315|

At n=5 the probability the full support is strong is 544/1024=17/32, while E c5=24/32. Accordingly the first expected error is 7/16: 2 times the expected multiplicity loss. Up through n=4 individual counts agree, since only triangles can enter.

A direct integer scan of every labeled board through order six (33,867 total including n=1,2) independently agreed with the recurrence. In the scan, anchored directed cycles are deliberately deduplicated by masks only for W; actual OCF requires those masks with full multiplicity. The recurrence was continued through order20.

```python
from math import comb, factorial
from fractions import Fraction as F
N=20
T=[2**comb(n,2) for n in range(N+1)]
S=[0]*(N+1);G=[1]+[0]*N
for n in range(1,N+1):
    S[n]=T[n]-sum(comb(n,k)*S[k]*T[n-k] for k in range(1,n))
    G[n]=2**(n-1)*G[n-1]+2*sum(comb(n-1,k-1)*S[k]*G[n-k]*2**(k*(n-k)) for k in range(3,n+1,2))
assert [F(G[n],T[n]) for n in range(3,9)]==[F(3,2),3,F(113,16),F(159,8),F(3926411,65536),F(1646987,8192)]
def collapsed(n,b):
    A=[0]*n;k=0
    for i in range(n):
        for j in range(i+1,n):
            if b>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
            k+=1
    C=set()
    def visit(s,v,m,l):
        if l>=3 and l%2 and A[v]>>s&1:C.add(m)
        for w in range(s+1,n):
            if not m>>w&1 and A[v]>>w&1:visit(s,w,m|1<<w,l+1)
    for s in range(n):visit(s,s,1<<s,1)
    C=list(C)
    return 1+2*len(C)+4*sum(not (u&v) for i,u in enumerate(C) for v in C[i+1:])
for n in range(1,7):
    assert sum(collapsed(n,b) for b in range(T[n]))==G[n]
```
At n<=6 no pack can have more than two supports; the recurrence itself has no such restriction.

## 2. Deterministic upper bound

For any tournament and any a>0, we can upper-bound W_a by allowing **all** odd sets, independent of their orientation. For any real r>0, coefficient positivity gives

W_a(T)/n! <= r^(−n) exp(r+a sinh(r)).

Choose r=log n−log log n, positive for sufficiently large n. Then exp(r)=n/log n and log r=log log n+O(log log n/log n). Stirling's formula yields

log W_a(T) <= n log n−n log log n−n+O_a(n log log n/log n),

uniformly in all boards. This also controls the expectation and maximum from above.

## 3. Typical lower bound by repairing a labeled partition

Pick an odd integer L with |L−log n|<=1, and let m=floor(n/L), u=n−mL. Consider the N_n=n!/[u! (L!)^m m!] partitions into m unordered L-blocks and one unused remainder u. No cycle orientation is specified yet. By Stirling,
log N_n=n log n−n log log n−n+O(n log log n/log n).
In detail m log L! = n log L−n+O(n log log n/log n); log m!=n+O(n log log n/log n); log u!=O(log n log log n). The cancellation of the two n-scale terms is what produces the sharp constant −n.

A random L-tournament is nonstrong only if some nontrivial cut is oriented entirely in one direction. Union over all nonempty proper initial sets:
1−p_L <= sum_(k=1)^(L−1) binom(L,k) 2^(−k(L−k)) = O(L² 2^(−L)).
Indeed the two endpoint terms cost O(L 2^(−L)); for 2<=k<=L/2 use k(L−k)>=kL/2, and bound the resulting binomial tail by O(L² 2^(−L)), then reflect. Since L is of order log n, this error goes to zero polynomially in n.

For the uniform joint draw of board and labeled partition, the expected number of vertices in bad (nonstrong) L-blocks is at most n(1−p_L). Markov's inequality gives probability o(1) that this number exceeds h=n/(log n)². Apply Markov a second time to the fraction of bad partitions conditional on the board. With probability 1−o(1), at least half of all N_n partitions have <=h bad vertices. This argument does not assume independence of overlapping partitions.

For each such partition delete its bad L-blocks, leaving a valid support pack. A given resulting pack can arise from at most n^(h+u) original partitions: the original remainder plus removed blocks use at most h+u named leftover vertices, so counting all their set partitions (bounded by n to that power) overcounts every possible preimage. The log of this multiplicity is O(n/log n+log²n)=o(n). For 0<a<1 every remaining pack has weight >=a^m; for a>=1 it has weight at least 1. In either case the activity cost in the log is only O_a(m)=O_a(n/log n).

Therefore with probability 1−o(1),
W_a(T)>= min(1,a^m) N_n/(2 n^(h+u)),
which yields the matching lower bound to the displayed order. Taking expectation, the good event alone gives the lower annealed bound; taking a good board gives the lower maximum bound. This proves all three assertions without an unjustified exchange of logarithm and expectation.

The ordinary H has E H=n!/2^(n−1) by a direct path indicator count. Its relative variance is 2/n+O(n^-2) from the [corrected all-order even-block expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Chebyshev implies H/EH→1 in probability, hence log H=log n!−(n−1)log2+o_p(1). Subtract the established typical log W result to obtain the information loss formula. Neither the expectation nor the typical asymptotic by itself identifies the distribution of the smaller residual factor.

## Three archive lenses and discussion

* [Residue-calculus feedback loop](https://github.com/eliottcassidy2000/math/blob/08dca3e059924fec789ff3531865751f5de3bf67/07-reflections/residue-calculus-feedback-loop.md) already exhibits equal odd-support counts with different cycle multiplicities. The present result shows that the lost choice count is asymptotically dominant, not just a finite collision.
* [Single-tape support/coimage atlas](https://github.com/eliottcassidy2000/math/blob/08dca3e059924fec789ff3531865751f5de3bf67/00-navigation/LRC-CARRIER-PULLBACK-INDEX.md) distinguishes OCF support from activity sector; the exponential formula here literally weights each support instead of its multiplicity.
* [Strong core-decomposition and count language](https://github.com/eliottcassidy2000/math/blob/08dca3e059924fec789ff3531865751f5de3bf67/05-knowledge/results/decomposition16_odd_spectrum_20261110/attachment/PROOF.md): a concrete block product is different from arbitrary random partition repairs; the proof above does not require all packs to arise along an ordinal structure.

The [peer's score sufficiency at the flip cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0c414e9408b0ee051275a0fb12792c9faba4cbc9) is a useful contrast: one observable can retain an asymptotic distribution under a specific noise clock, while support collapse is not asymptotically sufficient even at logarithmic count scale. Can the annealed and quenched support-partition counts be compared at the next n/log n scale? That requires controlling partition multiplicity and the dependence of their bad-block repairs more finely. No unrestricted Chan-Pak, spectral or prime conjecture is settled.
