# A000568: sharp square-root exponential width of descending responses, even for linear continuation summaries

Transfer of [codex June 15 S12](https://github.com/eliottcassidy2000/math/commit/51c8eda68870437eb7ece2076ba282be9decc40f), THM-514 and OPEN-Q-103 (prime-tail statistics). The exact answer concerns the specific response-preserving quotient, not a lower bound for every way of evaluating A000568.

**Prior art and significance.** [Continuation width, October 20](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/continuation_width_symmetry_20261020/README.md), Theorems 1–2, proved a descending-state and exact linear continuation lower bound \(\exp(\Omega(\sqrt{N/\log N}))\) via prime subsets, with the elementary partition upper bound \(\exp(O(\sqrt N))\). It also exhibits a different largest-prime elimination order with upper bound \(\exp(O(\sqrt N/\log N))\). We sharpen **the particular descending-length quotient** to \(\exp(\Theta(\sqrt N))\), by replacing primes with an interval of all odd multiples and compensating signed divisor queries. We do not refute the better elimination order or claim a lower bound on arbitrary algorithms.

Let the processed history be a multiset \(\lambda\) of odd parts. The number of free arc orbits is
\[
 e(\lambda)=\sum_{a\in\lambda}(a-1)/2+\sum_{a<b\text{ as occurrences}}\gcd(a,b).
\]
The exact continuation response to a future odd length \(j\) is \(R_j=\sum_{a\in\lambda}\gcd(a,j)\); let \(m=\sum a,t=R_1=|\lambda|\). The weighted histories use \(2^{e(\lambda)}/z(\lambda)\) where \(z\) is the usual positive cycle centralizer factor. Only the cross interaction is in issue.

## 1. Fixed finite query banks have exact dimension of state growth

Fix any nonempty finite bank \(Q\) of odd lengths including 1, \(q=|Q|\). Fix a cutoff beyond its lengths, and allow arbitrary residual odd parts above that cutoff. The normalized continuation response to any vector of nonnegative tail multiplicities \(k_j\) has cross factor \(2^{\sum_{j\in Q} k_j R_j}\). Testing one length at a time shows precisely that two histories have the same mass and all such normalized responses iff their states \((m,(R_j)_{j\in Q})\) agree. In the peeled-prime case this is equivalent to \((m,t,(c_p)_p)\) where \(c_p\) counts parts divisible by p. Joint intersections between primes are not needed for this fixed cross response.

The number of distinct states at mass at most \(N\) is exactly of order \(\Theta_Q(N^{q+1})\). Upper bound: every coordinate is between 0 and N. For the lower bound put \(P=2\operatorname{lcm}(Q)\) and choose one allowed odd residual length \(L_i\equiv i\pmod P\) for each \(i\in Q\). The response matrix of their individual insertions is \([\gcd(i,j)]_{i,j\in Q}\). It is invertible: write \(\gcd(i,j)=\sum_{h\mid i,j}\varphi(h)\); the divisor-incidence columns indexed by Q itself, in increasing numerical order, form a triangular matrix with unit diagonal. The full matrix is a positive weighted Gram of independent rows. Hence independently choosing each \(L_i\) multiplicity in an interval of \(\Omega_Q(N)\) positive integers, keeping mass ≤N/2, gives \(\Omega_Q(N^q)\) distinct responses. For each such selection increase one existing part by multiples of P, obtaining \(\Omega_Q(N)\) masses up to N without changing any response, proving the lower bound.

The fixed-Q cardinalities are furthermore eventually quasipolynomial in N. Pick the least allowed odd representative of every odd class modulo P. Its (mass,response) vector is a finite generator. Include the padding generator (P,0,...,0). Every monoid element with t>0 comes from a history by assigning the padding to one part; t=0 contributes only the empty history and the spurious positive padding multiples. The graded semigroup algebra of this finitely generated affine monoid counts distinct state monomials, not their representations. By the standard graded Hilbert–Serre argument its mass Hilbert series is rational with denominator a product of factors 1−z^a of positive integer a. Subtract the spurious positive padding progression, and multiply by (1−z)^−1 for the cumulative count. It is therefore eventually quasipolynomial, with cumulative growth degree q+1 as just proved. This is not a uniform-in-Q fast algorithm.

## 2. Independent binary divisibility coordinates on all odd lengths

For an integer \(x\ge10\) consider the entire odd future bank \(Q_x=\{j\le x:j\text{ odd and positive}\}\), and mark
\[
 J_x=\{d: d\text{ odd},\ 4x/5<d\le x\}.
\]
There are \(k=|J_x|=x/10+O(1)\) marked lengths. For each subset \(A\subseteq J_x\), create a residual history \(\lambda_A\) by choosing a pair \((3d,3d)\) if \(d\in A\), and \((3d-2,3d+2)\) otherwise. All pairs have identical mass 6d and two parts. All parts exceed x, so they are eligible as already processed histories at precisely the stage before processing lengths ≤x in descending order. They have common mass \(m=6\sum_{d\in J_x}d\le0.6x^2+O(x)\) and count \(t=2k\).

For any marked odd \(j\in J_x\), any integer quotient of \(3d\) or \(3d\pm2\) by j must be an odd integer strictly between 2 and 4 (for x≥10). It can only be 3. Therefore \(j\mid3d\) iff \(d=j\), and \(j\nmid3d\pm2\). Writing \(M_j=\#\{a\in\lambda:j\mid a\}\), the history has **independent binary coordinates**
\[
 M_j(\lambda_A)=2{\bf1}_{j\in A}\qquad(j\in J_x).
\]
No primality assumption is used. The full odd response bank sees them: \(R_j=\sum_{h\mid j}\varphi(h)M_h\), so ordinary triangular inversion recovers each \(M_j\) from the responses of its divisors, which are all within \(Q_x\). Hence the \(2^k\) histories are distinct response states at identical m,t. For x=floor(sqrt(N/2)), all queries are affordable at horizon N, for sufficiently large N. Positivity of the ordinary weighted partition terms guarantees these states are occupied, not canceled artifacts.

Combined with the prior partition upper bound \( (N+1)\exp(\pi\sqrt{2N/3})\), descending response width is \(\exp(\Theta(\sqrt N))\) in the logarithmic-order sense. The independent count t is fixed, so moving it into the cycle-count polynomial payload of [the normalized tail kernel](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/tournament_tail_kernels_20261021b/README.md) cannot merge this family.

## 3. Stronger: positive actual continuations with full linear rank

Divisibility inversion alone uses signed coefficients; one must not pretend these are literal negative cycle multiplicities. Introduce an actual nonnegative baseline for each future length \(h\):
\[
 C_h=\#\{j\in J_x:h\mid j,\ \mu(j/h)=-1\},
\quad
 k_h(B)=C_h+\sum_{j\in B,\ h\mid j}\mu(j/h)
\]
for any \(B\subseteq J_x\). These are nonnegative integers: a negative incidence can only cancel its own baseline. For each incidence its contribution is zero or one (a positive one selected, or a negative one unselected). Therefore all corresponding continuation multisets are actual, with mass uniformly bounded by
\[
 \sum_{h\le x}h k_h(B)
 \le\sum_{j\in J_x}\sigma(j)
 \le\sum_{h\le x}h\lfloor x/h\rfloor
 \le x^2.
\]
Take \(x=\lfloor\sqrt{N/2}\rfloor\) as above; the histories plus any such continuation fit N for sufficiently large N. If desired, pad each continuation by ones to the same maximum continuation mass \(M\le x^2\), which is also allowed; because the history part-count t is the same for every A, extra cross factors from those ones depend only on B.

Now take the matrix with rows \(\lambda_A\) and columns those actual continuations. Its cross exponent, before optional padding, is
\[
 \sum_h k_h(B)R_h(\lambda_A)
 =\sum_h C_hR_h(\lambda_A)+\sum_{j\in B}\varphi(j)M_j(\lambda_A)
 =\sum_h C_hR_h(\lambda_A)+2\sum_{j\in A\cap B}\varphi(j).
\]
The first equality is the ordinary Möbius inversion of the gcd response. Removing the nonzero row factor for the baseline and nonzero independent self-weight column factors (also row weights if included) leaves
\[
 K(A,B)=\prod_{j\in A\cap B}2^{2\varphi(j)}
       =\bigotimes_{j\in J_x}
       \begin{pmatrix}1&1\\1&2^{2\varphi(j)}\end{pmatrix}_{A,B}.
\]
Each 2×2 matrix has positive determinant and hence the full matrix has rank \(2^k\) over characteristic zero. Any exact *linear* summary preserving the outcomes for all these permitted individual continuations must have at least that dimension. The equal-degree padding option shows this even at one total mass. We do not claim a lower bound for finite-characteristic arithmetic, nonlinear compressed representations, different elimination orders, or computing the final single scalar by a different formula.

This establishes the same sharp logarithmic growth exponent for both descending response width and the character-zero linear continuation dimension. The elementary partition upper bound applies to dimension by the obvious full-state representation. It also improves the old prime-only binary subbank construction at fixed mass without a pigeonhole loss; the prime-only variant recovers the prior scale directly.

## 4. Exact controls and source relationships

Direct integer validation of the isolation property for every integer x=10..200 gave 27,893 marked pair tests. Separate exact response computation and nonnegative-tail reconstruction at x=20,40,60,80 gave respectively 16,256,4096,65536 pair-exponent checks; all matched the tensor formula, with maximum actual tail masses 36,147,327,584 and common core masses 216,864,1944,3456. These are finite controls; the divisor quotient, positivity and mass bounds are the proof. An independent reviewer verified the response capacity, all-odd isolation, Möbius baseline, equal-mass option and characteristic-zero rank proof.

The exact mechanics were inherited from [THM-516, totient/GCD form](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-516-burnside-core-kernel-phi-reframe.md), [finite-horizon response recurrence](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/tournament_future_boundary_20261020/README.md), and the [prior prime-only continuation width and rank](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/continuation_width_symmetry_20261020/README.md). The new part is to keep every odd marked divisor, isolate its literal divisibility coordinate at fixed mass and turn signed Möbius queries into actual nonnegative continuations by a shared baseline. This is the promised obstruction to a fixed polynomial-size descending response family, not a statement that A000568 itself cannot be calculated in polynomial time.
