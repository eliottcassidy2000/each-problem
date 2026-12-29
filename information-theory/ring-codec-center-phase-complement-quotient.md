# Center-bit phase repairs the ring codec and exactly quotients complement

Chronological transfer 1355: [S331](https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1). This source's predictor is causal (all known sites are in smaller Chebyshev rings). Unlike the preceding adaptive-block scheme, it is invertible. Its checkerboard example costs 549.1 ideal score/rank bits, and the concluding random-data compression extrapolation contradicts its own random benchmark (1047.6 versus 1024 raw bits).

## Exact phase law

Let N>=3, center (c,c) with c=floor(N/2), rings defined by Chebyshev distance k, R=floor(N/2). Let z be the center bit. The binary checkerboard is x(r,s)=(r+s+z) mod 2. Under the archived fixed tie-to-zero majority prediction, ring 0 has residual z, ring 1 has 4 wrong predictions, and on every subsequent full ring the count is 8(1-z). If N=2R, the clipped final ring k=R>=2 instead has 4(1-z). For N=2 only ring 1 is clipped and its count is 2. Thus the two global complements have drastically different residual weights even though their geometry is identical.

Proof: exactly one layer back can be a known king neighbor. For a new square-ring corner there is one inward diagonal parent, which has the same checkerboard phase. For a side site adjacent to a corner there are two parents, opposite colors, and a tie; the actual new bit equals 1-z. Every other site along the side sees three inward parents, two diagonal and one orthogonal, and majority returns the correct phase. Four corners give eight adjacent side sites when k>=2. Clipping the even outermost ring removes the bottom and right entire sides, so four tie sites remain; their parent sets are unaltered because the previous ring is complete. At k=1 the only known cell is the center, which is wrong at its four axial neighbors (two for N=2).

## No-extra-bit repair

Decode the center first; at every later tie, predict 1-z instead of constant zero. This eliminates every error beyond ring 1 for both checkerboard phases, without another mode tag, and retains the entire lossless causal decoding induction. There is a stronger universal statement: under global complement of ANY binary image, the new predictor on each noncentral site complements (both strict majorities and ties), so the XOR residual stays exactly the same. The center residual toggles. Therefore the map from image complement pairs to the noncentral N²-1-bit residual vector is a literal bijection. It is not a claim that all complemented images have shorter encodings than before. For the checkerboard alone, the two phases now have identical length.

For comparison with the archived ideal score/rank measure, use log2(n_k+1)+log2 binom(n_k,w_k) per ring. At N=32 the archived z=0 checkerboard has 549.1407326 bits; the repaired predictor gives 98.9610494 bits for BOTH phases (same row/ring framing, no extra header). These are ideal lengths, not claims an actual binary code uses fractional bits; using integer ceilings gives an implementable bound. The total for uniformly random images cannot be below N² on average for any prefix code, because the residual transform including the center is bijective.

Replay (all sizes 2..80 and both center phases, both predictions):

```python
from math import comb,log2
def weights(N,z,tie):
    c=N//2
    k_of=lambda a,b:max(abs(a-c),abs(b-c))
    w=[0]*(c+1); n=w.copy()
    for a in range(N):
        for b in range(N):
            k=k_of(a,b); actual=(a+b+z)%2
            s=[(u+v+z)%2 for u in range(max(0,a-1),min(N,a+2))
               for v in range(max(0,b-1),min(N,b+2)) if k_of(u,v)<k]
            pred=0 if not s else tie if 2*sum(s)==len(s) else int(2*sum(s)>len(s))
            w[k]+=actual^pred; n[k]+=1
    return w,n
for N in range(2,81):
    for z in (0,1):
        for tie in (0,1-z):
            w,n=weights(N,z,tie)
            e=[z,2 if N==2 else 4]+[0]*(N//2-1)
            if tie!=1-z:
                for k in range(2,N//2+1):
                    e[k]=4 if N%2==0 and k==N//2 else 8
            assert w==e
for tie in (0,1):
    w,n=weights(32,0,tie)
    print(sum(log2(s+1)+log2(comb(s,t)) for s,t in zip(n,w)))
```

## Transfers

[Residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) separates causal precision from count and phase. [Klein S22 multi-axis graders](https://github.com/eliottcassidy2000/math/commit/4037304e1682f53eb70b439714dfe3322b074eca): equal geometric concentration need not imply equal codec weight with the old tie; [KPS S43 defect-agnostic blockers](https://github.com/eliottcassidy2000/math/commit/fc99fdfc8042869de006d8128f5fac8f04c15a03): corner-adjacent tie sites are the exact obstruction class rather than a global density; [mac-mini S7 certificate DAG](https://github.com/eliottcassidy2000/math/commit/eca2912a0c7f8e8f16d3977bf908762e3eacee72): one fixed center-bit dependency makes the repair a transparent decoder induction. The peer [Nemenyi metagraph edge census and converse parity](https://github.com/eliottcassidy2000/proven-conjectures/commit/9a3ef23515a9e841e9a0bcf9b772564c81de23f2) is related through naming an involution: the ring residual now realizes an exact complement quotient with a single phase register, while unlabelled tournament reversal can have fixed classes. No equivalence of those orbit counts is asserted. Neither random-data compression nor an open-conjecture proof follows.
