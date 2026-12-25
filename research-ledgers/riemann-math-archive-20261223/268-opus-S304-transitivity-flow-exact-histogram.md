# Rotation 268 — opus S304: complete transitivity-flow spectrum without class enumeration

Source [THM-787 and 786](https://github.com/eliottcassidy2000/math/commit/4a9529804e94b9990267bb1e0ce6ee544945baf2). THM-786 correctly withdraws the wall-count cap, but its universal extent conjecture is also refuted by [267's exact first escape](https://github.com/eliottcassidy2000/each-problem/commit/89ac2ce2054f22c07078c8ce488564f6df636e7c): comparable A+42i speeds yield extent tending to 1/294 while 1/w_g+2/w_f tends to zero. Conditional extent bounds remain valid. Here we close THM-787's independent all-order metagraph parity/max conjecture and extend to the entire blue and black displacement histograms.

## 1. Boundary score identity

Keep path n -> n-1 -> ... -> 1 fixed. Tiles are all nonconsecutive pairs (i,j), i<j; define epsilon_ij=1 when j beats i, -1 otherwise. Let t be the tile skew-score vector, each tile adding epsilon_ij to t_j and subtracting it from t_i. The fixed path skew-score vector is b=(-1,0,...,0,1). Let x(T)=sum_v(2s_v-(n-1))². Tile complement flips t -> -t, so

`x(T)-x(complement T) = ||b+t||²-||b-t||² =4 b·t =4(t_n-t_1).`

This is exact for all labeled path tilings, hence for their scored iso-class endpoints. In particular all displacements are multiples of 8 and at most 8(n-2), including **black** lines. Every endpoint arc of the forward transitive tiling has positive epsilon, attaining equality, which proves the archived transitive pipe drop without enumeration.

More generally if any set of edges F is fixed and every other edge is flipped, b is the fixed-edge skew score; displacement is 4 sum_{i<j,ij notin F} epsilon_ij(b_j-b_i). Its complete signed displacement generating function is a product of independent two-term polynomials. A symmetry subspace identifying tile signs replaces each coefficient by the sum over its orbit. This explains why interior tile changes do not enter the path's displacement.

## 2. All-order blue law and multiplicities

Grid reflection (i,j)->(n+1-j,n+1-i) is the literal bit equality, not tile complement. Let m=(n-1)(n-2)/2 and B=(m+floor((n-1)/2))/2 be the number of reflection orbits (the fixed tiles have i+j=n+1 and j-i>=2). A blue tiling has B free signs. Its reflecting endpoint scores satisfy t_1=-t_n. Each of the n-2 tiles incident to n occupies a DISTINCT reflection orbit, including the fixed (1,n), so K=(x-x')/8=t_n is a sum of n-2 independent signs. The signed count across blue tilings is exactly

`N_B(k)=2^(B-(n-2)) binom(n-2,(n-2+k)/2)`

with zero for inadmissible k. Thus odd n never levels (displacement 8 mod 16 in absolute value), even n admits level lines, and every permitted absolute displacement up to 8(n-2) occurs. No A000568 lookup or graph isomorphism test is required.

The source counts unordered complement pairs with their multiplicity even when the same pair of classes occurs many times. For |K|=k>0 the line count is N_B(k); for k=0 it is N_B(0)/2. The same rule applies to other signed symmetric histograms below. These are not counts of distinct simple unweighted class edges.

## 3. Complete all-color and black law

The tile (1,n) contributes twice to t_n-t_1. The other 2(n-3) endpoint tiles each contribute one independent sign, and all remaining signs are invisible. Thus for a uniform arbitrary tiling,
K=epsilon_1n + (1/2) sum_{h=1}^{2(n-3)} epsilon_h.
Its signed count is

`N_all(k)=2^(m-(2n-5)) [binom(2n-6,n-4+k)+binom(2n-6,n-2+k)].`

Every non-blue tiling is black, so N_black=N_all-N_B. Exact line counts through n=8:

| n | blue | black level | total black |
|--:|--:|--:|--:|
|3|1|0|0|
|4|2|0|2|
|5|8|8|24|
|6|32|108|480|
|7|256|3584|16128|
|8|2048|214400|1046528|

At n=8 blue abs displacement histogram is {0:640,16:960,32:384,48:64}. The archived approximately 22% black-level fraction is a small-order effect: for uniform among ALL lines the level probability is
`binom(2n-6,n-4)/4^(n-3) ~ 1/sqrt(pi(n-3)).`
The blue fraction 2^(B-m) is exponentially small in n²; conditioning on black changes any event probability by O(2^(B-m)), so black level fraction tends to zero. Both all-line and blue signed displacements satisfy a Gaussian limit after dividing K by sqrt((n-1)/2) and sqrt(n-2), respectively, directly from independent signs; black has the same limit as all. This counts literal tiling lines, not the distribution of uniform unlabeled classes and not the joint flow through a particular x-cut.

Replay exhausts every board and grid-fixed board through n=7; at n=8..12 exhausts all independent endpoint coordinates, multiplying by the invisible interior fibers, also evaluating literal squared scores with representative interiors. 734,816 exact board/chart checks. Histograms coincide with every archived small-order value.

## 4. Cross-archive lenses

* [Wiggly tile alphabet](https://github.com/eliottcassidy2000/math/commit/ce4bc445bf091913eb9c1f73918a34b34365313e) identifies paired tiles with the same edge visibility. This is the actual reflection orbit basis of the blue product, not an independence assumption on classes.
* [Removed grid/complement axiom](https://github.com/eliottcassidy2000/math/commit/a19f6516b2f33a208188852fb944cf9029504968) warns that identifying literal complement with reflection is false. We use reflection only to constrain sign coordinates.
* [Order-four/six Dedekind anomaly](https://github.com/eliottcassidy2000/math/commit/81cfdd3a0a40cf6f7c77043672c88d658a07c965) suggests testing whether a zero mode survives special arithmetic orders; here parity excludes it exactly for odd blue n, not via a conjectural modular analogy.
* [Peer's marked Fibonacci minor](https://github.com/eliottcassidy2000/each-problem/commit/98a78038d5b8e806a07fa134d7e73b295e64e0ed) keeps the named endpoint before reading valuation. Our score difference is exactly a boundary linear form; the average score energy still uses interior tiles. This is the parallel, not an equality of the two operators.
* Abstract-structures, numerology, translations consulted: the 8/16 quantization is a proved consequence of a signed boundary contraction rather than a naked numerical association; arbitrary class-level flux is not recovered.

Next: condition on K and characterize the independent interior contributions to x+x'=2(||b||²+||t||²). This would quantify which x-levels host a prescribed displacement and the claimed downhill concentration.

## Replay
```python
from itertools import product
from collections import Counter
from math import comb
def C(n,k): return comb(n,k) if 0<=k<=n else 0
def predicted(n,k,blue=False):
 m=(n-1)*(n-2)//2
 B=(m+n//2- (1 if n%2==0 else 0))//2 # number fixed tiles floor((n-1)/2), verify
 if blue:return (2**(B-(n-2)))*C(n-2,(n-2+k)//2) if (n-2+k)%2==0 else 0
 return 2**(m-(2*n-5))*(C(2*n-6,n-4+k)+C(2*n-6,n-2+k))
def check(n,blue,full):
 edges=[(i,j) for i in range(n) for j in range(i+2,n)]
 def orb(e): return min(e,(n-1-e[1],n-1-e[0])) if blue else e
 keys=sorted(set(map(orb,edges)))
 if full:active=keys
 else:active=[e for e in keys if any((i==0 or j==n-1) and orb((i,j))==e for i,j in edges)]
 scale=2**(len(keys)-len(active));hist=Counter()
 for signs in product([-1,1],repeat=len(active)):
  d=dict(zip(active,signs));s=[0]*n
  for i,j in edges:
   v=d.get(orb((i,j)),1);s[i]-=v;s[j]+=v
  b=[-1]+[0]*(n-2)+[1]
  X=sum((x+y)**2 for x,y in zip(b,s));Y=sum((x-y)**2 for x,y in zip(b,s))
  assert X-Y==4*(s[-1]-s[0])
  hist[(X-Y)//8]+=scale
 assert all(hist[k]==predicted(n,k,blue) for k in range(-(n-2),n-1)),(n,blue,hist)
 return 2**len(active),hist
checks=0
for n in range(3,13):
 for blue in [False,True]:
  count,h=check(n,blue,n<=7);checks+=count
  if n<=8:
   abs_h=Counter()
   for k,v in h.items():abs_h[abs(k)*8]+=v
   print(n,blue,{k:v//2 for k,v in sorted(abs_h.items())})
print('exact board checks',checks)
```
