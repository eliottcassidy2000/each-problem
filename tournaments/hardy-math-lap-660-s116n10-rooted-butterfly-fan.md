# S116n10 transfer: ordered butterfly fans and a strict binary rearrangement law

Source: [telescoping butterflies, S116n10](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7). This source's Sylvester-product analogy is not an identity for Hamilton counts, and permutation composition is not automatically a legal Hamilton-path move. Here is a literal, all-order binary chart where overlap can be priced exactly.

## The rooted transitive shore

Let the nonroot vertices be 1,...,n, oriented i→j iff i<j, and let s_i=1 mean root→i (otherwise i→root). A Hamilton path is uniquely a subset L of the shore, listed increasingly, followed by root and the complement increasingly. It is admissible iff L is empty or its maximum has bit 0, and its complement is empty or its minimum has bit 1.

Consequently, with A={i:s_i=1}, B={i:s_i=0}, and a_AB the number of adjacent 10 patterns,

H(s)=2^n−Σ_{i∈A}2^(i−1)−Σ_{j∈B}2^(n−j)
     + a_AB + Σ_{j∈B,i∈A,j<i}2^(i−j−1).

Proof: subtract the choices whose left maximum i is in A (2^(i−1)) and whose right minimum j is in B (2^(n−j)). For both bad events, if j<i the positions below j must be left and above i right; the middle i−j−1 bits are free. If i<j then the only possibility is j=i+1, a literal adjacent 10 pattern; all bits are forced. This is inclusion–exclusion on actual path endpoints, not a sum over arbitrary permutations.

Every cyclic triple contains root, and the number C is the number of ordered 10 pairs, not just adjacent ones. Every Hamilton cycle corresponds to the unique increasing nonroot path, closed at both endpoints, so it exists exactly when s_1=1 and s_n=0 and is then unique. For that nonempty strong sector, the cycle visits every vertex and certifies strong connectivity.

## Strict rearrangement

For adjacent 01 at positions i,i+1, change it to 10. The increase in H is
  [2^(i−1) − Σ_{j<i,s_j=0} 2^(i−j−1) − 1_{i>1,s_(i−1)=1}]
+ [2^(n−i−1) − Σ_{k>i+1,s_k=1} 2^(k−i−2) − 1_{i+1<n,s_(i+2)=0}].
Indeed the central inversion contribution 1 before the swap is replaced by the adjacent-pattern contribution 1 after the swap; other changing pairs decrease by the indicated sums, and the only other lost adjacent 10 contacts are those at the two outer boundaries. Each bracket is at least 1 by a geometric series (if its indicator is one, the nearest term of weight one is absent from the sum). Thus this swap strictly increases H by at least two, while increasing C by exactly one.

For prescribed counts a,b>0, H is uniquely maximized by 1^a0^b, with H=2^(a+b)−2^a−2^b+3, and uniquely minimized by 0^b1^a (transitive, H=1). Over all nontrivial bit strings of fixed length, the maximum occurs precisely at the balanced split |a−b|≤1. The all-constant strings have H=1; for n≥2 they cannot maximize. This is an extremal theorem within the one-feedback-vertex chart, not for arbitrary tournaments.

## The overlapping flower

Take s=(10)^r. There are r marked directed triangles through the root, one per petal; they overlap in that root, and there are exactly C=r(r+1)/2 cyclic triples after including the cross-petal contacts. The exact Hamilton count is
 H_r=(4^(r+1)+6r+5)/9,
 H_0=1, H_(r+1)=4H_r−2r−1.
For example, the two bad endpoint masses are each (4^r−1)/3. Their common mass consists of r adjacent 10 contacts plus Σ_(1≤j<i≤r)4^(i−j−1)=(4^r−1−3r)/9. Substitution gives the formula. The first values are 1,3,9,31,117,459,1825; the order-seven flower gives exactly 31, not seven. There is one Hamilton cycle for r≥1. Prefix deletion of one whole petal leaves the same smaller flower; arbitrary vertex deletions need not preserve either endpoint condition.

By contrast disjoint strongly connected triangular blocks ordered one-way have Hamilton count 3^r, by the mandatory block concatenation. These two families already disagree at r=3: 27 versus 31. Both use the same initial three marked triangle generators, but their physical contacts are distinct. Neither is the Sylvester sequence. The two-vertex transpose of a 01 seam is a genuine strict monotonic move in this chart, unlike an arbitrary composition of cyclic permutations.

## Exact replay

Enumerated every binary word of lengths 0–11 and every left subset (5,592,405 checks); all agreed with the inclusion–exclusion formula. Checked every adjacent 01 in every word of lengths 2–12 (20,481 swaps), exact derived improvement and minimum two. Checked the flower formula through r=15. Additionally fixed two named directed triples 012 and 034 at a shared root and enumerated all sixteen choices of their four cross arcs, all 120 permutations per choice. The resulting path counts are 9 (2 boards), 11 (4), 13 (6), 15 (4). Thus physical overlap is not a universal fixed increment. A choice of all four cross arcs pointing from the earlier petal to the later one realizes the flower. These are exact finite verifications of the proof, not extrapolation.

Archive connections: [S116n8 chamber geometry](https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9) distinguishes physical chamber incidence from the count; [S116n9 forced-closed seven-path chart](https://github.com/eliottcassidy2000/math/commit/5e58849ecd43b2d0aa5ddb8baf2db9e61ae75df7) supplies a different literal obstruction, while the [S116n7 Fano ordered-pair carrier](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2) reminds us to retain the named orientation. These are pins to related archive sessions, not claims of equivalence.

The next problem is to retain both binary shore interfaces with two feedback vertices: it is no longer sufficient to read just the maximum and minimum of a subset, because the middle segment between the two roots needs both endpoints. Could the paired interface give an exact monotone exchange rule there? No Chan–Pak, Collatz, or unrestricted tournament extremum is claimed.
