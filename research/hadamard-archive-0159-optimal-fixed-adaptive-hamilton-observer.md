# Optimal fixed sparse observation and sharp three/four-read adaptivity for random tournament H

Archive rotation 159/5413, kind-pasteur S21 (2026-11-10). [THM-5126(C)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md) counts the mean of all random extensions of a fixed base tournament. We turn this into an optimal **observation design** theorem, allowing the revealed pair graph to be noncomplete and, for the first few reads, adaptive. This is a probability/prediction result for uniformly random labelled tournaments, not Chan-Pak occupancy.

Let Y=H(T)/(n!/2^(n-1)) for n>=3 and T uniform. An observer reads orientations of named unordered pairs. Score its performance by Var(E[Y|transcript]); equivalently minimizing mean-squared error for Y. Let a=2/(n)_2. The [inherited exact Fourier expansion](https://github.com/eliottcassidy2000/math/blob/e027a2e812c4389131a2621418b3c72f584fd23a/research/random_tournament_hamilton_paths_triangle_fourier_expansion_20261213.md) assigns a squarefree support F nonzero coefficient exactly when F is a vertex-disjoint union of even-length paths. A support of 2r edges and c nonempty components has coefficient ±2^c/(n)_(2r). This follows by orienting each path as a contiguous word, with odd-length orientation cancellation. Revealing a fixed edge bank G keeps exactly those support terms contained in G, by independence of the unobserved signs. Thus the exact explained variance is
 V(G)=sum_(nonempty even path forests F⊂G) 4^c(F)/(n)_|F|².        (1)

## Theorem 1: star is the exact optimal sparse fixed bank

For every 0<=b<=n-1, the maximum over all fixed b-edge observation graphs is
 V_b= a² binomial(b,2).
The equality cases are exactly graphs whose b edges pairwise intersect (a star, or the three-edge triangle when b=3; empty and singleton included). This is true for the full variance of H, not merely its quadratic approximation.

Proof. The degree-two contribution in (1) is a² times the number of wedges in G, W=binomial(b,2)-D where D counts disjoint edge pairs. Every even path forest of at least four edges contains a disjoint pair. Hence the number of such supports of size 2r is <=D binomial(b-2,2r-2), and each weight is at most 4^r/(n)_(2r)². Relative to the lost wedge contribution a²D, the entire upper bound is
 sum_(r>=2) 4^(r-1) binomial(b-2,2r-2)/(n-2)_(2r-2)².
For n<=4 there are no such forests. For n>=5, with s=2r-2, b<=n-1 bounds this by sum_(s even>=2) 2^s/[s!(n-2)_s] over physically possible s. Its s=2 term is <=1/3; the terms s>=4 are <=2^s/(s!)² because (n-2)_s>=s!, hence sum <1/30 (first 1/36, next successive ratio <=1/225). Total is strictly <1. Therefore D>0 loses more quadratic mass than all higher-degree reads could recover. D=0 gives the asserted equality and no higher forest.

The optimal star predictor can be written in just one signed register S=partial signed outdegree at its center: E[Y|star]=1-(S²-b)/(n(n-1)). Completing a triangle instead is equivalent in explained variance at b=3, not pointwise as a predictor.

## Theorem 2: adaptive three reads attain 5, not 3, quadratic units

For n>=4 the optimal expected explained variance with three sequential named pair observations is 5a², versus the fixed optimum 3a². At n=3 it is 3a².

Proof. At <=3 edges no fourth-degree supports occur. Write W for the sum of observed signed wedges, so the posterior normalized mean is 1+aW. Let s_v be the current signed degree computed only from observed edges. Revealing an unobserved arc uv with sign x updates W by -x(s_u-s_v); equivalently W=(2b-sum s_v²)/2. The signs of a freshly queried arc are fair independent conditioned on the entire earlier transcript, even for adaptive choices. Hence successive posterior mean increments are martingale differences. First read contributes zero; second has squared increment <=1 in W units; third can create at most two wedges, giving squared increment <=4. Achieve both by reading 0↔1,0↔2. If their signs out of 0 agree, take a third star edge at 0; if they disagree, close the triangle 1↔2. In both cases the new gradient has magnitude 2. This is one precise instance where adaptive perspective gains information despite an exact fixed-bank optimum.

## Theorem 3: four reads attain 10 units at every n>=5

The exact optimal adaptive explained variance is 10a² for n>=5. For n=4 it is 9a² (four edges cannot form a 5-vertex path in that case). This includes all fourth-degree Fourier information, not just W.

Lower construction for n>=5: by global sign symmetry set first read 01 positive, then read 02. If positive, read 03; if this is positive read 04, otherwise read 13. If the second sign is negative, instead read 13; if its sign is positive read 23, otherwise read 12. None of these final banks is an even four-edge path. Conditional expected final W² in the four branches (signs of second and third) is respectively 18,5,8,9, so mean 10.

Exact upper certificate: with four reads the only possible higher supports are a single four-edge path on five vertices or two disjoint wedges on six vertices. Retain both. In W units the leaf posterior is
 W + t J, t=1/((n-2)(n-3)),
where J is the signed path product if the four edges form a four-edge path, TWO times the signed product if they form two disjoint wedges, and zero otherwise. (For n=4 no such support.)
Use the following finite decision recursion after r observed signs:
 F(G,x,0)=(W+tJ)^2,
 F(G,x,k)=max_(e not in G) [F(G+e,x+,k-1)+F(G+e,x-,k-1)]/2.
Every four-query history uses at most eight vertex labels. At each branch relabel the first-seen endpoints into an eight-vertex universe; any unobserved external label is interchangeable until read. Thus this recursion on n=8 supplies a universal upper bound, with the scalar t supplied independently. At t=0 and t=1/6 the exact maximum is 10 (see replay supplement below). A fixed decision policy has expected squared value convex in t; maximizing over policies preserves convexity. So for every n>=5, 0<t<=1/6 implies the objective is <=10. The explicit lower construction matches it. This is an all-n theorem using a bounded exact decision recursion, not numerical interpolation of optimal policies.

## Large observation banks and S21 conditional means

For observing every arc of an n0-vertex set, (1) gives exact
 V(K_n0)=sum_(r>=1,1<=c<=r) (n0)_(2r+c) 2^c binomial(r-1,c-1)/[(n)_(2r)^2 c!],
zero terms outside vertex support. The leading term is 2(n0)_3/(n)_2². The inherited uniform norm bound (3e²/n)^r gives O(n^-2) for all higher degrees, uniformly over the bank. Thus if n0/n→alpha, the explained fraction of total variance tends to alpha³, not alpha². More generally W(G)<=b(n-2) (each edge contributes at most 2(n-2) incidences, then divide by 2), so a fixed bank with b=o(n²) explains o(1) of total variance. The extension mean of THM-5126 is precisely the complete-induced-bank instance of this conditional-expectation projection.

## Fresh archive and peer bridges
- [Kind-pasteur S22 codec Weissman benchmark](https://github.com/eliottcassidy2000/math/commit/c88d67ceece24a19e521b696bc007bac512772f2) compares predictive compression at fixed computational cost. Here the exact squared-error budget separates fixed and feedback observation, without claiming an image-codec result.
- [Klein S34 Bass cut/cycle split](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b) keeps the two incidence spaces distinct. The Walsh path-forest projection uses the actual read subgraph rather than only degrees or cycle counts; the star theorem bounds all unobserved higher shapes.
- [Death-star S58h clustered floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2513-from-death-star-2026-07-19-death-star-s58h-clustered-flo.md) isolates clustered from spread cores. Here every higher support contains a disjoint pair, giving an exact inequality against the optimally clustered pair-star; no lonely-runner implication.
- [Gauss S169 named-prime bank](https://github.com/eliottcassidy2000/each-problem/commit/b92c18e03340d9a36ea4ba3184d90e591593d38b) distinguishes a sufficient fixed bank from separately valid checks. Our adaptive bank similarly beats any fixed three-read bank, under a different stochastic loss and no adversarial errors.

## Verification
87,534 exact fixed-bank checks over all n=3,...,7 and 1<=b<=n-1, including all 753 equality cases. The three-read decision recursion on n=3,...,7 visits 1,627 nonterminal states and confirms the two optima. The fourth-read proof uses exact integer scale 6 at the two endpoints of t; each leaf includes either signed four-edge support type. On n=8 the recursion visits 27,777 nonterminal states and returns 360 for both scaled squared objectives (6W)^2 and (6W+J)^2, hence 10 at both endpoints. For n=4 the same recursion with J=0 returns 9. Reproduce by enumerating all named pairs and storing the partial sign vector in {-1,0,1}^binom(n,2), where zero is unread. Set every unqueried entry in turn to +/-1, recurse on remaining budget and take the maximum of the exact average. At a leaf use W=(2r-sum_v s_v^2)/2 and J=0 unless the read graph is a union of nonempty even paths on all four observed edges, in which case J=2^(c-1) times the product of signed edges oriented along each path. This is the finite arithmetic certificate cited in Theorem 3. 
