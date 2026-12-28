# Transfer 795 — the sharp three-block deck bound and a logarithmic relative normalizer tower

Source [kind-pasteur July 20 S128c105](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20-L26). Its crucial later correction is [THM-1375](https://github.com/eliottcassidy2000/math/blob/b4e7b284a56f6d946be28e6b7bcf63ee26c3db69/01-canon/theorems/THM-1375-reduced-jacobian-lattice-reflection-driven.md): generic deck maps need not extend polynomially to the affine source. The unconditional Smith self-normalizer gate was withdrawn. Instead [THM-2633](https://github.com/eliottcassidy2000/math/blob/b4e7b284a56f6d946be28e6b7bcf63ee26c3db69/01-canon/theorems/THM-2633-derangement-character-obstruction-and-d4-keller-exclusion.md) proves normal generation. This session derives sharp bounds from that repaired hypothesis, and demonstrates concretely why it does not imply deck-poverty.

## 1. Group-theoretic setting and the geometry that supplies it

Let G act faithfully and transitively on d sheets Ω=G/H. Write G=⟨⟨H⟩⟩ for normal generation by a point stabilizer. Any polynomial Keller map over C must satisfy this condition, by the archived corrected proof: the map is étale and dominant, every irreducible affine target divisor meets its open image (otherwise a nonconstant defining polynomial would pull back to a polynomial unit), so a generic affine boundary meridian fixes an inverse sheet. Such meridians normally generate the fundamental group of the complement in affine space (equivalently use purity to extend the quotient with trivial inertia). Thus their monodromy normally generates G. This does not require any global deck transformation to extend to the source.

We work entirely with this necessary condition; group realizability as a Keller map is a separate problem.

## 2. The sharp three-block theorem

For d>1 and G=⟨⟨H⟩⟩, let D=N_G(H)/H. This is the deck group of the generic field extension, equivalently the centralizer of the transitive action, with an opposite-group convention depending on left/right cosets.

**Theorem.** If d>1 then [G:N_G(H)]≥3 and consequently

```
|D| ≤ d/3;    d ≥ 3|D|.
```

Proof: N_G(H)=G would make H normal, so normal generation would force H=G, contradicting d>1. Index two would make N_G(H) proper normal in G while containing H, also contradictory. Since [G:H]=[G:N_G(H)] [N_G(H):H], the bound follows. Equivalently a commuting permutation fixing one sheet fixes every sheet, so D acts freely; its orbits are exactly the blocks of this normalizer. Their transitive induced action cannot have one or two blocks. This is a normal-generation obstruction, NOT a claim that D vanishes.

**Sharp in every finite nontrivial deck-group cardinality and isomorphism type.** Given any finite group K, use the imprimitive action of G=K wr S3 on {1,2,3}×K, the base K³ acting by independent left regular translations and S3 permuting blocks. The point stabilizer H contains both full K factors on the two other blocks and the swap of those blocks. Its normal closure contains all K³ by conjugating the blocks and all S3 by conjugating that swap. Therefore it normally generates G. The fixed set of H is exactly the entire distinguished block (for K trivial, the other-block swap still moves the two other points). The centralizer is the simultaneous right-regular action of K (opposite group, isomorphic to K via inversion): any centralizer element is determined by the image of the marked point, which must lie among those |K| fixed points, and all |K| choices occur. Thus the deck bound is attained at d=3|K|. In particular a C2 generic deck ambiguity first survives this necessary group gate at degree six, not degree four; C_p first survives at 3p. This is an abstract action, not a realized nonproper affine map.

## 3. The relative normalizer tower has an exact maximal logarithmic length

Define H_0=H, H_{i+1}=N_G(H_i). The inclusions increase and eventually stop. Every H_i contains H, so every proper H_i has normal closure G. No proper H_i can be normal in G. Consequently the tower never reaches G from a proper H, its terminal group is self-normalizing and has index at least three. If there are r strict steps then each strict inclusion has index at least two:

d=[G:H_r]∏_[i=0..r−1] [H_{i+1}:H_i] ≥3·2^r.

Hence r≤floor(log₂(d/3)). When d=2 the assumed nontrivial action does not exist. At the field level, every strict step corresponds to a Galois extension M^{H_i}/M^{H_{i+1}} inside the original source field (M the Galois closure). The entire tower cannot end at the target field itself. This does not exclude nontrivial Galois extensions between intermediate fields: it excludes any nontrivial Galois intermediate over the target.

**Exact sharp ladder.** For k≥2, let P=D_{2^k} act on 2^k vertices of a regular polygon, with rotations r and reflection s fixing vertex zero. Internally the tower of P_0=⟨s⟩ is

P_i=⟨r^(2^(k−i)),s⟩ (0≤i≤k).

Indeed conjugation by r^a replaces s with r^(2a)s, so the normalizer exactly halves the required rotation exponent until P_k=P. Place this action in one block of G=P wr S3 (d=3·2^k). The point stabilizer again normally generates G by its two full base factors and the transposition on the other two blocks. Its tower is

H_i=P_i×P×P ⋊ S2,

where S2 interchanges the latter two factors. At every rung the projection to S3 is the same point stabilizer S2, which is self-normalizing. Therefore every normalizer lies in the distinguished-block stabilizer P³⋊S2. Within it the normalizer is obtained exactly by replacing P_i with N_P(P_i), with no constraint added in the other two factors. The last H_k is self-normalizing because it is the preimage of S2 in S3. This produces exactly k strict steps and terminal index three. For k=1 use the regular two-point group C2 and for k=0 the trivial one-point group; the formulas still attain the bound.

This gives arbitrarily long but explicitly finite *relative normalizer* ladders with affine-inertia-compatible point stabilizers. It is not an ordinary iterated Aut tower, and neither a halting reduction nor a solvability result for ordinary automorphism iteration follows.

## 4. Generalized dihedral sharp parity rule

Let A be a finite abelian group, additive notation, and consider the permutation group generated by x↦x+a and x↦−x on A. If A has exponent two the inversion acts trivially, leaving only the regular translation group, which is excluded by normal generation unless |A|=1. Otherwise its order is 2|A|. For any transitive subgroup G, K=G∩A is the translation intersection. If G is contained in translations, it is regular. If it contains an inversion-type element x↦b−x, its orbit of zero is precisely K∪(b+K). Thus [A:K] is one or two. In the index-two case G has order 2|K|=|A| and is regular. In the index-one case G is the full generalized dihedral group and H=⟨s⟩, normal closure 2A⋊⟨s⟩, since conjugation by translations gives differences 2a. It normally generates exactly when 2A=A, i.e. |A| odd. This excludes every even generalized dihedral affine Keller monodromy without invoking Smith/deck extension, including the ordinary D4 forbidden rung.

For odd |A|=d>1, every nonidentity translation is a derangement and every reflection has exactly one fixed vertex. Therefore if such a monodromy is geometrically realized, every nontrivial component inertia is order two, fixes one sheet, and there is exactly one finite affine branch at that divisor (the open-image lower bound and fixed-set upper bound coincide). Components with trivial inertia need separate treatment. A reflection has permutation sign (−1)^((d−1)/2), while translations are even since their cycles have odd length. Thus the orientation character is the discriminant sign only at d≡3 mod4. For d≡1 mod4 the entire group is even, yet the distinct reflection character still has nontrivial support. This gives a direct counterpoint to trying to use one sign read for every dihedral degree.

For an odd A, choose one representative of every pair {a,−a} of nonzero differences, defining a Cayley tournament. Translations preserve arcs and inversion reverses every arc. Thus the reflection character above is exactly the named converse character, not necessarily the full permutation sign or the entire tournament symmetry group. This recovers the triangular fiber analogy and corrects its naive extension to five-site and higher sheets.

## 5. Archive and peer lenses

- [Relative normalizer kernel descent](https://github.com/eliottcassidy2000/abstract-structures/commit/df285f5c9d806adfe8f563078e2e990a6afcfbc5) keeps the seed's centralizer and the first normalizer separate. Here the index-three ceiling is the new constraint arising from affine normal generation, and the dihedral wreath ladder gives its exact attainability.
- [Ternary wreath monodromy, 1296 and 1093](https://github.com/eliottcassidy2000/numerology/commit/0a7bed5b10046877ba77415a24b87fef16384aec) uses S3 in each bottom block. Our top three-block necessity arises from the forbidden regular quotient, not an identification with those ternary iterates. Ordinary full S3 iterates have different point stabilizers.
- [Seven-site reversal deck obstruction](https://github.com/eliottcassidy2000/translations/commit/dea0fec6ec22c9ceaf7d22ca9b8a0ffe07f165c2) keeps the flipped marked triangle instead of inferring a global invariant from reversal. The present D_{odd} character keeps the orientation label and the permutation sign as separate reads.
- The [single-arc gap-two balanced blockers](https://app.slack.com/archives/C0CR5PHT4LR/p1798436657756109) retain two named blockers while changing H by two. Analogously, the three-block model retains one distinguished block and exchanges the other two, allowing normal generation while preserving nontrivial generic deck symmetry. Can the exact affine boundary types force a stronger geometric bound than d≥3|D|, for the degree-six C2 wr S3 group first? The condition to check is actual finite-vs-escaping branches, not just the abstract fixed-point count.

## Replay

37,132 direct finite checks: cyclic dihedral sheet actions through degree 80, five small full wreath actions, normalizer conjugation in dihedral groups through order 1024, and the first two complete wreath normalizer towers. No extension-to-polynomial assumption and no counterexample to the Jacobian conjecture is claimed.

```python
from itertools import permutations,product
from math import prod
from collections import deque
def compose(a,b):return tuple(a[i] for i in b)
def inv(a):
 r=[0]*len(a)
 for i,j in enumerate(a):r[j]=i
 return tuple(r)
def closure(gens,n):
 E=tuple(range(n));out={E};todo=[E]
 while todo:
  a=todo.pop()
  for b in gens:
   c=compose(a,b)
   if c not in out:out.add(c);todo.append(c)
 return out
def wreath(P):
 n=len(P[0])
 return [tuple(s[i]*n+a[i][j] for i in range(3) for j in range(n)) for s in permutations(range(3)) for a in product(P,repeat=3)]
def dgroup(n):
 return sorted(set(tuple((a+e*i)%n for i in range(n)) for a in range(n) for e in (1,-1)))
def cy(n):return [tuple((a+i)%n for i in range(n)) for a in range(n)]
checks=0
# Direct full-permutation fixed-point closure for generalized dihedral cyclic cases.
for n in range(3,81):
 G=dgroup(n);fix=[g for g in G if any(i==j for i,j in enumerate(g))]
 C=closure(fix,n);H=[g for g in G if g[0]==0]
 assert len(C)==(2*n if n%2 else n)
 assert sum(all(g[x]==x for g in H) for x in range(n))==(1 if n%2 else 2)
 for g in fix:
  if g!=tuple(range(n)):
   assert sum(i==j for i,j in enumerate(g))==(1 if n%2 else 2)
 checks+=len(G)
# Named wreath groups and generic deck order: direct closure under sheet-fixing elements
# can be generated by just H and a few conjugates.
for P in [cy(2),cy(3),cy(4),dgroup(3),dgroup(4)]:
 G=wreath(P);n=len(P[0])*3;E=tuple(range(n));H={g for g in G if g[0]==0}
 fixed=[i for i in range(n) if all(g[i]==i for g in H)]
 # transitive top orbit and normally generating H; construct normal closure with BFS using
 # one conjugator per sheet, greedily retain generators only while closure grows.
 trans={}
 for g in G:trans.setdefault(g[0],g)
 gens=[];C={E}
 for t in trans.values():
  ti=inv(t)
  for h in H:
   f=compose(compose(t,h),ti)
   if f not in C:
    gens.append(f);C=closure(gens,n)
  if len(C)==len(G):break
 assert len(C)==len(G)
 assert len(fixed)==sum(all(p[j]==j for p in P if p[0]==0) for j in range(len(P[0])))
 checks+=len(G)
# Explicit normalizer tower for the dihedral base, then direct wreath verification k=1,2.
for k in range(2,10):
 n=2**k; G=dgroup(n)
 for i in range(k):
  s=tuple((-j)%n for j in range(n));step=2**(k-i)
  r=tuple((j+step)%n for j in range(n))
  H={tuple((a+e*j)%n for j in range(n)) for a in range(0,n,step) for e in (1,-1)}
  # A conjugated generating reflection fixes center a; step condition reads its value at 0.
  # conjugate of r is r or r^-1, so it stays H automatically.
  N=[]
  for g in G:
   gi=inv(g);sg=compose(compose(g,s),gi)
   if sg[0]%step==0:N.append(g)
  assert len(N)==2*len(H)
  checks+=len(G)
for k in (1,2):
 P=cy(2) if k==1 else dgroup(4);G=wreath(P);n=3*len(P[0]);E=tuple(range(n))
 H={g for g in G if g[0]==0}
 for i in range(k+1):
  # select a generating set for H via incremental exact closure
  gens=[];C={E}
  for h in H:
   if h not in C:
    gens.append(h);C=closure(gens,n)
  assert C==H
  N=set()
  for g in G:
   gi=inv(g)
   if all(compose(compose(g,h),gi) in H for h in gens):N.add(g)
  assert len(N)==len(H)*(2 if i<k else 1)
  H=N;checks+=len(G)
 assert len(G)//len(H)==3
print(checks)

```
