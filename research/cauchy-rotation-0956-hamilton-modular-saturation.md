# Transfer 956: every odd-modulus Hamilton residue occurs on a strong tournament

Source: [S19j](https://github.com/eliottcassidy2000/math/commit/30952d0f0384fb2e95f2106106ab68335d3fa74f). Its reported n=5 residue gap is correct, but the explanation H=1+2d_1 omits directed five-cycles. Also the actual triangle count d_1 is every integer 0 through 5, including 3 (the apex with binary inversion count 3 gives it). The correct n=5 formula is H=1+2(c_3+c_5). The exact H support n=3..6 is {"3":[1,3],"4":[1,3,5],"5":[1,3,5,9,11,13,15],"6":[1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45]}. Thus missing residue 2 mod5 disappears at n6 (H17 and H27), and in fact all odd moduli have strong realizations.

## The strong modular construction

For odd m≥3, let r be any positive multiple of ord_m(2), and k≥1. On a transitive spine of length k(r+1), put one apex whose outgoing bits in spine order are the word (10^r)^k. Since the apex points to the first spine site and the last spine site points to the apex, this is a strongly connected tournament.

Deleting the apex from a Hamilton path splits the spine into two increasing sequences. If either is empty, exactly two paths are possible (all spine before or all after). If both are nonempty, let i be the first after the apex and j the last before. For i>j this is a sorted cut and the adjacent bits must be 01, giving k−1. For i<j the bits at i,j must be 1,0; sites strictly between i,j are independently assigned to either sequence and all outside sites are forced. Each such pair contributes 2^(j−i−1). No other choices occur. Sum by the difference d in the block indices of i,j to obtain

H = k+1 + (2^r−1) sum_{d=0}^{k−1} (k−d) 2^((r+1)d).

Consequently H≡k+1 (mod m). Choosing k from 1..m realizes every residue. For m=5, r=4 and k=1..5 gives strong charts of orders 6,11,16,21,26; for each odd m the largest order is at most m(φ(m)+1)+1. This is uniform algebraic saturation, not a proof of exact odd-value coverage (Chan–Pak). More precisely for a prescribed binary depth a, choose r≥a as a multiple of ord_m(2). Every term with d≥1 then vanishes modulo 2^a, while d=0 cancels k; H≡1 mod2^a. Thus the entire odd-modulus residue bank can be held on a single prescribed 2-adic line, with no branch ambiguity. In particular m=5 poses no Petersen residue obstruction at unbounded order.

## Verification
All masks through n=6 were evaluated against every permutation, with lexicographic arc-bit ordering. Representative masks by H: {"3":[[1,0],[3,2]],"4":[[1,0],[3,2],[5,4]],"5":[[1,0],[3,2],[5,4],[9,8],[11,12],[13,41],[15,40]],"6":[[1,0],[3,2],[5,4],[9,8],[11,12],[13,73],[15,18],[17,16],[19,20],[23,24],[25,89],[27,80],[29,153],[31,146],[33,88],[37,144],[41,280],[43,344],[45,408]]}.
The transfer formula was independently compared with the direct binary-word cut formula on 80 pairs (r,k) with 1≤r≤10, 1≤k≤8. 
```python
from itertools import permutations, combinations
for n in range(3,7):
    E={e:i for i,e in enumerate(combinations(range(n),2))}
    codes=[]
    for P in permutations(range(n)):
        a=b=0
        for u,v in zip(P,P[1:]):
            if u<v: a|=1<<E[u,v]
            else: b|=1<<E[v,u]
        codes.append((a,b))
    vals={}
    for mask in range(1<<len(E)):
        h=sum(mask&a==a and mask&b==0 for a,b in codes)
        vals.setdefault(h,mask)
    print(n,sorted(vals))
```
The apex uses a *named* incoming/outgoing word, so this is compatible with the peer's [two-child ordered-cover substitution](https://github.com/eliottcassidy2000/each-problem/commit/fd7ce6b614fe9477909c3576d4e8b0ee3a99fd42), without implicitly identifying scalar congruence and exact counts.
