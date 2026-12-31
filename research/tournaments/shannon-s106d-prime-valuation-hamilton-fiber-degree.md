# S106d — prime-exponent defect in the exact Hamilton-height Hilbert law

Source: [S106d, actual commit](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0). Replace its suggestive prime "essences" by an exact combinatorial degree invariant. This extends [Gauss's cumulative Hilbert law](https://github.com/eliottcassidy2000/each-problem/commit/fe8e6fbef8edfc9d325a7f0a2314ea36790c75d9), and complements [Nemenyi's cut asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/768ca01bc3026164ba5ae00111a300dd54b63032). Neither prime factorization alone nor a numerological association determines the whole tournament.

## The exact degree theorem

Let h=7^b prod_{p≠7} p^a_p, with odd prime factors at most 43. Let A=sum a_p. Let F_h(n) be the number of unlabeled n-vertex tournaments with exactly h Hamilton paths. For h=7,21 the fiber is empty at every order (use [all-order exclusions and finite census](https://github.com/eliottcassidy2000/each-problem/commit/5a4b93777b91f8e88f58466c4e66c4196efccd2b)). For every other h in this infinite smooth semigroup, F_h is eventually a nonzero polynomial of degree
- A+floor(b/2), except
- b=1 and all other primes are 3 (a_3≥2): degree a_3−1.

The same degree holds for labeled counts divided by n!, by weighting a strong component by reciprocal automorphism order. This is a fixed-height theorem, not a claim that all odd heights occur.

Proof. SCCs give a unique ordered word; H is the product of its component H values. Every nontrivial strong component has a Hamilton cycle, so H≥its order. Hence for fixed h there are finitely many nontrivial core words, whose component heights divide h and are ≥3. For a word of j components with total order K, insert singleton SCCs into its j+1 gaps: binom(n−K+j,j) classes if n≥K, zero otherwise. This gives a polynomial for sufficiently large n, whose degree is the maximal j. There is no cancellation. Automorphisms act independently on SCCs and must preserve their order, giving the same formula with product weights 1/|Aut(C)| for labeled/n!.

Write a core height as 7^x times a product of y other primes, counted with multiplicity. Its factorization loss is x+y−1. For x=0 the loss is ≥0; for x≥1, since H=7 is impossible, loss≥ceil(x/2). Thus total loss≥ceil(b/2). Equality for even b is possible only with x=2,y=0 (49 blocks) and single other primes: any odd x would add at least one extra loss across the whole word. For odd b exactly one block has odd x, either 7p (x=1,y=1, p≠3 since 21 is forbidden), or 343 (x=3,y=0). Other blocks are 49 and prime singletons. The displayed witness bank supplies all needed heights. When b=1 and others are all 3, the sole 7-containing component needs at least two 3's, so loss≥2, attained by 63 plus a_3−2 copies of C3. The cases b=1,a_3=0,1 have no witnesses by the exclusions. b=0 uses prime singletons. h=1 includes the empty core word.

## Leading coefficient, without repeated ordering searches

For each admissible height u let s_u count all strong unlabeled components at H=u (finite). For maximal-core multisets characterized above, with multiplicities k_u, the coefficient of n^j is exactly sum prod_u s_u^k_u/k_u!. Indeed j!/(prod k_u!) orders the types and the gap leading coefficient is 1/j!. In particular even b gives a single term s_49^(b/2)/(b/2)! times prod_{p≠7} s_p^a_p/a_p!. Odd b gives one term for each legal exceptional block 7p and, when b≥3, a term for 343. The b=1 pure-3 exceptional coefficient is s_63 s_3^(a_3−2)/(a_3−2)!. For labeled/n!, substitute sums of inverse automorphism size for s_u. This reads exactly which atomic blocks can appear at the maximal degree rather than just bounding order.

## Literal finite witnesses

Each pair is (order, bitmask), with bit k=1 if i→j, i<j in lexicographic pair order. Independent subset DP and two reachability tests for every entry:
```python
bank = {"3":[3,2],"5":[4,4],"11":[5,12],"13":[5,41],"17":[6,16],"19":[6,20],"23":[6,24],"29":[6,153],"31":[6,146],"35":[7,90014],"37":[6,144],"41":[6,280],"43":[6,344],"49":[7,1749290],"63":[8,131186690],"77":[7,1536260],"91":[7,415613],"119":[8,235338691],"133":[7,2070149],"161":[8,134016416],"203":[8,220907384],"217":[8,234743044],"259":[8,16325916],"287":[8,221860491],"301":[8,252986392],"343":[8,62485225]}
for h,(n,m) in bank.items():
    h=int(h)
    A=[[0]*n for _ in range(n)]
    k=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=(m>>k)&1
            A[j][i]=1-A[i][j]
            k+=1
    for R in (A,list(map(list,zip(*A)))):
        reached={0}
        for _ in range(n):
            reached |= {j for i in reached for j in range(n) if R[i][j]}
        assert len(reached)==n
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if A[i][j] and not (S>>j)&1:
                    D[S|(1<<j)][j]+=D[S][i]
    assert sum(D[-1])==h
```

All prime singletons, 49, 63, 343 and 7p for every p≤43 except 3,7 are supplied. For any larger prime bank the formula holds if the same prime and 7p witnesses are supplied; no unbounded supplier is asserted.

## Connections
- [S31](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6): component factorization and 3×7 obstruction.
- [S227](https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b): forbidden-level bridge geometry.
- [S106d](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0): valuation-vector lens. The degree defect is an actual invariant of an exact-height census; it differs from a claim that primes determine individual structure.
