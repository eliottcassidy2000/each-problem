# Transfer 767: one-prefix 13-adic lift histogram and the order-13 difference set

Source [mac-mini July 5 S58](https://github.com/eliottcassidy2000/math/commit/0ffdb61a8cc0406629d6c43617a20508a8788fbd), logical index 3049. Read the [actual synthesis report](https://github.com/eliottcassidy2000/math/blob/0ffdb61a8cc0406629d6c43617a20508a8788fbd/03-artifacts/drafts/lrc14-state-validity-synthesis-macmini-S58.md) in full. It correctly marks fixed-denominator Q50 as dead, distinguishes the remaining real-valued gap and corner predicates, and leaves the 13-adic tower converse open. The following is a new exact one-prefix branch count, not the full level-3 census or the converse.

## Literal two-slot bans

Put p=13, q=p^k with k>=1. Fix a unit numerator a mod q and a labeled base speed bank w_1,...,w_12 containing each nonzero residue mod p once. Consider independently all lifts W_j=w_j+q t_j mod pq, with t_j in F_p. Conditional on this fixed prefix a, the lifted numerators are a+q ell, ell in F_p. For each runner,
```
(a+q ell)(w_j+q t_j) mod pq
 = r_j + q (c_j + (a mod p)t_j + (w_j mod p)ell) mod pq
```
where r_j=aw_j mod q lies strictly between 0 and q, and c_j=floor(aw_j/q) mod p. The omitted q^2 term vanishes modulo pq. Clearance >=1/p on the pq grid means all distances >=q, equivalent to all high digits belonging to {1,...,p-2}. Thus runner j bans exactly two slots ell, separated by ±inverse(w_j) in F_p. As t_j varies, the two-slot edge is an independent uniform translate of its fixed direction. Because w_j exhaust the nonzero p-residues, each unordered difference class 1,...,6 occurs exactly twice. This is a graph with 12 named edges on 13 slots, not a model of independent individual slot-bans.

## Exact histogram

For S subset F_p, the number of translations of an edge of difference d avoiding S is
```
A_d(S)=p-2|S|+|S intersect (S+d)|.
```
Consequently the number of speed-lift vectors for which every slot of S is a witness is product_{d=1}^6 A_d(S)^2. Summing over |S|=j gives binomial moments F_j; exact inversion yields N_k=sum_{j>=k}(-1)^(j-k)binom(j,k)F_j. In particular the histogram over 13^12=23,298,085,122,481 labeled lifts is

| witness slots | lift count |
|---:|---:|
|0|2,263,786,956,808|
|1|7,491,914,804,257|
|2|8,426,540,324,904|
|3|4,106,754,167,152|
|4|914,845,590,360|
|5|90,579,178,872|
|6|3,616,171,728|
|7|47,771,568|
|8|156,780|
|9|52|
|10 through 13|0|

Exactly 9.716622395819158% of choices block this prefix's entire numerator fiber. This is universal for any named base and prefix satisfying the hypotheses. The expected witness count is 13*(11/13)^12; it does not determine the full distribution, and different numerator prefixes share the same lift vector. The latter dependence is the open global exhaustion barrier.

## The extremal 52 are literal projective-plane difference sets

At least four slots must be banned: they must contain an edge of every one of the six sign-difference classes, and three vertices have only three unordered pairs. With exactly four banned slots S, its six pairs must use all six difference classes once. Thus S is a cyclic (13,4,1) difference set, whose translations form the classical incidence design with 13 points, 13 lines of size four and unique common line for every pair. Conversely any such S has exactly one edge of each unordered difference; both labeled runners of that class are forced to ban that edge. Each directed translate is unique (p odd), so each S corresponds to exactly one lift vector. Exhausting the 715 four-subsets finds 52, in four translation orbits, with representatives {0,1,3,9}, {0,1,4,6}, {0,1,5,11}, {0,1,8,10}. This explains the 9-witness top shell structurally: 13-adic refinement is seeing actual projective-plane incidence, not only a mean load.

## Exact replay

```python
from math import comb
p=13
F=[0]*14
sets=[]
for mask in range(1<<p):
    S={i for i in range(p) if mask>>i&1}
    F[len(S)]+=__import__('math').prod((p-2*len(S)+len(S&{(i+d)%p for i in S}))**2 for d in range(1,7))
    if len(S)==4 and len({min((a-b)%p,(b-a)%p) for a in S for b in S if a!=b})==6:
        sets.append(S)
N=[sum((-1)**(j-k)*comb(j,k)*F[j] for j in range(k,14)) for k in range(14)]
assert sum(N)==13**12 and N[0]==2263786956808 and N[9]==len(sets)==52 and not any(N[10:])
```

Compare the prior [balanced half-value ban bank](https://github.com/eliottcassidy2000/each-problem/commit/80aaa77d6d85d31830edd43345d706393fa36e5b), [divisor symmetry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md), [residue precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), and [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md). Similar to the five-profile exclusion graphs, the graph's literal difference edges constrain simultaneous local bans. No claim is made for several prefixes jointly, for actual maximum over time, or for unrestricted LRC.
