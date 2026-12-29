# S337: a literal two-to-one loss in the archived temporal blend

Source [S337 continuous predictor](https://github.com/eliottcassidy2000/math/commit/b9f804adce181c092a67fe59cefcb3b30dad5fce). The still-image threshold predictor and fixed-alpha weighted predictor really are causal. However the video blend uses the current frame's **spatial residual**, not its predicted value, as one operand. This changes its invertibility at a single pixel.

## Exact local fiber theorem
Let q be an even alphabet size, values x,P,T in {0,...,q-1}; P is the spatial predictor from already decoded context, T the known previous-frame pixel. In the archived construction the spatial residual is R=(x-P) mod q. The temporal blend uses floor((T+R)/2), then emits
Y=(x-floor((T+R)/2)) mod q.
No clamp changes this average. Substituting x=P+R mod q gives
Y = P+ceil((R-T)/2) mod q.
For fixed P,T the map is a monotone integer compression of R before a harmless cyclic translation. If T is odd, exactly q/2 output values occur, and each has exactly two inputs. If T is even, q/2+1 outputs occur: two endpoint singleton fibers and q/2-1 double fibers. This holds for every P, including border default 128. The contiguous output range has length <=q so no new wrap collisions occur. Proof is simply pairing consecutive R in the ceiling formula. At q=256,T=1,P=128, x=128 and x=129 give R=0,1 and both Y=128. This is a literal one-pixel collision, not a failure of a floating-point comparison or an entropy estimate.

The sharp extra local branch price is one bit on every double fiber, zero on singleton fibers. Adjoining the parity of R resolves every pair (consecutive inputs have opposite parity). Under a uniform x, the conditional entropy H(X|Y,P,T) is exactly 1 bit when T odd, and (q-2)/q bits when T even. Thus apparent savings in this noncausal residual cannot be accepted as lossless video compression without counting the branch mark, even though the still-image predictor's independent roundtrips pass. A global uniqueness claim is already refuted by the last pixel with all preceding context fixed.

## Repair
Use P itself rather than R in the average. Then Y'=(x-floor((T+P)/2)) mod q is a translation with an explicit inverse given known context. Raster/frame induction closes without branch bits. A deterministic fixed-point/tie convention is essential for reproducibility across implementations. If the seven tested alpha values are chosen using the whole source image, the decoder cannot infer which choice was made merely from a causal predictor; supply a mode index or derive the choice from already decoded samples only. The ordinary least-squares formula in the prose is not the actual implemented threshold predictor, and Paeth's nearest-neighbor selection is not generally identical to the gradient linear form.

## Replay
Exhaustively checked all P,T,x for every q in {2,4,8,16,32,64,128,256}, 19173960 triples; the exact fiber sizes and modular ceiling identity hold in each case. Replay:
```python
for q in (2,4,8,16,32,64,128,256):
    for T in range(q):
        for P in range(q):
            freq=[0]*q
            for x in range(q):
                r=(x-P)%q
                y=(x-(T+r)//2)%q
                assert y==(P+(r-T+1)//2)%q
                freq[y]+=1
            h=[v for v in freq if v]
            if T%2: assert h==[2]*(q//2)
            else: assert sorted(h)==[1,1]+[2]*(q//2-1)
```
The exact loss is nearly one bit, not a claim about zlib or video compression ratios.

## Archive bridges
- [S28 exact slot pairings](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861): identical observations can mask physically distinct classes. Here the pair has a literal consecutive-residual mark retained by one parity bit.
- [S4 two staircases](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255): preserving an already known boundary permits an exact inverse on the inner chart; here the causal boundary fixes the translation.
- [S57 folded weight covariance](https://github.com/eliottcassidy2000/math/commit/8afcbde8ede7a4e298c57a92807598584c8b2082): the actual transformed quantity must be retained, not replaced by a similarly named scalar. The spatial residual and spatial prediction play opposite roles in this bug.
- Shannon's shared-order run compiler is the same causality distinction from a different setting: a local selection may be harmless only once the joint order is fixed. The present failure is stronger than differing causal orders: the transformed current pixel enters its own supposed predictor.
