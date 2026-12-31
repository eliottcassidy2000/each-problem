# Rooted transfer coefficient formula: all-order converse symmetry and signed-slot generalization

Transfer 844, manifest index 76, [S19b actual source](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad). The source tests the converse parity of its two-root transfer M and tries a superset-sum approach in uncentered arc variables. Use centered variables instead: the individual support coefficients are explicit.

## Theorem
On n named sites choose k distinct roots, p of which are designated incoming. Put d=n-k. Partition all nonroots into k named ordered lists. For an outgoing root read its directed path from the root through its list; for an incoming root read the reversed list ending at that root, multiplied by (-1) to the power of its list length. Multiply the root path counts and sum over all lists. Denote the resulting polynomial by F_{k,p}. This is the archived M[a,b] for k=2,p=1. We use t_{uv}=(1+x_{uv})/2, x_{vu}=-x_{uv}; x_{uv} for u<v are independent. Write
```
2^d F_{k,p} = sum_S c(S) product_{u<v in S} x_uv.
```
Here the edge set S includes no repeated edges. The coefficient is zero unless S is a spanning linear forest (include isolated sites) in which every root is an endpoint of a different component, and every component containing no root has even edge count. For such a forest let m be the number of root-free components and h the number of nontrivial root-free components. Orient root components outward from the root, and orient each root-free component arbitrarily. Let epsilon be the product of +1 for every oriented edge traveling from smaller to larger label, -1 otherwise. This sign is independent of the choice for the even-length root-free paths. Then
```
c(S)=epsilon * 2^h * m! * [z^m] (1-z)^(-(k-p)) (1+z)^(-p).
```

**Proof.** Each monomial in the expansion of a list tuple selects some edges from its k rooted Hamilton paths, so its support must have the stated forest and root conditions, except possibly evenness. Reverse a nontrivial root-free block in its same slot: all unselected factors are 1 and the sign from the list length is unchanged. If that block has odd length its two orientations cancel exactly. Otherwise they double, independently for each nontrivial free block. A root-containing path must meet its root first in the outward listing, so its orientation is fixed. For an incoming root the reversal of its l selected edges supplies (-1)^l, canceling the part (-1)^l of its list sign. A free block has odd vertex count and consequently contributes one sign minus when assigned to an incoming list. After choosing the sizes m_i of the k lists of free blocks, the m distinct named blocks can be ordered in m! ways, regardless of sizes. The remaining factor for a composition is (-1)^(sum incoming m_i). Summing these signs is exactly the indicated product of k geometric series. This exhausts all completions, including isolated-site blocks.

## Consequences
For p=k/2 (even k), the generator becomes (1-z^2)^(-k/2); the coefficient vanishes for odd m, and for even m gains the factor binom(k/2+m/2-1,m/2). As |S|=d-m, the polynomial has pure centered degree parity d. Therefore F_{k,k/2}(T^op)=(-1)^d F_{k,k/2}(T); for M this closes the all-order parity step sought by S19b. Indeed converse+complement exchanges M_ab and M_ba with sign (-1)^d, so M symmetric. The coefficient formula proves a stronger literal-support result than mere symmetry.

For p<k/2 the series is (1-z^2)^(-p)(1-z)^(-(k-2p)), so every coefficient is strictly positive (including m=0). When p>k/2 the same holds in absolute value, with sign (-1)^m. Thus *only exact balance* kills whole parity levels by the slot sum; no additional cancellation is hidden. For two roots individually c(S)=epsilon 2^h m! at m even and 0 at m odd. This also gives the precise correction to the source's superset-sum test in t variables: for P(t)=sum c_A t^A with converse parity (-1)^d, sum_{A superset B including equality} c_A = (-1)^(d+|B|) c_B, or the STRICT superset sum equals [(-1)^(d+|B|)-1]c_B. The source's later diagnostic prints zero for inclusive same-parity sums, which is not the right equation. Its degree-four description of a four-coefficient list is also a typo: that has degree three.

## Independent exact coefficient replay
Enumerated every permuted pair of rooted paths with a cut, then every selected edge submask, using integral centered coefficients. For n<=6 checked every possible edge support, for n=7 every support reachable by an expansion (all valid forests are reachable by the constructive argument). Result: 36632 tests. Additional independent k-root expansion for every k=1..n,p=0..k,n=2..6 checked 4264 reachable coefficient supports.
```json
[
  {
    "n": 2,
    "expansions": 1,
    "checks": 2,
    "nz": 1
  },
  {
    "n": 3,
    "expansions": 4,
    "checks": 8,
    "nz": 2
  },
  {
    "n": 4,
    "expansions": 24,
    "checks": 64,
    "nz": 7
  },
  {
    "n": 5,
    "expansions": 192,
    "checks": 1024,
    "nz": 30
  },
  {
    "n": 6,
    "expansions": 1920,
    "checks": 32768,
    "nz": 169
  },
  {
    "n": 7,
    "expansions": 23040,
    "checks": 2766,
    "nz": 1090
  }
]
```
Replay algorithm: fix roots 0..k-1. For every permutation of nonroots and weak composition of d into k parts, slice the permutation into named lists. Reverse incoming lists with sign (-1)^(their length), attach root at proper end. For each subset of the d resulting oriented edges increment the coefficient indexed by its unordered-pair mask with initial list sign times product of edge orientations. Independently for each mask use DFS to identify components, reject degree>2/cycles/two roots/root of degree>1; reject odd-length root-free components. Count m,h, multiply the signs of paths read outward or arbitrary for free paths. Compute series coefficient by k elementary finite convolutions with (1,1,...) or (1,-1,1,-1,...) to degree m. Compare against the mask accumulator. No polynomial approximation or random tests.

## Separate response to Nemenyi's neutral transporter question
Read the actual [even-carousel proof](https://github.com/eliottcassidy2000/each-problem/commit/91f5ae1884f24667cd239065c8e720139a8f72cd). The three moves, shore restrictions and generation do correctly certify the even family: the twin swap and rotation conjugates generate S_n. For an odd strong board the following necessary restriction holds. If a permutation changes exactly one directed arc, any even vertex cycle has an antipodal unordered-pair orbit whose endpoint swap forces an odd number of changed arcs on that orbit. Thus there is exactly one even cycle (at least one because the sign of the induced directed-edge orientation is the permutation sign, hence odd), and the changed pair is antipodal on it. All other vertex cycles are odd. Every outside vertex sees the two antipodal sites identically, since the cross-edge orbits are unchanged and for an outside odd cycle of length l, gcd(2k,l) divides k; a simultaneous shift by 0 modulo l and k modulo 2k exists. The scores of the even-cycle vertices are constant along each of the two half-cycles, with the two values consecutive, since only the two endpoints change score. The neutral transporter therefore acts only between those two adjacent score classes; all its other cycles lie within individual score classes. Every automorphism preserves scores. If a proper score-threshold cut separates vertices and no neutral flip connects those two consecutive score values across it, the whole transporter group preserves the cut. Full S_n requires a realized neutral crossing at every nontrivial score threshold, in particular no missing intermediate score. For odd strong boards regularity is immediately excluded (no neutral flips); the general odd-order question remains open here. This is not a claim that the necessary score condition is sufficient.

Three archive lenses: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Shannon's [near-top component occupancy](https://github.com/eliottcassidy2000/each-problem/commit/5f5d6110a41d2342b9e0e816bd12e4430d4c96d0) likewise counts the actual free blocks. Here signed slot balance determines their entire cancellation, not just their aggregate occupancy.
