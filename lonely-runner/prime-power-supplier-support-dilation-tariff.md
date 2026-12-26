# Prime-power supplier support decomposition of the all-subset dilution tariff

The [all-subset dilution theorem](https://github.com/eliottcassidy2000/each-problem/commit/34108a5d8248ccc4fd8371ff7c2eb7e15d8fc295) gives the conditional necessary inequalities on r≤6 outsider orders q_i, with d=lcm(q_i). For every nonempty remaining subset U, its reduced orders are v_i=q_i/gcd(q_i,lcm_(j outside U)q_j), and sum_(i∈U) ceil(2v_i/13)/v_i≥1. This note gives an exact alternative certificate without recursion on predecessor order tuples.

## Supplier support coordinates

For each prime-power level p^h dividing d, mark its supplier set S_(p,h)={i:v_p(q_i)≥h}. Levels for each p form a nested chain of nonempty supports. None is a singleton, by testing the one-remaining-outsider duty. Group equal supports into m_S, the product of the prime labels at every level with that support (multiplicity retained). Then
```
q_i=product_(S contains i) m_S
d=product_S m_S
v_i(U)=product_(S subset U, i in S) m_S.
```
Conversely a bank of positive integers m_S on nonempty supports of size≥2 gives such an exact chain iff supports carrying the same prime are nested; repeating a prime at the same support corresponds to successive levels. This is an invertible marked coordinate system. A remaining set U not equal to the union of all nontrivial contained supports has an i with v_i=1, automatically paying its entire duty. Other rows require the exact joint tariff, not independent primewise inequalities.

## Exact layer compiler

Process support cardinalities k=2,...,r. Within each U of size k, all proper support weights are known. Let b_i=product_(S proper subset U,i in S)m_S. The row uses v_i=m_U b_i. Necessarily some v_i lies in E_k={v≥1:k ceil(2v/13)≥v}; this set is finite and known from the original proof. Therefore enumerate only m_U=1 or v/b_i when v∈E_k and b_i divides v. Keep those choices passing the exact integer duty, and enforce that the largest previous support of each reused prime lies in U. Equal-cardinality supports affect only their own current rows; their joint constraints are the prime-chain comparisons. Later, strictly larger supports cannot alter this row.

After a complete cardinality layer, sort the partial q tuple and deduplicate. This is lossless: reconstruct its assigned support weights by the same prime-valuation formula, and any permutation of labels induces a bijection of later support masks. Partial d divides final d, so the crude product bound from the predecessor proof is a safe integer cap. To compare a row without fractions, multiply by the current partial d times proposed m_U; every reduced order divides it.

This algorithm is bijective up to label permutation with the original abstract necessary-condition tuples. Proof of completeness is by reading any admissible tuple's actual support weights in increasing size: the row forces its enumerated candidate and all its prime supports form chains. Conversely every complete bank passes each row at the time the row was processed, and the inequalities persist. No claim that an admissible abstract tuple has a physical interval realization.

## Independent exact outputs

r=1..5: 1,2,5,21,206 unordered tuples, scale maxima 1,2,4,14,63. In order-r5 labeled direct support enumeration there are 6,567 complete banks and 32,301 prefix nodes. For r=6, the layer-wise canonical partial bank sizes after support cardinalities 2,3,4,5,6 are 2,14,954,25266,18405. The layer search node counts are 136,3492,71645,141149,21881; exact final distinct scales 139, maximum 1120. This agrees with the original predecessor enumeration.

The maximum d list, written unambiguously for r=1,2,3,4,5,6, is **1,2,4,14,63,1120**.

Cross-topic: [joint stabilizer rank prices](https://github.com/eliottcassidy2000/each-problem/commit/4ef304dd19cb1ecbb2edf037a6eacc850c4b71d4) deduplicate repeated linear contact forms; here repeated supplier supports are multiplied into a single weighted column, but prime-chain comparability is indispensable. [Marked CRT sidecar](https://github.com/eliottcassidy2000/each-problem/commit/2bfca6789277f9eeb47bac3af04104c7b4f272cb) and [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) likewise distinguish exact factorized precision from physical compatibility. Neither the lower-runner premise nor the actual 1/14 interval search is discharged by this abstract bank.
