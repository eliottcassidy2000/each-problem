# Pass 369 — Opus S35: complete multipoint position-character Fourier law

Pinned index105/raw106, [Opus S35](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061). Source proves the single-vertex position character at degree two for odd n and asks for all higher degrees/off-diagonal extensions. This extends that diagonal statement to arbitrary vertex sets, both parities, with an explicit signed shuffle factor.

Use independent arc signs s_ij for i<j (+1 when i->j). Define
 P_R(T)=sum over directed Hamilton paths pi of (-1)^(sum_{v in R} pos_0(v,pi)).
pos_0 uses zero-based positions; a one-based convention changes only the global factor (-1)^|R|. P_empty=H. Expand the Hamilton path indicator as 2^(-(n-1)) prod_i(1+s_(pi_i,pi_(i+1))), with the orientation sign relative to the fixed label order. For a set E of unordered edges, the exact numerator of the Walsh coefficient of P_R is a signed count over listings containing E consecutively.

## 1. Block survival
If E is not an undirected linear forest (paths plus isolated vertices), the coefficient is zero. Otherwise compress each path component and singleton into a block. Let m=n-|E| be the number of blocks and c the number of nontrivial path blocks. Choose reference orientations of all paths, and for each block B define:
 - ell_B=number of selected edges (0 for singleton);
 - p_B=|B| mod2 (parity of its length in vertices),
 - q_B=|B intersect R| mod2 (parity of the number of marked sites).
Reversing that block changes the selected-edge sign by (-1)^ell_B and the internal marked-position sign by (-1)^(ell_B q_B). Starting position is unchanged. Thus the orientation sum vanishes iff any reversal factor is -1; equivalently, to survive the orientation sum every odd-edge-length block must contain an odd number of marks. A further order-shuffle cancellation is handled below. Otherwise summing orientations contributes exactly 2^c times the product of reference edge signs and reference internal marker parity signs.

## 2. Exact three-color shuffle
For surviving blocks the remaining order sign is (-1)^(sum_{A before B} p_A q_B): each preceding block shifts marked positions by its vertex size. Interchanging adjacent blocks changes this sign by (-1)^(p_A q_B+p_B q_A). The type 00 commutes with every type, equal nonzero types commute, and distinct nonzero types 01,10,11 anticommute. Let z,a,b,c' count blocks of these four types, h=a+b+c', m=z+h.

Fix a canonical ordering by types 00,01,10,11, arbitrary within type. Let epsilon be its actual sign (reference oriented edge signs, all marked internal offsets, and canonical block starting positions). Then the exact coefficient is

 hat P_R(E)=epsilon * 2^(c-(n-1)) * (m!/h!) * a! b! c'! *
  [floor(h/2)!/(floor(a/2)!floor(b/2)!floor(c'/2)!)] ,

provided at most one of a,b,c' is odd; otherwise it is zero. The formula also covers h=0.

Proof: remove 00 blocks; their placements and internal permutations give m!/h!. Permutations of labeled blocks within each nonzero color contribute a!b!c'!. Across colors the relative sign is parity of inversions in a word with a,b,c' occurrences. Pair consecutive positions (1,2),(3,4),... in such a word. If some pair has different colors, swap the first such pair, preserving earlier pairs and changing inversion parity. Completely paired words survive with each pair identical; if h odd only the last singleton can supply a residual odd color. Hence no survivors when two or more multiplicities odd. Otherwise the paired-word count is the stated multinomial of floors; all survivors have positive inversion sign because cross inversions occur in pairs. This is the Gaussian multinomial at -1, derived by an explicit involution. No unaccounted sign is hidden in the quotient.

The two zero tests and explicit numerator fully describe the Walsh support; they are independent of the actual tournament. No converse about other transfer-matrix definitions is needed.

## 3. Consequences for the source's PCD
For R={v}, n odd, any surviving forest has only even-edge paths: if v were in one odd-edge path, then counts of types 01 and 10 would both be odd (m even), forcing cancellation. For even-edge forests m=n-|E| is odd; one block has type11, the rest type10. The formula reduces to
  hat P_{v}(E)=(-1)^(distance of v from its reference block endpoint) * hat H(E)/(n-|E|).
The distance parity is well-defined under reversal of an even path. This proves the archived degree-2k law at EVERY degree: the negative set contains exactly k vertices (odd interior positions along each even-edge path). For singleton blocks distance zero. With one-based positions reverse the overall sign.

For R={v}, n even, every ordinary even-path support cancels because m-1 and 1 are both odd. The only possible nonzero forest has exactly one odd-edge path, containing v, with all other paths even. Then m is odd and the numerator magnitude is 2^c (m-1)!, with reference parity sign as above. Thus the even-order diagonal observer lives on a different Walsh support, not a division of H.

For two marks the support can already escape the ordinary H bank at odd n: n=5, two selected disjoint edges and one singleton, one marked endpoint on each edge. Both nonzero path blocks have type01; the singleton type10; shuffle survives. Coefficient magnitude 8/16=1/2, while hat H(E)=0 because those edges have odd length. Therefore multipoint parity cannot be recovered by scaling the scalar Hamilton coefficient at the same support.

## 4. Exact replay
Enumerate all n! permutations n=2..7. For every selected adjacent-edge subset, compute raw signed coefficient, multiply by position character for R in {empty,{0},{0,1},{0,2},all sites,{0,n-1}} (with valid sets only). Compare to the compressed block formula. 84869 exact comparisons, 32873 nonzero coefficients, all agree. Nonlinear forests have zero automatically since they cannot be included in a path. This covers both parities and multiple marks, not just the source's n=7 sample.

## Archive connections
- [S35 PCD](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061): original degree-two proof and degree-4+ gap.
- [Physical contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nine_wedge_cube_e61_20261129/CONTRACTION.md): actual path blocks, not spectral proxy.
- [Even graph cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): binary parity depends on named intersections.
- [Peer marked spin Fourier bound](https://github.com/eliottcassidy2000/each-problem/commit/c6caca33e09a26b8ba55b934d1f41f80be4f571a) uses even paths for switching; here the markers permit odd paths but impose an extra shuffle constraint.
- [Peer three-hub overlap witness](https://github.com/eliottcassidy2000/each-problem/commit/e15852dafa0b13e52c6dabbb7c682502958e44fd) also shows necessity of a joint register, for a different conditional distribution.

Open: average squared multipoint position coefficients by degree and mark count; signed off-diagonal transfer with named distinct start/end constraints. This is exact Walsh algebra, not a Chan–Pak or Hamilton extremal result.
