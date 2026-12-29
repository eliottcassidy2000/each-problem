# S7: the symmetric checkerboard context still has a one-sided boundary defect

Source [kind-pasteur S7](https://github.com/eliottcassidy2000/math/commit/d54c9768a196760d81e849bf96835461fb5f32b7) splits pixels by parity; the second phase predicts odd sites using already-decoded even neighbors. Its actual phase-2 MED strategy B uses *different* out-of-bounds conventions in encoder and decoder. This note analyzes the forced tagged MED candidate, not the probability that its compressed stream wins the source's adaptive selection.

Write q=256, M=q/2, MED(a,b,c)=clamp(a+b-c,min(a,b),max(a,b)). The source encodes N,W using M if absent, then S=N if absent, E=W if absent. It decodes **all four absent neighbors as M**. Thus both agree in the interior and on the top/left sides when S,E exist; discrepancies are confined to odd sites on the bottom/right sides. Each discrepancy changes the decoded target by exactly the difference of the two predictors modulo q; it is independent of the actual odd pixel. There is no error propagation among odd pixels.

Example: a 2x2 plane with even diagonal pixels both 0 and odd pixels both 128. At each odd corner the source encoder predicts 128 (MED(0,128,0)), and decoder predicts 64 (MED(0,128,64)). Both residuals are zero, both decoded odd pixels are 64. This produces a literal forced-mode failure; the full compressor may choose a different mode on this example. Repairing S and E in the MED decoder to match the encoder's N and W defaults makes the predictor maps identical at all sites. Induction in phase 1, followed by the known-even phase 2, then proves lossless inverse for the supported three tagged modes.

## Exact boundary counts for the byte alphabet

Assume h,w>=2 and uniform independent even values, with the MED candidate forced. The named failure predicates reduce to three finite banks (exchange N and W for right/bottom counterparts):
- Noncorner bottom/right odd site, three known values n,w,e: compare MED(n,w,floor((n+e)/2)) against MED(n,w,floor((M+e)/2)).
- Top-right or bottom-left odd corner, two known values n,e: compare MED(n,M,floor((n+e)/2)) against MED(n,M,floor((M+e)/2)).
- Bottom-right odd corner, two known values n,w: compare MED(n,w,floor((n+w)/2)) against MED(n,w,M).

By direct exact enumeration, the failing counts for these three banks are respectively 10,014,330 of 16,777,216; 40,578 of 65,536; and 64,520 of 65,536. In particular the last corner alone fails with probability 0.9844970703125 when it is odd. This is an unconditional probability under the *forced-mode* uniform-even experiment, not the selected-mode distribution.

The bottom-right count has a closed all-alphabet proof for even q>=4. Equal n=w always agree (q ordered pairs). For distinct n<w, the encoded prediction is ceil((n+w)/2). If w=n+1, equality iff n>=M, giving q-2 ordered pairs. If w-n>=2, the encoded prediction is strictly interior to [n,w], so equality iff floor((n+w)/2)=M, i.e. n+w=q or q+1. These give respectively q-2 and q-4 ordered pairs. Thus exactly 4q-8 pairs agree, and q^2-4q+8 disagree. This is an exact sharp corner law for arbitrary even q.

The mean number of corrupted odd sites in any rectangular board under the forced-mode independent-even model is e p_edge+c p_corner+d p_far, where e is the number of odd noncorner sites on its bottom or right sides; c=1[w even]+1[h even] counts its top-right/bottom-left odd corners; d=1[h+w odd] counts its bottom-right odd corner. This follows by linearity of expectation and does not imply the boundary failures are independent.

## Continuous limiting probabilities

For larger even q with M=q/2 these predicates converge in probability to their continuous versions with independent uniform [0,1] variables and m=1/2. Only a finite union of comparison hyperplanes can be affected by the rounding discontinuity, of grid mass O(1/q). Off these hyperplanes MED predictions agree iff both third inputs lie below the smaller predictor endpoint, or both above the larger endpoint (unless third inputs coincide). The exact limits are unexpectedly different on the three physical boundary types.

For a noncorner edge use symmetry n->1-n, w->1-w, e->1-e and restrict n>=1/2. Set x=(n+e)/2>=y=(1/2+e)/2. Equality iff n,w>=x or n,w<=y. Integrating out w and e yields, for each n>=1/2, first contribution n-3n^2/4 (e<=n); second contribution 9/16-n^2 for n<=3/4 and zero otherwise (e>=2n-1/2). Thus agreement is
```
2*( integral_{1/2}^1 (n-3n^2/4)dn
   + integral_{1/2}^{3/4}(9/16-n^2)dn ) = 19/48.
```
The failure limit is 29/48.

At a top-right or bottom-left corner the endpoints are n and 1/2. For n>=1/2 equality occurs if x<=1/2 or y>=n, equivalent to e<=1-n or e>=2n-1/2. Their total allowed lengths are 1-n and max(0,3/2-2n). Double the integral for n>=1/2: agreement is 3/8, failure 5/8. At the bottom-right corner the exact finite law already gives failure tending to 1. These limits are caused entirely by inconsistent missing-neighbor substitution, not by the underlying symmetric checkerboard construction.

## Replay

```python
def med(a,b,c): return min(max(a,b),max(min(a,b),a+b-c))
q=256; m=q//2; edge=corner=far=0
for n in range(q):
 for w in range(q):
  far+=med(n,w,(n+w)//2)!=med(n,w,m)
  corner+=med(n,m,(n+w)//2)!=med(n,m,(m+w)//2)
  for e in range(q):
   edge+=med(n,w,(n+e)//2)!=med(n,w,(m+e)//2)
assert (edge,corner,far)==(10014330,40578,64520)
```

Archive lenses:
- [S241b two essential cycles](https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b): named boundary survivors are stronger than a global cycle count; here the two adjacent missing probes select the fatal corner.
- [S104 divisor protection](https://github.com/eliottcassidy2000/math/commit/312e59fcc2c4d28226a6d89deb09506e44e1567b): split the automatically protected case from the genuine exceptional boundary. Here most pixels are automatically protected under identical default rules.
- [S53 Fricke shallow-multiple orbit cancellation](https://github.com/eliottcassidy2000/math/commit/0c9d14cfeca34cc479479718744ad0c4412cb808): the archive distinguishes individual shallow contacts from aggregate cancellation. Here the exact three class counts prevent average boundary evidence from hiding the corner with two absent probes.
- [Lagrange's harmonic incidence current](https://github.com/eliottcassidy2000/each-problem/commit/663b79e9a992c28928a4b0a3d0c28c425854ab43): projection onto a surviving component differs from an aggregate triangle read. We similarly keep individual physical boundary contacts before averaging.
- [Across-fold seam card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): a correct global register must specify the seam, not just the bulk local rule.

This is a precise candidate-mode encoder/decoder discrepancy and local repair. It neither proves the adaptive mode selector chooses a corrupt candidate on a particular image nor asserts any open conjecture is solved.
