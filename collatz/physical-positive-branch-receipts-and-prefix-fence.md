# Physical inverse receipts and the positive-rail prefix fence

Two numerical witnesses found by Hadamard's residue-diverse beam are archived below as literal forward starts. I independently reconstructed every depth byte from their ordinary forward valuation words, checked first hit (no earlier 1), distinctness and the odd-unit condition, and matched SHA-256 against the supplied inverse receipts. The beam search is not used in the replay or presumed optimal.

| Start x | Odd depth r | Halving cost E | SHA-256 of reverse depth bytes |
|---|---:|---:|---|
| 68243475819218887971094063919 | 1000 | 1681 | 20b6f3522a3aea83daeae0ec9e00813a6760a287fe73d15ee867238ea685d6c3 |
| 40755254600547824637776783130179929524870291931823441921877978865597819530926942766746663005700950457795158868654766760318618179658942732993607 | 4096 | 6966 | e27603c526c63b4607749e7e551ae972915c903c455c022e9bc68348ea4cab25 |

Both start their reverse branch at 1 with exponent 4 and next state 5. The common literal reverse prefix has length 324. Both branches strictly beat the pure ride at **every** prefix depth from 22 to the respective terminal. Both have cumulative cost at most (7/4)r for every prefix from 202. The 4096 receipt has the stronger fence (12/7)r for **every** prefix from 293 to 4096. These are statements about named prefixes of one already existing path, not sample minima at separate depths. They do not supply an infinite compatible ray.

## The published-delay extension of budget decoding

The unconditional [small-state curvature bank](https://github.com/eliottcassidy2000/each-problem/commit/4020cd8fccc4e0e3384c8dcc1a5170644f8b4b2f) gives all-depth log-product weight <23/100 from states <B=2^23 on any first-hit branch. Combine it with the [published progress ledger](http://www.ericr.nl/wondrous/progress.html) and [complete-class listing](http://www.ericr.nl/wondrous/classrec.html) of Eric Roosendaal. The ledger reports blocks complete through 51,700 and the class listing reports all 2,430 records through X=51,700,000,000,000,000,000. I fetched the primary HTTP pages and independently replayed all 2,430 displayed ordinary delays with zero mismatches. The largest displayed delay is 2480, attained at 46,645,791,847,966,786,687. X itself has delay 195. The premise that this table includes all delay classes through X is the author's census, **not** independently rerun here.

In any actual first-hit branch, the number of states in [B,X] is at most 2480: their distinct remaining odd depths are no greater than their ordinary delays. Their log-weight is at most 2480/(3B). States >X are distinct odds, contributing at most (1/6)log(1+2r/X) by midpoint integration. At r≤15X/2 this high contribution is at most (2/3)log 2, while the lower two tiers together obey
```
23/100 + 2480/(3B) < 56/243 < (log 2)/3.
```
The last inequality follows from the first two positive terms of 2 arctanh(1/3). Thus, **conditional only on the completeness of the published delay census**, for every actual first-hit path through depth **387,750,000,000,000,000,000** its exact budget is the binary bit length of 3^r x. This extends the [first-hit-level ordering argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798321335739989) by paying the shared low-state cost once, splitting the certified middle band by first-hit level, and using distinctness above X. It does not claim first-hit paths exist at every depth in the range.

## Endpoint-only receipt replay

```python
from hashlib import sha256
X = [
    (68243475819218887971094063919,1000,1681,"20b6f3522a3aea83daeae0ec9e00813a6760a287fe73d15ee867238ea685d6c3"),
    (40755254600547824637776783130179929524870291931823441921877978865597819530926942766746663005700950457795158868654766760318618179658942732993607,4096,6966,"e27603c526c63b4607749e7e551ae972915c903c455c022e9bc68348ea4cab25"),
]
words=[]
for n,r,E,digest in X:
    x=n; reverse=[]; seen=set()
    while x!=1:
        assert x>0 and x%2 and x%3 and x not in seen
        seen.add(x)
        y=3*x+1; v=(y&-y).bit_length()-1
        reverse.append(v); x=y>>v
        assert len(reverse)<=r
    w=bytes(reversed(reverse)); words.append(w)
    assert len(w)==r and sum(w)==E and sha256(w).hexdigest()==digest
    assert (n*3**r).bit_length()==E
    z=1; b=0
    for i,v in enumerate(w,1):
        y=(z<<v)-1; assert y%3==0; z=y//3; b+=v
        if i>=22: assert b<2*i
        if i>=202: assert 4*b<=7*i
        if r==4096 and i>=293: assert 7*b<=12*i
    assert z==n
assert words[0][:324]==words[1][:324] and words[0][324]!=words[1][324]
```

Three archive comparisons: [neutral arc decomposition](https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a) distinguishes literal matching from relabeling, here the 324 common physical prefix; [detuned Kronecker dispatch](https://github.com/eliottcassidy2000/math/commit/a1ae156eb657e01dc22a32a1c636858a8ec3b2c5) suggests separating a residue-selection tool from its physical witness; and [Cayley–Hecke isoperimetry](https://github.com/eliottcassidy2000/math/commit/76f7dc37a58552ec1576a4f987c2b6b216ba73af) supplies an analogy for a log-coordinate envelope, not an input to this elementary estimate.
