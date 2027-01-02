# Transfer 1087 — S110h: exact scalar-proxy deficit and two dilute logarithmic thresholds

Source [S110h mathematical commit message](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5); the only edited file is session state. Its failing k>=3 identity is real, not a failure of the even-forest contraction magnitude. As proved in the preceding sessions, for g=n-2k>=1 the normalized degree-2k energy is D(g,k)/(n)_(2k), where
  D(g,k)=sum_(r>=1) 2^r binom(g,r)binom(k-1,r-1)=[x^k]((1+x)/(1-x))^g.
The archived scalar proxy replaces D by 2g^k. The new results are exact global deficit monotonicity and critical dilute corrections at k~g^(2/3) and k~g^(4/5), distinct from the earlier component-count scales.

## A strict all-parameter inequality

For integer g>=2, D(g,1)=2g and D(g,2)=2g², but D(g,k)<2g^k at every k>=3. In fact D(g,k+1)/D(g,k) decreases strictly in k>=1, starts at g and tends to 1. Consequently D(g,k)/(2g^k) is strictly decreasing for k>=2.

Interpret D/2 as the number of weakly increasing words of length k in labels 1,...,g, with a binary mark at each new label after the first. Let f_k(a) count words ending at a. By choosing the r-1 earlier labels and run boundaries,
  f_k(a)=sum_(j>=0) 2^j binom(k-1,j)binom(a-1,j).
In particular f_1=1 and appending either a repeated label or a new larger marked label gives row sum 1+2(g-a). So the successive ratio D(g,k+1)/D(g,k) is the expectation of that strictly decreasing row sum under the ending-label distribution proportional to f_k.

The array f_k(a) is TP2: write it as a product of the Pascal matrix, positive diagonal weights, and the transpose Pascal matrix. Every ordered 2x2 minor of Pascal is nonnegative by the monotone ratio of adjacent binomial entries (including zeros), so Cauchy-Binet proves the same of f. It is strict on columns a=1,2 and consecutive rows: f_k(1)=1, f_k(2)=2k-1. Thus the ending-label distribution is increasingly tilted in monotone likelihood-ratio order; the expectation of its decreasing row sum strictly decreases. It tends to 1 since D(g,k) is a polynomial of degree g-1 with positive leading coefficient. For g=1 the original scalar identity holds at every k, as the archive observed.

For fixed k>=3, the ratio D/(2g^k) also strictly DECREASES with g>0: expand
  ((1+x)/(1-x))^g=exp(2g sum_(j>=0) x^(2j+1)/(2j+1)).
The coefficient of x^k is a polynomial in g with nonnegative coefficients and powers k,k-2,...; a lower power is present for k>=3. Its limiting ratio as g->infty is 2^(k-1)/k!, from the all-linear term. This distinguishes two directions of the same deficit. Exact check at g=2..50,k=2..50: 2,401 strict adjacent-ratio and log-concavity inequalities.

## A Poisson logarithmic receiver for the corrected count

To isolate the new correction from the scalar proxy, define the dilute normalizer
  A(g,k)=D(g,k) k!/(2g)^k.
For g->infty and k/g->0, let M_j (j>=1) be independent Poisson variables with
  lambda_j = k^(2j+1)/((2g)^(2j)(2j+1)),
  Lambda=sum_j lambda_j,
  L=sum_j(2j+1) M_j.
The positive expansion of the exponential gives the exact identity
  A(g,k)=exp(Lambda) E[(k)_L/k^L],
where the falling factorial is set to zero for L>k. There is no heuristic independence of physical paths here: this is an independent auxiliary Poissonization of the formal logarithm of the exact counting series. The induced distribution of the logarithmic marks M_j is their product-Poisson law reweighted by the displayed falling factorial.

First critical scale: if k/g^(2/3)->t in [0,infinity), then lambda_1->t³/12, sum_(j>=2)lambda_j->0. The falling-factorial weight tends to 1 in probability and is bounded by 1. Thus
  A(g,k) -> exp(t³/12).
Under the coefficient-weighted log-mark law the sole surviving nonlinear mark is Poisson(t³/12), with the higher marks absent with probability tending to one. This is a separate cube-root collision scale; the source's g^k proxy has no such register.

Second critical scale: uniformly along any sequence k=O(g^(4/5)) with k->infty, write lambda=k³/(12g²). Then
  log A(g,k)=lambda - 3 k^5/(160g^4) + o(1).
Proof: Lambda=lambda+k^5/(80g^4)+o(1), since the remaining geometric series is O(k^7/g^6)=o(1). The Poisson sum L has mean 3lambda+O(1) and variance O(lambda+1). As lambda=O(sqrt(k)) in this regime, (L²-9lambda²)/k ->0 in probability, L=O_P(sqrt(k)), and log((k)_L/k^L)=-L(L-1)/(2k)+O_P(L³/k²). This uses the standard expansion of log(1-i/k), with probability tending to one L<k/2. Hence the bounded weight converges in probability difference to exp(-9lambda²/(2k)), uniformly bounded below by a positive constant. Its expectation has the same asymptotic, and the two contributions to the log are k^5/(80g^4)-k^5/(32g^4)=-3k^5/(160g^4). In particular k=o(g^(4/5)) gives log A=lambda+o(1). At k/g^(4/5)->t the finite residual is -3t^5/160, not the positive fifth-cycle term alone.

The same bounded-weight concentration shows that the logarithmic-mark law at the second scale differs in total variation by o(1) from the independent Poisson law: the cubic-mark mean is lambda (possibly diverging), the fifth-mark mean tends to t^5/80, and higher marks vanish. This retains the collision price before taking the limit. If k stays bounded the displayed log correction is trivially o(1) by the polynomial formula.

Illustrative floating evaluations of log A-lambda at g=100,1000,10000,100000 with k rounded g^(.8): -.054667,-.033464,-.024772,-.021163, approaching -.01875; these are not used for the proof.

Three archive lenses: [exact even-run component law](https://github.com/eliottcassidy2000/each-problem/commit/ff39b55ba34f5985cff95f12d86dbc69292d96db), [connected-overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), and [degree-dependent moment tariff](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The positive log-mark law is a formal coefficient receiver, not a statement that the actual Walsh support's physical connected components are independent Poisson variables; the archive's even-path partition count is exact and its scalar extrapolation is not.
