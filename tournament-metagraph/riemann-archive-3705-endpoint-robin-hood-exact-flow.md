# S128 transfer: endpoint Robin Hood identity and exact blue/black triangle-flow law

Source: [kind-pasteur S128 cont.5](https://github.com/eliottcassidy2000/math/commit/342b7fa4dff505aa94cc5559f38537437b254c18), specifically the transitivity-flow script and n=4..6 output. The archived THM-741 run launch is not a completed proof, and is not rerun here. This transfer resolves a direction ambiguity in the metagraph, without asserting a Hamilton-count or homology analogue.

## All orders: a two-site transfer, not a bulk score move

Use precisely the archived descending path n→…→1, with free tiles (x,y), x≥y+2, bit 1 meaning x→y. Write T* for complement of every free tile, keeping the path. Write s_i for the labeled outdegrees and s_i* for the new outdegrees. Set W=s_n−s_1−1. Then

    s_i* = n−1−s_i + e_i,   e_1=−1, e_n=1, e_i=0 otherwise.
    Σ (s_i*)² − Σ s_i² = −2W.
    c3(T*) − c3(T) = W.

Proof: each interior site has one incoming and one outgoing frozen path edge; endpoints have respectively zero and one frozen wins. Off-path wins are complemented. The square identity follows by expansion. Since a transitive triple has a unique source, c3=binom(n,3)−Σ binom(s_i,2).

Start from the labeled score vector of the converse T^op, not from an arbitrarily chosen merged canonical representative. T* moves one unit from site 1 to site n. The donor minus recipient before transfer is s_n−s_1=W+1. For W>0 this is a genuine Robin Hood move (the donor has at least two more units). W=0 exchanges two adjacent values, preserving the multiset; W<0 is an anti-Robin Hood move. Thus **every line is majorization-comparable after choosing the appropriate converse representative**, and the direction is exactly the sign of W. In a blue tiling the reflection i↦n+1−i is an anti-automorphism, so s(T)=s(T^op) as multisets and no choice is needed. For black lines the arbitrary raw representatives need not compare: at n=6 with the archive's bit order, t=11 has score vector (1,4,4,2,2,2), while its tiling complement has (3,1,1,3,3,4). Their sorted partial sums cross, despite W=0. This is equality after converse, not equality in an unmarked canonical score order.

In the archived code, majcmp(s2,s1) names the case s2 majorizes s1 "toward-regular"; this is the **opposite** of the conventional majorization direction. Furthermore independently canonicalized converse representatives can obscure comparability. Neither a directed flow nor a physical tendency toward regularity follows from these counts without specifying orientation.

## Exact spectrum, with and without orientation

Let m=binom(n−1,2), k=(m+floor((n−1)/2))/2. For n≥4 there are 2^m tilings, 2^k blue. The endpoint tile (n,1) contributes one independent sign X to W. Each of the 2(n−3) other endpoint tiles contributes a half-sign; every inner free tile contributes zero. Thus on all tilings the Laurent generating polynomial counting W is

    A_n(z)=2^(m−2n+5)(z+z^-1)(z+2+z^-1)^(n−3).

On blue tilings the other endpoint tiles are paired by reflection, with equal bits. Their combined half-signs are full signs, so

    B_n(z)=2^(k−n+2)(z+z^-1)^(n−2).

The black polynomial is A_n−B_n. This proves a literal Pascal/trinomial structure at all n, rather than extrapolating the n=4..6 histograms. The unsigned line histogram is obtained by counting positive W once, and zero W with half the coefficient. All tilings have mean W=0, variance (n−1)/2; blue tilings have mean zero and variance n−2. In particular blue W≡n−2 mod 2. Odd n have no flat blue line, even n have precisely 2^(k−n+1) binom(n−2,(n−2)/2) flat blue lines. The parity law is for cyclic triangles; it does not prove a mod-four Hamilton-count theorem.

For the archive's actual orientation (smaller integer t to its complement), the highest tile bit (n,n−2) is fixed at zero. It contributes −1/2 in all tilings, −1 in blue. With u recording 2W, the oriented line census is

    all: 2^(m−2n+5) u^-1 (u²+u^-2)(u+u^-1)^(2n−7)
    blue: 2^(k−n+2) u^-2 (u²+u^-2)^(n−3).

These are integer polynomials and count each unoriented line exactly once. Their means of W are −1/2 and −1 respectively, the apparent drift is explicitly a choice of the most significant tile. Reverse orientation and both signs reverse. The blue negative/flat/positive counts at n=4 are 1/1/0; n=5 are 6/0/2; n=6 are 16/12/4; n=7 are 176/0/80. The matching sign convention matters: n=6's reported 16:4 "toward regular" is actually the reverse for the stated integer orientation.

## Exact reading budget and archived connections

W is a degree-one Walsh observable. For the full un-oriented domain, exact deterministic recovery by reading named free tile bits needs precisely 2n−5 bits in the worst case: every endpoint bit has a nonzero coefficient, so an unread endpoint bit can always be flipped to change the answer. For the promised blue domain one read from each endpoint orbit suffices and is necessary, only n−2 bits. With the smaller-t orientation already promised these budgets decrease by one. Thus both the signed drift and its square-sum certificate are visible to endpoint marginals, in contrast to the recent anti-aligned H3 checkerboard result where even the two separate marginals lose the generator.

Three fresh source layers:
* [Conditional ternary score pairs](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/conditional-ternary-score-pairs/README.md), [original four-port derandomization](https://github.com/eliottcassidy2000/math/commit/de86debb4cfcd10f953321f9aa2def4d5432e17c): absorb a sign in each independent coordinate; the trinomial coefficient here arises from two half-signs, not the earlier (1/6,2/3,1/6) law.
* [S217 reflection-fixed half-tiling fibers](https://github.com/eliottcassidy2000/numerology/blob/main/64/erdos-s217-reflection-fixed-half-tiling-fibers.md): the 64 reflection-fixed tilings of n=6 are partitioned by endpoint orbits, not by self-converse isomorphism classes. Here k=6 but only four of those six free orbit bits affect W.
* [S132 factorial moment/Walsh cut-cycle dictionary](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s132-factorial-moment-walsh-cut-cycle-dictionary.md): distinguish a low-degree exact observable from reconstructing the input. The [Shannon S257 moment LP](https://github.com/eliottcassidy2000/each-problem/commit/21163da617a80fa021c551dcee39dc605f863c98) shows low factorial moments need not certify the zero mass of a general runner deck; this metagraph spectrum is stronger because independence of the endpoint inputs proves the entire law. No transfer of independence to physical runner phases is made.

## Replay

At n=4..7 enumerate every smaller-integer tiling, 4+32+512+16384=16932 representatives; check the square identity, compare against the converse score vector by sorted partial sums, count blue reflection-fixed words, compare exact polynomial coefficients. The resulting oriented W histograms:

```
n=4 all {-2:1,-1:1,0:1,1:1}; blue {-2:1,0:1}
n=5 all {-3:2,-2:6,-1:8,0:8,1:6,2:2}; blue {-3:2,-1:4,1:2}
n=6 all {-4:8,-3:40,-2:88,-1:120,0:120,1:88,2:40,3:8}; blue {-4:4,-2:12,0:12,2:4}
n=7 all {-5:64,-4:448,-3:1408,-2:2688,-1:3584,0:3584,1:2688,2:1408,3:448,4:64}; blue {-5:16,-3:64,-1:96,1:64,3:16}
```

```python
from collections import Counter
from math import comb
def conv(a,b):
 c=Counter()
 for i,v in a.items():
  for j,w in b.items(): c[i+j]+=v*w
 return c
def powc(a,k):
 c=Counter({0:1})
 for _ in range(k):c=conv(c,a)
 return c
def cmp(a,b):
 a=sorted(a,reverse=True);b=sorted(b,reverse=True)
 s=0; pos=neg=False
 for x,y in zip(a,b):
  s+=x-y;pos|=s>0;neg|=s<0
 return None if pos and neg else (1 if pos else -1 if neg else 0)
for n in range(4,8):
 tiles=[(x,y) for y in range(n-2) for x in range(n-1,y+1,-1)]
 m=len(tiles);g=[tiles.index((n-1-y,n-1-x)) for x,y in tiles];k=(m+sum(i==j for i,j in enumerate(g)))//2
 obs=Counter();blue=Counter();rawbad=None
 for t in range(1<<(m-1)):
  s=[0]+[1]*(n-1)
  for i,(x,y) in enumerate(tiles):s[x if t>>i&1 else y]+=1
  o=[n-1-x for x in s];sp=o.copy();sp[0]-=1;sp[-1]+=1
  w=s[-1]-s[0]-1
  assert sum(x*x for x in s)-sum(x*x for x in sp)==2*w
  assert cmp(o,sp)==(1 if w>0 else -1 if w<0 else 0)
  obs[w]+=1
  b=all((t>>i&1)==(t>>j&1) for i,j in enumerate(g))
  if b:blue[w]+=1;assert sorted(s)==sorted(o)
  if cmp(s,sp) is None and rawbad is None:rawbad=t,s,sp,w
 # 2W polynomial: fixed most significant tile -1; shared endpoint edge ±2; others ±1
 pred=conv(Counter({-2:1,2:1}),powc(Counter({-1:1,1:1}),2*n-7))
 pred=Counter({(i-1)//2:v*(1<<(m-(2*n-5))) for i,v in pred.items()})
 assert pred==obs
 predb=Counter({i-1:v*(1<<(k-(n-2))) for i,v in powc(Counter({-1:1,1:1}),n-3).items()})
 assert predb==blue
 print(n, 'all',dict(sorted(obs.items())),'blue',dict(sorted(blue.items())),'raw incomparable',rawbad)

```
