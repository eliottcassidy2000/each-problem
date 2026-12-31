# Transfer 1413 — tiling-weighted metagraph edges approach independence at a precise rate

Source: [S233 actual code/output](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c). Its fundamental sum is correct. Its n>=7 branch explicitly sets aut=1, so the reported tiling sums and correlations there use Hamilton counts instead. A diagnostic print also omits the division by two; the subsequent merged formula is correct. The claim that most tiling flips stay in the fiber is false asymptotically.

Let M=binom(n,2), N=2^M, mu=n!/2^(n-1), X=H/mu, T=H/|Aut|. Let V,E denote vertices and simple edges of the isomorphism-and-converse quotient of the full labelled orientation cube. Define R=(sum_{ab in E} T(a)T(b)/|E|)/(sum_a T(a)/|V|)^2. Then

**R = 1 + 2/n - 62/(3n^3) + O(n^-4).**

In particular positive preference is asymptotically weak, not a constant factor between 1.2 and 1.4. The ratio sum T/|E| is asymptotic to 2mu/M, not a linear growth law. The exact sums for ordinary and converse-merged classes are 2^binom(n-1,2) and half that plus half the self-converse sum, by marking a directed Hamilton path and relabelling it as the fixed spine. The automorphism action on ordered paths is free.

## Literal cube and weighted exception control

For any fixed integer l, E[X^l] is bounded independently of n. Choose l independent random ordered Hamilton paths in the complete undirected graph, counting directed orientations when checking compatibility. The normalized joint orientation probability is zero for contradictory constraints and otherwise 2^(total path edges - number of distinct edges in their union). Exposing paths successively, the new loss is at most the number Z of undirected edges reused from the previous paths. Their bank has size <=(l-1)n. For any prescribed j distinct bank edges, probability the new path contains them is zero unless a disjoint union of paths, in which case it is <=2^j/(n)_j by contracting the components. Hence E[2^Z | bank] = sum_j E[binom(Z,j)|bank] <= sum_j [2e(l-1)]^j/j!, using (n)_j >= (n/e)^j for j<=n. Multiplying these fixed-l bounds proves the moment assertion. This avoids using the unbounded worst-case H/mu in exceptional-class estimates.

Call a labelled board bad if any nonidentity relabelling, optionally followed by converse, maps it to within Hamming distance 2. For a permutation moving s>=2 vertices, at least s(n-s)+binom(s,2)-s/2 >= s(n-2)/2 unordered-pair coordinates move. Their nontrivial orbits give at least s(n-2)/4 binary constraints, with signs allowed. Allowing two violated coordinates multiplies the probability by at most 1+M+binom(M,2). Summing over at most n^s permutations and both signs gives P(bad)=exp(-Omega(n)); identity followed by converse has distance M. The same union bound without the tolerance bounds the sum of nonidentity fixed-board probabilities. By Burnside, number of bad quotient vertices is exp(-Omega(n))*N/(2n!), and V=N/(2n!)(1+exp(-Omega(n))). Every good vertex has M distinct neighboring classes (no loops, no parallel orbit representatives), and each physical edge with a good endpoint has trivial stabilizer, except an endpoint swap which would give a forbidden near symmetry. Thus |E|=NM/(4n!)(1+exp(-Omega(n))).

To transfer the weighted sum, use the full labelled edge average with a uniform board and uniform coordinate e. On good edges T=H and every quotient edge has 2n! physical copies. Edges incident to bad boards have exponentially small normalized labelled product expectation by Cauchy-Schwarz and the bounded fourth moment, even after the union with the bad-other-end event. For a quotient edge incident to bad classes choose one physical orbit representing it. Its size is at least (2n!)/(4|Aut(a)|), since the unoriented edge stabilizer acts on two endpoints and the group stabilizer of a has size at most 2|Aut(a)|. Its sum of H(a)H(b) divided by 2n! is >= H(a)H(b)/(4|Aut(a)|) >= T(a)T(b)/4. Different quotient edges use disjoint physical orbits. Therefore the total exceptional quotient weight is exponentially small on the normal scale. The analogous vertex argument is simpler: ordinary T is exact labelled orbit mass divided by n!, and the extra self-converse half term is exponentially small by the same moments. Consequently mean T=mu(1+exp(-Omega(n))) and R=E[X(B)X(B^e)]+exp(-Omega(n)).

This also disproves the alleged typical fiber-loop abundance in the fixed-spine tiling cube. Badness is invariant under relabelling; its probability conditioned on a specified directed spine equals E[X 1_bad], by summing over all n! paths. It is exponentially small by the moment bound. A same-class one-bit change implies badness. Thus the fraction of spine-preserving tiling flips that are loops tends to ZERO exponentially, including after converse merging. This is about physical tiling moves, not a claim that the spine cube quotient includes all edges at finite n.

## Exact energy formula and coefficient

Let W_j be the degree-j Walsh energy of X-1. Multiplication by a single randomly chosen bit reversal on a degree-j character has expected sign 1-2j/M. Orthogonality gives the exact all-n labelled formula

E[X(B)X(B^e)]=1+sum_{j>=1}(1-2j/M) W_j.

Use the even-block energy and uniform factorial tail proved in [293–295](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): W_(2u) <= (4/n)^u/u!, odd levels zero, W_2=2(n-2)/(n(n-1)), sum W_j=2/n-14/(3n^3)+O(n^-4). The same factorial tail with the multiplier 2u gives sum jW_j=4/n+O(n^-2). Since 2/M=4/n^2+O(n^-3), the subtraction is 16/n^3+O(n^-4), giving the claimed -62/3 coefficient. All asymptotics concern typical boards; this doesn't identify a Hamilton extremizer or solve Chan–Pak.

Independent literal enumeration through n=6, all labelled boards (33,864 total), grouping by permutation and converse and retaining true stabilizers, verifies (n,V,E,sum T,sum edge T*T):
3,2,1,2,1
4,3,3,7,11
5,10,21,58,971
6,34,143,632,71015.

Cross-structure: [fixed-pair orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) separates stabilizer weights from label counts; [degree-sensitive moment tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes typical and extreme weighted events; [flip-rank covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) retains actual coordinates rather than projected adjacency. The [stabilizer-resolved eight-site census](https://github.com/eliottcassidy2000/proven-conjectures/commit/c29622cfe853f90722cbe4adaf0aabc4d93c700b) provides an independent finite correction to S233's aut=1 assumption.
