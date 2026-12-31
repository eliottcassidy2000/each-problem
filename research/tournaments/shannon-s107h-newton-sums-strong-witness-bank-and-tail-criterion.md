# S107h: strong Newton-sum witness bank and exact tail criterion

Source: [S107h actual Newton sums script and output](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f). Write S_0=3,S_1=1,S_2=3 and S_{k+3}=S_{k+2}+S_{k+1}+S_k. The archived numerical equalities S_3=7,S_5=21,S_8=131 do not prove the Hamilton forbidden-count theorem. We now have literal strong tournaments for every other value in its entire printed range 0<=k<=24 (singleton for 1).

## Exact witness bank

Keys are k and values are outneighbor bitmasks for a tournament, with vertices numbered from zero. For k=6..24 discovery used the peers' whole-apex cut on small seeded random founders, with Gray mask updates. Independent BigInt subset DP and reachability from all vertices verified all 20 boards; no minimum-order claim. S0,S2=3 have directed triangle witnesses, S1=1 a singleton.

```python
bank=[[4,[14,12,24,16,3]],[6,[62,28,40,32,44,66,31]],[7,[104,53,121,114,65,80,2]],[8,[86,44,40,97,78,81,6]],[9,[160,33,115,119,195,208,131,14]],[10,[70,220,8,241,101,7,164,53]],[11,[254,284,504,176,96,194,10,338,121]],[12,[424,397,433,468,35,10,183,48,240]],[13,[388,169,306,117,195,465,135,268,90]],[14,[494,596,504,498,993,578,896,34,674,141]],[15,[370,580,313,739,106,258,804,119,666,181]],[16,[914,892,745,977,996,969,1793,834,1028,256,703]],[17,[1984,997,2017,855,679,137,432,1800,1584,96,634]],[18,[1632,217,1051,1905,1505,454,1796,333,1031,1462,162]],[19,[734,4088,778,160,300,2309,2620,116,1737,184,765,1949]],[20,[3888,3885,1001,465,3014,280,3363,1379,1536,232,572,1964]],[21,[3888,1837,1001,465,3014,2328,1315,1379,3584,2280,572,1230]],[22,[8058,4092,8065,1524,1956,4036,5524,2561,7808,3144,6272,88,2746]],[23,[6404,7577,5106,821,5825,7443,7979,105,4240,4515,5005,1948,2184]],[24,[5808,3901,6689,309,7620,5328,6543,1806,2085,4472,844,1705,3466]]]
S=[3,1,3]
while len(S)<=24: S.append(sum(S[-3:]))
for k, rows in bank:
    n=len(rows); N=1<<n
    for i in range(n):
        assert not (rows[i]>>i&1)
        for j in range(i+1,n):
            assert ((rows[i]>>j&1)+(rows[j]>>i&1))==1
        reach=1<<i
        for _ in range(n):
            for j in range(n):
                if reach>>j&1: reach|=rows[j]
        assert reach==N-1
    dp=[[0]*n for _ in range(N)]
    for i in range(n): dp[1<<i][i]=1
    for s in range(1,N):
        for i in range(n):
            if dp[s][i]:
                for j in range(n):
                    if not(s>>j&1) and rows[i]>>j&1:
                        dp[s|1<<j][j]+=dp[s][i]
    assert sum(dp[-1])==S[k]
print("All",len(bank),"strong witnesses verified")
```

## Infinite tail criterion

For a tournament A with marked p, append a vertex v that beats only p and loses to every other old vertex, thereafter mark v. Write F(A,p) for this operation. A strong A of size >=2 remains strong. Write H_t for Hamilton paths after t successive append operations, E_t for paths ending at the last marked vertex. Then E_{t+1}=H_t−E_t for every t>=0, and for t>=1,
```
H_{t+1}=2H_t−E_t+E_{t−1}.
```
Indeed an H-path in the extended tournament either ends at the new vertex (E_{t+1}) or has its unique possible successor, the old mark p_t. Deleting the new vertex gives an old Hamilton path unless its predecessor was p_{t−1}. Since p_t's sole outneighbor in the old board is p_{t−1}, this exceptional case forces p_t to be last, and removing both final vertices leaves a path ending at p_{t−1} in the preceding board (E_{t−1}). Every old path lifts by inserting the new vertex immediately before p_t, including if p_t was first. This proves the formula.

The state (H_t,E_t,E_{t−1}) has matrix [[2,-1,1],[1,-1,0],[0,1,0]] of characteristic polynomial x³−x²−x−1, so H_{t+3}=H_{t+2}+H_{t+1}+H_t for t>=1. The recurrence also holds at t=0: substitute E1=H0−E0 into H2 and H3 to check H3=H2+H1+H0.

Thus one strong marked seed satisfying H(A)=S_k, E(A,p)=(S_k−S_{k−2})/2 and H(F(A,p))=S_{k+1} suffices to realize ALL S_j, j>=k, on strong tournaments. These conditions imply H2=2S_{k+1}−S_k+2E0=S_{k+2}, and the recurrence completes induction. They are also necessary for this particular append scheme by solving that equation for E0. No seed in this finite witness bank satisfies the triple condition; further finite seed search is a distinct, explicit target.

## Pisot clarification

The nonreal roots sigma, conjugate(sigma) have modulus tau^(-1/2), for real root tau>1.8. For k>=5, 2 tau^(-k/2)<1/2, hence S_k is the nearest integer to tau^k. The argument of sigma is an irrational multiple of pi: the cubic is irreducible over Q and has one real and two nonreal roots, so its Galois group is S3. If sigma/conj(sigma) were a root of unity, a Galois automorphism could send that pair to tau,sigma, contradicting the modulus-one property of all conjugates of a root of unity. Thus tau^(k/2)(S_k−tau^k)=2cos(k arg sigma) has the scaled arcsine limiting distribution by irrational rotation. Arbitrarily small scaled errors occur infinitely often. The variance numerator 131 by itself does not give a forbidden-set explanation.

This is a finite strong witness bank and an exact conditional reduction for this Newton sequence; not an unrestricted Chan–Pak proof, nor a solution of the seed condition.