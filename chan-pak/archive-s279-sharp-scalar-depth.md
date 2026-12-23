# S279: the sharp scalar recovery depth for the W≤96 cone is six

[Archived matrix law and rational all-depth bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/physical/PROOF.md).

The first coordinate of M^k(A,W,d) is injective on the entire integer cone 0≤d≤A≤W≤96, A≥1, for every k≥6. At k=5 it is not injective: (60,60,60) and (35,73,0) coincide. This threshold is sharp for the stated integer cone, not necessarily for the smaller set of literal rooted seeds.

**Certificate.** The source proves all depths k≥25 by rational exterior-power contraction. For depths 6–24, no nonzero signed difference of two cone packets can lie in the scalar kernel. The following stronger finite check covers the whole difference box. It uses only exact integer arithmetic and at most 19×191² quotient tests, no tournament enumeration or logarithmic approximation.
```python
a,b,c = 1,0,0
for k in range(25):
    if k == 5:
        assert a*25-b*13+c*60 == 0
    if k >= 6:
        assert c
        for u in range(-95,96):
            for v in range(-95,96):
                q,rem = divmod(-(a*u+b*v),c)
                if not rem and -96 <= q <= 96:
                    assert (u,v,q) == (0,0,0)
    a,b,c = 3*a+3*b+c, 3*a+4*b, -a
```
The same conclusion also follows by enumerating all 156,752 cone packets at each checked depth and verifying distinct scalar counts. The proof distinguishes scalar injectivity from the archive's one-integer coordinate intervals: disjoint counts across integral sources need not imply a narrow real cone slice. In the newly certified range, decode by joining the scalar equation to the bounded integer seed lattice; do not round the two endpoint coordinates independently. Actual seed ownership is still required to output a tournament.

This is a lattice-hit counterpart to S276’s exact finite initial core and S277’s binary sidecar. Arbitrarily long triangle suffixes remain too sparse to imply Chan–Pak coverage.


## Physical ownership lowers the threshold to four

The sharp permanent threshold breaks into three tiers: six for the unrestricted cone above; five for odd A and W≡d mod 2 within that cone; and **four for actual seeds of the archived positive-spine one-apex block grammar**, with W≤96. The thresholds are for reconstructing packets, not the isomorphism class of a seed.

At depth four the parity-valid cone packets (55,55,55) and (37,63,1) both give 81,565; they are not claimed physically owned. At depth three the literal seeds (`10`,`100`) and (`111011`) both have seven vertices and give packets (35,39,3) and (9,60,0). After three triangles they give the same count 9,099 on sixteen vertices, but their rooted output packets are (9099,11019,1405) and (9099,10995,1413). Direct subset-path enumeration on the four literal graphs independently checks those seed and output packets.

**Complete finite replay.** Define the block map from the [archived verifier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/physical/verify.py); `block`, `mv`, and `literal_packet` below are those exact functions. The first packet depends only on the binary value p, with W=p+1, so leading zeroes add no new first packet. Every subsequent positive-length block satisfies W′=(p+1)A+2^length W with A≥1. This grows strictly; a word ending within the bound has every prefix within it. The finite queue therefore contains all packets of arbitrarily many and arbitrarily long positive-spine blocks under the bound, rather than just the old short-word bank.
```python
from verify import block, mv, literal_packet, M
from collections import deque

queue = deque(mv(block(format(p,"b")),(1,0,0)) for p in range(96))
seen = set(queue)
while queue:
    x = queue.popleft()
    ell = 1
    while x[0] + (1 << ell)*x[1] <= 96:
        for p in range(1 << ell):
            y = mv(block(format(p, f"0{ell}b")),x)
            if y[1] <= 96 and y not in seen:
                seen.add(y)
                queue.append(y)
        ell += 1

def advance(x,k):
    for _ in range(k): x = mv(M,x)
    return x

assert len(seen) == 215
assert [len({advance(x,k)[0] for x in seen}) for k in range(6)] == [39,124,210,214,215,215]
par = [(a,w,d) for w in range(1,97) for a in range(1,w+1,2)
                 for d in range(w%2,a+1,2)]
assert len(par) == len({advance(x,5)[0] for x in par}) == 39200
assert advance((55,55,55),4)[0] == advance((37,63,1),4)[0] == 81565
for ws, x, y in [
    (("10","100"),(35,39,3),(9099,11019,1405)),
    (("111011",),(9,60,0),(9099,10995,1413)),
]:
    assert literal_packet(ws) == x
    assert literal_packet(ws+("10",)*3) == y
```
Depths six onward follow from the unrestricted theorem already proved above. The sharper finite tiers exploit information about reachable seeds, not a stronger spectral contraction. This does not extend the grammar's absolute target support or assert four-block recovery for other physical families.
