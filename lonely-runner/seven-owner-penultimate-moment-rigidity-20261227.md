# Moment rigidity closes the seven-owner parallel penultimate digit layer

This closes the seven-name penultimate branch of [transfer 597](https://github.com/eliottcassidy2000/each-problem/commit/e32144ca1bddbf505bc2bddd5f8075b9a5f9cd41) without trying to infer a real flat. Its ten-owner unit-wheel certificate is used as a separate input.

Let p=13, 13 total named characters, exactly seven normalized characters u_i in the penultimate valuation layer, all their nonzero reductions parallel on a common line W mod13. All other layers have at most six names. Suppose no digit-torus witness exists. Change coordinates modulo169 so W is the first covector; write
u_i=c_i e_1+13 d_i, c_i in {1,...,12},
with d_i a covector modulo13. For a low digit X_0=(a,x), fix any nonzero a in F_13. The deepest tests kill at most six proper affine hyperplanes in this fiber: a parallel deepest direction is automatically nonzero, other directions remove at most 1/13. Thus at least 7/13 of the x-fiber passes deepest.

Write z for the first coordinate of the next digit X_1. Each dominant name forbids exactly two values of z, since its first digit c_i a is nonzero and hence precisely one representative in each end interval of the 169-wheel is bad. Both forbidden values are affine functions of x of the same slope l_i=-c_i^(-1) d_i|_(transverse); their difference is a nonzero constant (±c_i^-1). Denote the 14 endpoint functions by f_1,...,f_14, two for each i, and let S(x)=sum f_j(x). If any deepest-good x had an unblocked z, all lower layers would extend by the six-name digit argument. Therefore for every deepest-good x the 14 endpoints cover all 13 scalars. Their multiset is F_13 and one extra repeated scalar, and that scalar equals S(x).

For each j=1,...,6, sum_{t in F13}t^j=0, so on all deepest-good x,
F_j(x)=sum_(a=1)^14 f_a(x)^j-S(x)^j=0.
This polynomial has degree <=j<=6. A nonzero polynomial of total degree <=6 over F13 vanishes at no more than 6/13 of the full affine fiber (elementary Schwartz-Zippel induction). The good fiber is at least 7/13, hence every F_j is the ZERO polynomial. (In zero transverse dimension there is nothing to prove.)

Take top homogeneous parts, evaluating in any transverse direction h. Put v_i=l_i(h), T=2 sum_i v_i. Then
2 sum_(i=1)^7 v_i^j=T^j, j=1,...,6.
The same holds at j=0 because 14=1 in F13. Translate w_i=v_i-T. Binomial expansion gives sum_i w_i^j=0 for j=1,...,6. By Newton identities (all those j invertible), the monic root polynomial is prod_i(t-w_i)=t^7-c for some c. If c≠0, this polynomial is separable, but the map t->t^7 on F13^* is bijective since gcd(7,12)=1, so it cannot split into 7 roots over F13. Thus c=0 and all w_i=0. As h was arbitrary, all the slope covectors l_i are identical.

Consequently there is one common transverse covector d modulo13 with d_i|transverse=c_i d for every i. Then u_i is a unit scalar multiple modulo169 of w=e_1+13d: simply use the actual first coordinate c_i+13 d_{i,1} as scalar. All seven names are proportional modulo169, and transfer 597's sharp wheel lemma supplies an allowed two-digit witness for seven such names. Contradiction.

**Therefore every seven-name penultimate layer parallel mod13 has a 13-adic two-digit rescue**, including the apparently transverse next-digit owner configurations. No assertion of real rank or an actual counterexample to LRC; for the stated comparison cutoff and preceding box argument this removes one full finite subtype. Eight- or nine-name layers have several repeated endpoints rather than one and need a different power-sum argument.

The moment rigidity generalizes to each odd prime p>=5 with exactly m=(p+1)/2 owners and at most p-m deeper hyperplanes: the first m-1 power sums vanish as polynomials, and t^m-c cannot split nontrivially because gcd(m,p-1)<=2<m. The resulting normalized characters are proportional modulo p². A separate unit-wheel covering bound is needed to rescue that scalar subtype for general p.

Archive connections: [structured projection-defect probes](https://github.com/eliottcassidy2000/math/commit/5c56c586dadce55caa7464079b6bca3f2a5788dc) distinguish first-digit direction from transverse information; [genuine-wide slack correction](https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00) retains enough actually good digit fibers to force polynomial identity; [Prouhet/spectral grouped marks](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14) provides a contrast to retaining individual moment labels. Here a single extra endpoint creates rigid vanishing moments, and Newton identities recover the named slope multiset. This is an intrinsic integral result, not a real-flat deduction.
