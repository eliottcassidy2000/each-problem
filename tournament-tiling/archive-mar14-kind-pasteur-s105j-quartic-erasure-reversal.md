# Quartic erasure overlap reverses at order eleven

Source: [March 14 S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). Withhold the orientations of two named edges from an otherwise observed uniform n-vertex tournament. The excess of the sum of their separate losses over the joint loss is the common-support Fourier energy. At quadratic order, adjacent edges always have the larger overlap. At quartic order, the ranking reverses: disjoint pairs have larger overlap for 5≤n≤10, but adjacent pairs win for every n≥11.

Let u=n−4, n≥5. In units of ((n−4)!·2^(2−n))², each length-four path contributes one and each pair of disjoint wedges contributes four (S70). Count common supports for two marked edges:

| marks | four-edge path | two disjoint wedges |
|---|---:|---:|
| adjacent | 6 binom(n−3,2) | 3 binom(n−3,3) |
| disjoint | 12(n−4) | 8 binom(n−4,2) |

For the first column, choose the additional two or one vertices, respectively. Contract the marked path or pair of marked edges into blocks, then order the resulting three objects. There are two internal orientations for each nontrivial block, then divide by two for whole-path reversal. For the second column, adjacent marks occupy one whole wedge; on the other three chosen vertices there are three choices of center. Disjoint marks necessarily belong to different wedges: choose two extra vertices, assign one to each wedge in two ways, then choose the marked endpoint to which each attaches, four ways.

The adjacent-minus-disjoint difference is therefore u(2u²−13u+5) in the stated squared units, negative for integers 1≤u≤6 and positive for u≥7. Thus at moderate n, two disjoint suppressed bits redundantly erase more of the quartic register even though they erase no common quadratic coefficient. This says nothing about optimization of the whole remaining variance, whose levels have different sizes. The two-edge choice in S92 is again special, but now the comparison can switch with order without changing either local pattern.

Roots S70 signed forest support, S92 tetrahedral read, S105h marginal erasure. Compare Shannon's Nov13 S28: a coarse profile must preserve the specific named constraints first; here two different supports give opposite observer decisions at different levels.
