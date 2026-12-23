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
