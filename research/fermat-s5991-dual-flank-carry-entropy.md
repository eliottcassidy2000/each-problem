# S5991: exact branching entropy of the equal-length dual-marker carry bank

Source [dual marked flanks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_dual_flank_followup_20261117/README.md). It gives dual-marker equal-P₂ physical sevenfold pairs and O(sqrt X) capacity for a fixed marker bank. For the two specified unequal-marker examples we recover complete digit language growth, not just one pump. In the larger example we prove a sharper exponent for actual physical address presentations.

## Exact graph compiler

The equality of the full two-cover register reduces to Σ_j(Aw_j−Bu_j)(3/2)^j=C, with little-endian binary digits. Carries satisfy c'=2(c−Aw+Bu)/3 and are integral for every accepting solution by the source denominator argument. The two marker systems are

    small: (A,B,C)=(11,9,2);
    large: (8321,9789,2816).

A reachable integer carry lies in [min(C,−2A),max(C,2B)], by the contracting affine update. All are even. BFS from C enumerates the complete finite directed graph:

    Q=[C]; G={}
    for c in Q (including new entries):
      G[c]=[]
      for u,w in {0,1}²:
        v=2*(c−Aw+Bu)
        if v divisible by 3:
          G[c].append((v/3,u,w))
          append v/3 if new
    live={0}
    repeat add c if any edge from c leads to live until unchanged

The final carry-zero padding is discarded. This construction is an exact equivalence: every accepted path telescopes to the prescribed sum.

For the small system there are 10 reachable states, 12 edges, and just three live states. The live edges (u,w) are 2→−6 (0,1), −6→2 (1,0), 2→0 (1,1), 0→0 (0,0). Thus the whole canonical language is (01,10)^k followed by (11), where each pair is one little-endian digit column. This gives precisely the archived u=(5·4^k−2)/3, w=(4·4^k−1)/3, one pair per length 2k+1, no other word. Its raw physical capacity is Theta(log X).

## Large system: a primitive 7086-state branching core

For (8321,9789,2816) the same compiler yields 10,623 reachable states, 14,176 edges, 7,087 live states. All 7,086 nonzero live states form ONE strongly connected component: forward search from C within live reaches all 7,087 including zero; reverse search from C within live reaches exactly 7,086 (all except zero). The last nonzero carry before acceptance must be −1468=A−B, with digit column (1,1), because the other two nonzero exit possibilities A and −B are odd; zero has only zero padding. Thus every first-accepting word has both leading digits 1, as required for equal positive lengths.

Let M be the nonnegative integer adjacency matrix on the nonzero live SCC, retaining digit multiplicities. Its period is 1: after BFS assigning directed distances dist(c) from 2816, compute gcd over internal edges dist(c)+1−dist(c'); exact result 1. The numbers of canonical equal-length address pairs at length m are therefore

    a_m=(M^(m−1))_(2816,−1468).

By irreducibility + period one, Perron–Frobenius gives a_m ~ K λ^(m−1), λ=ρ(M), K>0. The complete graph and all claims are reproducible from the short BFS above and standard DFS/BFS; no large code dependency.

For a certified spectral bracket use x=M^200 1 and y=Mx, componentwise integer operations with no rounding. Exact minimum and maximum ratios y_i/x_i are

    2776640313898654367634265 / 2077115253517418587400084
    593238415816313510802931 / 443782565675235574191079.

The Collatz–Wielandt bound (multiply componentwise inequality by the positive left Perron vector) places λ between these rationals. Hence λ≈1.336777200592 and the exact exponent below is α=log_4 λ≈0.209379516416. The 100-step bracket is already 1.3367750562<λ<1.3367792229.

## Physical capacity theorem

The source proves H>=uw−1 on either raw host, so at equal m-bit addresses H>=4^(m−1)−1. Conversely H=O(4^m) uniformly: all joins of the fixed blocks before the apex are ordinal, hence deleting the apex splits a Hamilton path into at most two runs through any one transitive word. On each word, assignment of vertices to these ordered runs costs at most 2^m (their order is unique). All remaining marker and center vertices and apex form a fixed finite skeleton; each contributes only boundedly many choices. This bounds H by a constant times 2^(2m), independently of the address. The same bound holds for the reflected mate. Consequently the number of physical matched address presentations with both raw counts <=X is Theta(X^α): sum a_m through floor(log_4 X−constant) for the lower bound and through ceil(log_4 X+constant) for the upper. This is strictly sharper than the source O(sqrt X).

For the sevenfold reader with j arbitrary ordinal pads, the source P₂>=constant·2^(j+2m) gives the upper bound O(X^α) after summing a geometric series in j. We do not claim the same lower bound for reader outputs (P₂ may grow faster), or even for distinct raw counts: different addresses may produce identical H. The balanced identical-profile u=w bank is NOT covered by this sharpened exponent and may reach the older sqrt-scale presentation bound.

The small pump and large SCC demonstrate that the same rational-base compatibility equation can have zero entropy or positive entropy, depending on actual named profiles. Three archive hooks: 2816→−3670→−1468→0 equal-length carry, exactly balanced (19,256,1611,404) ports with end counts 10/7, and two-prime sevenfold pair 727856618568540689/803. Opus S130 nonforest weight selection and Kaczynski S153 exact congruence language provide analogous finite-state compiler distinctions. This result prices physical address capacity, not universal Chan–Pak.
