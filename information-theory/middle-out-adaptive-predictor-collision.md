# Middle-out adaptive residuals need a common causal order

Chronological transfer 1354, [Opus S330](https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9). The source combines three independently causal predictors (row, diagonal, middle-out BFS) by selecting the minimum Hamming residual in each block, and asserts lossless composition. It only tests the standalone middle-out decoder. The adaptive composition is not injective in general, even when its selected mode bank is transmitted and ties follow the archived ordering.

## Literal collision

Use a 4x4 binary image and 2x2 blocks, with the exact source predictors, BFS starts at (2,2), neighbor enumeration (-1,-1),(-1,0),..., (1,1) skipping (0,0). Number bits row-major from least significant. Images 75 and 133 select identical mode vector (middle-out, diagonal, row, row) and identical block-order residual string 1000110000000000. The two bit arrays differ in the first two rows. The Hamming-minimum rule (first minimum, with row, diagonal, middle-out priority) is included in the replay below. This refutes the general algorithm; no claim that the specific archived 8x8 block parameter also has this exact witness.

Even for the fixed mode map on a large square, a more direct obstruction is visible: choose middle-out only on the top-left block, excluding the center, and row on every other block. The all-zero and all-one images both give zero residuals under this *fixed* map, because each selected predictor has at least one already visited/preceding neighbor on its own private clock. This second example does not assert both images select that map under the deterministic minimum rule.

## Repair and exact bit budget

Fix a single public ordering of the N² pixels. Each candidate predictor must use only previously visited pixels under *that* order, including when a block uses a different mode. Encode an explicit mode selection per block, then compute the XOR residual against the selected predictor on this common schedule. For every fixed mode assignment the residual transform is a triangular bijection; the decoder reads the same mode and order, and reconstructs by induction. The adaptive encoder can choose the mode in each block by comparing residuals computed on the original image, because the decoder receives the marks and reconstructs exactly. No cycle or decoding search remains. Alternatively reset all predictors independently inside each block, at the cost of forfeiting outside prediction.

There is an elementary finite entropy price that the old weight metric misses. For a block of B binary pixels and weight k, transmitting k via ceil(log2(B+1)) bits plus a rank among binom(B,k) patterns costs at most ceil(log2(B+1))+ceil(log2 binom(B,k)) bits (unit case costs 0 rank bits). Choose among modes using *real code lengths*, not raw Hamming weight, and include a prefix-free mode bank of ceil(log2 M) bits per selected block for M candidates. A raw fallback flag gives worst-case B+1 bits per independent block. For example 64 pixels with residual weight 32 has roughly 61 bits of conditional pattern rank, not 32, even before weight and mode overhead. For a uniform fixed-mode source all residuals are uniform since the map is a bijection: residual entropy is exactly B bits. Neither prediction nor the subsequent score-conditioning transform can themselves reduce Shannon entropy of a losslessly encoded uniform source. The gain depends on source distribution and accounting for every mark, not multiplying separate empirical compression ratios.

## Exact replay

```python
from collections import deque
N=4; B=2
ds=[(r,c) for r in (-1,0,1) for c in (-1,0,1) if r or c]
start=(N//2,N//2); seen={start}; q=deque([start]); order=[start]
while q:
    r,c=q.popleft()
    for dr,dc in ds:
        p=(r+dr,c+dc)
        if 0<=p[0]<N and 0<=p[1]<N and p not in seen:
            seen.add(p);q.append(p);order.append(p)
def encode(x):
    def b(p): return (x>>(N*p[0]+p[1]))&1
    def res(i,k):
        r,c=i; z=b(i)
        if k==0:
            return z ^ (b((r,c-1)) if c else b((r-1,c)) if r else 0)
        if k==1:
            return z ^ (b((r-1,c-1)) if r and c else b((r-1,c)) if r else b((r,c-1)) if c else 0)
        old=[p for p in order[:order.index(i)] if abs(p[0]-r)<=1 and abs(p[1]-c)<=1]
        return z ^ int(2*sum(map(b,old))>len(old))
    tag=[]; out=[]
    for r in range(0,N,B):
        for c in range(0,N,B):
            cells=[(r+a,c+b) for a in range(B) for b in range(B)]
            streams=[[res(p,k) for p in cells] for k in range(3)]
            k=min(range(3),key=lambda k:sum(streams[k]))
            tag.append(k);out+=streams[k]
    return tuple(tag),''.join(map(str,out))
assert encode(75)==encode(133)==((2,1,0,0),'1000110000000000')
```

## Cross-topic links

[Guarded computation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md): the causal cone must retain actual parent marks. Three older draws: [S554 even-fold coupling](https://github.com/eliottcassidy2000/math/commit/d4e9f2092c11866e54ca0394427d89abe004258e) shows that solving two local charts does not select a joint time; [Klein S54 pointwise witness](https://github.com/eliottcassidy2000/math/commit/5a0cb59c611a0d56ea340b4b5845bdb18961c69c) illustrates why a metric/weight is not a physical certificate; [mac-mini S120](https://github.com/eliottcassidy2000/math/commit/8d85443f18d3a629b9bfd2019e4ccf1a4fb772c5) distinguishes a common congruence in two coordinates from independent mechanisms. [Ramanujan's two-block run compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798579682973479) has the same common-order requirement: gap options can be independent conditional on the shared ordering, not after discarding it. Triangle tomography preserves static readouts, whereas a causal register makes a forward map invertible. This is an information-theoretic correction, not an empirical compression-performance claim or proof of Gilbreath/Chan–Pak.
