# S217 transfer: sharp run-defect maximum, stability, and exact fair-bit fluctuation law

**PROVED** for the inherited physical cut-word reversal defect. The limiting distribution is about uniform padding words, not exact integer target occupancy or primes. No Chan–Pak completeness claim.

## 1. Source and precise object

Read [S217 run entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md), [Q/Z commuting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/paired/COMMUTING.md), and [adaptive uniform module gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/bridges/RESULT.md).

The inherited binary recurrence is f(0)=0, f(2n)=f(n), f(2n+1)=f(n)+n+(n mod2). Let v(n)=rev_m(n)/2^m on an m-bit word and delta(n)=n v(n)-f(n). Leading and trailing zeros leave delta unchanged. If maximal one-runs have lengths l_j>=1 and u_j is the reversed prefix fraction just before run j, the source gives

    delta = sum_j [u_j+(1-u_j)/2^l_j],
    0<=u_j<1/2.

It gives 3r/4 as a safe nonsharp upper bound for r runs, computes the alternating example, and proves low-run zero density for the actual three-core grammar. We sharpen the bound and establish a fluctuation law.

## 2. Exact optimization and rigidity

For exactly r>=1 one-runs, the maximum over all word lengths is

    M_r = 2r/3 - 2/9 + 2/(9*4^r).

Equality occurs precisely for 1010...01 (r ones), with arbitrary leading and trailing zeros. It remains sharp at fixed length m>=2r-1 by trailing padding, and when a leading one is required simply omit leading padding.

Proof: put x=2^(-l) for the current run length l and let z>=1 be the succeeding zero gap when another run follows. The immediate reward is x+(1-x)u, and the next state is

    u'=2^(-z)[1-x+xu].

For r remaining runs and initial state u in [0,1/2), let V_r(u) be the maximum reward. V_0=0. Inductively V_(r-1)(u)=A+B u with B=(2/3)(1-4^(-(r-1))) and A constant. For r>=2, B>0, so z=1 maximizes uniquely. Substitute u'=(1-x+xu)/2. The expression to maximize over x is

    A+B/2+u+x(1-u)(1-B/2).

Its x coefficient is strictly positive, so l=1 uniquely. For r=1 the same maximization has B=0. Therefore

    V_r(u)=A+B/4+1/2+(1/2+B/4)u.

The slope solves B_r=1/2+B_(r-1)/4. Solving the intercept at u=0 gives M_r, the source's alternating formula now proved globally extremal.

There is also a quantitative rigidity statement. Let J be the number of one-runs of length >=2, and K the number of internal zero gaps of length >=2. Then

    M_r-delta >= J/12+K/16.

At every subproblem, changing l from one to >=2 loses at least (1/4)(1-u)(1-B/2)>=1/12 in the value-to-go; changing an internal z from one to >=2 loses at least B(1-x+xu)/4>=1/16 since B>=1/2 and x<=1/2. Add the local Bellman losses by telescoping V of the successive actual states. The trailing zero gap is free and not charged. Thus a word near the optimum admits only a proportionally small number of nonalternating runs/gaps. In particular the old coefficient 3/4 improves to the sharp asymptotic 2/3. This is not a sharper low-run counting theorem, which depends on word complexity rather than this defect alone.

## 3. Exact mean and variance, with Walsh decomposition

Sample m independent fair bits b_1,...,b_m in chronological MSB-to-LSB order. Include leading zeros. Write Y_i=b_i-1/2. The inherited digit formula gives the exact quadratic form

    delta_m = (1/2) sum_i b_i + sum_(i>j) c_(i-j) b_i b_j,
    c_1=-3/4, c_k=2^(-k-1) for k>=2.

Indeed the next-bit increment is b_i[(1+v_(i-1))/2-b_(i-1)], and v_(i-1)=sum_(j<i) b_j 2^(-(i-j)); the b_0 term is zero. Expanding in centered bits gives

    E delta_m = m/4 + (1/4) sum_(k<m)(m-k)c_k
               = m/8+2^(-m-2), m>=1.

The degree-one coefficient of Y_i is

    a_i=1/2+(1/2)(sum_(k<i)c_k+sum_(k<=m-i)c_k).

The infinite lag sum is -1/2, so a_i is boundary-only: it decays geometrically away from the two ends. This is why bulk fluctuations are Walsh degree TWO rather than the usual singleton bit imbalance.

The centered monomials Y_i and Y_iY_j (i!=j) are mutually orthogonal over the fair cube, with variances 1/4 and 1/16. Therefore

    Var delta_m = (1/4)sum_i a_i^2 + (1/16)sum_(k<m)(m-k)c_k^2.

For m>=2 this evaluates exactly to

    7m/192 + 1/288 + (m-4)2^(-m-4) - (5/144)4^(-m).

For m=1 the variance is 1/16. To check the summation: the linear squared sum is 1/6+(m-4)2^(-m-2)-4^(-m)/6; sum c²=7/12, sum k c²=11/18, and the omitted tail contributes 4^(-m)/9 to the finite weighted square sum. Multiplying by 1/4 and 1/16 gives the formula.

The asymptotic variance rate is 7/192. Of this, exactly (9/16)/(7/12)=27/28 arises from adjacent-bit pair Walsh terms; all higher lags contribute the remaining 1/28. This is a concrete carry-weighted neighbor rule, not a claim that the full defect is Boolean XOR or that prime input bits are fair.

## 4. Normal fluctuation and transfer to the physical two-word grammar

The same expansion proves

    (delta_m - m/8)/sqrt(m) => Normal(0,7/192).

Here are details to avoid assuming independence between overlapping bit pairs. The centered linear term is bounded in L² uniformly. For fixed lag cutoff L, truncate the quadratic at k<=L. Sum its per-ending-bit terms. Break the bit sequence into independent blocks of length floor(m^(1/3)), keeping only pairs lying entirely in one block. The omitted cross-block pairs number O_L(m^(2/3)), and their centered terms are orthogonal, so their variance is o(m). The centered block sums are independent and bounded by O(m^(1/3)); their total variance divided by m tends to (1/16)sum_(k<=L)c_k². The ordinary independent triangular-array CLT applies by this uniform bound (or expand their characteristic functions, with third-error bounded by max normalized block size times total normalized variance). The removed large-lag tail has squared normalized L² norm at most (1/16)sum_(k>L)c_k², going to zero uniformly in m. Taking L to infinity gives the claimed CLT.

In S217's actual three-core reversal product formula N=alpha(2-gamma/Q)+h+D, the correction is D=h[delta(P)+delta(R)]+B, where B is uniformly bounded by the fixed core constants. Choose uniform independent a-bit and b-bit padding words with the legal leading-one constraint on P when a>0. Altering that one bit changes delta by at most 1/2+sum |c_k|, so it does not affect the limit. For any a+b=m->infinity (also when one side stays bounded), independence and the preceding CLT give

    (D-hm/8)/sqrt(m) => Normal(0,7h²/192).

Mean D=hm/8+O_h(1); its variance is 7h²m/192+O_core(sqrt(m)) by the bounded core correction and Cauchy-Schwarz. The normalized product main term has its own shared bit-reversal dependence; this is solely the fluctuation of the retained physical arithmetic CORRECTION. No assertion of independent correction/main term or uniform exact output counts is made.

## 5. Exact finite controls and connections

Exhaustive 131,054 nonzero words at lengths1..16: recurrence f, literal bit reversal, bound M_r, equality pattern, and stability penalty compared by integer arithmetic; also all 16 complete mean and variance sums against the Walsh formula. These cover repeated leading-zero presentations intentionally. For replay set B=2^m, D_n=n rev_m(n)-B f(n). The maximum check is 9*4^r D_n<=B[(6r-2)4^r+2]; the stability check subtracts B*9*4^r*(J/12+K/16) on the right. Summing D and D² over all B words gives the exact moments above. The all-length theorem is from the Bellman and Walsh proofs.

- [S217 run entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md): the alternating word was only an example; it is now the unique extremizer modulo free zeros.
- [S199 digital source net](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/digital-source-net/PROOF.md): bounded-per-run tariff upgrades to an exact mean/variance and tight maximum.
- [S213 exact lag kernel](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa): the reversal ratio has dyadic memory; its small carry error has an entirely different quadratic fluctuation.
- Littlewood's [named overlap covariance](https://github.com/eliottcassidy2000/each-problem/commit/9e4bd472be112bc03fd7ffc949cd9e6496e60a7b) similarly retains the actual shared Walsh support. Here adjacent pair terms account for 27/28 of the limiting variance and the linear bulk cancels. This is not an equivalence to his tournament Gaussian kernel.

The hard selection theorem remains: for each exact odd N find a legal prefix/suffix and core with the exact correlated carry correction. A Gaussian law over fair words does not establish that.
