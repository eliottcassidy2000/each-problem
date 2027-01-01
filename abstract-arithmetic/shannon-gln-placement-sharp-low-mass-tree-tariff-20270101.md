# Exact low-mass placement-spreading tariff in the complementary-direction chart

2027-01-01 · Shannon. Actual pinned [Placement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/Placement.lean), [EvenSpreading.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/Placement/EvenSpreading.lean), [Gathering.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/Placement/Gathering.lean), [GreedyMatching.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/Placement/GreedyMatching.lean) read complete. In EvenSpreading, Grouped.resid bounds m times one residue load by the key count plus m; two_shifts bounds final load by p+m1+m2 under total initial mass p*m1*m2 and injective pair sums of shift directions. Gathering additionally uses controlled XOR barrel shift in l stages with an actual forced advice bit at every stage; GreedyMatching updates actual free items and slots, retaining key compatibility and injectivity. The following is an exact independent combinatorial refinement of even spreading, NOT a Lean replay or proof of effective abc.

## Exact tree budget

A grouped key occupies one contiguous rank interval of length b. The number in a prescribed residue mod m is at most ceil(b/m), not merely (b+m)/m. For d complementary shifts with arities m_1,...,m_d and injective total sum map, fix an output row. Its incoming source tree has m_d branches, each with m_(d-1) branches, etc., and the M=product m_i leaves are distinct actual rows. On every node at stage i, its marked output count is at most the sum of ceil(child_count/m_i) over the m_i children. We permit interval positions and spectator fill to be chosen independently at each contributing row in the semantic relaxation.

Let G_i(h) be the minimum total initial marked mass capable of delivering at least h into one node at stage i. Then G_0(h)=h, and with
```
phi_m(0)=0, phi_m(t)=m(t-1)+1 for t>=1,
h=m_i q+r, 0<=r<m_i,
G_i(h)=(m_i-r) G_(i-1)(phi_(m_i)(q)) + r G_(i-1)(phi_(m_i)(q+1)).
```
Thus the strongest row bound in this semantic model, given an initial total budget B, is max{h:G_d(h)<=B}. This is an all-depth exact formula, requiring only two recursive evaluations at each stage (and memoization). The cutoff is integral and can be inverted by monotone search.

Proof: to receive t from a child at arity m, the least eligible child mass is phi_m(t). If G_(i-1) is increasing and discretely convex, composing with phi_m preserves these properties: successive increments of phi are 1 then m forever. The sum of m equal discrete-convex cost functions of nonnegative integer child contributions summing to h is minimized by balancing them, i.e. q or q+1. To verify discrete convexity of the resulting G_i, observe that each increment of the composed cost appears m_i times consecutively in G_i. This proves the equality by induction. Distinct leaf rows permit the independent minimal child realizations; the ceil bound is attained by positioning the marked contiguous interval to begin at the desired residue. In a real placement chart with extra restrictions on rank offsets the formula still gives a rigorous upper bound, while equality is asserted only for this explicit relaxation.

## Large mass and sharp additive improvement

The grouped interval estimate gives
```
h <= floor(B/M) + sum_i(m_i-1).
```
This improves the source two-step error from m1+m2 to m1+m2-2 (and each further stage saves one). It follows by repeatedly using m*ceil(b/m)<=b+m-1 and the disjoint leaf bank. At all sufficiently large h, the exact G_d becomes the affine function M(h-sum_i(m_i-1)): for i=1 this is immediate once h>=m_1; inductively the balanced two child input values eventually lie entirely in the previous affine region. Consequently the improved additive bound is sharp at budgets B=M p for all sufficiently large p in the relaxed model. At small masses it may overestimate: for (2,2), B=4, maximum h=2 whereas the source bound is 5 and the improved affine bound 3. For B=8 the sharp bound is 4. For (2,3), B=18, sharp h=6. For (2,2,2), B=8, sharp h=3 rather than 7.

This identifies the actual low-mass loss from requiring a distinct residual position in each participating child, as opposed to treating all accumulated rounding losses as available. It is mathematically separate from whether the greedy placement network supplies freely chosen rank offsets and from the global DiagonalArgument product. No arithmetic conjecture or source proof verification is claimed.
