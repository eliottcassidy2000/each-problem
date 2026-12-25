# Same H and all four leading reflected-spine registers, but different physical counts

Dec 25. Extends the signed second-order law of [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/5cf9143cd04f079b954e6d3343a1c9984e21c5d3), the unsigned quadratic sector of [Hadamard](https://github.com/eliottcassidy2000/each-problem/commit/69606278d653541376dc7c665a6b38a208fde8be), and Euler's equal-H examples. The stronger finite condition is equality of **both first-order and both separate second-order coordinates**, not merely ordinary H.

Use m paired names +i=i and −i=i+m, theta exchanges them. Row masks are indexed 0,...,2m−1. Write a_ij for +i→+j orientation sign (skew), b_ij for +i→−j sign (symmetric), U_ij=a_ij+b_ij, c_i for +i→−i sign. Define integer numerators W0=−sum_j sum_(i<k, i,k≠j) U_ji U_jk, T0=−sum_j c_j sum_(i≠j) U_ji, S=sum c_i, L0=−sum_(i<j) b_ij. Actual W,T are W0,T0 divided by 2(m)_2 and L=L0/(m)_2. F counts reflected spines, K signs them by terminal chosen side. Ordinary Hamilton path count H is not F.

## Explicit order eight witnesses

```
[
 {
  "code": 35,
  "H": 233,
  "F": 21,
  "K": -21,
  "W": 0,
  "S": -4,
  "T": -4,
  "L": 2,
  "rows": [
   162,
   16,
   3,
   23,
   197,
   222,
   143,
   14
  ]
 },
 {
  "code": 160,
  "H": 233,
  "F": 19,
  "K": -19,
  "W": 0,
  "S": -4,
  "T": -4,
  "L": 2,
  "rows": [
   128,
   65,
   35,
   23,
   231,
   203,
   141,
   14
  ]
 }
]
[
 {
  "code": 4123,
  "H": 149,
  "F": 15,
  "K": -9,
  "W": 0,
  "S": -2,
  "T": -8,
  "L": 2,
  "rows": [
   122,
   16,
   19,
   6,
   72,
   222,
   142,
   31
  ]
 },
 {
  "code": 4147,
  "H": 149,
  "F": 15,
  "K": -11,
  "W": 0,
  "S": -2,
  "T": -8,
  "L": 2,
  "rows": [
   186,
   16,
   3,
   22,
   68,
   222,
   143,
   30
  ]
 }
]
```

First pair: H=233, W0=0,S=−4,T0=−4,L0=2 but F=21 vs 19, and K=−21 vs −19. Second: H=149,W0=0,S=−2,T0=−8,L0=2,F=15, but K=−9 vs −11. Thus even all four named coordinates plus H and F do not determine signed K. These are genuinely nonisomorphic underlying tournaments, not merely relabelings of an involution chart. In the first pair the unique outdegree-one vertex lies in four vs three cyclic triangles. In the second the unique outdegree-three vertex lies in five vs two cyclic triangles.

Replay: verify exactly one orientation on each unordered pair and A_ij=A_(theta(j),theta(i)). For H initialize dp[1<<v,v]=1 and extend by every unused out-neighbor. Sum dp[all,v]. For F,K enumerate each permutation of the m pairs and every side vector; include if all internal first-half arcs and central seam are legal, adding 1 to F and terminal side to K. Read W0,T0,S,L0 directly from the masks. The search inspected the first 4148 of 65536 assignments of the m² orbit bits (lexicographically a,b per pair i<j then c_i, least significant bit first), stopping at these witnesses. Not a full census or minimal-order proof. The earlier m=3 chart pair also has H=29,F=7,W0=4,S=−1,T0=−2,L0=1,K=−3 vs −1, but no isomorphism separation is asserted there.

## Exact propagation

At every even order 2m≥8 enlarge by a new reflected pair consisting of a source s=+new and sink t=−new, with s→t. Ordinary Hamilton paths necessarily begin s and end t. Reflected spines do the same: deleting s,t gives a bijection, preserving terminal side. Hence H,F,K are unchanged. For each old i the new U_(new,i)=2, U_(i,new)=0, c_new=1. Thus
```
S' = S+1
W0' = W0−4 binom(m,2)
T0' = T0−2m
L0' = L0−m
```
and equality of these four physical registers is preserved exactly. The new source and sink are unique, so nonisomorphism is preserved by stripping them. This produces strict collisions at all even orders from eight onward (not a strong-tournament family; the actual normalized gap shrinks factorially). It is a finite-information separation of the exact counts despite agreement on all four named fluctuation coordinates. It neither contradicts the asymptotic laws nor establishes a fixed-size normalized residual gap.

## Crosswalk

* [S20n wired source/sink boundary](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e): old boundary reversal can change H, whereas literal extremal source/sink fixes it.
* [S20o two distinct recursive embedding chains](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32): the present embedding is an exact third, marked-F/K-preserving chain.
* [S20q inner/outer strip discrimination](https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b): equality of the low Walsh strip coordinates does not force equality of the physical count.
