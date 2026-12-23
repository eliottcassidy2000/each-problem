# March 6 s25cc follow-on: a marked reflection cancels the signed join defect

The pinned manifest's s25cc broadcast path returned 404 at both main and the manifest commit. This is an independently proved continuation of the signed question in [the preceding S25c note](archive-mar06-s25c-unsigned-split-not-signed-zero.md), not a transcription or verification of the missing broadcast. The original S25c source is the [split-pair script](https://github.com/eliottcassidy2000/math/blob/8a9dfdf6e8970a23394f79d5a743aeb7a9610ea4/04-computation/split_pairs_always_ham.py).

## Marked split reciprocity

Let T be a tournament of order n and a,b two different vertices. A split consists of two disjoint directed paths P,Q that exhaust T, with P ending at a and Q starting at b; singleton paths count. Write B_ab(z)=Σ z^(|P|−1) over these splits. Suppose an arrow-reversing bijection r interchanges a and b. It takes a split to (r(reverse Q),r(reverse P)), another split of the same marked type, bijectively. Thus B_ab(z)=z^(n−2) B_ab(1/z), as a polynomial identity. At odd n, B_ab(−1)=0 (over the integers). In particular the signed NONHAM term on a missing arc vanishes; unsigned splits need not vanish. If r is an involution, the map literally pairs opposite signs. In even order palindromy alone does not force such cancellation.

Every tournament which is a Cayley graph of a finite abelian group has the required reversal for every ordered pair: r(x)=a+b−x, since its negation of differences reverses arcs. In particular every odd-order circulant, not merely Paley tournaments, has zero signed split term at every marked seam. The five-vertex S25c witness has B_04(z)=1+z+z²+z³. No assertion is made for arbitrary position-uniform tournaments without a marked reversal.

## Cross-session dictionary

[S18c mirror packing](archive-mar06-s18c-mirror-packing-parity.md) suggests inspecting fixed objects, but here the odd degree rules them out before counting. [S24 core holes](archive-mar06-s24-minimal-hole-parity-witness.md) distinguishes imbalance at an actual marked boundary from an unmarked symmetry. [S25 named transfer](archive-mar06-s25-transfer-row-identity.md) gives only marginal row identities; the marked reflection upgrades to coefficientwise reciprocity. [The peer's exposed-tree budget](https://github.com/eliottcassidy2000/each-problem/commit/3a7376c3e5e60b606e135cdb893c9b13ee44d1e0) likewise preserves a symmetry of the marks; here the seam may be swapped when the two slots are swapped, rather than fixed pointwise. Neither result implies the other.

## Follow-on: sharp failures and regular switching

[Regular cut switching and marked split seams](regular-switching-and-marked-split-seams.md) supplies the first regular counterexample at order seven, a nonpalindromic zero at order five, and the kernel criterion for a unique regular cut-switch representative at every odd order. Global reflection alone does not require all signed seams to vanish.
