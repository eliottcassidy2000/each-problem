# S140 — sharp six-read charge-span gate and Erdős 475 factorial interval bridge

Source [historical S140 THM-1600](https://github.com/eliottcassidy2000/math/commit/c3c33bd463f3d642c2a0257fbc02d85af27907aa). It reached constant coefficients exactly and left linear coefficients as finite search. The all-degree radial nonvanishing gap was separately closed by [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875); the full two-variable qualitative statement appears in [Wilson](https://arxiv.org/abs/2607.23887). [Liu's finite Gaussian-moment preprint](https://zenodo.org/records/21674142) gives more general mixed-weight finite thresholds; the explicit degree-one elimination here is independently checked, not a priority assertion.

## 1. Exact sharp finite threshold on full degree-one trichotomy
Let P=Z r(v)+q(v)+W s(v), v=ZW for a standard complex Gaussian and its conjugate; r,q,s complex polynomials of degree <=1. Put R=vrs (arbitrary polynomial divisible by v, degree <=3), L(v^j)=j!. Then
E[P^m]=sum_(k<=m/2) m!/[k!²(m-2k)!] L(R^k q^(m-2k)).
**The first six positive vanishing moments imply q=0 and rs=0; six is best possible.** In the subcase q!=0 the first five already force a contradiction, and five is sharp in that subcase.

Proof. E[P]=0 implies q=a(v−1). If a!=0, scale P by 1/a and R by 1/a² so q=v−1. Write R=Av+Bv²+Cv³. E[P²]=0 gives A+2B+6C=−1/2; E[P³]=0 gives A+4B+18C=−1/3. Thus with z=12C,
12R=(−8+6z)v+(1−6z)v²+zv³.
Exact factorial expansion gives
144 E[P⁴] = 48(4+39z+9z²),
144 E[P⁵] = 48(52+585z+360z²).
Subtract 40 times the first reduced equation from the second: −108−975z=0, so z=−36/325. But 4+39z+9z² at this value is −22136/105625 !=0. Contradiction. Conversely choose either complex root of 4+39z+9z²; then the corresponding nonzero R/v factors into two linear-or-constant factors over C, so the constructed P has first four moments zero and fifth nonzero. Thus K=5 in nonzero-q branch.

If a=0 then q=0, odd moments vanish identically and even moments m=2k are binom(2k,k)L(R^k). From first even moment L(R)=0, write R=B(v²−2v)+C(v³−6v). If C=0, L(R²)=8B², hence B=0. Otherwise scale R by C and put z=B/C, getting R=v³−6v+z(v²−2v). Exact expansion:
L(R²)=8(z²+15z+63),
L(R³)=240z³+7056z²+74736z+283824.
The latter reduced modulo z²+15z+63 is 7776(z+17/2). But the quadratic at −17/2 equals 31/4 !=0, so L(R²)=L(R³)=0 impossible. Therefore first six vanishing moments force R=0, and the polynomial integral is then one-sided. Conversely choose either root of z²+15z+63, factor R/v=(v²+zv−6−2z) into linear factors r and s. Its first five moments vanish (the two even readouts are zero by construction; odd vanish); the sixth is nonzero by the displayed remainder. Exactly sharp.

All coefficients verified with integer polynomial convolution and L monomial factorial weights. This closes historical HYP-8430's degree-one case without Gröbner or numerical boxes. No extension of the threshold to arbitrary degree or arbitrary charge span claimed. Note the q=0 branch is different from a nonzero-q normalization; its sharp six-read deadline cannot be discarded.

## 2. The derangement factorial actually transfers to Erdős 475

Problem [statement](https://erdosproblems.ai/problems/475): given a set A of t distinct nonzero residues in F_p, order them so the t nonempty prefix sums are distinct (the initial zero is NOT included). The historical S140 reflection gave a clean negative concerning direct polynomial moments; however the derangement factorial yields a precise partial bridge to contiguous zero-sum blocks.

Let z_k count k-element subsets of A with zero sum, and take a uniformly random permutation. Let X count contiguous zero-sum blocks that begin after the first position (exactly the forbidden equalities between nonempty prefix sums). For a specified subset B of size k, each allowed starting position has probability k!(t-k)!/t! of realizing exactly B; t-k such positions exist and are disjoint for that specified subset. Thus
E X = sum_{k=2}^{t-1} (t-k) z_k / binom(t,k).
Consequently any A with this sum <1 certainly has a valid ordering. This is an actual sufficient condition; it need not hold for general A.

The same factorial function appears as a beta/constant-term transform:
Z(x,y)=CT_{u mod u^p−1} prod_{a in A}(y+x u^a).
Here CT is the identity coefficient in the cyclic group algebra, so Z(x,y)=sum z_k x^k y^(t-k). Then E X=(t+1) integral_0^1 [(y ∂_y)Z(x,y)]_{y=1-x} dx minus the empty-subset contribution t (z_1=0; full subset weighted by zero). Indeed integral x^k(1-x)^(t-k)=1/((t+1)binom(t,k)). This is a typed polynomial/linear-functional representation, correcting "none of the three appears anywhere" as a blanket impossibility claim; it is not a reduction proving the conjecture.

For any family J of pairwise disjoint designated zero-sum subsets B_j of sizes k_j, the exact number of permutations in which all occur contiguously after position one is
(M-|J|)(M-1)! prod_j k_j!,
M=t-sum_j(k_j-1).
Compress each designated block to one item, arrange the M distinct items, and require the first item to be an ordinary singleton rather than a block. Expand each block in k_j! ways. This is the same factorial-cancellation mechanism underlying S140's derangement inclusion-exclusion, and gives literal mixed moments of the bad-block indicators on disjoint carriers. Overlapping carriers require separate named overlap data; simply multiplying the block probabilities is wrong. In particular the zero-subset polynomial by itself retains too little information for all the inclusion-exclusion terms. Example t=4, one marked 2-subset: count (3−1)2!*2!=8, agreeing with two allowable positions each yielding 2!*2!=4. For two disjoint marked 2-subsets covering all four elements, count zero because some block must be the first item, even when the individual expectations are positive.

The primary modern additive-combinatorics work on this question is [On Graham's rearrangement conjecture](https://arxiv.org/abs/2602.15797); this elementary factorial bridge is not a substitute for its anticoncentration arguments or a claim to solve the remaining finite primes.

## 3. Structural hooks and current discussion
- S140 derangement factorial cancellation: the coefficient weights in block probabilities and Laplace readings contain exactly the same inverse-binomial factorization.
- Prior [S129 literal odd-cycle intersection obstruction](https://github.com/eliottcassidy2000/each-problem/commit/389dbabdd1df6f9603d058925cb5811f06a90c83) warns that the actual overlap carrier cannot be replaced by an arbitrary conflict graph. The zero-sum-block version has a concrete disjoint-family exact formula and an overlapping-family gap.
- S140's two-shore ±1 charge and neutral q split yields the five-versus-six threshold: pruning q reduces read conditions to half-frequency but increases the first possible failure index. This also concretely extends the trichotomy in [S137](https://github.com/eliottcassidy2000/each-problem/commit/20f3a80c422794fac096753fe995a473ccb21e4d).
- Peer [S200 finite disjoint blocker bank](https://github.com/eliottcassidy2000/each-problem/commit/4d1bfb927d40dc74e8766a7508dd97d790fdcdb8) shows how retaining disjoint physical carriers makes a finite certificate sharply smaller. Our block-family formula exhibits the same named disjointness mechanism in a different problem.

Gilbreath connection: the first-six elimination shows exact finite read budgets can depend on an exceptional parity sector; it supplies neither a Cramér gap bound nor an all-depth estimate on actual prime-difference runs. The proper analogue would require an independently established finite-dimensional carrier theorem for those runs.
