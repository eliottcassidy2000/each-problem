# GLN consistency and pair checking: a robust named repair tariff

Read complete pinned source files (9924a353b78b2920c20fdf585ae0e302d6206451):
- [InstanceStep/NamedTerms.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/InstanceStep/NamedTerms.lean)
- [PairConditions.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/PairConditions.lean)
- [RadixSort.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/RadixSort.lean)
- [RadixSort/AllPasses.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/RadixSort/AllPasses.lean)
- [RadixSort/OnePass.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/RadixSort/OnePass.lean).

The source's Cons requires records with equal keys to have equal payloads; PairCheckIndicator requires exactly two active records per matched key, opposite direction flags and identical payloads. PairConditions.fac factors the sum over involution-paired equalities. NamedTerms.name_sum uses the actual surviving flags, not merely count; RadixSort reduces exact consistency to sorting rounds with padded records and stable equal-key order. These are exact source statements. The following is a finite robust observer derived from them, not an independent Lean replay or a replacement for the graph-reduction cost model.

## Exact bit-repair cost and random-order adjacency

Fix keys and active record bank, and let each payload consist of h binary coordinates. If one key group contains m rows, with a_j ones in coordinate j, then the minimum bit flips needed to make that group's payloads consistent is
   D=∑_{j=1}^h min(a_j,m−a_j).
This is sharp by the independent median for each coordinate. After sorting by key, test only adjacent pairs within each equal-key group. If their order is uniformly randomly permuted, let E be the summed Hamming discrepancy over adjacent pairs. Then EXACTLY
   E[E]=∑_j 2a_j(m−a_j)/m,
   D <= E[E] <= (2−2/m)D  for m>=2.
For a bit, any two adjacent positions form a uniform ordered pair of distinct records, giving the probability 2a(m−a)/(m(m−1)); there are m−1 edges. Summing gives the result WITHOUT independent coordinates. Both constants are sharp across groups: equal balance gives expectation equal to D and a singleton minority gives 2−2/m. For m=1 both vanish. Across all key groups sum the identities, retaining the more precise m-dependent ratio if desired.

For a SINGLE bit the exact variance is
   Var(E)=2ab(2ab−m)/(m²(m−1)), b=m−a, m>=2.
Proof: let Y_i be adjacent change indicator. E Y_i=2ab/[m(m−1)], E Y_iY_(i+1)=ab/[m(m−1)] because triples must alternate. For separated edges the probability is 4(a)_2(b)_2/(m)_4. There are m−2 adjacent edge pairs and (m−2)(m−3)/2 separated pairs. Substitution into the variance gives the formula (m=2,3 direct). This also yields Var(E)<=E[E] and a simple concentration bound for one bit. Different payload bits can be perfectly correlated, so variance cannot be independently added across them. The robust mean identity remains exact.

The deterministic stable order of the source has NO such uniform repair tariff: one bit with m/2 zeros followed by m/2 ones has adjacent discrepancy1 and repair cost m/2. This is an obstruction to treating a literal low number of violated adjacency constraints as a small global repair; it does not contradict exact zero-consistency of the source's sorted algorithm.

For a general comparison graph G inside each key group, let h_G be its edge expansion min_{0<|S|<=m/2}|δS|/|S| and Δ maximum degree. Then
    h_G D <= ∑_{uv∈E(G)} Ham(payload_u,payload_v) <= ΔD.
Each bit defines a cut with side sizes a,b. Its contribution is exactly cut size; upper bound charges the minority endpoints, lower bound is the definition of h_G. Thus constant-degree expanding comparison groups give a deterministic robust tariff with O(m) comparisons, while the stable path only gives h_G~2/m. This is a source-compatible alternative exact consistency observer but NOT a proved low-cost PlainNetReduction from the original key input: choosing the group graphs and compiling their comparisons into the source's net model is still a separate obligation.

## Pair label and payload support

Under PairConditions.IsValidPairControl, freezing the literal key and direction and allowing only active-row deletion with no data edits, the maximum number of surviving rows is twice the number of keys with at least one cross-direction pair having identical payload. Indeed exactly one such pair can survive per key (all more active copies violate uniqueness), and distinct keys are independent. This difference from the ordinary Cons median is important: payload plurality alone may leave no actual cross-direction mate even when the active total is even.

This is the same named boundary distinction as the peer's [rooted run histogram](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5), where the source must keep physical run assignments before reading aggregate equality. More broadly the [robust module decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798713867244649) uses literal row disagreement rather than a scalar H. Three archive lenses: [named bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [pair read tariff](https://github.com/eliottcassidy2000/math/commit/34f32bd11c4e4d4eef4ff6719934f6449c550ab0), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). No GLN global proof, no independent kernel verification, and no unrestricted tournament reconstruction.
