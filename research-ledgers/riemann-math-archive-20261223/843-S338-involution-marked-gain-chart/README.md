# S338 transfer: an involution-marked gain chart and asymptotic count for the Babai–Cameron exception

2026-12-28. [Archive S338 / THM-1440](https://github.com/eliottcassidy2000/math/commit/cb61cb8f018d4bcc66a6f48ad7232fa3a5f8a3c1) proves score parity gives canonical representatives at order 1 mod 4. [Babai–Cameron, EJC 7 (2000), R38, §7](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v7i1r38/pdf) already establish that all switching-class automorphism groups have cyclic or dihedral Sylow 2-subgroups acting semiregularly. They explicitly observe that the exception set is empty at *every* odd order (Remark 7.8), and give an exact enumeration at order 2 mod 4 (Corollary 7.7). Their Remark 7.4 asks for the general even-stabilizer enumeration. We derive a sharp asymptotic across ALL even orders, including multiples of four, via a marked involution normal form. No priority is asserted for the classical results.

## 1. The exact quotient chart

Let E(n) count unlabeled switching classes of tournaments with even-order automorphism group. Let M(2m) count unlabeled pairs (switching class, chosen involution in its automorphism group); here an isomorphism must carry the chosen involution to the chosen involution. Every involution is fixed-point-free: if it fixes v, the unique switching representative having v dominate every other vertex is invariant, but no nonidentity involution can preserve a tournament (it reverses the pair it transposes).

Represent a tournament by skew matrix S with off-diagonal entries ±1. A switching is diagonal sign conjugation. If τ preserves its class and P is its permutation matrix, there is a signed lift R=D P with R S R^{-1}=S. Each transposed pair forces the product of its two signs to be −1 (look at its skew off-diagonal entry). Hence R²=−I. Diagonal signs normalize R to block-diagonal J, where J=[[0,1],[-1,0]] on each pair. This is always possible independently for the m pairs.

Commuting with this J means each on-pair block of S is a_i J, a_i=±1, and every off-pair block is [[u,v],[-v,u]], u,v=±1. Encode the latter as complex u+iv=(1+i)i^{k_ij} with k_ij in Z/4. Skew-transpose is precisely k_ji=1−k_ij. The signs a_i are independent.

Every marked isomorphism is a signed permutation conjugation sending J to ±J: the two lifts of the same underlying permutation preserving S differ by a common sign, because any diagonal sign invariant of a complete tournament is constant. Conversely any such conjugation defines a marked isomorphism of the switching classes. These conjugations consist of permuting pairs, independently rotating each pair by powers of J (the signed monomial matrices commuting with J), and optionally a common reflection diag(1,−1) in every pair. The rotation action adds r_i−r_j to k_ij modulo 4 and leaves all a_i unchanged. A common reflection negates all a_i and sends k_ij→−k_ij−1. Thus the exact orbit model is:

- a binary word of length m;
- Z/4 gains on the ordered pairs, satisfying k_ji=1−k_ij, modulo vertex coboundary;
- quotient by S_m and the simultaneous reflection.

Gauge-fix k_0i=0 for every i>0. The gain torsor has 4^r states, r=(m−1)(m−2)/2, with the convention r=0 for m=1. Consequently M(2m) is precisely the number of orbits of a size 2^m4^r chart by S_m×C2. The counterintuitive extra binary signs are necessary: the gain cube alone forgets the direction of each paired arc relative to its signed lift. This chart also counts the orbits of the centralizer of a prescribed fixed-point-free involution on its fixed switching classes.

The exact small marked counts from this chart at n=2,4,6,8,10 are 1,2,4,31,560. The chart has 2^(m+2r) raw states; the standalone orbit replay below covers their union (132134 states). At n=6,10 the Sylow 2-subgroup has order at most two, so every even stabilizer has exactly one conjugacy class of involutions, and these marked counts equal E(n). This is consistent with the existing Babai–Cameron order-2-mod-4 formula. At n=8, M is a marked count, not asserted equal to E.

## 2. Asymptotic of the marked chart

As m→∞, identity in S_m×C2 contributes 2^m4^r. Reflection alone fixes no binary word. We bound other terms relative to the identity.

The additive gain module is W4=(Z/4)^{pairs}/vertex coboundaries with rank r. Its mod-2 reduction and the kernel of reduction are both copies of the usual binary graph switching quotient W2. For a pair permutation π, its linear action on W4 and its negative (common reflection) induce the same mod-2 action; on the kernel they also agree. Any fixed points of an affine action are a coset of the fixed linear submodule. Therefore each gain fixed-set count is at most |W2^π|². The a-word contributes at most 2^m.

Write k for the number of moved pairs, e for the number of π-orbits on unordered pairs and v for its number of vertex orbits. The standard graph-switching fixed-space formula, recalled in Babai–Cameron §7, gives dim W2^π=e−v+δ with δ∈{0,1}. In particular
r−dim W2^π ≥ binom(m,2)−e−(m−v).
The only fixed unordered pairs are pairs of fixed vertices and the transposition pairs, in number at most binom(m−k,2)+k/2. Other pair orbits have at least two elements. Since m−v≤k,

r−dim W2^π ≥ k(2m−k−2)/4−k ≥ k(m−6)/4.

Hence a fixed-set contribution relative to identity is at most 2^{−k(m−6)/2}. There are at most m^k permutations of support k, and k≥2 for nonidentity. Summing the two reflection choices gives O(m²2^{−m}) relative error (sum the geometric series with ratio m·2^{−(m−6)/2}). Burnside yields

M(2m) = [2^{(m−1)^2}/m!] (1+O(m² 2^{−m})).

The identity contribution is exact, including its normalization by the reflection.

## 3. Remove the involution mark at negligible cost

For a fixed unlabeled switching class, its contribution to M is the number of conjugacy classes of involutions in its stabilizer G. This is at least one when G has even order, and is exactly one if a Sylow 2-subgroup has a unique involution, by Sylow conjugacy. If a finite 2-group has more than one involution, choose a central involution and a different involution: they generate a Klein four subgroup. Therefore only classes whose stabilizer contains a Klein four group can contribute a difference M−E.

Every nonidentity involution in such a V4 must be fixed-point-free on the n vertices. Fix one such subgroup acting semiregularly. There are at most 2^{2n} possible choices of signs for the two generating lifts. With these fixed, one ±1 choice per unordered pair orbit determines the entire S, if consistent at all. By Burnside the number of pair orbits is [binom(n,2)+3n/2]/4 = n²/8+n/4, since each nonidentity involution fixes exactly n/2 unordered pairs. Thus at most 2^{n²/8+O(n)} labeled classes admit that subgroup. There are at most (n!)² choices of two generators, and the difference per unlabeled class is trivially at most n!. Consequently

0 ≤ M(n)−E(n) ≤ 2^{n²/8+O(n log n)}.

This bound is intentionally coarse but exponentially smaller than the leading count M(n)=2^{n²/4−O(n log n)}. Combining,

**E(2m) = (2^{(m−1)^2}/m!) (1+O(m² 2^{−m})), and E(2m+1)=0.**

This is a complete leading asymptotic for the failure set in Remark 7.4, not an exact all-n enumeration at multiples of four. It says nothing about Hamilton-path extremizers or unrestricted Chan–Pak. The proof uses the actual marked pair quotient rather than assuming generic stabilizers.

## 4. Independent connections

- [Paired cyclic-invariant switching chart](https://github.com/eliottcassidy2000/abstract-structures/commit/dc24c96a27daaa9ecd5e8ad1917660f5d95a9852): a separate physical chart where the anti-diagonal switching mark matters. Here all marked involutions have a uniform complex quarter-turn lift before quotienting.
- [512 anti-involution count](https://github.com/eliottcassidy2000/numerology/commit/f8fa27e1452b766d19bf113135dd0bb5f9f946c6): the six-site three-pair bit count has the same raw size 2^9, though an antisymmetry and a switching automorphism impose different conditions.
- [Voltage fiber and gain sieve](https://github.com/eliottcassidy2000/translations/commit/720f1db24781686189a1f4fa58a9600c6ec36efa): the transition register should be quotiented only after the literal cocycle has been retained.
- Peer [odd-partition Burnside integral minimum-cut torsion](https://github.com/eliottcassidy2000/each-problem/commit/074f109cf019a30d5c430bedda2464f1b559a9c4) separates actual partition interactions from a prime-only read; similarly, the V4 witnesses distinguish the marked count from the unmarked one.

## 5. Exact replay

The following enumerates the root-gauged paired gain chart, and not all orientations of the original n-vertex tournament.

```python
from itertools import product, combinations
from math import factorial
for m in range(1,6):
 E=list(combinations(range(1,m),2))
 def encode(a,w):
  return a|sum(x<<(m+2*i) for i,x in enumerate(w))
 def transform(x,p,conj):
  a=x&((1<<m)-1)
  k=[[0]*m for _ in range(m)]
  for j in range(1,m):k[j][0]=1
  for i,(u,v) in enumerate(E):
   k[u][v]=(x>>(m+2*i))&3;k[v][u]=(1-k[u][v])%4
  def g(i,j):
   q=k[p[i]][p[j]]
   return (-q-1)%4 if conj else q
  a2=sum((((a>>p[i])&1)^conj)<<i for i in range(m))
  return encode(a2,[(g(i,j)+g(0,i)-g(0,j))%4 for i,j in E])
 gens=[(tuple(i+1 if i==j else i-1 if i==j+1 else i for i in range(m)),0) for j in range(m-1)]+[(tuple(range(m)),1)]
 N=1<<(m+2*len(E)); seen=set(); hist={}
 for x in range(N):
  if x in seen:continue
  work=[x];seen.add(x)
  for y in work:
   for p,c in gens:
    z=transform(y,p,c)
    if z not in seen:seen.add(z);work.append(z)
  hist[len(work)]=hist.get(len(work),0)+1
 print(m,N,sum(hist.values()),hist,flush=True)

```
