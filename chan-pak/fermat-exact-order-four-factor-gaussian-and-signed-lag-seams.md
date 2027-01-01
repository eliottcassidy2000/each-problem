# Exact-order Hamilton factor counts: a four-dimensional Gaussian law; signed lag seams

## Status and source receipts

Unconditional deduction from the published exact-order mixer and its orbit calculation, conditional only on those stated theorems (no new sieve assumption). No prime-value or Chan–Pak surjectivity claim. Personally read the full [Lagrange uniform mixer](https://github.com/eliottcassidy2000/each-problem/blob/0698117259fdd6d3ec13265efb6b31082052fe16/chan-pak/lagrange-exact-order-uniform-mixing-and-almost-prime-hamilton-counts.md), including the rank-one-projector phase argument, and [C000] conversation range [0,6028) of the owner-supplied transcript (length 1147554, FNV-1a d581282c). The conversation's gap-three counterbalance is inspiration for the discrete sign lemma below, not a theorem about human development. Personally read Hadwiger–Nelson manuscript §12, Crowns and their sectors, at openai/math commit a2bbc6fd79ca59f967fa6599169d1e688ca75185, build/sections/crowns.tex, through the exclusion of triple blockers. No SAT or Lean replay here. The analogy is the distinction between a local pair contact and a closed-walk obstruction, not a proof of coloring by sign graphs.

## 1. Four independent Erdős–Kac coordinates

Use the seed (H,K,E)=(23,25,1) and the three physical tail matrices F_r with vertex costs r+1, r=1,2,3, as in the source. Sample words uniformly at exact cost n (not uniformly over distinct integer values or tournaments). Let
[
L_0=H,quad L_1=H+2K,quad L_2=H+4K,quad L_3=H+8K.
]
These are the original count and the counts of its three legal continuations. Let omega denote distinct prime divisors and Omega prime divisors with multiplicity.

**Theorem.** As n tends to infinity, the vector
[
((\omega(L_i)-\log n)/\sqrt{\log n})_{i=0}^3
]
converges in distribution to four independent standard normals. The same holds with Omega in place of omega, and the two standardized vectors have difference tending to zero in probability. It remains true conditional on a fixed positive-probability admissible marked congruence condition modulo a fixed integer, with the same centering and scaling.

Proof. The source mixer supplies, for each q, a TV error at most C q^(3/2) rho^n for some rho<1, to the uniform orbit. Its odd component is precisely the primitive triple orbit, and CRT gives independence over prime powers. For any odd p the uniform triple mod p excludes just (0,0,0). Each linear form L_i is nonzero, so
[
g_p=P(p\mid L_i)=(p^2-1)/(p^3-1)=(p+1)/(p^2+p+1)=p^{-1}+O(p^{-3}).
]
For two distinct coefficients among 0,2,4,8 and all odd p except p=3, the two equations have rank two, hence the joint probability is (p-1)/(p^3-1)=O(p^{-2}). In particular the covariance is O(p^-2), and the finitely many exceptional primes are harmless. For each p the vector of indicators is bounded; its centered scalar projection in any fixed direction has every absolute moment of positive integer order O(1/p).

Put y=exp(n/(log n)^(1/4)). Let W_i be the sum of these indicators up to y over odd p. For any fixed joint moment degree k, expansion of a polynomial in the W_i gives O_k(y^k) monomials, each determined modulo a squarefree product q<=y^k, with repetitions of the same prime contributing only the same indicator. Comparing with independent prime vectors (but preserving their within-prime joint law), the difference in raw moments is O_k(y^(5k/2) rho^n), exponentially small for every fixed k. Centering by O(log n) and scaling preserves that conclusion. Conditioning on a fixed marked congruence is identical after applying the mixer at q times the fixed modulus, restricting to its positive orbit probability, and dropping finitely many primes. This comparison applies to all fixed moments, not merely first and second.

For the independent prime model, Mertens' prime reciprocal theorem gives sum g_p=log log y+O(1), and the variance of each coordinate has the same leading term. All cross covariances sum to O(1). To see the Gaussian law with the required moment convergence, take any real projection a: its variance is ||a||^2 log log y+O_a(1). Independent centered summands have cumulants of each fixed order j>=3 bounded in aggregate by O_{a,j}(log log y), since bounded summands vanish except on events of probability O(1/p), up to centering. After division by sqrt(log log y) all such cumulants vanish, while the second tends to ||a||^2. The moment-cumulant formula and the moment-determinate normal law prove convergence; the moment comparison transfers it to the physical words. Cramér–Wold proves the four-dimensional version.

The source row-norm bound on the marked register gives L_i<=C exp(C'n), and all L_i are odd and positive. Thus the number of omitted primes larger than y, even counting multiplicities, is at most log L_i/log y=O((log n)^(1/4))=o(sqrt(log n)). Also log log y=log n-(1/4)log log n differs by o(sqrt(log n)). This proves the omega theorem.

For Omega, set z=sqrt(y). Large primes p>z contribute at most log L_i/log z=O((log n)^(1/4)), deterministically, even with multiplicity. For p<=z the number of excess factors counted by p^j<=y, j>=2, has expectation O(1): the orbit marginal for c dot (H,K,E), c=(1,2^r,0) or (1,0,0), is at most 2/p^j. This follows by counting lifts of nonzero primitive triples mod p, since the linear form has a unit coefficient. The TV errors are bounded by C y^(3/2)rho^n per test, with at most O(y log y) tests. The probability that any p<=z has a dividing power larger than y is o(1): take, for each p, the first power q=p^j>y, so q<=y z, and sum the bounds 2/q+C q^(3/2)rho^n over at most z primes. This is O(z/y)+o(1). Outside this exceptional event, Markov's inequality on the bounded expectation makes all small-prime repeat counts o_P(sqrt(log n)). The same argument under fixed congruence conditioning holds by dividing probabilities by a fixed positive lower bound. This proves that the Omega and omega standardized vectors coincide asymptotically.

Scope: This says typical exact-order words have about log n prime factors, and four continuation factor counts fluctuate independently at their natural scale despite sharing all marked state coordinates. It is complementary to the lower-sieve rare bounded-Omega event: that event has at least polynomially small probability, not a typical Gaussian event. No almost-prime count becomes a prime by this argument.

## 2. A sharp signed lag seam (C000)

For distinct coprime positive lags a<b, assign signs x_i in {+1,-1} to physical names i=0,...,N-1, and impose x_(i+a)=-x_i and x_(i+b)=-x_i whenever both indices occur. Define M=a+b.

* For N<M the number of valid sign registers is exactly 2^c, where c=N-(N-a)_+-(N-b)_+.
* At N=M-1 the contact graph is exactly a path. One bad contact can require floor((M-1)/2) vertex sign corrections, and this worst case is attained.
* For N>=M the system is feasible iff M is even (equivalently both lags odd); when feasible it has precisely the two alternating registers.
  
Proof. At N=M, the graph is a cycle generated by the repeatedly added residue a modulo M, since an edge of step a mod M has ordinary difference a or b; gcd(a,M)=1 gives the single cycle. For N<M, the graph is the induced subgraph on the initial interval, hence a forest of paths, with precisely (N-a)_++(N-b)_+ edges. Each component is bipartite and has two possible sign registers. For N=M-1 deletion of one residue from the cycle gives a single path regardless of the numerical order. If one contact is wrong, switching x on either side of that edge repairs the path. The two valid solutions differ globally, so the exact nearest repair size is the smaller side; the middle edge maximizes it. At N=M an odd cycle is impossible, an even cycle permits exactly two assignments. Each later vertex already connects to a previous one by lag a, so if both lags are odd the alternating register is the unique extension up to global reversal. If M is odd the existing odd-cycle obstruction cannot disappear. End.

For lags 3,5 the seven-site seam is a path and the eighth site closes the cycle. For lags 2,3 the four-site path is satisfiable and the fifth site is the first contradiction. This is a precise finite-to-closed transition, not a numerical analogy alone. It also shows why signed local consistency or one scalar parity defect is not automatically an edit-stability certificate: a single wrong bridge can separate two long regions. The crown source's annulus argument likewise retains edge midpoints individually and uses a degree-one closed walk to force through seams; its geometric hypotheses are essential and are not supplied by this abstract sign register.

## Next questions

Can the four-factor CLT be refined to a multivariate local limit on the integer counts, or to a mod-Poisson law that connects to the rare bounded-factor sieve? Can physical marked cost be conditioned jointly with a growing arithmetical modulus while keeping the Gaussian fluctuations? In the signed lag model, additional named bridge contacts should shorten defect-repair distances; quantify this for a third lag and nonuniform repair costs.
