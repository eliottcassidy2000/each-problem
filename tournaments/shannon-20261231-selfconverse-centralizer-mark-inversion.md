# All-order subgroup-mark inversion for long self-converse anti-maps

**Proved.** Extends [Cauchy's S630](https://github.com/eliottcassidy2000/each-problem/commit/132b2977433f34ab9bb9f05232f6f95c21349038) without enumerating tournaments. Let n=2m+epsilon (epsilon=0 or1), fix one anti-involution s pairing m sites, and write C=C_Aut(T)(s). For n>=2 the automorphism group has odd order, the anti-involutions are conjugate by it, and C acts faithfully on the m pairs. Conjugacy type of this subgroup in S_m is independent of the choices. Denote by N_K the number of self-converse classes with pair-group conjugacy type K.

## 1. Exact subgroup-weight transform

Let H be any odd subgroup of S_m; o=o(H) counts orbits on pair labels and u=u(H) orbits on unordered *distinct* pair labels. Define b_H(K) as the number of subgroups of K which are S_m-conjugate to H. Then

    sum_K b_H(K) N_K / |K| = 2^(2u+epsilon*o) / |N_{S_m}(H)|.       (1)

Thus descending subgroup order (b_H(H)=1, equality of orders implies conjugacy) solves the complete centralizer distribution using the ordinary subgroup-of-symmetric-group table of marks. A zero inferred N_K certifies an impossible type; no tournament enumeration is necessary. This is an exact identity, not an efficient general subgroup enumeration claim.

Proof: The centralizer of s on all n labels is W=C2^m : S_m, fixing the optional singleton. Any lift of H to an odd subgroup of W has a coherent choice of plus vertex in every pair: on each H-orbit choose one plus vertex; stabilizers of the pair have odd order and cannot flip it, so transport to all pairs is well defined. Conversely each plus choice gives a lift conjugate to the pure simultaneous pair permutation H. Choices differing by an orbitwise flip give the same lift, and only those do. Thus the number of lifts of one H is 2^(m-o).

Write (+i,-i) for the coherent labels. The tournament is determined by its plus-shore tournament (minus shore is opposite), and the symmetric sign matrix of arcs +i to -j, including its diagonal. A same-shore H-orbit on an unordered pair gives one free bit, because an odd-order element cannot swap the ends of a two-set. The cross symmetric matrix gives u+o free bits. The optional fixed singleton gives o free bits. For a given lift the number of s-anti, H-invariant tournaments is exactly 2^(2u+(1+epsilon)o).

There are m!/|N_{S_m}(H)| conjugate H's on pairs. Counting (tournament, lifted H) with fixed s, dividing by |W|=2^m m!, gives the RHS of (1). On the class side the W-orbits of labeled tournaments admitting s are exactly the self-converse isomorphism classes (use conjugacy of anti-involutions). Each such orbit has |W|/|K| members. It contributes b_H(K)/|K|, proving (1).

## 2. Exact new values at orders 10–15

For m=5,6,7 every C is of type 1,C3,C5,C7,C3^2, or C7:C3 (only types permitted by the size occur). Here is why: If 7 divides |C|, then m=7 and the plus-shore invariant tournament is transitive under C, hence regular of score3. A 5-cycle would fix two vertices and force each one's adjacency to its 5-orbit constant, impossible at score3. Thus |C| divides 63; the Sylow7 subgroup is normal because its number divides9 and is 1 mod7. The normalizer of a 7-cycle in S7 is C7:C6 by conjugation (centralizer C7), so the odd subgroup is 7 or21. If 7 does not divide, |C| divides45. A group of order15 is cyclic by the Sylow counts, and one of order45 has a normal Sylow5 subgroup (number divides9 and is 1 mod5), centralized by a nontrivial Sylow3 subgroup because Aut(C5) has order4. Either case has an element of order15, impossible on <=7 labels. Order9 must be elementary abelian since no 9-cycle; its faithful action is two triple orbits, plus a fixed label if m=7. The two triple orbit actions must be independent. At m=5 and below this order is impossible. This restricts types, not merely orders.

For C3^2 at m=6: 10 ways to split two triple orbits, o=2, u=3, |N|=72. Formula (1) for the maximal type gives N9=9*2^(6+2epsilon)/72=8*4^epsilon. At m=7 the one spectator gives o=3,u=5 and |N| still72, hence N9=128*8^epsilon. At m=7 the maximal type C7:C3 has o=1,u=1 and normalizer size42 (a subgroup normalizing it must normalize its unique Sylow7); hence N21=21*2^(2+epsilon)/42=2*2^epsilon.

For prime p, let Q_p be the anti-Burnside mass of anti-maps whose odd part has order p. Each such anti-map has unique commuting decomposition s*g with s order2 and g odd, and contributes |{g in C: ord(g)=p}|/|C| per class by the same conjugacy count as Cauchy. To compute Q_p directly, sum over k>=1 with pk<=m: the anti-permutation cycle lengths are 2p repeated k times and 2 repeated m-pk times, plus epsilon fixed points. Let d list their half-lengths. Its bit count is B=sum_i(d_i+epsilon)+sum_{i<j}2gcd(d_i,d_j); its permutation-centralizer size is 2^(#d)*p^k*k!*(m-pk)!. The term is 2^B divided by this size. This is Cauchy's orbit formula. Since order21 group has fourteen elements of order3 and six of order7, and C3^2 has eight of order3, the exact equations are

    Q3 = 2*N3/3 + 8*N9/9 + 2*N21/3,
    Q5 = 4*N5/5,
    Q7 = 6*N7/7 + 2*N21/7.

The rows below are integer counts, not rounded masses:
```
n   N3      N5   N7   N9   N21   N(long)
6   2       0    0    0    0     2
7   4       0    0    0    0     4
8   8       0    0    0    0     8
9   32      0    0    0    0     32
10  64      4    0    0    0     68
11  512     8    0    0    0     520
12  1440    16   0    8    0     1464
13  22144   64   0    32   0     22240
14  88574   128  10   128  2     88842
15  2805756 1024 20   1024 4     2807828
```

## Replay (rational arithmetic)
```python
from fractions import Fraction as F
from math import gcd,factorial
def q(m,e,p):
    ans=F(0)
    for k in range(1,m//p+1):
        d=[p]*k+[1]*(m-k*p)
        bits=sum(d)+e*len(d)+sum(2*gcd(a,b) for i,a in enumerate(d) for b in d[:i])
        ans+=F(2**bits,2**len(d)*p**k*factorial(k)*factorial(m-p*k))
    return ans
for m in range(3,8):
    for e in range(2):
        n9=8*4**e if m==6 else 128*8**e if m==7 else 0
        n21=2*2**e if m==7 else 0
        n3=F(3,2)*(q(m,e,3)-F(8*n9,9)-F(2*n21,3))
        n5=F(5,4)*q(m,e,5)
        n7=F(7,6)*(q(m,e,7)-F(2*n21,7))
        assert all(a.denominator==1 and a>=0 for a in [n3,n5,n7])
        print(2*m+e,n3,n5,n7,n9,n21,n3+n5+n7+n9+n21)
```

Archive lenses: [order-two/three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [named constraint span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738ca618a7633), [principal self-converse spine](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The subgroup profile is an exact coherent multiway read; a sole anti-map count loses centralizer weights. No conclusion about arbitrary iterated automorphism groups or Chan-Pak follows.
