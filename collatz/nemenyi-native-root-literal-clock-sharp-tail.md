# Native ROOT literal clock has a sharp inverse-linear tail

S73 [paid ROOT theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-root-forcing/REPORT.md) proves infinite expected literal time under the native lambda probability despite finite mean odd-step lifetime. Using its exact beta mixture and the inherited fixed-price inverse tree, we now obtain the sharp tail order, not merely a moment divergence.

## Theorem

Under the original native source law lambda of S73, let H be the literal first-hit clock (one tick for 3n+1 plus a(n) halving ticks at each odd step). Then

    Pr_lambda(H >= T) = Theta(1/T),     T -> infinity.

Consequently E_lambda H^q is finite exactly for 0<=q<1 (among nonnegative powers). The same tail order and threshold hold for the shortcut clock, since along a rooted odd path the shortcut clock is sum a_i, while H=sum(1+a_i) is between it and twice it.

This law is supported on already authenticated ROOT sources, not on uniform integers, and does not imply full source positivity or a Collatz proof.

## Inherited ingredients

Read [adaptive mixture flow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_adaptive_mixture_flow_20261005.md), P1-P5. A fixed price r in (0,1) assigns a rooted source

    f_r(n)=(1-r)^L r^K,

with L=odd first-hit length-1 and K=sum floor((a_i-1)/2). Each base b (valuation 1 or 2) has sibling extensions S^j b=(4x+1)^j(b), contributing r^j times f_r(b). Their valuations are a(b)+2j. On inverse base edges the child weight relative to parent is (1-r)r^k, with exactly one of the three congruence classes k mod3 forbidden. Their total is <=1-r²/(1+r+r²). The root loop is excluded. The archive P1 shows sum_base f_r <=3.

Let lambda_r be f_r on multiples of three and zero elsewhere, on nonroot sources only. Its total mass is r/(1-r): by finite summability and exact incoming equality off multiples of3, the defect mass equals the incoming root-ray sum sum_{j>=1}r^j. The same nonnegative occupation identity gives sum lambda_r times accumulated vertex costs = sum_nonroot f_r times those costs. The native probability is

    lambda = integral_0^1 2(1-r) lambda_r dr,

which indeed has total mass integral_0^1 2r dr=1. All integrals and sums below have nonnegative integrands.

## Lower bound

The actual single-step root sources z_j=(64^(j+1)-1)/3 have H=6j+7 and

    lambda(z_j)=2/[(3j+3)(3j+4)].

Their mass for H>=T is asymptotic to 4/(3T), by comparison with the elementary sum of j^(-2). Thus the desired tail is bounded below by a positive multiple of 1/T, without any orbit model.

## Upper bound: small-price half

Restrict the beta mixture to r<=1/2. By the fixed-price occupation identity, its first moment of H is

    integral_0^(1/2) 2(1-r) sum_nonroot f_r(n)(1+a(n)) dr.

Sum over sibling extensions of each base: 1+a(S^j b)<=3+2j. The resulting sum is bounded by

    3 sum_{j>=0} r^j(3+2j),

using the uniform base bound 3, which is bounded for r<=1/2. Hence this subprobability has finite first moment, and its upper tail is O(1/T) by Markov's inequality. This step handles the r near zero boundary without asserting a uniform exponential lifetime at small price.

## Upper bound: large-price half

For r>=1/2, choose t=1/100 and define R=r exp(2t(1-r)). Then 1-R >= (97/100)(1-r) and exp(3t(1-r))<=102/100; for instance apply the elementary bound e^x<=1/(1-x) for 0<=x<1. Also R>=1/2.

The literal clock satisfies H<=3(L+1)+2K, since a_i<=2+2 floor((a_i-1)/2). Therefore

    f_r(n) exp(t(1-r) H)
     <= exp(3t(1-r)) [(1-r)exp(3t(1-r))]^L R^K.

The tilted factor on an allowed inverse base edge of depth k is now (1-r)exp(3t(1-r)) R^k. Its total over allowed depths is at most

    [(1-r)exp(3t(1-r))/(1-R)] * [1-R²/(1+R+R²)]
      <= (102/97)*(11/12) < 1.

The final inequality uses R>=1/2 and 1+R+R²<=3. Thus at each inverse base level the total tilted mass loses a fixed factor less than one, uniformly in r>=1/2. Summing the root's geometric level bound and then all siblings (which contribute 1/(1-R)) gives

    sum_rooted f_r(n) exp(t(1-r)H(n)) <= C/(1-r)

with absolute C (interpret H(1)=0). Restricting to lambda_r only lowers this bound.

By exponential Markov, the large-price half contributes at most

    integral_(1/2)^1 2(1-r) [C/(1-r)] exp(-t(1-r)T) dr
       <= 2C/(t T).

Together with the small-price estimate this proves the upper tail O(1/T). The moment threshold now follows from the layer-cake identity E H^q = q integral_0^infinity T^(q-1) Pr(H>T) dT for q>0: convergence at infinity iff q<1. The case q=0 is automatic.

## Interpretation and scope

The inverse-linear order is intrinsic to the original continuous price mixture: the r near one boundary spends only polynomial mass on exponentially large siblings. Its conditional exponential tail after scaling by 1-r combines with the uniform parameter density to make a 1/T tail, while the small-r half has finite clock mass. This refines the older ROOT forcing invoice and keeps source law, literal clock and guarded actual tree separate. It also connects the S64 log-time floor (which addresses uniform integer populations, unlike this native law), S65 valuation transfer weights, and S68 marked mixture moment calculations. The leading exact tail constant for all rooted sources is not established; the root ray gives only the lower constant 4/3. No statement about the root status of missing sources follows.
