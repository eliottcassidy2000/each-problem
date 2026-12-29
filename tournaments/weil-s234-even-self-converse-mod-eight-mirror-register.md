# Transfer 604 — Nov 7 kind-pasteur S16 (index 5251): even self-converse mod-eight register and the first imbalance

Source: [S16, THM-4922](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/PROOF.md), [audit section 4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/audit/AUDIT.md). Odd-order H mod4 is exactly balanced; even-order H mod4 is always 1. Here is the next bit and an explicit negative answer to the even-order mod8 balance conjecture. **Proved identities and exact finite counterexample.** Not a first-creator coverage theorem.

## 1. Even order: the bit is a mirror-intersection count
Let T on 2m be self-converse with fixed-point-free anti-involution sigma (exists and all such involutions conjugate by the inherited odd-order automorphism argument). Let C be a directed odd cycle modulo rotation. The operation C* = reverse(sigma C) permutes these cycles, is an involution, and has no fixed cycle: a fixed cycle would have sigma-invariant odd support, impossible with no fixed vertex. Write M for the number of unordered mirror pairs {C,C*}, and D for the number of these with disjoint vertex supports. Then
  H(T) = 1+4(M-D) mod 8.
By the odd-cycle-packing formula H = 1+2 c_odd+4 p_2 mod8, where p_2 counts unordered pairs of disjoint odd cycles. Here c_odd=2M. The involution on disjoint-two-cycle packs has fixed points exactly the D mirrored disjoint pairs (individual fixed cycles are impossible), so p_2=D mod2. Hence H=1+4(M+D)=1+4(M-D) mod8. In particular the third bit is exactly the parity of mirror orbits whose supports intersect. This is sharper than counting arbitrary odd cycles or just halving the total; mirror intersections are indispensable.

## 2. Marked internal-bit cube has no full-degree term
Fix all arcs except the m internal arcs of the anti-pairs. Let x_i specify each internal arc direction. The actual integer H(x) is multilinear in these m bits, obtained by summing each vertex word's product of arc indicators. The coefficient of the full product x_1...x_m is ZERO, hence degree <=m-1. Only paths containing all m internal edges can contribute. Such a path orders m contiguous oriented pair blocks. Between two pair blocks the arc matrix (before relabeling rows by the second endpoint of its block) is [[a,b],[1-b,1-a]], which always pins exactly one of the two orientation bits: one entire row or one entire column is allowed. Each of the m-1 connectors therefore restricts at most one bit. In a fixed pair-block order an inconsistent set of restrictions contributes zero; otherwise at least one bit remains free. The full multilinear coefficient vanishes separately on each order. This is an integer cancellation, not merely a mod8 count. No low degree independent of m is asserted.

## 3. Complete marked and unmarked mod8 census
As in S16, the fixed anti-involution's centralizer G=C2 wr S_m has orbits in bijection with self-converse isomorphism classes (anti-involutions are conjugate under Aut). For labeled boards choose m internal bits and two independent bits for every unordered pair of pairs; the other two arcs are forced by anti-invariance. The population size is 2^(m^2).

Enumerate each board through m=4 by Hamilton subset DP mod8; for each frozen exterior chart count internal assignments with H=5 mod8, compute the F2 multilinear degree of (H-1)/4 by Boolean Mobius differences. Also independently enumerate G-orbits using the generating pair swaps and internal pair flips. Compare mirror formula directly by enumerating all directed odd cycles modulo rotation through order six.

Exterior chart census (hist maps number of H=5 assignments in a chart to number of such charts; degHist maps degree of the third bit to number of charts):
[
  {
    "m": 1,
    "hist": {
      "0": 1
    },
    "degHist": {
      "0": 1
    },
    "evenCount": 0
  },
  {
    "m": 2,
    "hist": {
      "2": 4
    },
    "degHist": {
      "1": 4
    },
    "evenCount": 8
  },
  {
    "m": 3,
    "hist": {
      "4": 64
    },
    "degHist": {
      "1": 48,
      "2": 16
    },
    "evenCount": 256
  },
  {
    "m": 4,
    "hist": {
      "4": 384,
      "8": 2688,
      "12": 1024
    },
    "degHist": {
      "1": 1024,
      "2": 1536,
      "3": 1536
    },
    "evenCount": 35328
  }
]

Orbit count (classcnt=[H=1,H=5] mod8; autHist key is size of stabilizer within the centralizer, NOT necessarily full tournament automorphism group):
[
  {
    "m": 1,
    "n": 2,
    "classcnt": [
      1,
      0
    ],
    "autHist": {
      "1": [
        1,
        0
      ]
    }
  },
  {
    "m": 2,
    "n": 4,
    "classcnt": [
      1,
      1
    ],
    "autHist": {
      "1": [
        1,
        1
      ]
    }
  },
  {
    "m": 3,
    "n": 6,
    "classcnt": [
      6,
      6
    ],
    "autHist": {
      "1": [
        5,
        5
      ],
      "3": [
        1,
        1
      ]
    }
  },
  {
    "m": 4,
    "n": 8,
    "classcnt": [
      82,
      94
    ],
    "autHist": {
      "1": [
        77,
        91
      ],
      "3": [
        5,
        3
      ]
    }
  }
]

Mirror replay:
[
  {
    "n": 2,
    "count": 2
  },
  {
    "n": 4,
    "count": 16
  },
  {
    "n": 6,
    "count": 512
  }
]

Thus even-order mod8 balance holds at orders four and six, but already fails at eight: **82 vs 94** SC classes. In the labeled fixed-involution population at eight the split is 30,208 vs 35,328. More strongly, for 384 exterior charts only 4 of 16 internal-bit assignments have third bit 1, and for 1,024 charts 12 of 16 do. So even the exterior-fiber-wise involution from the odd-order mod4 theorem cannot be extended to this bit. At order two the trivial exception is H=1.

## 4. Exact SCC and strong-board consequences
An SC tournament's SCC sequence is reversed by any converse isomorphism. The paired SCC factors contribute a square of an odd integer to H, therefore 1 mod8. If no central component exists then H=1 mod8. Otherwise when ambient order is even, the central component is itself an even SC strong board and H mod8 equals that component's count. For even orders write S_m as the number of SC classes of order 2m, A_j as the number of all unlabeled tournaments of order j (A_0=1), B_m as SC strong class count with B_0=1 meaning no center. Then
  S_m = sum_(j=0..m) A_j B_(m-j).
The outer paired SCC sequence is freely determined by the tournament on the first j vertices of the ordinal sum. The identical convolution holds for the signed class difference D_m=#(H=1)-#(H=5), with B replaced by the strong-center signed difference and the empty center +1. From A_0..4=(1,1,1,2,4), S=(1,1,2,12,176) and D=(1,1,0,0,-12), the positive-size strong SC populations are B_1..4=(0,1,9,162) and signed differences (0,-1,-1,-14). In particular the imbalance at order eight persists even on strong boards: 74 vs 88. This is an exact deconvolution from the full class counts, not another enumeration.

## 5. Two-vertex gates preserve mod8 on every even core of size >=4

For any tournament U of even n>=4, the ordered two-path cover read P_U(2)=sum_{S subset V} H(U[S]) H(U[V minus S]) is divisible by 8. Pair complementary subsets, take products mod4 (H=1+2c_odd mod4 for every subset, including empty H=1), and then double. The total contribution of the constant terms is 2^n. The remaining term is 4 times sum over unordered partitions of the number of odd cycles entirely in one shore. Every specific odd cycle of length k is in a single shore in 2^(n-k) unordered partitions; this is even because n is even. Hence 8 divides P_U(2). The inherited gate law H(Gamma U)=H(U)+P_U(2) proves preservation. Source/sink padding keeps H exactly. Both operations retain self-converse status by extending the anti-involution across the two new apices; the gate always yields a strong board if the core is nonempty. Starting from the two order-four SC classes (counts 1 and 5), gate iteration gives both residues on strong SC tournaments at every even order >=6. The two residues also propagate as labeled charts under paired padding, without implying balanced class counts globally.

Scope: exact next-bit observable, integer full-degree cancellation, smallest nontrivial even-order imbalance, and all-order propagation of both residues on strong boards. No asymptotic class split or all-order first-creator result.
