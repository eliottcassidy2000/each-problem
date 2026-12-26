# Singular forward/reversed numerator bank: exact split quadratic lift at every p-adic level

Follow-up to the simultaneous reversed-FORWARD itinerary test F=1+sum z_i and G=1+sum z_i^{-1} (Hadamard), and Euler's even-k singular first digit. Scope: free cumulative numerator torus above the CRT/Wieferich base, not the inverse traversal of an ordinary cycle. Let p be odd, k even with 4<=k<p, indices i=1..k-1. At any singular common zero over F_p the z_i are signs σ_i=±1, with exactly k/2 minus signs including the anchored +1 in the total sign balance. Thus sum_{i=1}^{k-1} σ_i=-1 as an integer. We determine ALL higher lift counts around each such singular point, not just the p² digit.

On the p-adic residue ball write z_i=σ_i+p u_i. F=0 mod p^a is the exact linear condition sum u_i=0 mod p^{a-1}, eliminating u_{k-1}. Put d=k-2 and use the remaining d coordinates. On that hyperplane,
G = p² Q(u) + p³ R(u),
where Q=Σ_i σ_i u_i² restricted to Σu_i=0, and R is a convergent integral p-adic power series of degree at least three, by geometric expansion of (σ_i+pu_i)^-1. The sign balance removed constant; the F constraint removed the full linear term. Using basis e_i−e_{k-1}, Q has matrix diag(σ_1,...,σ_d)+σ_{k-1}J. Its determinant is (prod_{i=1}^{k-1}σ_i)*(sum_i σ_i) = (-1)^(k/2+1), a unit. Since d=2m with m=k/2−1, (-1)^m det(Q)=1. Therefore its reduction is the split (hyperbolic) even-dimensional quadratic form over F_p.

## Exact local analytic reduction

The equation Q+pR is equivalent to Q by a measure-preserving analytic coordinate change on Z_p^d, reducing to identity modulo p. For a direct proof (no black-box singular Hensel claim), at stage r>=1 write Q+p^r R_r where R_r has no constant/linear term. Express R_r=Σ u_i h_i(u) with each h_i integral analytic and vanishing at zero. If B is the symmetric matrix of Q, take δ=(1/2)B^-1 h and the shift u↦u+p^r δ(u). Its first-order Q difference is p^r R_r. Its inverse exists modulo every p^s by identity reduction and contraction, and composing in the correcting direction leaves a remainder divisible by p^(r+1) with zero constant/linear terms. Iterate (all coefficients remain integral analytic), obtain an exact bijection on each finite quotient and hence the asserted reduction. Nondegeneracy of B and oddness of p are essential.

Let Z_s be number of solutions of Q=0 modulo p^s in d variables, Z_0=1. Standard split hyperbolic count gives Z_1=p^(d-1)+(p-1)p^(m-1): write Q as x·y with x,y∈F_p^m, count x=0 separately, then y in a hyperplane for x≠0. For all s>=2,
**Z_s=(Z_1−1)p^((s−1)(d−1))+p^d Z_(s−2).**
Indeed every nonzero residue zero is nonsingular with p^(d−1) lifts per digit; zero residues are u=pv and the condition drops two powers, with one unrestricted digit of v. This also proves the recurrence over the actual integral form without choosing a global hyperbolic basis.

For each fixed balanced singular sign point, the number of joint solutions modulo p^a, a>=2, which reduce to that point is therefore

**p^d Z_(a−2)**.

At a=2 this gives p^d=p^(k−2), as Euler found. At a=3 it becomes p^d[p^(d−1)+(p−1)p^(m−1)], not generic rank-two lifting from all first-digit lifts. For example k=4, d=2, Z_1=2p−1 and Z_s=(s+1)p^s−s p^(s−1), so the singular count is p²[(a−1)p^(a−2)−(a−2)p^(a−3)] (interpret a=2 as p²). This extra polynomial factor is a genuine local quadratic cone, not an arbitrary singular-height anomaly.

Actual named cosets at the CRT base may exclude some sign points or constrain which free lift balls are available; the count is per full physical lift ball when available. Imposing palindrome relations reduces the independent variables and can alter the form. No claim that generic Collatz cycles must satisfy reversal integrality, or that the positive cycle question follows.
