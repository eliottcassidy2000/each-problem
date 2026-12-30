# Transfer 611 — S113: sharp signed-succession dependence law behind W(n)

Actual source [kind-pasteur S113 session close](https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1), complete broadcast inspected. Read complete [W(n) submission draft](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/03-artifacts/oeis/W_n_submission.txt). S113 already CORRECTS the metallic continued fraction as [n−1; overline n]; credit it for the correction independently recovered in transfer610. The requested historical submission is not performed; the draft is not evidence of OEIS acceptance. The preceding [THM-219](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-219-nud-poisson-euler.md) and [THM-589](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md) already identify W/n!=1+CV²(H) and its 2/n leading excess. The earlier [bivariate OEIS atlas](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/oeis_transfer_atlas_20261014h.md) identifies the evaluation mechanism. New here is a signed first-order JOINT probability law, in summable total variation, and a sharp dependence magnitude.

Let U,D be unit ascents/descents of a uniform permutation of [n]. For x=s−1,y=t−1, uniformly on every compact complex bidisk,

    E[s^U t^D]=exp(x+y)[1−(x+y+2xy)/n]+O(n^−2).

In probability terms let π(u)=e^−1/u!, u≥0. Then the full joint law satisfies

    P(U=u,D=v)=π(u)π(v)[1−((u−1)+(v−1)+2(u−1)(v−1))/n]+error,
    sum_{u,v}|error|=O(n^−2).

Each marginal is Poisson(1−1/n) up to O(n^−2) TV. More sharply the dependence itself (subtracting the product of the actual marginals, not independent Poisson(1)) has

    d_TV(Law(U,D),Law(U)⊗Law(D)) = 4/(e² n)+O(n^−2).

Thus the inversion-surplus between the two signs has a precise surviving first-order magnitude. Setting s=2,t=0 recovers W/n!=1+2/n+O(n^−2) from the SIGNED joint law, rather than assuming Poisson independence. Setting t=0 and normalizing by P(D=0) gives conditional U|D=0 equal to Poisson(1+1/n) up to O(n^−2) TV. The no-unit-descent constraint slightly increases the ascent intensity, rather than leaving it exactly independent.

## Proof

Select a ASCENT bonds and b DESCENT bonds among the n−1 named neighboring value pairs, m=a+b. Both opposite bonds at the same edge are impossible, and whenever consecutive selected edges have opposite directions they require conflicting in/out incidences. Conversely if no consecutive opposite signs occur, each selected run is monotone, contracts to one block, and exactly (n−m)! permutations contain the required bonds. Thus for m<n,

  E[binom(U,a)binom(D,b)] = (n−m)/(n a!b!) · P(X=0),

where X is the number of opposite-colored adjacent selected pairs in a uniform disjoint selection of a red and b blue labels among n−1 edge positions. For m≥n it is zero. Without conditioning on X, ordinary exchangeability gives EX=2ab/(n−1) for n≥3. To bound the Bonferroni error P(X=0)−(1−EX), consider two different neighboring-edge events: O(n) such pairs share a slot and require 3 marked slots; O(n²) have 4 distinct slots. Discarding color requirements upper-bounds their probabilities by (m)_3/(n−1)_3 and (m)_4/(n−1)_4, respectively. Hence for m≤n/2, n≥8, E binom(X,2)=O((m+1)^4/n²), uniformly. It follows that

    E[binom(U,a)binom(D,b)]
    = (1−(m+2ab)/n)/(a!b!) + O((m+1)^4/(n² a!b!)).

For m>n/2 the literal factorial moments remain bounded by 1/(a!b!), and the approximating polynomial has at most quadratic m dependence. On any fixed |x|,|y|≤R these tails are O_R(n^−2) (indeed superpolynomially small) by the factorial denominators. Sum the moment expansion: the two linear terms generate x+y and mixed term 2xy times exp(x+y). This proves the compact-uniform PGF formula. No independent-sign assumption was used.

Use Cauchy's integral formula on |s|=|t|=2 to bound each coefficient of the analytic remainder by C n^−2 2^(−u−v); summing gives the stated probability expansion in ℓ¹. Coefficients of (s−1)exp(s−1) are (u−1)π(u), and analogously for v. The product of actual marginals cancels the linear terms, leaving −2(u−1)(v−1)π(u)π(v)/n plus an ℓ¹ O(n^−2) remainder. For a Poisson(1) variable Z, E|Z−1|=2P(Z=0)=2/e (mean signed difference zero; negative part only Z=0). Take half the ℓ¹ norm and use the triangle inequality in both directions, yielding the exact 4/e² constant. Conditional statement follows from PGF E[s^U0^D]/E[0^D]=exp(s−1)(1+(s−1)/n)+O(n^−2), and the same one-variable Cauchy argument.

## Literal exact replay

Enumerate every permutation for n=1,...,9 (409,113 permutations); count signed ascents/descents and all 165 factorial moments. Build independent three-state edge DP for n−1 positions recording last mark in {unmarked, red, blue}, counts a,b. A red mark cannot follow blue and vice versa; an unmarked position resets the constraint. Multiply each final count by (n−a−b)! and compare to exact permutation-weighted factorial moments. All agree. At (s,t)=(2,0), sum these DP counts with sign (−1)^b and factorial multiplier: all 20 W values in S113's draft replay independently, including n=19 and20. This finite check supplements the analytic proof, not evidence of new OEIS publication.

Three archive lenses: [original NUD Poisson–Euler](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-219-nud-poisson-euler.md), [unit ascent/descents variance link](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/07-reflections/the-metagraph-variance-was-already-a-theorem.md), [signed two-colour observer audit](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/oeis_transfer_atlas_20261014h.md). Compare [the critical Burnside adaptive likelihood window](https://github.com/eliottcassidy2000/each-problem/commit/7d112f4cc53ed9a4725c1595019eed30652b6019): both identify a total variation effect lost by an unmarked scalar mean. Here the signed dependence constant is a uniform random permutation law, not the deterministic Hamilton extremal or Chan–Pak statement.
