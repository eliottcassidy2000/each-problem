# S83 transfer — complete partition round-trip classification

Source: [session close](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a) and actual full [partition script](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/partition_bridge_23.py). The other sporadic-group script is not claimed read here. The old numerical bridge p(5)=7, q(7)=5 is genuine but it is not an endomorphism of tournament graphs.

## Complete reciprocal classification
Write p(n) for ordinary partitions and q_b(n) for partitions with each multiplicity strictly below b, b>=2. Then for positive n,
q_b(p(n))=n iff
* n=1, arbitrary b;
* n=2, b>=3;
* n=3, b>=4;
* n=5, b=2.

Consequently p(n)=m, q_b(m)=n has no additional solutions. The reverse composite fixed points are exactly m=p(n) for the listed cases. In particular the only nontrivial distinct-partition round trip is 5↔7, exactly as the archive suspected from the first values.

Proof. q_b(m)>=q_2(m). Distinct partitions consisting of one or two parts alone contribute ceil(m/2). For n>=7, p(n)>=2n+1: p(7)=15, injection by adding a part 1 from n to n+1, and at least the two new partitions (n+1),(n−1,2) have no ones. Thus q_b(p(n))>=n+1 for all n>=7. For n=6, p(6)=11 and q_2(11)=12, so even the minimum exceeds 6. For n=4, p(4)=5, q_2(5)=3, q_3(5)=5, and monotonicity in b rules out a tie. For n=5, p(5)=7 and q_2(7)=5; q_3(7)>5 by adding the valid nondistinct partition 3+2+2. For n=1,2,3 directly enumerate partitions of 1,2,3. This proves all cases with no analytic asymptotic. Also p(n)=n only n=1,2,3: p(4)=5 and the same increment bound ensures p(n)>n thereafter.

## Correcting the restricted partition claim
The actual S83 allowed parts start 2,3,5,6,7,10. The seven partitions of 10 are
10; 7+3; 6+2+2; 5+5; 5+3+2; 3+3+2+2; 2+2+2+2+2.
Thus p_T(10)=7, not 5. The script's dynamic program confirms the former, while its hardcoded narrative prints five. Similarly p_T(6)=3 (including 2+2+2), p_T(8)=4, p_T(9)=5. The named support, not the numerical match, controls the result.

The same finite table explicitly separates the two notions of monotonicity: p is strictly increasing after n=1; q_b(p(n)) can cross the diagonal near the bottom, but the elementary two-part injection rules out any later returns. This is analogous to the finite Smith threshold distinction, where all marked coordinates must survive and not merely a scalar count. No conclusion about whether 7 and 21 are the only missing Hamilton path counts follows.

## Archive lenses and further direction
[Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) supplies the distinction between actual fibres and aggregate counts; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests classifying round trips exactly; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) suggests retaining the actual part bank. For Chan–Pak, the useful next question is whether a *literal construction* of tournaments indexed by partition diagrams realizes a specified count; the numerical round trip alone is not such a construction.
