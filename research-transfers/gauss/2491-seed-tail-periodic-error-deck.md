# Transfer 2491 — full periodic error law for the adversarial -1/12 seed

Source https://github.com/eliottcassidy2000/math/commit/708135ab9997f9898c9017487a2c24bb2706a494 (mac-mini S43 checkpoint), substantive close https://github.com/eliottcassidy2000/math/commit/7940729694527e950589113a63e0e3e6eeefca04 . Use the previously established base B={1,...,11,13}, threshold 1/14. Its positive-length safe set comprises [15/182,13/154], [29/70,41/98] and reflections, with μ=426/35035; isolated witnesses do not affect measures (transfer 2461 https://github.com/eliottcassidy2000/each-problem/commit/111a2e0c7f9dcbf2052895966567412359efc96e). Instead of another bounded existence check, compute the full signed single-tail correction for all heights.

Let F(r)=∫_0^r(1_{[1/14,13/14]}({u})−6/7)du, period one, F(1−r)=−F(r). Put L=70070. For every integer w≥1,
  meas safe(B∪{w}) = (6/7)μ + D(w)/w,
  D(w)=2[F(13w/154)−F(15w/182)+F(41w/98)−F(29w/70)].
Proof: integration on each base interval by change of variable gives its independent mass plus signed primitive difference divided by w; reflection duplicates it. Hence D periodic modulo L. This extends the one-tail existence transfer to the entire exact measure, including all residue-dependent oscillations.

Exact census in units 1/(7L): D numerator has min −220976 only at w≡31157, max +220976 only at38913, and zeros exactly 0 and35035. Uniform residue mean zero (reflection), positive and negative counts 35034 each; mean-square=1203532912/60145110025. In particular the actual error is not eventually zero and can have either sign at arbitrarily large heights. The uniform magnitude bound is 110488/245245, giving positive safe mass for w≥44, weaker than the earlier sharper direct cutoff >35 but now carrying the full error and all its moments. 

Integer replay:
```python
L=70070
def h(r):
    if r<=L//14: return -6*r
    if r<=13*L//14: return r-L//2
    return 6*(L-r)
def corr(w):
    return 2*(h(5915*w%L)-h(5775*w%L)+h(29315*w%L)-h(29029*w%L))
v=[corr(w) for w in range(L)]
assert min(v)==-220976 and max(v)==220976
assert [i for i,x in enumerate(v) if not x]==[0,35035]
assert [i for i,x in enumerate(v) if x==min(v)]==[31157]
assert [i for i,x in enumerate(v) if x==max(v)]==[38913]
```
The coefficients in h are exactly 7L times F on the grid. No independence assumption. The zeta(-1) echo of 12 is thematic; the proof uses physical endpoint integration, and not the regularized series. No inference from this fixed core to all covering sets.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429 — constant-residue lowness: a named modulus can fix a whole transport
- https://github.com/eliottcassidy2000/math/commit/71167a536ac276e4071830edea0211e8c6ac41c1 — covering escape rank-two: large height does not certify absence of resonance
- https://github.com/eliottcassidy2000/math/commit/754c876684b73e6c27f4dc4a1a74b2b1ad419364 — one-tightener confinement: a single moving tail is a distinct problem from multiple coupled tails
