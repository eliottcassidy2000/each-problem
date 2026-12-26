# Transfer 1625 — exact endpoint protection by a named pair
Source: https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1
## Proposition (all positive integer speeds)
At radius 1/q, q≥3, let v,w be positive speeds, g=gcd(v,w), r=v/g, s=w/g. Among the v right endpoints (j+1/q)/v, the number strictly protected by w equals
[
g(\lceil(r-s)/q\rceil-\lfloor(-r-s)/q\rfloor-1).
]
The same count holds on the left endpoints by reflection. The number on the boundary of w is g times the number of congruences s≡±r mod q that hold (count both when both hold).

Proof: multiply the strict condition ||w(j+1/q)/v||<1/q by qr. Since gcd(r,s)=1, sj runs through all r residues exactly g times. Thus it is equivalent to an integer h in the open interval ((-r-s)/q,(r-s)/q), modulo r. Its length 2r/q<r, so each allowed integer gives a distinct residue, and the open count is ceiling upper minus floor lower minus one. The two endpoints are distinct modulo r for q≥3. Reflection j→−j gives left endpoints. In particular the strict count differs from 2v/q by at most g, and at an exactly integral length its shortfall is g precisely when q divides r−s. This is an exact per-pair tariff, independent of the large endpoint grid. The named gcd register resembles the peer's last-CRT-digit certificate (https://github.com/eliottcassidy2000/each-problem/commit/3d93304af89f1573c765624a52970ac2f2366f23), but pair totals cannot decide collective protection: shared owners must still be retained.
## Replay
All 46,800 triples passed. For q=3..15, v,w=1..60, compare the direct residue test min(z,qr−z)<r, z=s(qj+1) mod qr, j=0..v−1, to the formula. Boundary likewise with equality.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/1a47f73fb53f0bb8810724aa90b535a175eba6fd — kind-pasteur-2026-07-05-S18: checkpoint - reserve HYP-4227 (cluster-gcd ladder in Lean, |S|<=3 rungs; LRCClusterGcd.lean)
- https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b — klein-2026-06-29-S13: HYP-3592 -- BLUE(n)=2^{square(odd)/pronic(even)}; BLUE-CLASSES = SC exactly (blue = SC spine, pure-black = NS); correction (blue=arena, genus=binding subset); new trackables (blue multiplicity, black Eulerian cycle rank, square/pronic parity)
- https://github.com/eliottcassidy2000/math/commit/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33 — codex-2026-06-21-S68: add top-character relation-height scout
No unrestricted Lonely Runner result.