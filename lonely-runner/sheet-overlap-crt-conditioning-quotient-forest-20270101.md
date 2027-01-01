# Common-sheet overlap by CRT, beyond the S92 union bound

[Actual S92 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_perturbed_sheet_discrepancy_codex_s92.py) bounds the number of bad sheets for each outsider separately by b/7+gcd(b,W). Here is a stronger conditional count which keeps the shared residue, with no slow-fast limiting assumption.

Fix any base-good phase u, denominator b and two positive outsider speeds W_i. Write D_i=b/gcd(b,W_i), M_i=W_i/gcd(b,W_i). For a uniform physical sheet j mod b its danger event B_i is ||M_i j/D_i+theta_i||<1/14 (theta_i=W_i u/b in the real application). The following works for arbitrary phases theta_i, so can be applied pointwise.

Let G=gcd(D_1,D_2), q_i=D_i/G. Conditional on j=r mod G, the remaining coordinate k=(j-r)/G modulo lcm(q_1,q_2) gives independent uniform residues modulo q_1 and q_2 by CRT, since they are coprime. Define c_i(r) as the number of integer residues k mod q_i such that
    ||M_i k/q_i + M_i r/D_i + theta_i|| < 1/14.
Multiplication by M_i permutes this grid. Thus c_i(r) is the count of integers in the open interval with center -q_i(M_i r/D_i+theta_i) and radius q_i/14, available by two rounded endpoints. In particular the exact pair overlap is
    P(B_1 ∩ B_2) = (1/G) Σ_{r=0}^{G-1} c_1(r)c_2(r)/(q_1 q_2).
Hence one needs O(G) endpoint reads rather than lcm(D_1,D_2) physical sheet checks. All endpoint equalities are retained by the open interval convention.

The absolute error of the independent-marginal approximation is at most 1/(4 q_1 q_2): it is the covariance of c_1(r)/q_1 and c_2(r)/q_2, each varying over an interval of length at most 1/q_i (even if q_i divisible by 7, strict endpoints can lower the count by one). The variance bound for a bounded variable and Cauchy–Schwarz give the claimed bound. For G=1 covariance vanishes exactly.

More generally suppose all D_i share a divisor G such that q_i=D_i/G are pairwise coprime. Conditional on j mod G, CRT gives the entire joint danger-mask law as a product of Bernoulli laws with probabilities c_i(r)/q_i. Average the G products. The joint survival probability is at least
    ∏_i (1-ceil(q_i/7)/q_i).
Integrate this against the base-good phase set to obtain a finite-V measure lower bound. In particular if all q_i>=2 it is positive for every base of positive good mass, regardless of arbitrarily many outsiders (subject to the quotient hypothesis). For D=(2,3) the archived union lower bound is negative but the product gives 1/3. For D=(4,6,10), G=2, the conditional product is 4/15 despite substantial overlap of moduli. Such moduli are realized by choosing b their lcm, W_i=b/D_i. This is a sufficient condition, not a claim that every bank admits such a decomposition; general moduli need their shared prime-power variables.

## Exact replay
All d1=2..30, d2=d1..30, multipliers M_i in {1,d_i-1}, phases theta_i in {0,1,5,7,11}/14. Direct count each j modulo lcm(d1,d2). Compare conditional CRT product, the covariance bound by integer cross multiplication, and positivity when both q_i>=2. Total 43,500 pair banks, 130,500 common-class evaluations, 24,800 coprime tests (including repeated multiplier choices at d=2), 35,400 positivity checks; all exact. No independence was assumed when two moduli share a factor.

The original finite discrepancy bound remains valid without the quotient decomposition; its nonpositive branch is not itself a counterexample to Lonely Runner.
