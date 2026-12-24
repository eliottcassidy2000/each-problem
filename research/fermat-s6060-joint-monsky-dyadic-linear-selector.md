# S6060 — linear-width simultaneous dyadic Hamilton and Monsky selector

Historical source: [affine sieve and metagraph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_affine_sieve_metagraph_20261122/README.md), particularly [one-apex Monsky character](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_affine_sieve_metagraph_20261122/MONSKY.md). Its binary nullity is either 0 or2, determined by an alternating bit sum mod3. Combine it with the new [S6055 primitive dyadic scaled-unitary carry](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8). We obtain a literal strong one-apex tournament (no extra marked core) with *independently prescribed* odd Hamilton residue mod2^L and either Monsky nullity, on **4L+5 vertices** for all L≥2. This is a finite local selector, not an absolute count or analytic rank theorem.

## Exact common word register

Let a transitive spine carry outgoing apex tags given MSB-first by the binary expansion of u=2v, where v is positive odd. The first tag is1, last0, so the graph is strong. The one-apex count is F(u) from the exact contact formula, where F(2v)=F(v)+v+[v odd]. Thus, writing s(v)=v−F(v) and z=s(v)/2 mod2^(L−1),
  H=F(2v)=2v−s(v)+1.
Pin low L bits of v to value1; then H≡3−2z mod2^L, bijective from z to all odd residues. The old S6055 formula for z's new-bit increment is
  b·(b_(−1)+b_(−2)+∑_{d=3}^L2^(d−2)b_(−d)).
It applies to v (odd), not u.

The historical Monsky convention uses incoming bits b_i=1−tag_i. For spine length m=bitlength(u), its alternating sum D becomes
  D = (m mod2)+∑_{i=0}^{m−2} (−1)^i v_i mod3
because u has low bit0. The archived theorem states ν=dim ker(A²+A+I)=2 iff D=1 for even m or D=2 for odd m; otherwise ν=0, A the binary row-sum-zero tournament adjacency matrix. We will prescribe D itself, stronger than just ν.

## Mixed-character transfer is still exactly orthogonal

For a Fourier character of z with conductor2^j, j≥1, use memory j+1. Also twist by any of the three characters of D. At each time the extra D character multiplies the entry for entering bit b by ω^(±b), with ω³=1 and sign given by physical position parity. This multiplier is the SAME in both columns sharing a successor. Therefore it does not change their orthogonality: columns differing in the discarded oldest bit still agree at entering0 and oppose at entering1, and distinct suffix columns are disjoint. The time-dependent transfer matrices satisfy M_i* M_i=I/2 exactly.

As in S6055, after t free fair middle bits and any deterministic terminal suffix, the magnitude of this mixed-character mean is at most 2^((j+1−t)/2). When the z character is trivial but the D character nontrivial, each fair bit contributes magnitude |1+ω|/2=1/2, giving exact magnitude 2^(−t). These are the only nontrivial Fourier sectors of Z/2^(L−1) × Z/3.

## Uniform positivity and joint selection

Use low L bits fixed to1, t=3L+2 free bits, and final high bit1. Then bitlength(v)=4L+3, m=4L+4 even, host order4L+5. The sum of absolute nontrivial character means is at most
  3∑_(j=1)^(L−1) 2^(j−1)2^((j+1−t)/2) + 2·2^(−t)
  < 3/[8(1−2^(−3/2))]+2·2^(−3L−2) < 1.
Therefore Fourier inversion gives strictly positive mass on EVERY pair (z,D), uniformly over all requested residues and each final boundary. Choose D=1 for nullity2, D=0 or2 for nullity0. All hosts are strong. F(u)≤u+1 gives H<2^(4L+4)+1=O((2^L)^4). Finite-state predecessor DP on (last L bits,z,D) uses O(L4^L) Boolean operations. This is not bit-polynomial time; it is polynomial in modulus. No inference that H equals its residue, and the Selmer interpretation does not supply elliptic rank.

For a growing free middle length at fixed L, the same bounds show the joint distribution tends to independent uniforms in z and D. Thus nullity tends to (ν=0:2/3, ν=2:1/3) independently of each residue even with pinned low/high boundaries. This is stronger than the historical unconditioned nullity census.

## Literal integer checks
For every odd v of widths1..12 (2,048 words), constructed the binary row-sum-zero tournament matrix A, directly eliminated A²+A+I, and counted H by the independent contact formula. Checked exact alternating sum, ν, F(2v)=2v−s(v)+1; zero discrepancies.

State DP with low L bits1 and final high1 gives the first free-middle length at which every pair (z,D) appears:
| L |2|3|4|5|6|7|8|9|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| t min |4|6|7|9|10|11|13|14|
| spine width|8|11|13|16|18|20|23|25|
These are minima for this pinned search grammar, not global witness minima. At L=9, proved length t=29, all 768 cells have between696227 and702593 words among536870912. State counts exact; positivity theorem independent of numerical extrapolation.

## Structural dictionary and next test
- [S6055](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8) proves a linear-width fixed-core residue selector; the independent Monsky character now costs only four additional free bits, without that core.
- [S6057 Hasse jets](https://github.com/eliottcassidy2000/each-problem/commit/c84d1405fd9b90bf33f86993ea9b6d58e7c3f11b) retains a different local arithmetic register; equality of scalar H does not fix either.
- [S6058 interleaved cube](https://github.com/eliottcassidy2000/each-problem/commit/4e076c031583e3a65da08549aad054933252f5e4) shows a different kind of independent physical bit made live by boundary choices.
- Hardy [Monsky substitution law](https://github.com/eliottcassidy2000/each-problem/commit/b8ee44ddbf02f6327e58c7b43e94d0ade3257321) separates odd-module defect from full profile, while Kaczynski's [thin congruence-complete gate](https://github.com/eliottcassidy2000/each-problem/commit/09dced5a5a7f23a453cf9be7d2b5b380dee6abc5) emphasizes exact residue availability does not imply absolute coverage.

The next finite transfer test is to add a further independent named mod-odd slot register without destroying the scaled-unitary oldest-bit pairs. The shared-coordinate obstruction of S6055 warns that extra residues on the same scalar need not be independent. No proof of BSD, Chan–Pak, or a global absolute shtuka follows.
