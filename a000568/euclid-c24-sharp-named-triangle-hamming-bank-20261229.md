# Sharp named triangle observer for the 24-site fixed switching clock

Supplement to [the class-blind gauge histogram](https://github.com/eliottcassidy2000/each-problem/commit/60c5c418da0805d03fc9d646b3b641c7153ccea3). All 2,048 labeled cyclic-translation-fixed switching classes on 24 sites can be recovered with exactly 11 clean fixed triangle-sign reads, 12 with one located erasure, or 15 with one arbitrary wrong bit (also 15 with two located erasures). The 15-read bank is a perfect binary Hamming code realized by literal triangles.

## Coordinates

Use the transitive tournament on 0,…,23 as a reference. A generator rotation changes the reference by a single boundary-vertex switch. Every fixed class has a generator seam of odd total parity (antipodal-pair argument). The difference of the seam words is even and hence in the image of I+shift, so changing the representative by a gauge removes it. Every class then differs from the reference by a translation-invariant edge flip pattern, given by one bit x_d per cyclic distance d=1,…,12. A cyclic-invariant cut is either zero or the odd-distance pattern: its successive vertex-word differences must be constant. Normalize x_1=0. This gives 11 independent bits.

For triangle (0,a,b), 0<a<b<24, the relative sign is x_min(a,24−a) XOR x_min(b,24−b) XOR x_min(b−a,24−b+a). This is preserved by any switch.

## Literal read bank

Clean: (0,1,j), j=2,…,12 gives x_(j−1) XOR x_j. Add (0,6,12), which reads x_12 (the XOR of the previous eleven), to tolerate one located erasure.

For one error or two erasures, fix these 15 triangles (0,a,b), in order:

    (1,12), (2,11), (3,11), (4,8), (4,12),
    (2,7), (1,11), (2,6), (3,7), (3,12),
    (4,10), (2,12), (3,8), (2,9), (1,6).

With x_2 at bit 0, their masks are
    1536,641,578,64,1092,41,768,21,38,1154,276,1281,74,161,24.

The parity checks in that order are

    111100110110000
    011111001100100
    100110101101010
    010001111101001

Their column labels as integers (top bit least significant) are
    5,11,3,7,6,10,13,9,14,15,1,12,2,4,8.

The syndrome of a single wrong bit thus identifies the unique bit to correct. For two erasures the corresponding distinct nonzero columns are independent. The nonzero columns are the points of PG(3,2); the 35 weight-three codewords are its actual lines.

## Proof and sharpness

Every one of the 2,048 inputs gives a distinct output satisfying the four checks (exact replay below). Since the check columns include all nonzero 4-bit vectors, row rank is four; the image is exactly the check kernel, the perfect [15,11,3] code. Its weight histogram is 1,0,0,35,105,168,280,435,435,280,168,105,35,0,0,1.

For a fixed clean bank k≥11 by counting. With a located erasure, k−1≥11. With one wrong bit the disjoint radius-one Hamming balls require 2048(k+1)≤2^k, first possible at k=15. A bank tolerating two located erasures must also have minimum distance at least3, hence the same bound. No claim about recovering an ordinary representative or a Hamilton path count.

```python
P=[(1,12),(2,11),(3,11),(4,8),(4,12),(2,7),(1,11),(2,6),(3,7),(3,12),(4,10),(2,12),(3,8),(2,9),(1,6)]
def mask(a):
    d=min(a,24-a)
    return 0 if d==1 else 1<<(d-2)
M=[mask(a)^mask(b)^mask(b-a) for a,b in P]
R=[sum(int(x)<<j for j,x in enumerate(s)) for s in
    ['111100110110000','011111001100100','100110101101010','010001111101001']]
W=set();hist=[0]*16
for u in range(2048):
    w=sum(((u&m).bit_count()%2)<<i for i,m in enumerate(M))
    assert all((w&r).bit_count()%2==0 for r in R)
    W.add(w);hist[w.bit_count()]+=1
assert len(W)==2048
assert hist==[1,0,0,35,105,168,280,435,435,280,168,105,35,0,0,1]
assert sorted(sum(((r>>i)&1)<<j for j,r in enumerate(R)) for i in range(15))==list(range(1,16))
```

The full enumeration and masks were independently reproduced. Compare [the clean-cut read tariff](https://github.com/eliottcassidy2000/each-problem/commit/8d21f21ef5c980ec00ae7f72d03d53f02939b5a8), [Petersen's 15 marked binary classes](https://github.com/eliottcassidy2000/each-problem/commit/5208ba7bb3d68300306ab5da9ba86be3156e7dfc), and the seven-read Fano predecessor in [corpus passage 67](https://github.com/eliottcassidy2000/each-problem/blob/main/research-ledgers/euclid-conversation-reading-20261228.md). [Ramanujan's existence classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798502571430549) supplies the group hypothesis, while this observer recovers all fixed classes that even the entire switching-distance histogram cannot distinguish. A next question is which other cyclic clocks admit a Hamming-optimal bank of actual triangles.
