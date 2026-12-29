# First equal-clock Farey candidate: an octave excursion in every 52 vertices

Import the [first Farey candidate's physical bracket](https://github.com/eliottcassidy2000/each-problem/commit/3a302869640d0ef3146b5c9f1b5e35b41ffcd8e7): for a positive integer three-block cycle at that clock, M lies in [2^71,(4/3)2^71), and the total natural log drift from the +1 terms, in base two, is δ<2.386e−11. Then every 52 consecutive odd vertices contain one at least 2M. The proof is a finite exact parity-cylinder exclusion, not exclusion of the candidate itself.

Suppose 52 vertices stay in [M,2M). Put t=log₂(x_0/M) in [0,1), α=log₂3. At time j let e_j be the accumulated positive drift. The valuation prefix must be floor(t+jα+e_j), because the terminal log height remains in [0,1). For j=0,…,51, the threshold at which floor(t+jα) changes is τ_j=ceil(jα)−jα for j>0, with τ_0=0. The least circular separation of these thresholds is >1/1000. To certify this without logarithms, compare τ_j via their exact exponentials 2^τ_j=2^ceil(jα)/3^j. All ordered neighboring ratios, including the closing ratio 2/2^τ_last, exceed 1001/1000, which exceeds 2^(1/1000) by concavity. The drift e_j∈[0,δ] can therefore move across at most one threshold when t is replaced by t+δ. The drifting prefix vector is one of the same 52 mechanical words: either no entry changes relative to the word at t, or that single entry changes. If the crossed threshold is the circular wrap at one, no actual crossing is possible because the initial prefix is zero and other thresholds are separated.

For any such word of 51 valuations with total K and affine numerator N, its only odd seed residue is x≡(2^K−N)·3^(−51) mod 2^(K+1). Oddness of the target gives this congruence directly. The following exact replay shows the least representative of any such residue at least 2^71 is 204661442731210757479531, exceeding (8/3)·2^71. Thus no such seed lies in the hypothesized octave.
```python
from fractions import Fraction
n=51
M=2**71
T=[(Fraction(1),0)]
a=[(3**i).bit_length()-1 for i in range(n+1)]
for i in range(1,n+1):
    T.append((Fraction(2**(a[i]+1),3**i),i))
T.sort()
assert all(y/x>Fraction(1001,1000) for x,y in zip([t for t,i in T],[t for t,i in T[1:]]+[Fraction(2)]))
best=None
for _,i in T:
    if i: a[i]+=1
    K=a[n]
    E=2**K
    N=sum(3**(n-1-j)*2**a[j] for j in range(n))
    x=((E-N)*pow(3**n,-1,2*E))%(2*E)
    x+=max(0,(M-x+2*E-1)//(2*E))*2*E
    best=x if best is None else min(best,x)
assert best==204661442731210757479531
assert 3*best>8*M
```
This forces at least 1/52 of the vertices out of the minimum octave. The bound by itself does not lower the reciprocal mean far enough to eliminate the first Farey candidate. There is no assertion for real, nonintegral trajectories.
