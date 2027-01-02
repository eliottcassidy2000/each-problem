# Transfer 1089 — S111: tiling-to-Walsh observation distance, double Poisson boundary

Read [actual S111 commit message](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093); only session-state changes. Its 8-site calculation is correct and its claimed missing contributions are not: the raw forest support and magnitudes are exact. At g=n-2k=2, D(2,k)=4k by the corrected formula, hence the scalar proxy overstatement is 2^(k-1)/k (4/3 at k=3). For general g the exact D series is in [1087](https://github.com/eliottcassidy2000/each-problem/commit/d2c18ddb5feeb1357d97ae0aeb1efaffb0da3478). The new question here is the *distributional gap* between uniform nonzero cut placements on a marked Hamilton spine and their Walsh energy weighting.

## Two measures on the same literal cut bank
A directed Hamilton word has g-1 removed edges leaving g blocks; nonzero support means all these blocks have odd vertex sizes. Write the lengths as 2a_i+1, a_i>=0, sum a_i=k. The uniform valid-cut bank U is the uniform weak compositions of k into g; let r be the number of a_i>0. The corresponding Walsh-energy measure V is the 2^r tilt of U, not the 4^r tilt: each collapsed edge forest has g!2^r directed-word extensions, so on pairs (word,cut) one remaining factor 2^r represents its coefficient square. Equivalently its r-bank is exactly the r-summand of D. The r laws have unnormalized weights
  U: binom(g,r)binom(k-1,r-1),
  V: 2^r binom(g,r)binom(k-1,r-1).
Conditioned on r the full composition law is identical, so TV on compositions equals TV on r. The likelihood ratio is a monotone single threshold; no additional observation of positions improves this distinguishing problem.

Put h=min(g,k), m=max(g,k), d=h-r, and mu=h²/m. After normalization the laws are symmetric in g,k: swapping them changes the unnormalized r-weights by the same constant k/g. Let m->infty.

**Complete two-boundary TV law:**
- If mu->t in [0,infty), the limiting TV is exactly TV(Poisson(t),Poisson(t/2)).
- If mu->infty, TV->1.
- More quantitatively when h=o(m), mu->infty,
  log(1-TV)/mu -> -I(c),
  c=1/(2 log 2), I(c)=c log c-c+1 = 0.0430356660... .
Thus the two measures become indistinguishable both at the very sparse end k<<sqrt(g) and near the top k>>g²; critical windows on BOTH ends have the same Poisson ROC, and the middle regime is asymptotically perfectly distinguishable.

## Proof of the phase diagram and logarithmic rate
The unnormalized defect weights have exact adjacent ratios for the w^r tilt, w=1 or 2:
  a_(d+1)/a_d = (h-d)(h-d-1)/[w(d+1)(m-h+d+1)].
At mu bounded with h->infty, these converge at each d to (t/w)/(d+1); the ratios are dominated by a fixed Poisson ratio for all large m. Termwise convergence and dominated summation give TV convergence to the indicated Poisson laws. If h is bounded and m->infty, d=0 has probability tending to 1 under both, also giving t=0. The exact equal-TV statement then gives the first regime.

In the dilute high regime h=o(m), mu->infty, write a_d normalized relative to a_0=1 and let Z_w=sum a_d. For d<=M mu with fixed M, the product of ratios gives
  log a_d = d log(mu/w) - log(d!) + o(mu)
uniformly (since d/h=O(h/m)->0, and each numerator/denominator factor divided by its value at d=0 differs from one by O(h/m+d/h+1/h)). The uniform upper bound by the Poisson sequence with parameter h(h-1)/[w(m-h+1)] ~ mu/w gives log Z_w <= mu/w+o(mu). The term d=floor(mu/w) gives the reverse bound by Stirling. Thus log Z_w=mu/w+o(mu). The actual probability at d=floor(x mu), x>0 fixed, satisfies
  log Pr_w(d)/mu -> -[x log(wx)-x+1/w] = -I_w(x).
For x below 1/w the lower-tail probability has this same logarithmic rate, and above 1/w the upper tail has it: the adjacent ratios monotonically decrease, so a geometric tail bound away from the mode and the boundary mass give the two bounds. No uniform large-deviation assumption is needed.

Since V(d)/U(d)=2^(-d) Z_1/Z_2, its crossing index lies at log(Z_1/Z_2)/log 2 = (c+o(1))mu. The overlap 1-TV is the U lower tail and V upper tail at the crossing (tie assignment irrelevant). Their rate functions coincide there, because I_2(c)-I_1(c)=c log2-1/2=0. Also c sits strictly between 1/2 and 1, so both tails are large deviations. This establishes the displayed exact exponent, and TV->1.

For the remaining bulk case, take a subsequence h/m->a>0. Direct ratios in r are w(g-r)(k-r)/(r(r+1)); modes are concentrated at r_U=gk/(g+k)+o(h) and r_V=g+k-sqrt(g²+k²)+o(h), by the monotone-ratio geometric tail argument. Their separation is a positive multiple of h on any fixed compact range of a>0. TV therefore tends to 1. Subsequence compactness covers mu->infty without an assumed ratio limit.

## Exact checks and related mechanisms
Across all 256 pairs 1<=g,k<=16 the uniform-cut count equals binom(g+k-1,k) exactly, and the likelihood ratio is increasing in r, as checked with integer weights (no normalization roundoff). The asymptotic exponent uses exact probability normalization rather than the incorrect scalar proxy. Three links: [even-run distribution](https://github.com/eliottcassidy2000/each-problem/commit/ff39b55ba34f5985cff95f12d86dbc69292d96db), [marked valley-defect tree](https://github.com/eliottcassidy2000/each-problem/commit/1d6dabd930ce4989c108598b2c633c880336efab), [degree-sensitive moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The recent marked count/suffix TV work on Collatz uses a different literal support comparison; the present two-distribution law is exact on tiling cut placements and does not rely on T1. It says nothing about actual fixed-seed descent, prime occurrence, or the full likelihood of random versus Hamilton-planted tournaments.
