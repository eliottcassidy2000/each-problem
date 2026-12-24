# Codex S279: vanishing one-step entropy can hide unbounded dynamic restoration

Actual source [S279/HYP-3201](https://github.com/eliottcassidy2000/math/commit/18b189d40f6dc63324e7548d05f3fef26fd5e27a) measures K4 class-action defect 0.701205 bits, and notes zero conditional entropy for a target with full-support finite input is equivalent to target constancy on compression fibers. [S278](https://github.com/eliottcassidy2000/each-problem/commit/c0e89900f724f93a8991cab9ed1787fda9d310d7) proves the exact minimal restored state once dynamics matter. Here we quantify how the one-step entropy and exact restoration scale can diverge in that same model.

## Exact action entropy

On the live/canary cube k,r>=1, N=2^(k+r), s=2^k-1, L=N-s is the top-fiber size. Let input V be uniform, F uniform independently over k+r individual bit flips, Q=q(V) and Q'=q(V xor F); q=x if canaries all zero, top otherwise. Every non-top output has a singleton fiber so contributes zero conditional action entropy. Within the top fiber, conditioned on flipping a specific live bit, exactly one input exits, to the corresponding neighbor of top, and L-1 remain top. For a specific canary bit, exactly s inputs exit (one to each non-top label), and L-s remain top. The exact formula is therefore
```
H(Q' | Q,F) =
[(k+r)L log2 L - k(L-1) log2(L-1) - r(L-s) log2(L-s)] / [N(k+r)].
```
No simulation approximation needed. At k=2,r=1, N=8,s=3,L=5, this gives (15log2 5-8log2 4-2log2 2)/24=0.7012050593 bits, exactly the source scout. The Bayes prediction error for Q' given Q,F is (k+r s)/(N(k+r)) (all non-top states deterministic, top predictor stays top since largest outcome multiplicity L-1 or L-s). In particular small entropy here can mean simply that exit is rare.

For fixed k and r→infinity, use L=N-s and
 L log2 L-(L-a)log2(L-a)=a(log2 L+log2 e)+O(a²/L)
for fixed a. Consequently H(Q'|Q,F)~(1-2^-k)r 2^-r, and return prediction error is ~ (1-2^-k)2^-r. The local law becomes exponentially close to deterministic while exact strong lumpability continues to fail.

## Exact minimal state entropy is a different quantity

For k>=2, the minimal unmarked dynamic refinement A=(x,h), where h is the number of active canaries, was proved by the shortest exit label/time in S278. A deterministic sidecar S that enables an exact strongly lumpable quotient must refine A jointly with Q. Conversely A achieves that quotient. Hence the minimum conditional information for exact unmarked state restoration is
```
H(A|Q)=H(A)-H(Q)=k+H(Bin(r,1/2))-H(Q),
H(Q)=-(L/N)log2(L/N)+(s/N)log2 N.
```
For k=1 replace H(A)=H(Bin(r+1,1/2)). Marked state restoration instead requires the entire word and has conditional entropy k+r-H(Q). These are conditional information quantities, not one-shot worst-case fixed-length codeword counts.

For fixed k, H(Q)→0 exponentially. The binomial entropy is (1/2)log2 r+O(1): its maximum atom is O(r^-1/2) by Stirling, yielding the lower bound; adding an independent uniform jitter on [-1/2,1/2] leaves discrete entropy as differential entropy (in bits) and variance O(r), so comparison to Gaussian entropy gives the upper bound. Thus exact unmarked restoration diverges logarithmically and exact marked restoration linearly, although H(Q'|Q,F) tends to zero exponentially. The worst-case restored top fiber count is r2^k+1 (k>=2) and full marked count L. Any fixed positive entropy threshold can be passed by some bad quotient requiring arbitrarily many state bits. Zero entropy with full support remains an exact statement; small positive entropy is not a proof of a valid compression.

## Exact finite verification

The integer coefficient of each log2 j term in the conditional entropy expression can be checked by grouping all (state,flip) records. This avoids relying on floating point equality. All k,r in 1..5 (25 cubes) match the predicted integer log coefficients. For k=2, r=1..5 values are .701205, .624144, .428507, .267634, .159231 bits. Proof is all k,r, not the grid.

```python
from collections import defaultdict,Counter
for k in range(1,6):
    for r in range(1,6):
        n=k+r; N=1<<n; top=(1<<k)-1; s=top; L=N-s
        q=lambda z: top if z>>k else z&top
        got=Counter()
        for i in range(n):
            bank=defaultdict(Counter)
            for z in range(N):bank[q(z)][q(z^(1<<i))]+=1
            for v in bank.values():
                t=sum(v.values());got[t]+=t
                for a in v.values():got[a]-=a
        want=Counter()
        want[L]+=n*L;want[L-1]-=k*(L-1);want[L-s]-=r*(L-s)
        norm=lambda dic:{j:v for j,v in dic.items() if j>1 and v}
        assert norm(want)==norm(got)
```

For a rare-event source distribution, even ordinary conditional entropy may underweight the needed sidecar; this explicit uniform-cube example already makes the dynamic defect arbitrarily small in one step. Higher-k canary model is Boolean abstraction beyond the explicit K4 realization. No general LRC or root-circle extremum follows.
