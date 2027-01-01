# S62: genuine shared-slow-coordinate compression fails, while independent-x falsely favors it

Transfer codex:2026-06-20:s62. Read the actual [broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1175-from-monad-explorer-2026-06-20-codex-s62-arbitrary-cluster-c.md) and [source scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_arbitrary_cluster_compression_codex_s62.py). The source correctly refutes coordinatewise capacity-vector dominance and asks whether a cone restricted to actual other-cluster contexts restores it. The following counterexamples refute the *local replacement in a genuine shared-x context* too. They do not refute the weaker global conjecture that a single consecutive block maximizes the complete frozen cover.

## Exact witnesses
Let F(A,B) be the frozen probability that the anchor 0 and two blocks A,B with independent uniform carrier phases but common uniform slow x occupy all 7 sectors. All three comparisons use the **same actual context B**, only replace consecutive A by C of equal cardinality. Exact polynomial integration as repaired in [S61](https://github.com/eliottcassidy2000/each-problem/commit/bdd81fcbdaf0bcf795db3a77c289aa1da1936bf2) gives:
```
A = (0,1,2), C=(0,1,3), B=(0,2,3,5,6,9)
F(A,B)=39414959/272273400
F(C,B)=15406891/90757800
gain=3402857/136136700 >0
independent-x gain=-1293/336140 <0

A=(0,1,2,3), C=(0,1,2,4), B=(0,4,6,8,10)
F(A,B)=377551/2469600
F(C,B)=858983/4939200
gain=34627/1646400 >0
independent-x gain=-12289/3457440 <0

A=(0,1,2,3,4), C=(0,1,2,3,5), B=(0,2,5,7,10)
F(A,B)=76463623/363031200
F(C,B)=34700009/145212480
gain=20572799/726062400 >0
independent-x gain=-2779321/242020800 <0
```
First and third have primitive context shapes, including every input primitive in each comparison; second allows a legitimate dilation of one context and is included as a separate corroboration. Total nonzero-runner counts are 9,9,10. With the extra anchor all are within the original size range. The independently averaged model gives the **opposite sign in every case**. Therefore neither an arbitrary coordinatewise rule nor a simple average-residual cone can certify local replacing individual blocks by consecutive ones in the actual shared-x model. The source's global split-versus-single margin remains a possible proof target: all of these split values are far below the corresponding consecutive one-block maximum.

## Exact computation
For each pair use H=7*lcm(nonzero within-block differences), with H=8820,840,5880 in the three pair contexts (same for A versus C). On the common slow wall grid all missing intersection capacities M_A(S,x) of a fixed named sector subset are affine, and similarly for B. At slow cell [l/H,r/H] choose x numerators (2l+r),(l+2r) on denominator Q=3H. Enumerate moving carrier walls jQ/7-a*xnum modulo Q, accumulate hit mask lengths, then use upper zeta transform on miss masks. If the two read numerators are U,V, the affine numerator is u+dt with u=2U−V,d=3(V−U), t∈[0,1]. For a second block analogously v+et. Their product integrates to uv+(ue+vd)/2+de/3. Sum over S with sign (-1)^|S| and physical cell length, divide by Q². All numerators and final fractions computed with exact BigInt. The three pairs use respectively 168,140,168 cells.

To check the independent-x negative gain, integrate each M separately using mean u+d/2 and v+e/2 over slow x, then multiply the resulting averaged capacities and apply the same inclusion-exclusion. The difference between this result and the physically shared-x product is precisely the covariance register. Direct midpoint evaluation of one block is valid, but not simultaneous blocks, as S61 demonstrates.

A discovery-only scan of contexts B={0}+subsets[1,10] of compatible sizes used exact carrier integration on a finite slow grid and found the above witnesses. The displayed witnesses were independently certified by the polynomial calculation, not by the grid. The numerical scan sizes 792,837,637 are scout counts (not all-height coverage). The new counterexample is a constraint on contextual compression, not a counterexample to the Lonely Runner conjecture.

Atlas connection: the shared-height and marked missing-set registers keep which physical fiber is averaged, instead of substituting the product of its marginals. The sibling [S58 physical shear register](https://github.com/eliottcassidy2000/each-problem/commit/625b2033072618c69b2fa50ece19c47d6f774898) retains named phases; [S61](https://github.com/eliottcassidy2000/each-problem/commit/bdd81fcbdaf0bcf795db3a77c289aa1da1936bf2) repairs the product integration; [S53](https://github.com/eliottcassidy2000/each-problem/commit/00e13438906fc463498116736221c025a4049d1f) uses relation-independent common-miss caps rather than assuming the false local dominance. The viable all-shape proof route must compare global splits directly or charge signed covariance.
