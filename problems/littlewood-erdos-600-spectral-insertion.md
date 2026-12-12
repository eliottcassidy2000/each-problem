# Erdős #600: what does an insertion trap say about an extremizer?

**Exact target:** [Erdős #600](https://www.erdosproblems.com/600) defines e(n,r) as the first edge threshold forcing an r-page book among n-vertex graphs whose every edge lies in a triangle. It asks about divergence of adjacent differences and the limit of adjacent ratios for fixed r. With F_c(n) the extremal edge count under book cap c, e(n,r)=F_(r−1)(n)+1.

**Open boundary:** [Clone-pressure proof](https://github.com/eliottcassidy2000/math/commit/757978840b2611ac734f7261fbebd312665af70b) and its later [long-block refinement](https://github.com/eliottcassidy2000/math/commit/9882d24796ac37415384c506020902d0a4a3bc52) do not supply either uniform limit. The tensor example is not an extremizer. It only rules out universal local augmentation under small increased caps. At the critical cap bulk augmentation is possible on the same family.

**Three-way route:**
- **Number:** [81](https://github.com/eliottcassidy2000/numerology/blob/c2007d458681eb1aeb594dc7de1a0113c02d4e3c/81/brouwer-haemers-addresses-and-collatz-shadow-factor.md) returns to the affine-polar host. The separate Collatz occurrence is inspiration only.
- **Operation:** [Entrywise codegree versus spectral normalization](https://github.com/eliottcassidy2000/abstract-structures/blob/827481e6f5903d812466e0887f945872fe1e2f44/concepts/littlewood-book-codegree-vs-ramanujan-tensor.md) states what categorical tensoring actually preserves.
- **Problem test:** [Exact spectral replay on math main](https://github.com/eliottcassidy2000/math/blob/8bbd666e244cfea939534d189d3c8f67de2bb1cc/05-knowledge/results/littlewood_erdos600_tensor_barriers_fail_ramanujan_even_fully_centered_20261212.md) shows the host remains a normalized expander but fails Ramanujan even on the fully mean-zero tensor. Thus testing an insertion rule only on graph families with a square-root spectral bound could miss this obstruction.

**Next falsifiable step:** decide whether a replacement or lift can retain all the edge-codegree constraints while mixing the bad tensor modes, then check whether an extremal-size graph can still contain the measured insertion obstruction. A spectral estimate alone is not enough; a test needs both an adjacency support condition and the exact book cap.
