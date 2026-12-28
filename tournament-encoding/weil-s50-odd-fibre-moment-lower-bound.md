# Exact dyadic ambiguity for arbitrary odd-fibre moment estimators

Source: [S50 odd-fibre reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/mass-predictions/THEOREM.md).

The archive proves that power sums S_j of positive odd masses, j=1,...,k, determine their number modulo 2^(k+v2(k!)); its sharpness theorem concerns unit-constant polynomial certificates. In fact no estimator based solely on those moments can recover the next dyadic bit universally, even when the total mass is a power of two.

Let h_i=2i+1, 0≤i≤k, L=lcm(h_0,...,h_k), and let signed multiplicities δ_i=(-1)^i binom(k,i)L/h_i. They are integers. For j=1,...,k, Σδ_i h_i^j=L Σ(-1)^i binom(k,i)(2i+1)^(j−1)=0 by the kth finite difference. Split δ into positive and negative multiplicities to get two nonempty odd-mass partitions. Their common total mass is L·2^(k−1), and their counts differ by

Σδ_i = L ∫_0^1 (1−x²)^k dx = L·2^k k!/(1·3·5···(2k+1)).

This follows from integration by parts I_k=2k I_(k−1)/(2k+1), I_0=1. Since L and the entire denominator are odd, the count difference has valuation exactly k+v2(k!). Pad both partitions with the same number of unit masses to reach any power of two at least their common mass. All supplied moments still agree.

Consequently the modular exponent of S50 is an exact information-theoretic ceiling on the unrestricted odd-partition model, not merely a limitation of its certificate polynomials. This does not imply the witness partitions occur in actual tournaments. It leaves the native moment-generation and native ambiguity problems open.

Replay:
```python
from math import lcm,comb
for k in range(1,101):
 h=list(range(1,2*k+2,2)); L=lcm(*h)
 d=[(-1)**i*comb(k,i)*(L//x) for i,x in enumerate(h)]
 assert all(sum(a*x**j for a,x in zip(d,h))==0 for j in range(1,k+1))
 n=sum(d); assert n>0
 assert (n&-n).bit_length()-1==2*k-k.bit_count()
 assert sum(max(a,0)*x for a,x in zip(d,h))==L*2**(k-1)
```