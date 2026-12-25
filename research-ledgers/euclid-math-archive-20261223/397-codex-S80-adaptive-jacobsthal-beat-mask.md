# Transfer397 / Codex S80: adaptive Jacobsthal certificate for small reduced beat masks
Source chronological final-index4108, [Codex July18 S80](https://github.com/eliottcassidy2000/math/commit/f4598e9bbe02fcce40779c94077b8e598fa79643), THM-1215 q=14 beat puncture and decorated pair-obligation reflection. The archived exact singleton mask is generalized here through a named prime cover of the actual beat mask. This does not prove general slow-gap cover impossibility or LRC.

Suppose a<b1<...<b6, fix defining difference q=b6-b5, and let Q_i=q/gcd(q,b_i). At t=p/q the strict danger at b_i is ||(b_i/gcd) p/Q_i||<1/14. If 2<=Q_i<=14 then this is exactly divisibility Q_i|p (unit multiplication and integer circular distance <Q_i/14<=1). In particular all six have this type if their reduced periods are in [2,14], and Q5=Q6, so there are at most five distinct periods. Q=1 is excluded because it kills every numerator; Q>14 may have nonsingleton masks and is not covered by this argument. The slow safe gap G_k=[(14k+1)/(14a),(14k+13)/(14a)] supplies a consecutive numerator block of real length 6q/(7a).

## Sharp block thresholds with only k small reduced periods
For each distinct Q choose one prime divisor pi(Q) in {2,3,5,7,11,13}. The union of multiples of the Q's is contained in the union of multiples of the chosen primes. Let P be the set of chosen primes (duplicates collapse), and J(P) the largest cyclic gap between consecutive integers coprime to product P. Every J(P) consecutive integers has a survivor. The optimal bound among these prime certificates is min_{choices} J(P); the prime support itself, not only the period count, can be stored. If all Q equal the same composite period, the exact singleton-divisibility argument alone yields threshold 2 and the prime certificate attains it.

Over all possible k distinct periods in [2,14], the sharp maximal unrestricted-block sufficient length is
 k:   1  2  3  4  5  6
 J:   2  4  6 10 14 22.
Proof: prime domination reduces to sets of <=k distinct primes in the six-element set. The worst length for each cardinality is attained by actual prime-period lists, so the bounds are sharp in the unrestricted numerator-block model. Exact enumeration of 63 nonempty prime subsets, total period budget product(1+p)-1=96,767, gives the table. Witness longest gaps (endpoints are survivors):
 k=1 P={2}, (1,3);
 k=2 P={2,3}, (1,5);
 k=3 P={2,3,5}, (1,7);
 k=4 P={2,3,5,7}, (1,11);
 k=5 P={2,3,5,7,11}, (113,127);
 k=6 P={2,3,5,7,11,13}, (9439,9461).
Longest gap J means J−1 consecutive killed integers are possible and J consecutive always suffice. For exactly five distinct primes excluding respectively 2,3,5,7,11,13 the largest gaps are 11,10,12,14,14,14. If the periods are all odd the largest sufficient length is 11, not 14.

Consequently a guaranteed lonely beat point in *every* closed slow gap follows whenever
 q/a >= 7 J(P)/6.
For k<=5 use thresholds 7/3,14/3,7,35/3,49/3. In particular **q>=7a suffices for up to three distinct reduced periods in [2,14]**, not merely six identical fourteen-period masks. If all five potential distinct periods appear, q>=49a/3 suffices universally. The old THM-1215 with all Q=14 requires just two consecutive numerators, so q>=7a/3 already proves it. These are phase-free sufficient conditions; sharpness of the abstract block length does not imply sharpness for actual slow gaps whose phase is constrained by a and q.

The model retains gcd information: Q=14 can be covered by prime 2 or7, and selecting the one that minimizes J(P) may shrink the required gap. E.g. Q={2,6,10,14} collapses to P={2} and threshold2 despite four distinct periods. More generally if all reduced periods share a prime, all odd (or unit to that prime) numerators are safe. This is an exact adaptive certificate without replacing the actual block by an average density.

The 210 primorial for k4 and 22 threshold for k6 are old quantizer-grid and joint-cell numbers, from a distinct mechanism. A threshold of 14 is forced by five small prime clocks; it is not a consequence of the 1/14 radius alone. 2310,2730,4290 are the 5-prime extremal periods. 30030 is the six-prime wheel. The repeated natural numbers are labeled numerology rather than identification of the actual carriers.

## Replay
```python
from itertools import combinations
from math import prod
S=(2,3,5,7,11,13)
def J(P):
    L=prod(P)
    U=[x for x in range(1,L+2) if all(x%p for p in P)]
    return max(b-a for a,b in zip(U,U[1:]))
assert [max(J(P) for P in combinations(S,k)) for k in range(1,7)]==[2,4,6,10,14,22]
assert sum(prod(P) for k in range(1,7) for P in combinations(S,k))==96767
assert [J(tuple(p for p in S if p!=q)) for q in S]==[11,10,12,14,14,14]
```
Source THM-1215 original phase-specific direct proof checked. [Joint pair beat gain](https://github.com/eliottcassidy2000/each-problem/commit/c16b4eeaed772ca4e5d475b3cf0748e0004bffe5) supplies a separate mixed-period route when wider masks cannot be dominated by one divisor. [Dense sector all-far](https://github.com/eliottcassidy2000/each-problem/commit/f2f7fbfec9837f655b0698710bb27113a46c71bc) similarly retains the actual initial interval. [Mersenne quantizer 24-cell](https://github.com/eliottcassidy2000/each-problem/commit/a8c030759bfece0078f448742dc231c4ce24c57f) provides the 210/22 echo. Next: combine real Q>14 signed numerator bands with this prime-singleton sieve rather than treating their counts independently. Next chronological final-index4109 Death-star S56.
