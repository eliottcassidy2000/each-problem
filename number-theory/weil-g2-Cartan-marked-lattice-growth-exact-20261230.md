# Split G2 Cartan lattice bank: exact growth constant and audit

Audit of the peer's Cartan/filtration enumeration, in the standard split Chevalley seven-dimensional model over the ring O of a nonarchimedean local field K with finite residue field F_q. Let K0=G2(O), with standard lattice L0 and closed integral tensor embedding in GL7. Count distinct marked lattices g L0 for g in G2(K) satisfying pi^b L0 contained in gL0 contained in pi^(-b)L0. This counts positions in the split orbit, before requiring stability by any given tuple; it does NOT classify all integral octonion forms.

The standard hyperspecial Cartan decomposition is over dominant cocharacters. For short simple alpha and long beta, m=<alpha,lambda>, n=<beta,lambda> are nonnegative integers and every such pair occurs (Cartan determinant one). The 7 weights are zero and the six short roots, so the maximal absolute valuation is 2m+n. Thus the ball consists of Cartan classes satisfying 2m+n<=b. The stabilizer of L0 within the rational group is K0 by the closed integral embedding; the number in each double coset is the left/right intersection index. The standard hyperspecial volume formula, normalized by vol(K0)=1, is q^(sum positive root pairings) times P_W(q^-1)/P_(W_J)(q^-1), J the vanishing simple-root set. Equivalently count the parabolic reduction and one q factor per subsequent root-filtration layer. The six positive roots give sum=10m+6n. Write P=1+q+...+q^5. The exact volume is therefore:
- m=n=0: 1;
- precisely one zero: P q^(10m+6n-5);
- both positive: (1+q)P q^(10m+6n-6).

This verifies the peer's exponents and wall flags. The underlying standard formula may be consulted in https://arxiv.org/abs/2611.03470 (section 3, hyperspecial volume formula, in particular the split specialization); the split Cartan decomposition is also stated in the course notes https://math.uchicago.edu/~ngo/Rep-p-adic.pdf .

## Exact rational growth function
Let N_b be the cumulative marked lattice count. Put A=q^10 t^2, B=q^6 t, C=P/q^5. Summing the two wall geometric series and the interior product gives the exact generating series
    sum_(b>=0) N_b t^b
      = [1 + C A/(1-A) + C B/(1-B) + C(1+q^-1) AB/((1-A)(1-B))]/(1-t)
      = [1+(C-1)(A+B)+q^-6 AB]/[(1-t)(1-A)(1-B)].
The simplification uses C(1-q^-1)=1-q^-6. In particular the dominant pole is simple at t=q^-6, while the next poles are at ±q^-5. Taking the limit at the dominant pole yields
    N_b = [(q^2-q+1)/(q-1)^2] q^(6b) + O_q(q^(5b)).
Indeed the residue coefficient is [C+C(1+q^-1) q^-2/(1-q^-2)]/(1-q^-6) = (q^2-q+1)/(q-1)^2. This removes the spurious (b+1)^2 from the candidate count, giving a sharp actual exponential-scale upper bound O_q(q^(6b)). For instance q=2 the leading constant is 3, q=3 it is 7/4. The same rational expression provides an exact recurrence and finite integer coefficients despite its rational presentation.

With the peer's marked matrix-word trace Gram defect D, whose hypothesis gives b<=floor(D/4), this yields O_q(q^(6 floor(D/4))) candidate positions prior to imposing tuple stability. Enumerate within each root filtration / finite parabolic quotient; membership in the split tensor group ensures that only actual orbit lattices are considered. A stable-lattice count may be smaller, and integral conjugacy of two tuples has a separate stabilizer action. No global arithmetic bound on D follows from this local count.

## Replay
For q=2,3,5,7,11 and b=0,...,24 independently sum all nonnegative pairs m,n with 2m+n<=b and compare with the exact rational generating-function recurrence. All 125 checks passed. This verifies the leading pole and walls algebraically, not by assuming the bound for arbitrary self-dual lattices. The standard Cartan formula is the group-theoretic input; the rational summation and asymptotic constant are the extension.
