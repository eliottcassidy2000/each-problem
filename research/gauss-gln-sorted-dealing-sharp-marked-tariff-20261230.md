# Sorted-dealing mark: sharp position-dependent imbalance

Read [constantterm/gln SortedDealing.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Balancing/SortedDealing.lean) in full (including deal_even and Fn.balanced), and [Challenge.lean 6976–7077](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L6976-L7077). The latter constructs etale map/base-change adjunction, restriction/pullback natural iso, lower shriek adjoint; continuity and right-adjoint instances still appear as sorry at the challenge interface. The former takes a single marked weight on a chosen sublist, sorts rows using a finite-network bound and distributes them cyclically. It does not by itself balance arbitrary simultaneous marks.

## Stronger finite scalar theorem

Let v_0<=...<=v_(RC-1) be real sorted weights, C>=1, R>=1. Deal into C columns cyclically, S_c=sum_{i=0}^{R−1}v_(iC+c), 0<=c<C. Put T=sum_c S_c, W=v_(RC-1)−v_0. For 0<=c<C,
   −(C−c−1)W <= C S_c−T <= c W.
Both constants are sharp for each c (except the vacuous zero ranges). Furthermore
S_d−S_c<=W for any 0<=c<=d<C.
This improves the source's sufficient C S_c<=T+C M with an exact marked position-dependent constant, where 0<=v<=M.

Proof by step profiles. Write v_j=v_0+sum_{l=1}^j Δ_l, Δ_l>=0. Each step at l gives equally many full rows to every column, plus one partial row with r=l mod C; its contribution to C S_c−T is r if c>=r and −(C−r) if c<r. At r=0 this is zero. All coefficients lie in [−(C−c−1),c]. Sum the Δ_l (total W). Choose a single step at r=c or r=c+1 for equality on the corresponding side whenever nonzero. Similarly for two columns a step contributes 0 or 1 to S_d−S_c, proving the sharp range bound. This proof applies to arbitrary real weights, not just Boolean counts. In integer weights, the exact imbalance is a nonnegative integer combination of named residue-specific coefficients, with total gap budget W.

Under multiple marked additive weights, sorting the scalar sum can destroy an individual balance guarantee: let R=2,C=2 and rows (0,1),(1,0),(1,0),(0,1) with the original order retained in the equal-total sort. Column sums of first mark are 1,1 in this specific order; rearrange to (0,1),(1,0),(0,1),(1,0) and they become 0,2 while total weights are all 1. Thus a shared scalar balance does not certify each leg; additional scheduling or exact vector records are required. No new GLn analytic proof or ABC bound is asserted.

The connection with the [S38 Farey measure transfer](https://github.com/eliottcassidy2000/each-problem/commit/b7aa20dabff216d39461666218c4d8728b37e8d8) is keeping the residue-specific coefficient before aggregation. [Rooted marks](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb), [source S38](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97) and [literal label equality](https://github.com/eliottcassidy2000/each-problem/commit/9937627113b26e4423afb8a117dac833ab86a9cb) are three related, distinct scopes.
