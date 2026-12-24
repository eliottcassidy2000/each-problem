# An all-order strong family approaching interaction ratio 1/3 (Opus S90)

Source [THM-5124 and audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md); [finite gap witnesses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s90_rigidity_redei_20261110/audit/audit_gap_witness.out). S90 proposed inf mu/max(d) possibly 1/3 after ratios 3/7,5/13,9/25. This proves the family continues at all orders, hence inf <=1/3, not the matching lower bound.

For t>=1 let the vertices in backbone order be x, a transitive run Z of t vertices, u, a, y, b, v. Reverse precisely three arcs of the backbone: y->x, y->a, v->u. Mark a,b for presence changes; the tournament has order t+6. It is strong: the forward interval x..y lies on the y->x cycle, the interval u..v lies on the v->u cycle, and the two intervals overlap and cover all sites. The audit order-ten witness is exactly t=4. Delete a and/or b without changing the other arcs.

Count: contract Z into a single letter z. In any Hamiltonian word, maximal consecutive runs of Z are internally increasing. Each run either begins the entire word or is entered from x, since x is the only external vertex beating the Z letters. Thus at most two runs. Let C1,C2 count skeleton walks using respectively one or two occurrences of z, with every other present vertex once and every interletter arc valid. Expanding one run gives exactly one choice, and expanding two runs gives 2^t-2 ordered nonempty partitions of Z. Therefore H(t)=C1+C2(2^t-2) for t>=1 in EACH of the four marked presence cases.

The exact small skeleton counts (presence none, a only, b only, both) at t=1 are 9,17,17,29, and t=2 are 15,29,29,49. These can be verified by direct permutation enumeration at order at most eight, or by the following independently executed subset recurrence. Thus C2=3,6,6,10 respectively and
c=H(neither)=3*2^t+3;
H(a)=H(b)=6*2^t+5;
H(both)=10*2^t+9.
Both marks are active, with increments d_a=d_b=3*2^t+2, and positive mixed interaction mu=2^t+2. Consequently
mu/max(d)= (2^t+2)/(3*2^t+2) -> 1/3 from above.
Every larger t reduces this ratio strictly; no finite t reaches 1/3. At t=2,3,4 the ratios 3/7,5/13,9/25 are recovered in a SINGLE structural family. So no universal interacting-pair estimate can have constant greater than 1/3, even for strong tournaments with only three reversed arcs. The lower bound >=1/3 for every positive interacting pair remains open.

## Standalone control (Python)
```python
def count(t, mask):
    n=t+6; back={(t+3,0),(t+5,t+1),(t+3,t+2)}
    a,b=t+2,t+4
    vs=[i for i in range(n) if not ((mask&1 and i==a) or (mask&2 and i==b))]
    def arc(i,j):
        return i!=j and ((i<j) != ((max(i,j),min(i,j)) in back))
    N=len(vs); dp=[[0]*N for _ in range(1<<N)]
    for i in range(N):dp[1<<i][i]=1
    for s in range(1,1<<N):
        for i in range(N):
            if dp[s][i]:
                for j in range(N):
                    if not (s>>j&1) and arc(vs[i],vs[j]):
                        dp[s|1<<j][j]+=dp[s][i]
    return sum(dp[-1])
for t in range(1,8):
    x=2**t
    assert [count(t,m) for m in [3,1,2,0]]==[3*x+3,6*x+5,6*x+5,10*x+9]
```
28 literal subset counts through t=7 (order13). The run decomposition itself proves all t, and no finite enumeration is being extrapolated.

Historical roots: S90 presence-cube zero-set rigidity, S234 reciprocal-chain bay sweep, S230 critical W module grammar. Shannon's three-reversal spine gap atlas and Parmenides's simultaneous repeat matching give complementary methods of retaining actual entries to the run; here only x can pay a second entry, yielding the exact two-term polynomial. No new forbidden H or unrestricted spectrum claim.
