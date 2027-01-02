# S94: cyclotomic integral orders break the cubic wall

AI-assisted exact theorem for the odd carousel C_n, not for arbitrary tournament spectra. Chronological transfer 1031, archive index263, kind-pasteur:2026-03-14:S94. Actual [receipts](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9), [full script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/unified_number_atlas.py) and [full output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unified_number_atlas.out) read. They conjecture algebraic degree <=3, incorrectly place the Paley eigenvalue field in a necessary degree-four extension, and identify uncarried OCF parities with binary digits.

Let n=2m+1 and B be the adjacency matrix of the circular interval tournament, steps 1,...,m in Z/n; A=B-B^T. The nontrivial Fourier mode of a root zeta of order d|n has skew eigenvalue

    lambda=(1-w)/(1+w),    mu=(lambda-1)/2=-w/(1+w),
    
where w=zeta^((n+1)/2) also has exact order d. To verify directly: sum zeta^j over 1<=j<=m = (zeta-zeta^(m+1))/(1-zeta) = -w/(1+w), since w^2=zeta and zeta^(m+1)=w. Thus the ordinary adjacency eigenvalues besides m are exactly the mu above; A eigenvalues include 0 and these lambda. In particular

    char_B(x)=(x-m)(x^n+(x+1)^n)/(2x+1),
    char_A(x)=((x+1)^n+(x-1)^n)/2.

The eigenvalues at a fixed conductor d>1 run through phi(d) distinct conjugates and generate Q(w) by the invertible Mobius transform. The splitting field of the whole odd carousel spectrum is Q(zeta_n). This already breaks the cubic wall at n=5 (degree4), and degrees are unbounded. Paley is a different family: its displayed (-1+sqrt(-p))/2 generates the quadratic field Q(sqrt(-p)), not Q(i,sqrt(p)) (the latter is a larger field containing it).

**Exact integral order theorem.** For odd d>1, write f=phi(d), O=Z[w], the full ring of integers of Q(w). Since Phi_d(-1)=1, 1+w is a unit (the identity follows from Phi_d(-x)=Phi_(2d)(x) and Phi_e(1)=1 for e not a prime power). Both mu and 1+mu are units in O. As algebraic integral units, their inverses belong to the corresponding generated integer rings by their monic minimal polynomials with constant +/-1: for 1+mu the ring is Z[mu]. Consequently w=-mu/(1+mu) belongs to Z[mu]; hence

    Z[mu]=O,     Z[lambda]=Z[1+2mu] subset O.

In the ordered power basis 1,mu,...,mu^(f-1), use the power basis 1,lambda,...,lambda^(f-1) of Z[lambda]. Its coefficient matrix is diag(1,2,...,2^(f-1)) times the upper-unitriangular binomial matrix (entry binom(j,i)). Thus the Smith invariants of the integral inclusion are exactly 2^i, i=0,...,f-1. In particular [O:Z[lambda]]=2^(f(f-1)/2) and disc(minpoly lambda)=2^(f(f-1)) disc(Phi_d), while disc(minpoly mu)=disc(Phi_d). This is not a scalar spectral coincidence: the affine adjacency-to-skew map preserves fields but introduces a full staircase of powers of 2 in the integral order. At d=5 the invariant factors are (1,2,4,8); d=7 gives (1,2,4,8,16,32); d=11 gives ten factors through 512. It provides an exact p-adic boundary, at p=2 alone.

The ordinary magnitudes also retain the entire real subfield: |mu|=1/|v+v^(-1)| where v^2=w in the odd-order roots. Therefore Q(|mu|)=Q(w+w^(-1)) of degree f/2: squaring and inversion gives w+w^(-1), and the magnitude already belongs to that field. Indeed Z[|mu|] is its full integer ring, since v+v^(-1) is a unit in the real field (its square is a cyclotomic unit), and v is another primitive root so its real trace generates the standard integral real cyclotomic order. At d=11 these magnitudes alone have degree5.

**Binary carry correction.** The archive's OCF H=1+sum_{j>=1}2^j alpha_j is an exact noncanonical integer expansion. The carry from one place has to be added before reading the parity of the next coefficient; starting carry c_1=0, the j-th digit of (H-1)/2 is b_j=(alpha_j+c_j) mod 2 and c_(j+1)=(alpha_j+c_j-b_j)/2. Already the ordinal sum of two directed triangles has alpha_1=2,alpha_2=1,H=9, hence (H-1)/2=4=100 binary, not the uncarried parity word 10. This makes the p-adic analogy precise. The source's universal e-maximum and 1/3 variance claims are also not valid (prior audited transfers distinguish the regular quasirandom ratio and turning-point extremal families).

Exact replay: for odd n=3..23 build literal B from its steps and A=B-B^T. Compute integer traces tr(M^j) through j=n by multiplying matrices, then integer characteristic coefficients c_k=-(sum_{i=1}^k c_(k-i)tr(M^i))/k. All 319 coefficient comparisons against the two displayed formulas passed (including clearing the denominator 2x+1). The algebraic-order argument is independent of finite replay. These field-aware marked transformations do not establish any Chan–Pak count realization or Sierpinski prime occurrence.
