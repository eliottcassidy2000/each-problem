# S328 — universal binary codec: actual progressive prefix ranking and exact metadata bill

Source [S328](https://github.com/eliottcassidy2000/math/commit/13d150f71366ba520f219679b2c5f34334455e2c). The archive estimates conditional lengths, not reversible emitted bitstreams. We give an actual finite codec and a sharp sparse-delta bound without claiming a universal fixed-factor compression.

## 1. Correct the triangle and entropy accounting

An arbitrary N×N binary matrix consists of two strict triangles of N(N−1)/2 cells EACH and an N-cell diagonal. The printed identity with upper size (N−1)(N−2)/2 is short by N−1 bits. The implemented decomposition actually traverses both full triangles (so its returned sizes are correct), but then flattens the upper triangle in row order of decreasing lengths and rechunks at increasing lengths; these are merely independent prescribed chunks, not the original upper rows. Reversal or transposition can give the intended row geometry. Neither is an information gain.

The printed score-conditional rank length log₂ binom(k,w) assumes the receiver already knows the integer w. On a uniform random binary matrix, separate chunk weights are independent Bin(k,1/2) and the conditional rank savings are precisely their entropies. The weight headers plus integer rounding cannot be silently omitted. Higher bitplanes are not necessarily more structured (the source supplies a single gradient example, not a theorem about images). The [S326 entropy bill](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af) and [S327 asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/8f79db1a98451e4b689e8c7ab8295709ba9d6e30) are exact for the random-row model. They do not imply a lossless universal 2.67:1 ratio.

For arbitrary source matrices there are 2^(N²) possibilities; no fixed length smaller than N², or uniquely decodable code expected shorter than N² on uniform input, can represent all of them. The same conclusion applies to a uniform B-bit-per-pixel source of M pixels, with entropy BM. This does not obstruct structured-source compression.

## 2. Actual progressive prefix-conditioned bitplane codec

Assume pixel count M and sample width B are known to decoder (otherwise send them in a header). Index pixel positions in a fixed known order. At depth j from the MSB, group positions by their already decoded j-bit prefix s, and set n_s equal to group size. In the group the next bit vector has exactly k_s ones. Encode k_s in ceil(log₂(n_s+1)) bits, then encode the lexicographic rank of its length-n_s, weight-k_s vector in ceil(log₂ binom(n_s,k_s)) bits. When only one pattern exists, rank width is zero. The decoder now knows the next bit at every site of that group and splits its positions into the two child prefixes. Continue from most significant to least significant bit. The complete output is progressive after every plane, and decoder never needs the input to reconstruct its grouping or ordering.

This is conditioning on *observed prefix*, not on unavailable future bit counts. The product of all unrounded rank alphabet sizes telescopes:
 product_s binom(n_s,k_s)= M! / product_{x in {0,...,2^B−1}} n_x!,
where n_x is the final histogram of pixel values. Proof: each internal node contributes n_s!/(n_s0! n_s1!), cancel every interior factorial except root. Thus the progressive decomposition costs exactly the histogram-side-information multinomial rank length before metadata and rounding; no price for giving the partial planes in order other than the transmitted child counts and rounding. There are at most 2^B−1 nonleaf groups in the prefix tree, and each sends at most ceil(log₂(M+1)) count bits plus less than one extra rank bit due to rounding. This gives a simple uniform additive overhead bound. An outer one-bit mode flag can always choose the shorter of this progressive representation and the BM-bit literal array; therefore the full worst-case representation has length at most BM+1. The mode, header, rank and count sizes are literal, not estimated entropy savings.

The gain over independent bitplanes can be exponential in conditional alphabet cardinality. For balanced all-black/all-white B-bit images, all planes identical with M/2 ones each. Separate known per-plane weights alone admit binom(M,M/2)^B possible arrays and cost B log₂ binom(M,M/2) conditional bits. The prefix-conditioned tree, with its actual histogram consisting only of those two values, admits merely binom(M,M/2), the others being determined after the first plane. Thus independent per-plane score conditioning loses precise joint structure by a factor in bit length and an exponential factor in alphabet size. The comparison uses known respective counts, not an unconditional universal ratio.

## 3. A working small exact codec

The following self-contained Python version specifies exact rank/unrank and bitstream. Length headers M,B are assumed given; outer mode selection is straightforward. The payload is valid on artifacts produced by encode; an adversarial transport should additionally validate header and rank ranges. Lexicographic ranking takes polynomially many integer operations (arithmetic bit complexity and faster implementations are separate).

```python
from math import comb
def C(n,k):
    return comb(n,k) if 0 <= k <= n else 0
def width(x):
    return (x-1).bit_length() if x>1 else 0
def emit(v,w):
    return format(v, '0%db'%w) if w else ''
def rank(bits,k):
    r=0
    for i,b in enumerate(bits):
        if b:
            r+=C(len(bits)-i-1,k)
            k-=1
    return r
def unrank(n,k,r):
    bits=[]
    for i in range(n):
        c=C(n-i-1,k)
        if r<c: bits.append(0)
        else:
            bits.append(1)
            r-=c
            k-=1
    assert not r and not k
    return bits
def encode(pixels,B):
    groups=[list(range(len(pixels)))]
    out=''
    for j in range(B-1,-1,-1):
        new=[]
        for g in groups:
            bits=[(pixels[i]>>j)&1 for i in g]
            k=sum(bits)
            out+=emit(k,width(len(g)+1))+emit(rank(bits,k),width(C(len(g),k)))
            for v in (0,1):
                a=[i for i,b in zip(g,bits) if b==v]
                if a: new.append(a)
        groups=new
    return out
def decode(payload,M,B):
    pixels=[0]*M
    groups=[list(range(M))]
    pos=0
    def read(w):
        nonlocal pos
        x=int(payload[pos:pos+w],2) if w else 0
        pos+=w
        return x
    for j in range(B-1,-1,-1):
        new=[]
        for g in groups:
            k=read(width(len(g)+1))
            bits=unrank(len(g),k,read(width(C(len(g),k))))
            for i,b in zip(g,bits): pixels[i]|=b<<j
            for v in (0,1):
                a=[i for i,b in zip(g,bits) if b==v]
                if a: new.append(a)
        groups=new
    assert pos==len(payload)
    return pixels
```

Independent JS BigInt encode/decode implementation round-tripped 3,610 small arrays (n=1..6, B=1..3, first up to512 arrays of each shape), plus the following actual 16×16 examples at B=8:
- source's synthetic gradient pixel floor(255(i+j)/30): payload 1607 bits, per successive plane 260,228,258,272,280,103,103,103. Outer mode contributes one more bit (1608 vs 2048 raw, approximate 1.274:1). Not the source's 1.49 conditional estimate.
- alternating black/white: payload 373 bits, root plane261 and each remaining plane16 (two constant groups' count headers); one outer flag gives374 vs2048. This is an actual emitted encoding with all child-count overheads included, not a claim about general photographs.

## 4. Exact promised sparse XOR delta code

For a known previous binary frame of M sites, if the new frame is promised to differ at most s times, its XOR mask lies in the union of Hamming weight shells 0,...,s. The exact minimum worst-case fixed-width bit budget (with M,s and previous frame known) is
 ceil(log₂(sum_{w=0}^s binom(M,w))).
Order shells by weight, then use the same within-shell rank; the decoder locates the shell by cumulative binomial counts and applies the XOR mask to its known frame. This reaches the pigeonhole lower bound and does not require a separate weight field, unlike naive conditional score coding. If the weight w itself is known, replace the sum by binom(M,w). For full multi-bit frames use the analogous coordinate subset and changed-symbol rank; the promise, frame boundary, and raw-mode flag must be accounted for. A nominal '5% changed pixels' benchmark is not enough to guarantee that exactly 5% of each bitplane changes, and a sparse delta is useful only conditional on the correct previous frame.

Links: [S325 nested history repetition and query price](https://github.com/eliottcassidy2000/each-problem/commit/f179ff18d618a4498f0c27331398f7d7e853068b), [S326 exact entropy accounting](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af), [S327 asymptotic entropy sequence](https://github.com/eliottcassidy2000/each-problem/commit/8f79db1a98451e4b689e8c7ab8295709ba9d6e30). The actual improvement comes from preserving known named prefix information, not an unsupported tournament-specific universal compressor.

Independent review: PASS on triangle count, prefix rank bijection and multinomial telescoping, explicit metadata/raw fallback, and fixed-length sparse-delta optimum. All engineering checks are finite; no universal compression-factor claim.