# Prime witness banks: weighted bad-base mass, not merely existence

AI-assisted partial result. This extends the fixed-k square-root composite-factor height fence of [the corrected integral Cassini chart](https://github.com/eliottcassidy2000/each-problem/commit/128b6beedf80a34c013b03d4bddd369a6e520bdb) and the shared prime-product bank. It applies when that fence applies; no actual prime term is exhibited.

Let N=k2^n+1 be prime, X=ln(N-1), B=n/4+O_k(sqrt(n)) be the integer checkpoint from the composite factor bound, and Y=A X^(4/3), A>0 fixed. Call a prime p<=Y bad when ord_N(p) has 2-height <=B. The bad bases lie in the cyclic subgroup of order k2^B, whose logarithm is X/4+O_k(sqrt(X)). Distinct squarefree products of bad bases not exceeding N-1 inject into that subgroup.

**Weighted mass theorem.** If M is the bad subset, then

    limsup (1/X) sum_{p in M} (ln p)/p^(1/4) <= 1/e.

This implies, for A>A0=(3/(4e))^(4/3),

    limsup #M/pi(Y) <= 1-[1-3/(4e A^(3/4))]^(4/3).
    
For example A=1 supplies at least 0.650215... of the entire prime bank asymptotically as certifying bases; A=1/2 supplies at least 0.435373..., and A=1/5 at least 0.0330085.... This improves the existing all-bases test to a positive-density guarantee even at the critical exponent, using the literal prime-size register. It does not imply that the proportion of prime exponents is positive.

Proof: suppose along a subsequence the weighted mass exceeds (1/e+eta)X, eta>0. Delete primes <=sqrt(Y): by PNT and partial summation the removed weighted mass is o(X). Write S for the retained mass. Choose c=(X-X^(3/4))/S, so c<e-delta and c is also bounded positively since the full mass is (4/3+o(1))Y^(3/4). Select each retained marked prime independently with probability theta_p=c p^(-1/4), which is uniformly o(1). The random subset has log product W of mean X-X^(3/4); its random size R has mean (1+o(1))X/ln Y. For the latter, primes <=Y^(1-epsilon) contribute o(X/ln Y), for each fixed epsilon>0, and the remaining logs are between (1-epsilon)ln Y and ln Y. Let I be its self-information, minus the log probability of the sampled subset. Independence gives

    E I = E W/4 + (1-ln c) E R + o(X/ln Y).

Indeed use -theta ln theta=theta[(ln p)/4-ln c] and -(1-theta)ln(1-theta)=theta+O(theta^2), and sum theta^2=o(E R). Variances of W and I are O(X ln Y): for W use Var W <= ln Y E W, for I each centered Bernoulli term has jump ln((1-theta)/theta)=O(ln Y). Chebyshev shows probability 1-o(1) of both W<=X and I>=E I-X^(3/4). Each such subset has probability <=exp(-E I+X^(3/4)), so at least (1-o(1))exp(E I-X^(3/4)) distinct marked products <=N-1 exist. The logarithm is >=X/4+delta' X/ln Y, with fixed delta'>0, contradicting the subgroup size. This proves the weighted mass bound. The argument works for any subbank, without modeling residue independence.

For the count conversion, if #M/pi(Y) tends to f along a subsequence, the smallest possible weighted mass for that many primes is asymptotically attained by the top f fraction of the bank: (ln p)p^(-1/4) decreases for p>e^4; finitely many small exceptions contribute O(1). PNT implies lower endpoint (1-f+o(1))Y and the weighted sum divided by X is at least (4/3)A^(3/4)[1-(1-f)^(3/4)] in the limit. Partial summation, or first truncating at positive epsilon Y for f=1, proves the integral including endpoints. Compare with 1/e and solve. Thus even adversarial placement of the bad primes cannot break the claimed count ceiling. The threshold A0=0.1796204204556... agrees with the unequal-bin optimization, but here strict A>A0 gives a numerical positive fraction, not just a single witness.

A finite version uses the exact Bernoulli entropy and the two variance sums: if E W<=X-a and Var(W)/a^2+Var(I)/b^2<1, then the number of distinct products <=N-1 is at least (1-Var(W)/a^2-Var(I)/b^2)exp(E I-b). Comparing that with k2^B gives a literal finite weighted bank certificate, independent of any asymptotic PNT error. This is a test of a base bank, not a search over exponents.

## Chronological transfer 1030: S93 rational archaeology

Read both actual receipts from [S93](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454) and the entire pinned [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/rational_archaeology.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rational_archaeology.out). Three precise distinctions:
* The archived continued fraction of 27/100 is [0;3,1,2,2,1,2]; 17/63 is its best absolute approximation with denominators below 100, but not a principal convergent. The former 3/11 and 17/63 factor-height fences were actual inequalities, not consequences of this decimal. The corrected all-fixed-J fence (J+1)/(4J+3) is exactly the successive Farey-mediant ladder from 1/3 toward 1/4: consecutive determinant 1, distance from 1/4 equal to 1/[4(4J+3)]. Unlike the numerical observation, the weighted bank above translates the limit slope into a size exponent.
* The proposed rational ordinary generating function of maximum H(n) is impossible: max H(n)>=n!/2^(n-1) by averaging labeled random tournaments. A rational formal power series regular at zero has coefficients bounded by C R^n for some finite C,R (from its finite linear recurrence, or positive convergence radius); contradiction. This does not rule out a rational generating function after factorial normalization or on a restricted family.
* The source's universal variance limit 1/3 is false (see earlier transfer's exact even-block Walsh tail); the 1/4 directed-triangle probability is exact, not a fixed point of squaring. Its proposed rational independence-polynomial spectrum does have an elementary decoder: for two integer coefficient polynomials of degree at most m whose coefficients lie in [0,D], equality at reduced p/q>0 with p>D or q>D forces identical polynomials. Divide their difference by its lowest power of x; the rational root theorem forces p to divide the nonzero constant and q the nonzero leading coefficient, both bounded by D. This keeps coefficient information, whereas a small rational fugacity can collide. The weighted squarefree bank uses the analogous literal distinction between integer products and residues, rather than a scalar aggregate.

Coverage: 1030/5415, manifest index262, next index263. No new Sierpiński prime witness.