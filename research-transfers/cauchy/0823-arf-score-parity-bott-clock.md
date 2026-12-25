# Transfer 823 — a genuine mod-eight tournament clock via quadratic Gauss sums

Historical source: opus S90du (73adaa139374ba805f44ee5768698e8ab94146f1). This particular checkpoint changes only session-state metadata; the message proposes a natural-number Bott tower. Rather than infer a formal group structure from the integer residue alone, construct a literal binary quadratic-form invariant with an eight-phase evaluation. This uses the archive's tournament odd/even and score themes.

For a labeled tournament on n vertices let s_i be its outdegree modulo 2, N=binom(n,2), w=|s|. Then w≡N mod2. Define on F2^n
q_s(x)=sum_{i<j} x_i x_j + sum_i s_i x_i (in F2).
The quadratic form is equivariant under vertex permutations, unlike an arbitrary oriented edge-coordinate encoding. Its polarization is I+J; it is nondegenerate at even n, and at odd n its radical is the span of the all-one vector. Since q_s(1)=N+w=0, in odd dimension it descends to a nondegenerate quadratic form on the quotient by that radical. In either case its Gauss sign is well defined.

## Exact eight-phase evaluation

Let G(s)=sum_x (−1)^q_s(x). Since (−1)^binom(k,2)=Re[(1−i)i^k], one has

G(s)=Re[(1−i) product_i (1+i(−1)^s_i)]
     =2^((n+1)/2) cos(pi(n−2w−1)/4).

At even n the magnitude M equals 2^(n/2); at odd n the permitted parity of w makes the cosine ±1, hence M=2^((n+1)/2). Define S(T)=G(s)/M, the Gauss/Arf sign in {−1,+1}. This is an exact invariant, not a label assigned to an integer. It depends only on the score parity weight modulo four and n modulo eight.

It is also unchanged by global converse. For odd n the score parity vector is unchanged; for even n reversal sends s to s+1 and w to n−w. The cosine sign is the same because the original angle A=pi(n−2w−1)/4 has cos A=±1/sqrt 2 and w≡N mod2; equivalently q_{s+1}(x)=q_s(x+1) since polar(1,x)=sum x_i and q_s(1)=0.

## Exact sign census

Under a uniform labeled tournament the s-vector is uniformly distributed on its affine parity hyperplane: each arc flip toggles exactly two coordinates, and all pair differences span the even-sum subspace. Thus E_s G(s)=2 by character orthogonality, since only x=0 and x=1 survive the average and both have sign +1. Consequently
E S=2/M,
#positive parity vectors − #negative parity vectors=2^n/M.
The total number of parity vectors is 2^(n−1); hence the two signs split exactly, up to this exponentially smaller bias.

## Physical flip clock and correlation

An edge flip toggles s_i,s_j. If their bits differ, w stays fixed and S is unchanged; if equal, w changes by ±2 and the cosine sign reverses. Thus the one-step sign-flip probability conditional on w is [binom(w,2)+binom(n−w,2)]/N. It is not generally a two-state Markov quotient because w contains further information.

The entire stationary time correlation is nevertheless exact. For x⊂[n], the parity character (−1)^(s·x) is an eigenfunction of the physical edge-flip operator with eigenvalue
lambda_x=1−2|x|(n−|x|)/N = ((n−2|x|)²−n)/(n(n−1)).
Characters x and its complement coincide up to the constant sign (−1)^N on the parity hyperplane. In G, their signed coefficients cancel at even n when |x| is odd, and add otherwise; at odd n they always add. This follows from q_s(x+1)−q_s(x)=(n−1)|x| mod2. Every retained character therefore has squared normalized coefficient 4/M², and the retained pairs are all complement pairs of even sets at even n and all pairs at odd n. They form an orthogonal basis subset on the affine hyperplane. Since each complement class gives the same lambda, the exact formula is

E[S(T_0) S(T_t)] = E[((n−2B)²−n)/(n(n−1)))^t],

with B~Bin(n,1/2) conditioned to be even when n is even, unconditioned at odd n. Subtract (2/M)² for the covariance. At n≥4 the one-step raw correlation is zero (two distinct sites have independent selection bits, also after conditioning on even total count). For each fixed t≥1,

n^t Cov(S(T_0),S(T_t)) → E[(Z²−1)^t], Z~N(0,1).

The centered binomial moments converge to Gaussian moments by the usual independent-sign expansion. Conditioning on parity leaves every moment of degree <n unchanged (the parity character is orthogonal to products using fewer than n bit variables), so fixed moments have the same limit. Thus even the first decay signatures, second and third scaled moments 2 and 8, arise from a centered chi-square and not from a single eigenvalue. No Bott or K-theoretic equivalence follows; the mathematical bridge is the literal quadratic form, radical and eighth-root Gauss phase.

Three archive lenses: binary cut/cycle failure (07-reflections/tournaments-and-even-graphs.md at 484e61c81f70e3a2a9fbfed08d68f6807c394ff5), mixed-sign quartic Walsh mass (53a2ae41afdbd705d6232117ec14f28be9f3e179), and odd/even landscape split (e7c1201b4e6ed4b79a97f531a800fcb29a51cbec). Compare Parmenides' score-sufficiency result (0c414e9408b0ee051275a0fb12792c9faba4cbc9 in each-problem) for the full mixing profile: this much coarser parity observer is an exactly solvable but different statistic and does not determine that law.
