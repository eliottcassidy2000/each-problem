# Pure finite-circle cut geometry: pair-distance histograms do not determine joint entropy

Reading receipt: anthropics/crypto-notes pinned a9d52cd52f439085d5bcb306a8c318cd258878e9, notes/000001-threshold-ml-dsa/tour.md L221–290, actual text. The source passage distinguishes circular cuts, individual versus joint distributions, conditional release, interpolation and resource accounting. We use only an abstract finite probability question about named geometric partitions; no protocol, security analysis, attack, implementation or parameter recommendation.

Let X be uniform on Z/(mk), integers m>=2,k>=1. For each phase a in Z/k, partition the circle at every a+j k (j in Z/m) into bins of length k. Give each bin its own label. For r distinct phases A, 1<=r<=k, let g_1,...,g_r be positive cyclic gaps, sum g_i=k.

**Exact entropy law.** The common refinement has m copies of each gap g_i as literal atoms (the intersection of length-k cyclic intervals is connected because k<=mk/2). Thus the joint entropy of all r bin labels, in nats, is
H_alpha=log m + (1/(1-alpha)) log sum_i (g_i/k)^alpha
for alpha>0, alpha !=1, and H_1=log m+log k−(1/k)sum_i g_i log g_i. The alpha=infinity version is log(mk/max g_i). The alpha=0 version is log(mr). Every one-phase marginal is uniform on m bins.

For two phases the gap vector is (d,k−d), so its joint entropy depends only on their unoriented circular distance min(d,k−d), not the remaining phase configuration. For r phases the maximum of every positive finite Rényi order (and Shannon) is attained exactly at integer gap vectors differing by <=1; the minimum at (k−r+1,1,...,1) up to permutation, by strict Schur concavity. These are exact integer versions of evenly spaced and clustered cuts. At alpha=infinity the equality set may be larger.

**Counterexample to recovery from every pair entropy histogram.** At k=12 take A={0,1,4,6} and B={0,1,3,7}. Both have the six unordered pair distances {1,2,3,4,5,6}, each once. Their gap vectors are (1,3,2,6) and (1,2,4,5). In decreasing order (6,3,2,1) strictly majorizes (5,4,2,1): the first partial sum is larger, the remaining tie. Consequently at every positive Rényi order (including infinity) the complete B joint entropy is strictly larger, despite exactly the same multiset of two-phase entropy values at every such order. The Shannon difference, independent of m, is
log(5038848/3200000)/12 = approximately 0.0378355562 nats.
The same difference survives dilation of all arcs and cut positions by any positive integer, since normalized gap vectors are unchanged. Pair histogram equality is deliberately unmarked, not equality of named pair matrices.

Exact integer replay of the witness:
```python
from math import prod
def data(S):
    pair=sorted(min(y-x,12-y+x) for i,x in enumerate(S) for y in S[i+1:])
    g=[(S[(i+1)%len(S)]-x)%12 for i,x in enumerate(S)]
    return pair,g,prod(x**x for x in g)
assert data([0,1,4,6])==([1,2,3,4,5,6],[1,3,2,6],5038848)
assert data([0,1,3,7])==([1,2,3,4,5,6],[1,2,4,5],3200000)
```
This isolates a circular common-refinement issue that overlaps the team's named-versus-pooled tournament registers, not a claim about any cryptographic construction.