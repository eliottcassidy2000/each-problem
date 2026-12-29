# S13: causal blend decisions cost zero only after the global threshold is named

Source [kind-pasteur S13](https://github.com/eliottcassidy2000/math/commit/ae289ae7b4f1ce15899b1e315f7d54ae9d718a33) uses causal MED and weighted-neighbor predictions combined by alpha=min(1,grad/t). The local gradient is computed from already known predecessor pixels. Thus for a given threshold t>0, exact matched arithmetic makes the residual map bijective by raster induction. But the source searches eight thresholds and chooses the smallest compressed size. A globally chosen threshold is not determined just by knowing previous pixels. This is a separate register from the per-pixel blend decision.

## Full size-eight unmarked inverse fiber

For the actual six weighted neighbors in the source, all weights 4/dist^2 are either 1 or 4. Write weighted sum S and total weight W (use S=128,W=1 if no neighbors). The exact blended predictor is MED if grad>=t, otherwise the rational
```
[grad*MED*W+(t-grad)*S]/(t*W).
```
Round using the source's ties-even rule, clip and add the residual mod256. This gives an exact decoder for every fixed t.

For a 3x3 image, hold the complete same residual tuple
```
(19,2,116,89,249,53,16,123,248).
```
Decoding under the source's eight candidate thresholds produces the following eight distinct actual byte arrays (row-major):
```
t=5:    147,149,9,236,229,142,236,96,88
t=10:   147,149,9,236,229,142,236,92,84
t=15:   147,149,9,236,229,142,236,90,82
t=20:   147,149,9,236,229,142,236,88,80
t=30:   147,149,9,236,229,142,236,87,79
t=50:   147,149,9,236,229,142,236,86,78
t=100:  147,149,9,236,223,136,235,82,74
t=1000: 147,149,9,236,169,150,226,57,97
```
All 72 individual blend evaluations are away from half-integer rounding ties in the explicit calculation. For each threshold its own inverse is unique; plugging the corresponding image into that fixed mode produces the displayed residual exactly. Hence the union of the eight **unmarked candidate maps** has an ambiguity fiber of the maximum possible size eight. Its worst-case exact side choice is three bits, attained by transmitting the threshold index. This is not proof that each of these eight images selects its displayed threshold in the source's compressed-size minimization; the selected submap could have smaller fibers. It is the exact decoder contract for retaining arbitrary members of the advertised threshold bank. Local causal decisions then require no additional per-pixel labels.

Replay:
```python
from fractions import Fraction as F
P=[19,2,116,89,249,53,16,123,248]
def read(t):
 A=[]
 for i,z in enumerate(P):
  r,c=divmod(i,3)
  a=A[i-1] if c else 0
  b=A[i-3] if r else 0
  d=A[i-4] if r and c else 0
  g=abs(a-d)+abs(b-d) if r and c else 0
  m=max(min(a,b),min(max(a,b),a+b-d))
  S=W=0
  for dr,dc in [(-1,-1),(-1,0),(-1,1),(0,-1),(-2,0),(0,-2)]:
   y,x=r+dr,c+dc
   if 0<=y<3 and 0<=x<3:
    k=4//(abs(dr)+abs(dc))**2
    S+=k*A[3*y+x];W+=k
  if not W:S,W=128,1
  p=F(m) if g>=t else F(g*m*W+(t-g)*S,t*W)
  assert p.denominator!=2
  A.append((round(p)+z)%256)
 return tuple(A)
assert len({read(t) for t in (5,10,15,20,30,50,100,1000)})==8
```
The source comments also say pure MED corresponds to t=0, but its literal branch for threshold<=0 sets alpha=0.5, not 1; the eight tested positive thresholds avoid that comment discrepancy. Use an explicit pure-mode tag if needed.

## Exact worst-case probe budget for the other S13 classifier

The accompanying "probe" proposal says that sparse probes classify 8x8 blocks, while the actual code computes variance and edge statistics on the entire block. For its exact variance<2 flat/nonflat rule, no deterministic adaptive subset of physical coordinate reads can universally certify the class using fewer than all 64 reads in the worst case. On the all-zero input, any unqueried coordinate can instead be 255, leaving every observed read unchanged. The altered block's population variance is 255²*63/64² >2, while the zero block has variance zero. Both are legal byte blocks. Thus even this binary classification has exact worst-case budget 64, and full reading attains it. The proof applies generally to n-pixel blocks and threshold beta>0 when a single extreme change has variance (q-1)^2(n-1)/n²>=beta. It is a restriction on physical coordinate probes, not on arbitrary global variance measurements or approximate randomized tests.

Further, every binary 8x8 block is flat under variance<2, but the rounded mean alone has a fiber of size (2^64+binom(64,32))/2 at mean zero (ties-even). All weights 0..31 plus exactly weight32 round to zero. The source implementation correctly stores flat residuals in addition to the mean; only the introductory claim that a mean alone is enough would lose this information. The smooth branch, however, fits LPC on the source block without carrying the fitted coefficients, requiring a separate matching decoder contract as in earlier notes.

## Archive links

- [S2 four-far fiber actions and exact metric canaries](https://github.com/eliottcassidy2000/math/commit/de81e989cea2bfe4ea9deebdff1824ed7350736c): an address map and its actual fibers must be specified before assigning a global cost.
- [S70 PRIMEGAME selector automaton](https://github.com/eliottcassidy2000/math/commit/b27cfc5deef1db76652d0a419a64097b54c743ac): a local rule can be deterministic under a named selector, without identifying it from its output. The prior archive rejected an unsupported metagraph identification.
- [S24 Stein-module scope distinction](https://github.com/eliottcassidy2000/math/commit/3ceb4dd7a973846c5575613cdac216848c823461): fixed chart assertions must not silently become universal over an unmarked family. Here each fixed threshold is invertible, but the union is not.
- [Weighted joint color fibers](https://github.com/eliottcassidy2000/each-problem/commit/4e9d0b2912ca6d8342da1e478804e4b46222f092) are a prior exact information-budget model; the current example realizes an eight-way mode ambiguity on a literal common residual.
- [Adaptive pivot charging concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md): price actual probing and the scope of the read rather than cells claimed as known.

This is an exact lossless candidate-bank contract and a worst-case physical probe theorem. It neither predicts the winner of a general-purpose compressor nor resolves the underlying staircase heuristic or any open arithmetic problem.
