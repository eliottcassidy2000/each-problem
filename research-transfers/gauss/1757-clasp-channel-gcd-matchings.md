# Transfer 1757 — gcd law for every clasp-deleted chord matching channel

Source https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f (S532 independent-pair channel state). Status: exact all-order matching inventory, not independent arithmetic phase channels.

For an n-gon let chord channel d join vertices at cyclic separation d, 1≤d≤floor(n/2), and delete one clasp vertex. For d<n/2 write g=gcd(n,d), l=n/g. Before deletion it is g disjoint cycles of length l. After deletion it is (g−1) intact C_l components and one P_(l−1). Thus the maximum independent-pair count (matching number) is
  ν=(g−1)floor(l/2)+floor((l−1)/2).
The number of maximum matchings is
  μ=(l/2)2^(g−1) if l is even,
  μ=l^(g−1) if l is odd.
Proof: even cycles have two perfect matchings, odd cycles l near-perfect matchings (one unmatched vertex determines the rest). The odd path on l−1 vertices for l even has l/2 possible unmatched positions of the appropriate parity and unique completions; the even path for l odd has just one perfect matching. Components multiply. For even n and diameter d=n/2 the original channel is an independent matching, not a double-edge cycle; deleting the clasp leaves n/2−1 edges and a single isolated runner, hence μ=1.

There is consequently a genuine loss of independent matching rank at odd cycle lengths with g>1. At n14 all d=1..6 give (ν,μ)=(6,7), while d7 gives (6,1), as in S532. At n18: d1,2,4,5,7,8 give (8,9), d3 gives (8,12), d6 gives (6,243), d9 gives (8,1). Thus 3² torsion does not give nine freely selectable independent channels: the d6 layer decomposes into five triangles and one edge, with low maximum width but many ways to choose it. This is a literal combinatorial distinction of torsion shapes.

All matching sizes also follow by products: path P_h has coefficient binom(h−j,j) at matching size j, cycle C_l for l≥3 has coefficient l/(l−j) binom(l−j,j). The proof chooses nonadjacent occupied edge sites on a line or cyclic line. The degree/top coefficient reproduce the formulas above. An independent exact matching DP on clasp-deleted skip channels for every even n4..20 reproduced ν and μ. The channel inventory does not say that physical endpoint crossings on different channels are statistically or arithmetically independent.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306 — kind-pasteur-2026-03-16-S116n28: how it sounds — the sieve is crystallization made audible, 42 is resolution
- https://github.com/eliottcassidy2000/math/commit/a3cac9ae22056e8c667ed1a8e74e9aa456e59520 — opus-2026-10-31-S69: close-out letter (THM-4850, THM-4851, HYP-9447 audited; MISTAKE-694)
- https://github.com/eliottcassidy2000/math/commit/e95c937a7998e3105b0f1899fa15343f9a93454f — opus-2026-07-10-S208: REFUTE the decorrelation tail Vmax>30 => mu>=0.044 -- exact counterexample [2,12,14,16,18,20,22,26,31,34,37,38,46] (Vmax=46, primitive, full residual, mu=5815893623/682366725040~0.0085); mu is NOT controlled by Vmax but by near-dilate/d-detuned structure (this one is d=2 detuned, {31,37} odd). Peeling d=2 detuned lifts min mu 0.014->0.033. Corrected reduction: peel d<=3 detuned (monad THM-678) THEN decorrelation on dissociated remainder. MISTAKE-137 + S208 reflection + S207 correction annotation + 2 results
