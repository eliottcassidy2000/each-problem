# Sierpiński norm-class obstruction: arbitrary local subset-sum blocks

This extends the oriented norm/zero-sum obstruction and the pair-swap threshold to higher order local class reads. No new positive prime witness is claimed.

Let G be a finite abelian group, |G|=h, and (c_i)_{i=1}^r a minimal zero-sum sequence (full sum zero, no nonempty proper zero-sum subsequence). For any partition into at least two nonempty blocks B_j, let Σ(B_j) be its distinct subset sums including empty and full. Then

    Σ_j (|Σ(B_j)|−1) ≤ h.                 (1)

Proof: arrange blocks consecutively. In block j translate every subset sum by the total of preceding blocks, but omit the full block sum. The full sum is distinct from all other subset sums because any proper nonempty complement with sum zero would contradict minimality. For distinct blocks, any two selected partial sums can coexist as actual partial sums of one permutation: place the chosen subset first in each block, then the rest. Their partial sums cannot agree, because their intervening terms are nonempty and proper (the full final sum was omitted). Thus the translated sets are pairwise disjoint in G. Count them. Unlike an aggregate multiplicity, (1) reads all subset-sum coincidences inside each named block.

A pair of distinct classes gives 4 distinct subset sums and tariff 3 instead of its length 2. Equal pairs give tariff 2. This recovers the pair-swap bound (which is independently known). A block of three pairwise distinct classes has distinct singles, distinct double sums, and distinct empty/full sums. The only possible collisions are a=b+c, b=a+c, c=a+b. In an odd-order group at most one can hold: two imply 2 times the remaining nonzero class is zero. Thus the tariff is at least 6 instead of 3. In a cyclic even-order group at most two can hold (three imply all three distinct nonzero elements are 2-torsion, impossible in a cyclic group), so tariff at least 5. These claims require the block to be proper; for r=3 the separate whole-sequence trivial bound applies instead.

Let m_1,m_2 be the two largest class multiplicities (missing multiplicity=0). The largest number of disjoint triples with three distinct classes is

    t = min(floor(r/3), floor((r−m_1)/2), r−m_1−m_2).

Indeed t boxes each need 3 distinct colors, so total available capacity is Σ_i min(m_i,t); the three inequalities are equivalent to this capacity being ≥3t, as may be seen by considering how many colors have m_i>t. Assign via bipartite integral max-flow from colors to boxes (each edge capacity 1, each box capacity 3): for q≤t boxes the available capacity Σ min(m_i,q) is ≥3q by concavity. Thus for r>3, packing these triples and making all remaining entries singleton blocks gives a necessary condition

    r+3t ≤ h (odd-order G),  r+2t ≤ h (cyclic even-order G).

In particular when three-class triples pack all but at most two entries, the abstract factor-count threshold drops almost to h/2 in the odd case (rather than h); no estimate on the actual class diversity is inferred. The mixed block tariff (1) also retains pair and triple improvements simultaneously.

## Application to the fixed prime-coefficient lanes

For a given N=k·2^n+1 and quadratic norm α=1+2^floor(n/2)√(−d), d=k for even n and 2k for odd n, use the oriented prime-power ideals dividing (α), in the appropriate quadratic integer ring. Assume exactly the setting in which the oriented blocks correspond to all primitive roots (N coprime to the discriminant) and primitive principal norm roots detect factors. Their classes sum zero. In G=Cl/Cl[2], a proper nonempty zero-sum selection flips those blocks and yields an inequivalent principal norm root, hence a proper rational factor. The block tariff is a certificate whenever the actual marked quotient class sequence is known, even below the original h factor-count threshold; it cannot be applied merely from h or from an unmarked count. With a known divisor composed of several whole prime-power blocks, use its quotient class for that actual aggregated block (the group sum). No necessity of a second root for all composite N follows, and no smallest Sierpiński proof follows.

## Replay

Exhaustive sorted minimal zero-sum sequences for Z/m, 2≤m≤11: 784 sequences, 3426 two-block subset-sum checks, 102 distinct zero-sum-free triples in odd cyclic groups, all passed. The proof covers every finite abelian group for (1), not merely the replay.

Independent signed-center scan for all five unresolved k=21181,22699,24737,55459,67607, 2001≤a≤3000: after sieving every odd prime ≤50000, the survivors of N=k+2^a were 11,3,14,13,4 respectively. All failed Fermat base 2. This negative finite search does not exclude higher signed centers and has no bearing on positive prime occurrence.

The useful next experiment is to capture a small bank of whole prime-power blocks (or known coprime composite divisors) in an actual candidate and test (1) / its zero-sum witness directly. No claim that class ranks can replace primality tests.
