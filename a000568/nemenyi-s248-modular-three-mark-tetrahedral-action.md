# S248: a literal modular action on three ordered tournament sites

The [actual S248](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) suggests identifying the two edge-orbit Burnside terms with the generators of PSL(2,Z). That numerical identification is not valid: the exact reversal contribution counts reversible marked edges, with odd cycles of all lengths (see [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4)). A different, literal action supplies the proposed binary/ternary connection, including an exact order 24 quotient and all orbit sizes.

## Actual action

On ordinary isomorphism classes of tournaments with three distinct *ordered* marked sites (a,b,c), define S to flip only the physical arc ab, and R to keep the board and change the ordered marks to (b,c,a). Then S^2=R^3=1, so by the presentation of PSL(2,Z)=C2*C3 this defines an action. Set the inner bits to the orientations around ab,bc,ca (cyclic coordinates). Conjugating S by R toggles each of the other two inner bits. The three toggles commute and span V=F2^3; R cyclically permutes them. The generated action is exactly V semidirect C3 (order 24), not merely a quotient of that group: internal configurations are all eight bit strings for any fixed external chart; V translates freely, and a nontrivial cyclic coordinate permutation with any translation cannot fix all eight. This proves faithfulness of that finite group even after ordinary unlabelled identification. The internal full-cube diagonal translation d=(1,1,1) is central. The even-sum subspace is F2^2 with three nonzero vectors cyclically rotated by R, giving
```
F2^3 semidirect C3 = C2 x A4.
```
Consequently (SR)^3=d, so SR has order 6 (the extra Euclidean triangle-group relation). The even subspace acts on its four elements, and its semidirect product with the threefold rotation is the orientation-preserving tetrahedral group. This is an exact 3-to-4 connection with the hidden fourth parity direction, not an assertion of a hyperbolic action on unmarked edge counts.

One can identify the kernel of the modular action: reduction modulo 3 gives PSL(2,F3) acting on the four projective points, exactly A4. Its S is a double transposition and its R is a 3-cycle. This generator pair is conjugate to the even-subspace translation (e1+d) and the cyclic rotation above (the centralizer of the 3-cycle permutes the three double transpositions). Reduction modulo 2 followed by sign gives C2, sending S to the nontrivial element, R to identity. The product of those two reductions agrees with the marked action after this identification. Thus the kernel is the intersection of the projective mod-3 congruence kernel and the kernel of the mod-2 sign, a congruence subgroup of index 24. No corresponding modular kernel on the unmarked metagraph is asserted.

## Exact orbit census

Put k=n-3. Outside the ordered marks an external chart is a k-site tournament with each site colored by its three orientation bits to the ordered marks. Let B_k be the number of ordinary 8-colored tournament classes. Let F_k count those classes fixed by cyclic rotation of all three color bits. An inner toggle does not touch external data; R acts on external charts by the color rotation. Each external chart has exactly eight inner configurations, independent of any exterior automorphism because the three marks are individually fixed. Thus every orbit of the 24-element group has size either 8 (a fixed external chart) or 24 (three distinct charts); the exact counts are
```
number size 8 = F_k,
number size 24 = (B_k-F_k)/3.
```
For a partition lambda of k into odd parts l_i let z_lambda=prod_l l^(m_l)m_l!, and b_lambda=sum_i(l_i-1)/2+sum_(i<j) gcd(l_i,l_j), the number of unordered pair orbits for a permutation of that type. Then
```
B_k = sum_(lambda odd) 2^b_lambda * 8^(#parts) / z_lambda,
F_k = sum_(lambda odd) 2^b_lambda * prod_i c(l_i) / z_lambda,
c(l)=8 if 3 divides l, else 2.
```
Proof of the twisted formula: on the labelled chart space, color rotation commutes with relabelling. The count of relabelling-orbits fixed by a commuting operator equals the trace on the invariant subspace, i.e. (1/k!) times the sum of the fixed-point counts of the operator followed by a relabelling. Every relabelling fixing the outside tournament has odd cycle lengths (automorphism group odd); orientations on pair orbits are independent. On a permutation cycle of length l, all colors are forced by the initial color and this initial color must be fixed by rotation^l; there are 8 or 2 possibilities as displayed. This separates literal order-three color transport from a 3-cycle in the external vertex permutation.

## Asymptotic proportion

The identity terms are 2^binom(k,2) 8^k/k! and 2^binom(k,2) 2^k/k!. The single 3-cycle has loss 2k-4 orientation bits. Relative to the identity its color factor is 1/64 in B and 1 in F (8=2^3). Its permutation multiplicity is 2 binom(k,3). Other permutations have support s>=5. Every moved unordered pair is in an orbit of length at least 3; its loss is >=(2/3)(s(k-s)+binom(s,2)). Relative color factor <=1 in either sum. For 5<=s<=k/2 the loss >= s(k/2-1/3); the at-most k^s permutations give O(k^5 2^(-5k/2)) in the relative sum, by a geometric series. For s>k/2 loss is quadratic, overwhelming k!. Therefore
```
F_k/B_k = 4^(-k)[1 + (63/64)*2 binom(k,3) 2^(-2k+4)
                       + O(k^5 2^(-5k/2))].
```
This is the proportion of all ordered-marked classes in short eight-state orbits, not the fraction of undirected metagraph edges. It is also a precise distinction between the full labelled state space and quotient by the physical chart group.

## Independent small census

Enumerated all labelled external chart codes for k=0,1,2,3,4, respectively 1,8,128,4096,262144 (266377 total). Grouped by the adjacent transpositions, then checked color rotation against the same class. Results:
| k | B | F | size-24 orbits |
|--:|--:|--:|--:|
|0|1|1|0|
|1|8|2|2|
|2|64|4|20|
|3|688|16|224|
|4|11008|64|3648|

A replay using only permutations and the literal orientation/color codes:
```python
from itertools import permutations
for k in range(5):
    E=[(i,j) for i in range(k) for j in range(i+1,k)]
    pos={e:i for i,e in enumerate(E)}
    d=len(E);N=(1<<d)*8**k
    def swap(code,p):
      mask=code&((1<<d)-1);colors=code>>d
      M=C=0
      for t,(i,j) in enumerate(E):
        u,v=p[i],p[j];bit=(mask>>t&1)^(u>v)
        M|=bit<<pos[min(u,v),max(u,v)]
      for i in range(k): C|=((colors>>(3*i))&7)<<(3*p[i])
      return M|(C<<d)
    P=[]
    for j in range(k-1):
      p=list(range(k));p[j],p[j+1]=p[j+1],p[j];P.append(p)
    def rot(code):
      C=0;colors=code>>d
      for i in range(k):
        a=(colors>>(3*i))&7;C|=(((a<<1)&7)|(a>>2))<<(3*i)
      return (code&((1<<d)-1))|(C<<d)
    seen=set();B=F=0
    for code in range(N):
      if code in seen:continue
      Q=[code];orbit={code}
      for x in Q:
        for p in P:
          y=swap(x,p)
          if y not in orbit:orbit.add(y);Q.append(y)
      seen.update(orbit);B+=1;F+=rot(code) in orbit
    print(k,B,F,(B-F)//3)
```

The source's 2:3 numerical analogy alone gives no modular generator; retaining ordered marks and the three physical edge bits realizes one. Compare [literal three-mark edge transport](https://github.com/eliottcassidy2000/each-problem/commit/6c46b89c50f922f89da7a96e9c434f69ce532b8a), [signed return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/1bc0d05b8dd1b10f1fde92211a9fac289ce39121) and [root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The action and its orbit census are finite marked theorems, not modularity of an elliptic curve, a Tate or BSD proof, or a Chan–Pak solution.