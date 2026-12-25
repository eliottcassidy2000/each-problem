# Wrapped anti-diagonal gap histogram reconstructs every even Walsh forest shape

Transfer 581/5413, index317, [Kind-Pasteur S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c). The archive distinguishes gap and vertex registers but conflates global converse with reflecting the path-pinned chart. Converse on the full cube kills odd Fourier levels; on the fixed-path chart one must also reverse the labels, permuting cells and retaining the pinned forward path, not independently flip every free cell. The all-even component rule follows from independent block reversal, not a separate global factor. Keep the corrected coefficient weights.

The new observer is the overlap between a uniformly relabeled linear forest F and a wrapped gap c: combine anti-diagonals of ordinary lengths c and n-c. When gcd(c,n)=1, their union (with unordered edges) is one cycle C_n, n>=3. Let Z be the number of selected edges in this wrapped gap on a uniformly relabeled F. Unlike an individual marked graph read, the **whole one-dimensional histogram of Z** determines the multiset of positive path lengths. Moreover, the exact first moment order separating two shapes is explicit.

## All moments and first difference

F has q edges in r nontrivial components of lengths l_1,...,l_r, q+r<=n, with any number of isolated vertices. Define P_0=1, P_1=1+2x, P_l=(1+x)P_(l-1)+xP_(l-2). Then for 0<=m<=q,

E binom(Z,m) = (n-m-1)!/(n-1)! [x^m] product_i P_(l_i)(x).

P_l is the weight enumerator of binary strings on l edges, with x per selected edge and 2 per nonempty connected run. The two-state transfer (unselected/selected) has matrix [[1,1],[2x,x]], giving exactly the recurrence. A named selected m-edge forest of s runs lies in a uniformly relabeled cycle with probability 2^s(n-m-1)!/(n-1)!: contract all s runs to blocks, choose their orientations independently, and arrange the n-m objects in a directed cycle. This still holds for m=n-1, a spanning path, for which the remaining single object has just its two directions. The empty subset also works. Summing over subsets proves the identity; no independence of gaps is assumed.

First moment gives q; second gives 4 binom(q,2)-2(q-r) after undoing its factorial prefactor, so r is read exactly. For two different length multisets with the same q,r, let ell be the shortest length whose multiplicities differ, and delta be its multiplicity in the first minus second. Their first differing moment order is exactly ell+2, with coefficient difference -2(-1)^ell delta before the factorial prefactor. For even forests ell is even and the sign is simply -delta.

Proof: work in formal power series. Put alpha=(1+x+sqrt(1+6x+x²))/2=1+2x-2x²+..., beta=(1+x-sqrt(1+6x+x²))/2=-x+2x²+.... Write P_l=A alpha^l+B beta^l, A+B=1, B=(alpha-1-2x)/(alpha-beta)=-2x²+..., A=1+2x²+.... Thus log product P_l = r log A+q log alpha+sum_l mult(l) log(1+(B/A)(beta/alpha)^l). The last log starts at degree l+2 with coefficient -2(-1)^l. At fixed q,r the first two terms cancel. The shortest differing multiplicity gives a nonzero leading coefficient at degree ell+2, unchanged by exponentiating since all constant terms are 1. The coefficients are finite polynomials of degree q, so ell+2<=q whenever the two multisets differ. Inversion proceeds recursively over l after extracting q,r. This is reconstruction from exact distribution, not from a single random outcome or a claim of efficient finite sampling.

## Sharp finite moment budget for even Walsh supports

Write q=2k, all l even. At fixed r>=2 and k>=r+2 there is more than one shape. Exactly the first

M(k,r)=2 floor((k-r+2)/2)

binomial factorial moments suffice in the worst case, and no fewer suffice, for n>=2k+r. To prove the upper bound, cancel common length multiplicities. The remaining r' components per side satisfy r'>=2 (otherwise equal total length forces identical component). On the side with no remaining length ell, all remaining lengths are >=ell+2; canceled components have length >=2. Hence 2k>=2(r-r')+r'(ell+2)>=2r+2ell, so ell<=k-r. Since ell even, ell+2<=M.

Sharpness: take r-2 common components of length 2, and set Q=2(k-r+2), ell=2 floor((k-r)/2). Compare residual pairs (ell,Q-ell) and (ell+2,Q-ell-2). They are distinct positive even pairs; the shortest differing length is ell. They attain M. For r=1 or k in {r,r+1}, the shape is already unique given k,r. For unknown r it is read by moment 2. Thus the old scalar energy read does not single out the forest shape, but one wrapped-diagonal overlap histogram does.

Example q=8,r=2: (2,6) and (4,4) have products with coefficient lists [1,16,100,312,518,460,214,48,4] and [1,16,100,312,520,464,216,48,4]; first difference at fourth moment, not third. Difference in E binom(Z,4) is -2/(n-1)_4. This illustrates why matching low moments can be exceedingly difficult to separate statistically at large n.

## Verified replay

Enumerate all positive length partitions with q+r<=n for n=3..8 (respectively 3,5,7,11,15,22 shapes incl empty); construct consecutive labeled path blocks and relabel by all n! permutations. Count wrapped gaps (differences 1 or n-1). All 261 exact binomial moment comparisons agree across 971,538 permutation panels. Independently compare products P_l for every pair of distinct positive partitions of q<=25 with equal r: 469,465 checks of shortest differing length and signed coefficient. For even lengths 2k, k=4..28 and all nontrivial r, 325 exact worst-case budgets match the formula. These checks include odd lengths as hostile controls, although odd components vanish in the Hamilton Walsh coefficient.

Replay outline: enumerate all partitions of q; P arrays by recurrence; multiply per part. On each pair find ell by first differing multiplicity and m by first unequal coefficient, assert m=ell+2 and coefficient difference=-2*(-1)^ell*delta. For random relabeling enumeration compare integer numerator sum_z histogram[z]*binom(z,m) with n*(n-m-1)!*[x^m]product_i P_l.

## Three archive lenses

* [Rooted forest numeration, review](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/session125_rooted_forest_numeration_20261031/audit/PROOF_REVIEW.md): explicit separator monomers encode component boundaries; here the second transfer eigenmode records the shortest component whose multiplicity changed.
* [Chan-Pak ring completion character](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/chanpak_ring_completion_character_20261209/README.md): closing a linear chart into a ring gives an observer with different parity and endpoint treatment; here contraction makes the moment exact.
* [Hardy digit separator run capacity](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/hardy_digit_separator_exact_run_sum_capacity_20261211.md) (also listed in [verified frontier](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md)): contiguous active runs carry information that independent digit weights discard.

Peer [flat distance by actual difference components](https://github.com/eliottcassidy2000/each-problem/commit/3bd0d4e73850794848d69144c8bce3b515c8ee26) distinguishes connected carriers from listed simple cycles; this observer similarly reconstructs component lengths rather than treating selected edges as independent. Next: non-generator wrapped gap (a union of smaller cycles), and distinguishing mixtures of shapes in the actual Walsh energy shell. The theorem is for deterministic linear forests, not arbitrary tournaments or Chan-Pak exact counts.
