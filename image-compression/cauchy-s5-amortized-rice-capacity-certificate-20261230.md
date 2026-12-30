# April 2 S5: an adaptive Rice buffer certificate, with actual backend error semantics
Transfer 1422. [Source tic_adaptive.c](https://github.com/eliottcassidy2000/math/blob/b221640308a724f8d4675a0c997b6019f7e485dc/04-computation/tic/tic_adaptive.c). The archive reports nineteen successful images. The "color decorrelation guarantees advantage over PNG" assertion is not a theorem. The substantive improvement below is an amortized bound much sharper than the previous coarse 55 bits/sample estimate. It shows that the actual 2N+4096 plane buffer is provably ample under the stated arithmetic model, even on adversarial byte tapes.

## Residual cost potential
Write a for the context average, r for |residual|, 0≤r≤128. In the exact real-arithmetic model a'=0.9a+0.1r and a starts at 4, so a≤128. Source parameter is k=round(log₂(a/0.693)), truncated to [0,12], with k=0 below a=0.5. In fact k≤8. Define
V(a)=28 log₂ max(a,1/8).
For every residual, its Rice bit cost ℓ satisfies the **pointwise amortized inequality**
ℓ≤14+V(a')−V(a).
Proof as finite exact certificate: for each k and integer r, use positive zigzag 2r as an upper bound for either sign; the code length is nondecreasing in that value. All a with parameter k are bounded by A_k=min(128,0.981·2^k), a rational conservative bound since 0.693√2<0.981. For fixed r the ratio max(.9a+.1r,1/8)/max(a,1/8) increases up to a=1/8 and is nonincreasing thereafter; thus its minimum on a parameter interval is at its right endpoint, or at a=0 for the k=0 interval. For k≥1 the lower endpoint exceeds 1/8. Therefore checking those rational endpoints suffices. The integer check below verifies all resulting inequalities using the slightly weaker update a'≥0.899999a+0.099999r and a≤128.001 as well. This leaves margin for ordinary finite precision, provided the computed parameter intervals and update obey those explicit bounds. No unconditional guarantee about arbitrary C library implementations of logarithm is asserted.

Telescoping over the residuals in each of the 64 contexts gives total ≤14R+64·28log₂(128/4)=14R+8960 bits, with R the number of ordinary or interruption samples. The lower clamp prevents taking log zero. The robust relaxed model above instead yields additive <8961 bits.

## Run cost potential
For run length L≤32767 and run index i, let i'=floor((i+L)/2), and J(i)=10 log₂(i+1). The run word has cost at most
14L + 2·1[L=0]+J(i)−J(i').
For L=0, if i=0 or1 the run word costs 1 or2; for i≥2 its cost is at most7, while (i+1)/(i'+1)≥3/2 and 10log₂(3/2)>5. For L≥1 and i'≤i the bound follows from ℓ≤48 and the exact small-length cases L≤3. For L≥2 and i'>i, use (i'+1)/(i+1)≤L+1. At L=2,…,5 the ordinary cost is ≤max(2L+1,7) and 14L−10log₂(L+1) exceeds it. At L≥6, 14L−10log₂(L+1)>48, by monotonicity and the check at6. For L=1, i'>i cannot occur. This completes the run inequality.

Summing run potentials telescopes from i=0, so total run-word cost is ≤14 times the number of pixels in runs plus 2 times the number of empty-run records. Every empty run has a mandatory interruption consuming one pixel. Therefore run pixels plus R equals N, and the whole plane has prepadding cost
≤14N+2N+8960 =16N+8960 bits.
The source capacity 2N+4096 bytes is more than sufficient under the exact model; 2N+1120 bytes suffice, or 2N+1121 in the relaxed model. This does not fix malformed input, allocation failures, dimension overflow, output-container cap checks, or earlier pre-cap run coding aliases.

## Reproducible exact endpoint checks
The following pure integer certificate uses a scale of 10^6 and the relaxed model. It was run exhaustively (1290 inequalities).
```python
D=10**6; lo=D//8
for k in range(9):
    top=min(128001000,981000*2**k)
    for r in range(129):
        q=(2*r)//2**k
        cost=48 if q>30 else q+1+k
        for a in ((0,top) if k==0 else (top,)):
            den=max(a,lo)*D
            num=max(899999*a+99999*r*D,lo*D)
            e=cost-14
            assert num**28*2**max(-e,0) >= den**28*2**max(e,0)
```

## Adaptive backend boundary
With valid independently encoded plane streams of lengths g_i,z_i, the selected container is exactly 21+Σ min(g_i,z_i) bytes (six flag bits fit the existing byte). This is at most either homogeneous container and can beat both; it does not imply dominance over PNG's different prediction/color layout. Crucially the source returns n when deflate allocation or compression fails, as if it had a valid n-byte stream. A smaller invalid reported length could win. Decode also ignores uncompress return code and actual output length. A correct interface returns a separate status, selects only successful encodings, requires exact decoded plane size, and propagates failure. The above capacity bound addresses one real failure class and does not replace those validity checks.

Three archive lenses: the [capacity collision](https://github.com/eliottcassidy2000/each-problem/commit/35e18d4e6a383a8e37436a605e3e084ef99afcfe) and [run-cap repair](https://github.com/eliottcassidy2000/each-problem/commit/3387f80800039310373cb1d4308a0de14fde9f52) establish why the actual cap needs proof; the [context-mixture regret](https://github.com/eliottcassidy2000/each-problem/commit/e7f4b3cfdf54a22c48da121c4b8f0fa8dfb5be20) is a different amortized entropy cost. The new result charges the physical EMA and run-index registers with two explicit telescoping potentials; it is neither a new compression benchmark nor a major conjecture proof.
