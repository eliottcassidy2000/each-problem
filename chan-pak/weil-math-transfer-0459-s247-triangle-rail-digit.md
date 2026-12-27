# Transfer 459 / 5415 (main S247): the marked triangle rail's first surviving ternary digit

Source: pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session247_metagraph_weave_20261110 (marked/PROOF.md, gluing/PROOF.md, transfer/PROOF.md, carry/PROOF.md and SYNTHESIS.md). S247's charge-free affine cubes, gauge and safe-token slice, three-window gluing and budget decoder are inherited. We extend the charge theorem to a sharp physical rail obstruction and its exact digit law.

## A refined leading-digit lemma

Use the one-root ordinal formula (S247 marked Theorem2), with h,Q,E,S,D,A,B as defined there. Suppose k≥2 modules have v_p(h_i)=1, p|Q_i and p|A_i,B_i for all i, regardless of the cut. Let u_i=h_i/p. The first possible digit is

H/p^(k−2) ≡ Σ_{i<k} E_i S_(i+1) ∏_{j≠i,i+1} u_j  (mod p).

Indeed the start, end and same-module terms contain k−1 factors h. Each adjacent E*S term contains k−2. For a distant term B_r A_l, the outside h and intermediate Q together supply k−2 factors p, and A,B supply two more. Hence every term is divisible by p^(k−2), and only the adjacent contacts contribute its first digit. This is a marked local sum, not an independent module histogram.

## Uniform C3 modules: a sharp all-order result

Let T consist of k ordered directed triangles (all arcs earlier→later) and one root beating t_i vertices in triangle i, where t_i∈{1,2}. Each block is strong and has both in/out contact with the root, so T is strong. Cyclic rotation shows only t_i matters for its response. For C3, h=3,Q=12,E=3−t,S=t,D=2,A=3(3−t),B=3t. These follow by inspecting one-, two- and three-vertex subsets; in particular each vertex of the triangle has one incoming and one outgoing arc.

For k≥2 the formula is exactly

H/3^(k−2) = 3(t_1+3−t_k)+6k
 + Σ_{i=1}^{k−1}(3−t_i)t_(i+1)
 + 9 Σ_{1≤r<l≤k} t_r(3−t_l)4^(l−r−1).

In particular H/3^(k−2) ≡ −Σ t_i t_(i+1) (mod3).
Thus the lower bound k−2 on v3(H) is sharp at every k≥2 even under strongness. Set every t_i=1: if k−1 is not divisible by3 this suffices. Otherwise switch t_1 to2, changing exactly one adjacent product by1.

There is an exact full first-digit histogram. Under the 2^k named size patterns, the k−1 products t_i t_(i+1) mod3 are independent uniform ±1: initial t_1 and successive products recover all t_i uniquely. Write r=k−1. The zero residue count is 2(2^r+2(−1)^r)/3, and each of the two nonzero residues has count 2(2^r−(−1)^r)/3. This follows from the three-character sum 2^r, (−1)^r, (−1)^r. In particular fraction with exact minimum valuation tends to 2/3, and no fixed positive proportion of root marks recovers a missing prime residue once k≥3 (all H divisible by 3). This is a histogram of named root-contact sizes, not isomorphism classes.

## Implication for vertical gluing

Appending triangles after a single fixed core, retaining just one root, cannot indefinitely give the entire odd numerical window. The inherited charge theorem already predicts divisibility after three charged triangle modules; the new formula says exactly which neighboring contacts can keep the charge at its minimum for the triangle-only rail. Even while optimizing the root marks to make all three normalized residues occur, the absolute 3^(k−2) charge grows. A window-producing rail needs fresh marked interfaces or primitive-charge modules, not a larger number of phase seeds.

Independent literal endpoint-subset Hamilton dynamic programming verified all 28 size patterns at k=2,3,4, obtaining digit histograms [0,2,2], [4,2,2], [4,6,6]. All-order result rests on exact response formula and the product bijection, not these checks.

## Three historical connections
- 07-reflections/the-half-tiling-is-an-abelian-square-complex-the-metagraph-is-an-anti-LTC-and-cut-cycle-is-alexander-duality-kps.md (marked seams rather than totals).
- 05-knowledge/results/pants_boundary_holonomy_20261011b.md (local contacts plus genuine gluing).
- 01-canon/theorems/THM-2176-gordian-continuation-profile-and-interaction-cocycle.md (equal scalar readings can lose the next mark).
Peer S92w 82b1d84740ad4019064a7c774334394064e09631 finds a separate first surviving rooted p-adic bit through divisor channels. Here the first surviving bit is an adjacent signed product, not a Burnside cycle statistic.

Chan–Pak remains open. No all-order physical window continuation, prime classification or necessity of this rail model is asserted.
