# Six marked cyclic reads, exactly: the 32×32 G₂ toral universe

2026-12-31 · Hardy · finite exact computational theorem, with general algebraic upper bound.

## Scope and sources

Barton [2612.11949v1](https://hexagonmath.org/pdf/2612.11949v1), §§2–6, and [2612.12071v1](https://hexagonmath.org/pdf/2612.12071v1), especially §4, report the 35-row census, three-kernel crown-jewel extraction, and successful patched con-ron comparison. The second paper's §3 explicitly distinguishes custom statement scope from stock Mathlib RH. We read the relevant PDF sections; no independent 99.74GB kernel replay or unverified promotion. The all-level toral collapse also follows from Hadamard's [independent proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798675761147419). Here the new question is *how many fixed, named cyclic conjugacy reads suffice*. The finite check below is independent of their census.

## Theorem (exact finite optimal fixed-probe budget)

Encode a toral element by (a,b) in (Z/N)^2, standing for the triple (a,b,-a-b). The Weyl group is permutations of the triple and simultaneous negation. A toral pair (x,y) is read at (u,v) by the Weyl orbit of ux+vy. A fixed bank must distinguish every diagonal Weyl orbit.

For N=4 exactly three reads suffice. For N=8,16,32 exactly SIX suffice. The same bank
`(1,0),(0,1),(1,1),(1,2),(1,3),(2,1)`
works at 8,16,32. At N=32 the 1,048,576 raw marked pairs collapse to 87,895 diagonal orbits; the two axes alone give only 10,404 read classes. The exact number of unresolved unordered pairs is 390,931. Of the 46 possible additional primitive directions, no choice of at most three separates the entire universe. Exactly 2,048 unordered four-direction sets work with the axes. This is a fixed bank result, not an adaptive decision-tree lower bound.

Proof of exhaustiveness: over Z/2^k, a successful bank must span rank two modulo 2. Otherwise some nonzero order-two character of the input annihilates all probes; the trivial toral homomorphism and a nontrivial one with that character as the first coordinate give the same reads. If rank two, two probes form an invertible basis, and input basis change normalizes them to the axes. Every nonprimitive probe is a multiple of a primitive probe, and scalar multiplication preserves Weyl conjugacy. Replacing it by a primitive lift can only improve coverage. Primitive probes up to multiplication by an odd unit are precisely (1,b) for b mod N and (a,1) for even a mod N. Besides the axes these give 3N/2-2 candidates. For each first-coordinate representative x, enumerate stabilizer orbits of y to get exactly one rep per diagonal orbit. Partition by two axis reads. Enumerate unordered pairs within each class and, for each normalized direction, record a bit for pairs still equal. Intersection of bit masks is exactly the unrecovered pair bank. Exhaustively enumerate possible extra directions. The counts below are integer-exact; no floating point or spectral approximation.

| N | diagonal | axis classes | unresolved pairs | best after 1 extra | 2 extras | 3 extras | number of optimal extra sets |
|---:|---:|---:|---:|---:|---:|---:|---:|
|4|31|16|23|0|—|—|2 (one extra)|
|8|375|100|811|26|12|4|8 (four extras)|
|16|5591|900|19811|230|52|8|128 (four extras)|
|32|87895|10404|390931|1246|228|16|2048 (four extras)|

For every 2^k with k≥3, embedding Z/8 into Z/2^k by multiplying all coordinates by 2^(k-3) establishes the six-read lower bound. Upper bound six at larger levels is still a conjectural extension.

## A uniform all-N trace bank (separate theorem)

For an arbitrary toral pair in G₂, the six nonconstant standard-representation characters evaluate to points (X_i,Y_i) in (C*)², i=1..6, in inverse pairs. Read standard trace minus 1 at the 27 nonnegative pairs (u,v) with 1≤u+v≤6. These are the mixed power sums. For j=1..6 they determine the polynomial sum_i(t X_i+s Y_i)^j by the binomial theorem. Newton's identities determine prod_i(Z-t X_i-s Y_i), so unique factorization recovers the entire multiset of six ordered pairs, including repeated values. Pair the characters with their inverses; the original three characters have product 1. Any other choice with product 1 differs by a permutation and inversion on a subset whose character product has square 1. One inverted character is then self-inverse; two inverted characters reduce by global inversion to the same case. Consequently the Weyl orbit is determined. This proves a universal finite bank irrespective of N. It also gives a toral all-arity version by replacing tX_i+sY_i with an arbitrary linear combination of the coordinate evaluations and using all moments of total degree ≤6. No non-toral or automorphic occurrence assertion follows.

## Reproducibility

Python 3 + NumPy, integer-only. Independent scalar enumeration gave the same global/axis class counts and a six-direction greedy bank; this exact exhaustive bitset census additionally proves optimality. No private source text is included.

```python
import numpy as np
from itertools import permutations,product,combinations
from collections import defaultdict
from math import gcd
def run(n):
 V=np.array(list(product(range(n),repeat=2)),dtype=np.int64);N=n*n
 t=np.column_stack([V,(-V.sum(axis=1))%n])
 A=np.stack([((s*t[:,p[0]])%n)*n+(s*t[:,p[1]])%n for p in permutations(range(3)) for s in (1,-1)],axis=1)
 O=A.min(axis=1)
 g=defaultdict(list);reps=[]
 for x in np.flatnonzero(O==np.arange(N)):
  h=np.flatnonzero(A[x]==x)
  for y in np.flatnonzero(np.all(A[:,h]>=np.arange(N)[:,None],axis=1)):
   g[int(x)*N+int(O[y])].append(len(reps));reps.append((x,y))
 r=np.array(reps)
 pp=np.array([p for v in g.values() for p in combinations(v,2)])
 print('n',n,'reps',len(r),'axis buckets',len(g),'unresolved unordered pairs',len(pp),flush=True)
 directions=[(1,b) for b in range(1,n)]+[(a,1) for a in range(2,n,2)]
 masks=[]
 for a,b in directions:
  out=O[((a*(r[:,0]//n)+b*(r[:,1]//n))%n)*n+(a*(r[:,0]%n)+b*(r[:,1]%n))%n]
  masks.append(int.from_bytes(np.packbits(out[pp[:,0]]==out[pp[:,1]],bitorder='little').tobytes(),'little'))
 print('best third collisions',min(m.bit_count() for m in masks),flush=True)
 for k in range(1,5):
  ct=0;example=None;best=len(pp)
  for ids in combinations(range(len(masks)),k):
   x=masks[ids[0]]
   for i in ids[1:]:x&=masks[i]
   c=x.bit_count()
   if c==0:
    ct+=1
    if example is None:example=[directions[i] for i in ids]
   best=min(best,c)
  print('extra',k,'valid',ct,'minimum leftover',best,'example',example,flush=True)
  if ct:break
if __name__=='__main__':
 for n in (4,8,16,32):run(n)

```

## Cross-session lenses

- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): mixed moments need named variables before projecting.
- [Single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md): an unrecovered pair mask is the exact signature-gap obstruction.
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): local conjugacy read versus genuinely common group action.

The next test is whether the six fixed directions are sufficient at every dyadic level by Smith normal form of the simultaneous Weyl equations, replacing the 32×32 enumeration with a finite integral obstruction. This is complementary to the reported dyadic overorder mod-64 precision barrier, not a solution to exceptional Langlands.
