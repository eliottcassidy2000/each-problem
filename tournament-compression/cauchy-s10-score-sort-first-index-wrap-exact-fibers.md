# S10: stable score sorting at the first wrapped index loses a positive fraction of a bit

Source [kind-pasteur S10](https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008) takes MED residuals, zigzags to 256 symbols, stably sorts each row by zigzag symbol, then stores the sorted symbols and a permutation byte stream `p & 0xFF`. The source calls the permutation "delta-coded", but literally stores the masked index. We analyze the complete retained two-stream register, before the lossless compression of those streams. Exactly the same issue applies to its column sort that unconditionally casts column indices to uint8.

The MED residual map for a fixed image size with its causal raster order is a bijection on byte arrays, because each processed pixel's previous neighbors are known and addition modulo 256 inverts subtraction. The source zigzag is also bijective: residuals 0,...,128 map to 0 and the odd integers 1,...,255; residuals 129,...,255 (signed -127,...,-1) map to even integers 254,...,2. Thus every formal zigzag residual row corresponds to an actual unique image given previous rows. No special natural-image distribution is required for the following counterexamples.

## First over-width row: complete fiber law

Generalize the symbol alphabet and the index-mask modulus to q>=2. For width at most q the masked index chart is injective. At width q+1, exactly positions 0 and q share one masked index. Every other position is explicitly named. Stable sorting emits the sorted symbols, paired with the index residue modulo q. For each output the only possible ambiguity is to swap the symbols at positions 0 and q.

**Exact criterion:** a double fiber exists iff these two endpoint symbols are different and neither occurs at any middle position. Proof: if the two endpoint symbols are identical, swapping changes nothing. If they differ and one equals a middle symbol, the equal-symbol sorted run contains some unique middle index. The residue-zero endpoint stands before all middle indices when it is position 0, and after them when it is position q. Swapping changes that literal stable tie order. Conversely if both endpoint symbols are absent from the middle, each occupies a singleton sorted-symbol group, and swapping them leaves both the sorted symbol list and the masked index list unchanged. No other ambiguity is possible.

Consequently the exact number of double fibers is
```
binom(q,2)*(q-2)^(q-1).
```
All other nonempty output fibers are singletons. For independent uniform q-ary symbols the conditional information loss of the retained register is exactly
```
(1-1/q)*(1-2/q)^(q-1) bits.
```
Indeed the second choice of endpoint must differ, and each of q-1 middle values independently avoids both; conditional loss is one bit on those double fibers and zero otherwise. Its limit as q grows is e^(-2), a genuine nonvanishing entropy defect at the *first* wrapped index, not a generic compression ratio. For q=256 the raw-loss probability/entropy is about 0.135, even for a width of only 257.

This is a precise threshold: before that width no collision, at q+1 the first collision iff the conditions hold. q=2 is an exceptional zero-double case at q+1 because the middle alphabet contains no unused symbol; the byte case q=256 has abundant examples.

## Width 512: at least 127 simultaneous invisible choices

Take width 512 and q=256. Pick 127 distinct index residues r in 0..255. At each paired position r,r+256 put two distinct zigzag symbols assigned uniquely to that named pair, using codes 0..253. Put symbol 254 everywhere else. For each pair independently choose either endpoint assignment of its two unique symbols. The sorted values never change, each assigned symbol has a singleton sort group whose emitted index is the same r under both assignments, and all background symbol positions stay fixed. Therefore all 2^127 distinct actual residual rows (and hence actual images with the same previous context) give identical complete retained streams. Stable sorting has not saved this problem. A worst-case fixed-length zero-error augmentation for this fiber needs at least 127 bits, not one global tie bit.

A direct lossless repair is to transmit the high part of each actual index (or use exact-width indices), together with dimensions and stream boundaries/backend names. At the first over-width its single ambiguous endpoint swap needs one bit only when the decoder detects that double fiber, and zero otherwise. Larger-width code design can exploit known equal-symbol groups; we give a lower bound for one displayed fiber, not its universal optimal alphabet or compression rate.

## Replay

Exhausted all 296,674 inputs across q=2,3,4,5,6 at width q+1, computing the exact sorted symbols and the stably sorted index residues. Double-fiber counts were 0,3,48,810,15360; no larger fibers. Replay:
```python
from itertools import product
from collections import Counter
from math import comb
for q in range(2,7):
 H=Counter()
 for x in product(range(q),repeat=q+1):
  p=sorted(range(len(x)),key=lambda i:x[i])
  H[(tuple(x[i] for i in p),tuple(i%q for i in p))]+=1
 assert max(H.values())<=2
 assert sum(v==2 for v in H.values())==comb(q,2)*(q-2)**(q-1)
```

Other S10 scope: its multiscale estimate sends full-resolution residuals in addition to two coarser rounded averages, so the coarse maps' noninjectivity alone does not show loss of the full three-scale representation. Their sizes must be compatible (the literal repeat-and-slice operations do not cover arbitrary nonmultiples of four). Its adaptive Wiener state is computed causally from already decoded past samples and can be reconstructed in principle with matched arithmetic, initialization and update schedule. By contrast the global context-switch threshold and global covariance weights are computed from the source image and would need their own decoder contract. No benchmark selection probability is inferred.

Archive lenses:
- [S329 square-triangular count and quadruple blockers](https://github.com/eliottcassidy2000/math/commit/e096a4aa1a7c340e454d0d020035816eea5ca4e2): the exact binomial count here comes from a literal unordered pair of endpoint symbols, not an approximate collision rate.
- [S128c40 punctured congruence window](https://github.com/eliottcassidy2000/math/commit/3685489acb1a1d819006acc557618535d5c5bee5): a residue read is insufficient unless its physical lift is constrained. Here the stable tie reveals that lift only when one endpoint symbol reappears in the interior.
- [S20d occupancy susceptibility](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c): a local constraint changes the allowed population. Here two excluded symbols throughout the middle produce a real e^-2 limit.
- [The S8 primitive dyadic signed-arc bijection](https://github.com/eliottcassidy2000/each-problem/commit/2f7f6273fe04f9045de202f81845f49d89b833d3) is a useful comparison: there parity distinguishes edge reversal, whereas here the truncated index loses the high-bit swap unless a literal tie contact detects it.
- [Hidden mixed direction concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): the high physical coordinate is a missing jointly read direction, not simply a smaller alphabet.

This is an exact candidate-level collision theorem and finite entropy calculation. It is not a claim that the reported 128-wide benchmark was affected by index wrapping, or a resolution of Chan–Pak, Gilbreath, or Collatz.
