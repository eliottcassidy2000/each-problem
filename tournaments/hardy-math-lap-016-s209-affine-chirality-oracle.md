# S209: binary chirality receiver, affine two-port law and optimal noisy-query extension

Source [S209 cyclic port decoder](https://github.com/eliottcassidy2000/math/blob/19d55015853883875136259d0ae6cb7aa83a61d1/session209/cyclic-port-decoder/PROOF.md). The source proves that, for known dominance joins of C3/C5 blocks, one-port response hides all reversal bits and a localized two-port H mod4 query reads one bit. Here H counts directed Hamilton vertex words. The claims concern labelled cores, not distinct unlabelled metagraph vertices.

## Theorem 1: no nonlinear two-port XOR gate on triangle words

For an arbitrary dominance join of independently reversible directed triangles and fixed nonempty tournament blocks, every fixed two-port oracle response H mod4, normalized by subtracting its value at the zero reversal vector and dividing the even residue by two, is an affine (indeed linear after normalization) function of the triangle reversal bits.

Proof. Fix two triangle blocks A and B; hold all other orientations fixed. Consider the mixed difference between the four reversal choices. Split the Hamilton words according to the two port positions in order and the sequence of old block labels along the three intervening old runs (some runs may be empty). Each old run visits blocks monotonically because cross-block arcs are directed forwards.

If a particular triangle touches at most one port by an incident path edge, its bit has no effect on that skeleton count: a color-preserving reflection of the triangle reverses all its arcs and preserves incidence with that one port, plus every old exterior vertex by uniformity. The reflection may depend on the particular skeleton; all its old block labels are preserved. Hence the mixed difference cancels unless both triangles touch both ports. In that case both ports have degree two in the Hamilton word and their four path neighbors are exactly one vertex from each of the two triangles at each port. The block/port sequence must have one triangle on both outer runs and the other in the middle, with either port order. The middle old run cannot contain another block, by monotonicity. Every intervening block other than A,B lies in exactly one of the outer runs and is visited in one contiguous interval: which interval is determined by its position relative to the outer triangle. This makes the mixed difference precisely the two-triangle mixed difference times the product of the other blocks' Hamilton counts. This remains valid when the other blocks are themselves reversible triangles.

The finite two-triangle calculation below gives zero mod4 for every pair of port masks. Any mixed difference on the full reversal cube therefore vanishes mod4. Since every tournament Hamilton count is odd, normalizing the even differences identifies a binary function with all mixed differences zero, hence a linear function. QED.

There are exactly 4096 two-port queries in the two-triangle case. Coefficients [00,10,01,11] occur [2392,744,744,216] times. In particular a real parity check on two hidden bits exists; the pair of masks 9,18 gives H mod4 values [3,1,1,3] in bit order 00,10,01,11. This is not a claim that every parity vector is realizable with only two ports at arbitrary size.

Independent JS subset DP verified the whole census, 16384 tournament count evaluations. Minimal reproducible Python:

```python
from collections import Counter
def hp(out,m1,m2):
    n=len(out)
    a=out[:]+[1<<(n+1),0]
    for i in range(n):
        for j,m in ((n,m1),(n+1,m2)):
            if (m>>i)&1:a[i]|=1<<j
            else:a[j]|=1<<i
    n+=2
    d=[[0]*n for _ in range(1<<n)]
    for i in range(n):d[1<<i][i]=1
    for s in range(1,1<<n):
        for j in range(n):
            if d[s][j]:
                for k in range(n):
                    if (a[j]>>k)&1 and not (s>>k)&1:
                        d[s|1<<k][k]=(d[s|1<<k][k]+d[s][j])%4
    return sum(d[-1])%4
cores=[[58,60,57,16,32,8],[60,57,58,16,32,8],
       [58,60,57,32,8,16],[60,57,58,32,8,16]]
c=Counter()
for a in range(64):
    for b in range(64):
        v=[hp(t,a,b) for t in cores]
        assert (v[0]-v[1]-v[2]+v[3])%4==0
        c[(v[0]!=v[1])+2*(v[0]!=v[2])]+=1
assert [c[i] for i in range(4)]==[2392,744,744,216]
```

## Theorem 2: exact one-wrong-bit query budget with separately placed ports

For s>=1 hidden C3/C5 chirality bits, allow a query to add any number of fresh transitive ports to the original core, with choices made nonadaptively, and read H mod4. Then the least length capable of correcting one arbitrary wrong response is s+r, where r is the least integer satisfying 2^r >= s+r+1.

Proof. For any subset J of unknown positions, place two ports inside each selected block using S209 local masks (1,2). All ports are transitive in the order of their blocks, using x->y within each pair. The graph remains a dominance join of modified blocks. The count is the product of unselected block H and selected local values (11+2epsilon_j or 89+2epsilon_j). Mod4 these factors are odd, and replacing any factor by its value plus two multiplies the product by -1 mod4; hence it returns precisely the XOR of the selected bits after dividing by the known odd baseline (equivalently compare the returned residue to the baseline). Thus every binary linear query is a genuine physical multiport probe, with two ports per selected coordinate. 

Every fixed bank of length L correcting one error must have pairwise disjoint Hamming balls of radius1 around its 2^s answers. Hence 2^s(1+L)<=2^L. Set L=s+r; this is exactly the claimed bound. Conversely choose an r by L parity-check matrix with distinct nonzero columns, including all r unit columns (possible since L<=2^r-1). Its kernel is a systematic linear [L,s,>=3] code. Query each generator row with the physical placement above; the usual single-error syndrome identifies the incorrect position. This attains the bound. QED.

Examples: s=1,2,3,4,5,6,7,8 give lengths 3,5,6,7,9,10,11,12 respectively. For s=4 the seven-query Hamming construction uses four systematic singleton checks and three three-bit checks. Repeated equivalent observations can be rendered as distinct physical port placements with fresh labels; no claim is made that the same budget holds for a strict limit of two ports per query or constraints on the total number of added vertices. Adaptive noisy-query optimality is also not asserted.

## Three archived crosswalks

1. The binary Golay centroid partition's 23 cells and 89 syndromes each: a retained syndrome, not counting only the size of a fiber, is the repair register. The Hamming seven-query construction is the analogous one-error layer for four hidden chirality bits.
2. The 3-to-5 Moore transition and its Euler three-bit reading budget: a single hidden bit really costs 3 binary checks under one arbitrary error; two hidden bits cost 5. For many bits the syndromic budget improves on three separate checks per bit if multiport physical probes are allowed.
3. The signed time-constraint graph of Gauss S102 derives the rank of a physical XOR constraint bank; Theorem 1 shows an actual two-port Hamilton receiver on triangle words is itself restricted to XOR constraints even with arbitrary colored port masks. Theorem 2 adds noisy syndrome constraints, not a walk-lift existence theorem.

Next: characterize exactly which linear functionals are realizable by only two ports in arbitrary long triangle chains; seek the optimal error-correcting budget with a fixed two-port ceiling. No universal arbitrary tournament reconstruction or Chan–Pak claim.
