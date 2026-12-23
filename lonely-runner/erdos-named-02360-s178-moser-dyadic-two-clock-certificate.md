# S178 — Moser-de Bruijn all-height dyadic escape and sharp two-clock obstruction

Named rotation 2360. The source [S178 automatic-gap ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_fermat_catalan_automatic_gap_s178.py) correctly refuses to infer LRC from the automatic word alone. We change its language tag into a physical 2-adic certificate and classify the first failures of its smallest clocks.

A Moser number has base-4 digits 0 or 1. Let V be any finite row of positive Moser speeds, B=max v2(v), which is even. We study strict threshold h=1/14. All odd numerators r on denominator Q=2^a satisfy strict safety exactly when

    14 min(rv mod Q, Q-(rv mod Q)) > Q   for every v.

There are no equalities at a dyadic Q (a dyadic rational cannot equal 1/14). The physical residue set, not its number of automatic digits, controls this witness.

## 1. All-height radix-four sufficient theorem

Use Q=2^(B+1); a speed 2^(B+1-k)u with u odd has effective clock depth k, necessarily odd. Let m_k be the number of speeds of depth k. If m_k<=3 at every odd depth k>=7, then this clock ALWAYS has a strictly safe unit numerator, irrespective of sizes and multiplicity at depths 1,3,5. Hence LRC14 holds strictly for every 13-speed Moser row satisfying this condition.

Proof: keep partial odd numerators modulo 2^k. Conditions at smaller depths persist when lifting. At depth 1 every odd residue is safe, and at depth 3 its minimum distance is at least 1/8. At depth 5 an odd Moser multiplier lies in {1,5,17,21} mod32. For each odd parent r mod8, danger requires multiplication to ±1 mod32, so exactly one of the two classes 1,5 mod8 can be eligible (or, directly, r mod8 belongs to one of {1,7} or {3,5}); among depth-5 multiplier residues at most two distinct ones can delete children. A parent of four children therefore retains at least two, even with unlimited multiplicity. At every higher odd depth, the four extensions r+j·2^(k-2) are sent by any odd multiplier to four equally spaced phase points on the circle. The danger interval has length 1/7<1/4, so that speed deletes at most one child. With <=3 speeds some child survives. Iterate. Inserting the empty valuation levels is allowed. For B>=4 this yields at least 8∏_{odd k=7..B+1}(4-m_k) surviving odd numerators (empty product 1). The arbitrary-height statement is constructive.

More generally for ANY positive integer row at dyadic Q, between effective depths separated by g, a parent has 2^g extensions and one new speed can delete at most ceil(2^g/7) of them; if 2^g - m_k ceil(2^g/7)>0 each parent survives. This follows by counting equally spaced points in the connected circle arc of length 1/7, without independence. This permits gaps >=4 with 5 new speeds and gaps >=5 with 6. The Moser theorem has the improved first-three-level rule even when the last two are crowded.

Sharp local limit: at depth 7 and parent r=5 mod32, the four Moser multipliers 1,21,65,5 respectively kill children 5,37,69,101 mod128. Thus the m<=3 proof cannot be improved locally to four without retaining more information about parent states. This is not a global counterexample to LRC.

## 2. Complete dyadic clock bank for B<=8, all heights

For a fixed B, any positive Moser speed with v2<=B reduces on Q=2^(B+2) to a nonzero Moser residue in [1,Q), since bits above B+1 disappear and the largest even bit position below Q is B. There are 2^(B/2+1)-1 possible residues, and the residue 2^B MUST occur at max valuation B. Arbitrarily large speeds or duplicate residue classes add no new conditions. Use the two clocks Q/2,Q. Reflection halves the odd numerator census.

* B=0,2,4: by section 1 (no higher levels), the first clock always clears; at B=4 its full bank has 8 surviving units, 5,7,9,11,21,23,25,27.
* B=6: Q/2=128 can fail. All 15 residues on Q=256 are 1,4,5,16,17,20,21,64,65,68,69,80,81,84,85. Eleven of them are mandatory to cover all 128-clock units: 1,4,5,17,21,65,68,69,81,84,85. Private odd numerators respectively 5,31,25,23,43,59,17,39,41,29,21, as checked against the full 15-residue bank. Their union covers all 128-clock odd units. With the required top residue64, the unique minimum blocking residue set is exactly those 12. But the 256-clock full bank has 12 safe numerators (six up to reflection: 23,43,69,87,107,123). Thus the second clock clears even an arbitrarily large Moser row with maximal valuation6, independent of row cardinality.
* B=8: Q/2=512 and Q=1024. To block BOTH clocks requires at least NINETEEN distinct residue classes, and 19 is attained. Hence every <=18-speed Moser row of valuation B=8, in particular every 13-speed row, has a strict witness on at least one of these two clocks, even when the actual speeds are unbounded.

Exact proof of B=8: the 31 possible residues are all nonzero Moser residues below1024. On the 1024-clock the speeds 1,4,21,64,81,84,257,341 have private numerators 23,261,343,175,443,427,187,87 respectively; all eight therefore mandatory. The largest valuation adds 256. Freeze those nine, then exhaust all subsets of the other 22 by increasing cardinality. For extras 0..10 the numbers tested are 1,22,231,1540,7315,26334,74613,170544,319770,497420,646646. None cover with <=9 extras, exactly four with 10 extras. Total 1,744,436 sets. A witness is

    {1,4,17,20,21,64,68,80,81,84,85,256,257,260,273,277,320,337,341}.

The exhaustive calculation uses exactly 384 bits for the combined reflection-normalized receiver (128+256 unit pairs), no floating tolerance. Here is a complete independent executable replay:

```python
from itertools import combinations
def moser(v):
    return all(c in '01' for c in base4(v))
def base4(v):
    s=''
    while v: s=str(v%4)+s; v//=4
    return s
def hit(v,r,Q):
    x=v*r%Q
    return 14*min(x,Q-x)<Q
V=[v for v in range(1,1024) if moser(v)]
U=[(Q,r) for Q in (512,1024) for r in range(1,Q//2,2)]
M={v:sum(1<<i for i,(Q,r) in enumerate(U) if hit(v,r,Q)) for v in V}
full=(1<<len(U))-1
mandatory={256}
for Q,r in U:
    H=[v for v in V if hit(v,r,Q)]
    if len(H)==1: mandatory.add(H[0])
assert mandatory=={1,4,21,64,81,84,256,257,341}
fixed=0
for v in mandatory: fixed|=M[v]
R=[M[v] for v in V if v not in mandatory]
for k in range(11):
    count=0
    for T in combinations(R,k):
        z=fixed
        for t in T: z|=t
        count+=z==full
    assert count==(4 if k==10 else 0)
```

For B>=10 the two-clock optimal cover size is not established here. One cannot assert that the B=8 lower bound grows merely because the number of residue classes doubles. In fact the first-clock obstruction propagates to every even B>=6 by multiplying its 12-speed witness by 2^(B-6); attaching speed1 when B>6 makes a 13-speed primitive Moser row with max valuation B. This blocks Q/2 alone at arbitrary height, not the second clock or other times. At B=6 add e.g. speed16 to the same 12-speed witness if exactly 13 are desired.

## Connections and limits

[S168 prime-power valuation histogram](https://github.com/eliottcassidy2000/each-problem/commit/6404dbc4866a7d060a0a94a0d6e5f03fd1c3dcc4) has a sharp p=7 child deletion theorem; the 2-adic interval length requires the different four-extension tariff. [S165 bit-reversed dyadic Haar carry](https://github.com/eliottcassidy2000/each-problem/commit/cdd3f46a96c482c4b4994c13f9085137122b9eab) loses named information at a scalar strip count, while [S169 canonical gap-d carries](https://github.com/eliottcassidy2000/each-problem/commit/ce8f988aa767d268bca12f9b1dc34113ea07028c) retains the exact address. Peer [Hardy KPS S26 joint phase veto](https://github.com/eliottcassidy2000/each-problem/commit/3738f6a6d5b119b41735e6c08d38277a75dbbf53) similarly cannot replace joint inventory by separate marginal readouts: B=8 needs BOTH clocks evaluated on the SAME set of residues. [Fermat S6049 even-path Walsh spectrum](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) distinguishes physical support patterns from scalar edge weight. These are strict LRC14 subcases for all magnitudes with bounded valuation span or controlled occupancy, not the unrestricted theorem. No Fermat-Catalan, Collatz, or general fibbinary claim.
