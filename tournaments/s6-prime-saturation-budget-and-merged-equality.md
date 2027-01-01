# S6: additive prime occupied-site capacity, exact saturation witnesses, and a merged equality

Source [monad-compute S6](https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e) closes the nine-vertex strong spectrum and corrects the Busch recurrence. Extend [S5/S6's 3/5-smooth capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/411cc6ea41eca9aa7c4fec9de47176c3731d4619) to any set of prime values attaining the elementary logarithmic order cap.

For each odd prime p define w(p)=1+floor(3log_5 p), δ(p)=w(p)−3log_5 p in (0,1]. Call p saturated if a strong tournament of order w(p) has H=p.

**Theorem.** Let H=∏p^{a_p} have all prime factors saturated. The maximum number of sites in nonsingleton SCCs among tournaments with H(T)=H equals W=∑a_pw(p). In any proposed cyclic SCC with prime factor multiset P, write W_i=Σ_{p∈P}w(p), D_i=Σ_{p∈P}δ(p). Its site deficit from W_i is at least ceil(D_i)−1. Consequently, if all used primes have δ(p)>1/2, equality is possible only by separating every prime occurrence into its own strong SCC of order w(p). For other saturated primes equality may permit genuine merges.

Proof: Busch gives n_i≤1+floor(3log_5 H_i)=W_i+1−ceil(D_i). D_i>0, so n_i≤W_i. Sum over SCCs, whose Hamilton counts multiply. Separate saturated prime witnesses attain exactly W, establishing the claimed maximum. For δ>1/2, any two prime occurrences in the same SCC have D_i>1 and incur positive deficit. At δ≤1/2 the upper bound alone cannot forbid every merge.

Exact witness bank from the archived n≤9 spectrum, independently constructed and checked, covers 23 primes ≤124. Each tuple is (H,n,mask), where mask is the binary indicator of arcs to reverse from the transitive order, bit positions in itertools.combinations(range(n),2) order:
```python
W=[(3,3,5),(5,4,41),(11,5,297),(13,5,982),(23,6,11407),
(17,6,16002),(19,6,31368),(41,7,395270),(37,7,1103924),
(31,7,786971),(29,7,51652),(53,8,171966600),(73,8,134228482),
(59,8,54534561),(61,8,33554538),(71,8,135266465),
(101,9,4294967584),(89,9,33554440),(103,9,3309825),(97,9,393),
(109,9,17190617096),(107,9,17316184096),(113,9,17179875330)]
```
The nine rigid primes (δ>1/2) in this bank are exactly 3,5,11,17,19,29,31,53,89; comparison is elementary integer arithmetic 5^(2w−1)>p^6. The prime saturation test is 5^(n−1)≤p³<5^n.

**Actual nonrigid equality.** H=13²=169 has a strong ten-vertex witness at flip mask 1610612752. Thus it has the identical occupied-site capacity 10 as a pair of 5-vertex SCCs realizing 13, but with ONE cyclic SCC. This is not merely the absence of an obstruction from the bound: a literal board achieves equality. The prime budget does not recover component count.

Independent exact replay for all 24 tuples:
```python
from itertools import combinations
for h,n,mask in W+[(169,10,1610612752)]:
    A=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if mask>>k&1: i,j=j,i
        A[i]|=1<<j
    F=(1<<n)-1
    for v in range(n):
        s=1<<v
        while True:
            t=s
            for i in range(n):
                if s>>i&1: t|=A[i]
            if t==s: break
            s=t
        assert s==F
    d=[[0]*n for _ in range(1<<n)]
    for i in range(n): d[1<<i][i]=1
    for s in range(1<<n):
        for i,c in enumerate(d[s]):
            if c:
                for j in range(n):
                    if A[i]>>j&1 and not(s>>j&1): d[s|1<<j][j]+=c
    assert sum(d[-1])==h
    if h!=169: assert 5**(n-1)<=h**3<5**n
```

The birth of a merge at 13² is a structural distinction between logarithmic capacity and actual SCC type. It does not settle prime saturation at arbitrary prime order, nor the Chan–Pak H-spectrum conjecture.
