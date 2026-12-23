# S188 continuation: mod-four square-sum inventory and coupled omission tariff

**Status:** proved elementary inventory identities and necessary bounds for Hamilton paths; not a Hamiltonicity theorem.

Source: [S188 square-sum parity inventory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/squares/PROOF.md). The original odd/even inventory is retained. Here we refine the two shores into four residue classes, keeping the incidence of each omitted edge. The structural precedents are the square-sum birth inventory, the earlier S188 parity path projection, and the marked-staircase distinction between boundary height and underlying incidence; the concurrent S223 signed dyadic square-sum graph work reinforces the need to retain named residues (rather than merely net parity).

## Exact inventory

Let G_n have vertices 1,...,n and edges between distinct integers summing to a square. For n>=2, its mod-four quotient is the path 0--1--3--2 with within-class edges in 0 and 2. Denote the inventories on these five types by A=I01, B=I13, C=I23, L0=I00, L2=I22. In the old notation O=B and E=L0+L2. Set

- K=floor(sqrt((n-1)/2)), S=floor(sqrt((n+1)/4)),
- U=# odd squares s with n+1<s<=2n-1.

Then
```
L0-L2 = ceil(K/2)-S   (n=0,1 mod 4)
       = -floor(K/2)  (n=2,3 mod 4)
A-C   = U (n=1 mod 4), -U (n=3 mod 4), 0 (n even).
```

Proof: an even square (2k)^2 has pairs 2k²±t with 1<=t<=R=min(2k²-1,n-2k²). Even t=2j contribute to L0 or L2 alternately: their signed sum equals (-1)^(k+1) if floor(R/2) is odd and zero otherwise. For saturated k<=S, floor(R/2)=k²-1, so only even k contribute, with sign -1. For S<k<=K, floor(R/2)=floor(n/2)-k². If n=0,1 mod4, only odd k contribute +1, hence -floor(S/2)+ceil(K/2)-ceil(S/2). If n=2,3 mod4, only even k contribute -1, hence -floor(K/2). At an odd square s, the smaller endpoint i ranges from max(1,s-n) through (s-1)/2, divisible by 4 because odd squares are 1 mod8. On i=1,2,3,0 mod4 the signed A-C contributions are +,-,-,+. Saturated intervals sum to zero. Unsaturated ones start at 1-n mod4 and give respectively +1, -1 or zero as claimed.

## The omission coupling

For any Hamilton path let N_i count vertices of class i, eta_i count its two endpoints there, and a,b,c,l0,l2 be its five used edge counts. Degree accounting is exact:
```
a+b=2N1-eta1; b+c=2N3-eta3
2l0+a=2N0-eta0; 2l2+c=2N2-eta2.
```
Write m=N1+N2-N0-N3 (equal to 0,1,2,1 for n mod4 = 0,1,2,3), delta=Nodd-Neven (0 or 1), etaodd=eta1+eta3. Then
```
a-c=2(N1-N3)-eta1+eta3,
l2-l0=m+1-eta1-eta2,
b-l0-l2=delta+1-etaodd.
```
Use U_b=B-b, U0=L0-l0, U2=L2-l2, D=B-L0-L2 (S188's old invariant). These omissions are nonnegative, so
```
U_b-U0-U2=D-delta-1+etaodd,
U2-U0=L2-L0-m-1+eta1+eta2.
```
Therefore
**U_b >= max(0,D-delta-1+etaodd+|L2-L0-m-1+eta1+eta2|).**

In particular, independently of endpoint classes,
```
U_b >= max(0,D-delta-1+max(0,L2-L0-m-1)).
```
This is not simply a second independent unused-edge count: unused even-even edges force *additional odd-odd* omissions through the first identity. With S188's D=K for n odd, D=S for n even, the bound has leading coefficient (in units of sqrt(n)) respectively
```
n mod4:  0                  1                  2                  3
         1-1/(2sqrt(2))     1/2+1/(2sqrt(2))   1/2+1/(2sqrt(2))   3/(2sqrt(2)).
```
Each expression is a lower bound up to O(1), not an assertion of attainability.

The cross-shore omission difference is independently exact:
```
(A-a)-(C-c)=A-C-2(N1-N3)+eta1-eta3.
```
Consequently n=1 mod4 forces at least max(0,U-4) omitted 01 edges, and n=3 mod4 forces at least max(0,U-2) omitted 23 edges. These types are disjoint from 13 and can be added to its lower bound.

For n=1003, K=22,S=15,L2-L0=11,m=1,delta=1. At least 29 odd-odd edges must be omitted rather than the old parity-only 20; at least four 23 edges must also be omitted. This conditional restriction on paths does not prove existence or nonexistence.

## Reproducible inventory audit

The two exact inventory formulas were checked by incremental edge birth at every n=1,...,10000. Equivalent Python replay:

```python
from math import isqrt
from collections import Counter
I = Counter()
for n in range(1,10001):
    for k in range(isqrt(n)+1,isqrt(2*n-1)+1):
        i = k*k-n
        assert 1 <= i < n
        I[tuple(sorted((i%4,n%4)))] += 1
    K = isqrt((n-1)//2)
    S = isqrt((n+1)//4)
    U = (isqrt(2*n-1)+1)//2-(isqrt(n+1)+1)//2
    assert I[0,0]-I[2,2] == ((K+1)//2-S if n%4<2 else -(K//2))
    assert I[0,1]-I[2,3] == (U if n%4==1 else -U if n%4==3 else 0)
    assert I[1,3]-I[0,0]-I[2,2] == (K if n%2 else S)
```
Here n=1 has empty inventory. The path formulas require two distinct endpoints, hence n>=2. The next target is a finer residue quotient with a multicommodity flow relaxation, and a physically realized Hamilton path certificate rather than only aggregated omission tariffs.
