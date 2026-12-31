# S20w: the weak tree/path correlation is a named-root artifact

[Source S20w](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6), script/output and both messages read. The source reads out-arborescence count at root0 but interprets it as an unmarked invariant; n=5 correlation with H is .2165188710, independently reproduced. Replace it by the sum over every root: correlation jumps to .9338636746 (11 distinct sums versus 21 rooted values).

General mechanism: for uniform independent root R, rooted count A_R and A=Σ A_v, E[A_R|T]=A/n, Cov(H,A_R)=Cov(H,A/n), Var(A_R)=Var(A/n)+E Var(A_R|T). Root variance can hide substantial aggregate correlation. Nonzero correlation already rules out literal independence. This does not imply the aggregate determines H.

Mask40 in lexicographic-forward orientation at n=5 has H15, sorted scores (1,2,2,2,3), all five kings, root arborescence deck (7,7,7,7,21). Hence five kings do not force regularity; it is the extreme source/sink board with cyclic inner triple. The statement that every five-king board at n=5 has H15 survives.

Replay all 1024 labeled orientations. For each root, enumerate one parent for each nonroot site among its in-neighbors; accept iff every parent-chain reaches root. Count H by directed-permutation recursion. Compute Pearson correlations with root0 and with sum over all five roots. Count kings by all distances ≤2. Transitive root-source has (n−1)! out-arborescences but other roots zero, so H/A_root is not a global cyclicity metric. Low correlations and many distinct values do not establish independence.
