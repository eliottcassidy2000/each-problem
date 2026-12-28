# Klein S19: weighted doublet Gram, exact integral Smith law

[Source HYP-3604](https://github.com/eliottcassidy2000/math/commit/27bc2774b7bfde4eb7859447bac194ed15759ace) makes the seven-site doublet a signless cycle Laplacian. The spectral identity is correct for a generating difference (and the constant mode is always maximal, not necessarily uniquely so). This extension marks the actual difference, handles every composite modulus and arbitrary positive integer doublet weights, and gives the full integral Smith form rather than just the least real eigenvalue.

Let N≥2, d≠0 mod N. Put g=gcd(N,d), L=N/g. The shift P^d decomposes into g cycles of length L. For positive weights a,b, the convolution operator B=aI+bP^d and its Gram Q=B^T B split into g identical cyclic blocks. Eigenvalues on each block are a²+b²+2ab cos(2πk/L) for k=0,...,L−1. Thus the least eigenvalue is (a−b)² for L even; (a−b)²+2ab(1−cos(π/L)) for L odd. Singularity occurs exactly when a=b and the actual difference order L is even. Even N does not by itself imply singularity (N=6,d=2 gives L=3). The source's formula 2−2cos(π/p) is the odd generating-cycle case, not the formula at even p.

## Exact integral Smith form of each block

First divide a,b by c=gcd(a,b); below assume coprime weights. At a=b=1, B has Smith form diag(1^(L−1),2) for odd L, diag(1^(L−1),0) for even L. Indeed the cokernel relations identify alternating neighboring generators, with the wrap either forcing twice the generator to vanish or imposing no further relation.

For Q with a=b=1:
- L odd: Smith diag(1^(L−1),4).
- L even: Smith diag(1^(L−2),L,0).

To verify this, write the presentation x_(i−1)+2x_i+x_(i+1)=0. Substitute x_i=(-1)^i y_i and use y_i=A+iB. For even L the wrap gives LB=0; A is free. For odd L the antiperiodic wrap gives 2A+LB=0, 2B=0. With L odd the relation matrix has gcd of entries 1 and determinant 4; the cokernel is Z/4. These eliminations have unit pivots. L=2 has the doubled off-diagonal contact; the recurrence still gives diag(2,0). L=2 is not the simple one-edge graph Q(K2).

Now let a≠b and define
D=|a^L−(−b)^L|,
A= a+b if L odd,
A=|a²−b²|/gcd(2,a²−b²) if L even.
Then
**Smith(Q)=diag(1^(L−2), D/A, DA).**
Both entries are integers, D/A divides DA. This is exact, not just determinant or mod-prime rank.

### Proof (local elimination)

The eigenvalues of P are the Lth roots of unity, so det(Q)=D². For any p|D, both coprime weights a,b are p-adic units, hence h=ab is a unit. The recurrence for the relations
h x_(i−1)+(a²+b²)x_i+h x_(i+1)=0
allows elimination of L−2 variables over Z_p; the last two relations are (M^L−I)(x_1,x_0)^T=0 where M=[[-(a²+b²)/h, -1],[1,0]]. It holds also when L=2 (periodic wrap creates the same doubled off-diagonal relation). Thus there are at most two nontrivial p-primary factors, and all other primes are absent by the determinant.

Let r=−a/b, s=−b/a, the two eigenvalues of M. They are distinct as rationals (a≠b); the identity M^L−I=(r^L−1)I+U_L(M−rI), U_L=(r^L−s^L)/(r−s) follows by evaluating the linear polynomial at r,s. Since M has unit off-diagonal entries, the ideal of all matrix entries is exactly (r^L−1,U_L): the off-diagonal extracts U_L, and after subtracting its multiples the diagonal extracts r^L−1. Also v_p(r^L−1)=v_p(D). Clearing the unit denominator h^(L−1) shows that the valuation of U_L is the valuation of
V_L=(±) (a^L−(−b)^L)(a^L+(−b)^L)/(a²−b²).
Put C=a^L+(−b)^L with its sign, and A0=|a²−b²|/gcd(|a²−b²|,|C|). The fraction C/(a²−b²) in lowest terms has denominator A0. Since V_L is an integer (it satisfies V_0=0,V_1=1, V_j=−(a²+b²)V_(j−1)−h²V_(j−2)), A0 divides D. Therefore gcd(D,V_L)=D/A0 and the first of the final two Smith factors equals D/A0. The determinant forces the other to be DA0.

To simplify A0, if L is odd, C=a^L−b^L, and C/(a−b)≡b^(L−1) mod (a+b), which is a unit there by coprimality. Thus gcd(|a²−b²|,|C|)=|a−b|. If L even, C=a^L+b^L has no common odd prime with a²−b² (at a≡±b the reduction is 2b^L), while if both weights are odd then C≡2 mod8, giving precisely a common factor 2; if one is even there is no common factor 2. This proves A=A0.

Restore arbitrary c by multiplying every nonzero Smith entry of the normalized Q by c². For g disjoint cyclic blocks, the displayed block decomposition is also a decomposition of the full cokernel into g copies; repeated equal Smith factors can be ordered by divisibility.

## Example and exact minors

For a=2,b=1:
```
2 1 9
3 3 27
4 5 45
5 11 99
6 21 189
7 43 387
8 85 765
9 171 1539
```
Columns L, D/A, DA. Direct fraction-free integer determinants and the gcd of every (L−1)-minor agreed with the formula in 176 coprime unequal weight cases (a,b≤6, 2≤L≤9). The determinant and penultimate determinantal divisor completely determine the last two invariant factors because the recurrence proves all earlier ones are units. A further 3,266 cases with weights ≤15 and L≤24 agreed with the simplified A formula. For a=b=1, the sharper difference between the incidence and Gram quotients is exact: an odd cycle's incidence defect is Z/2, but its Gram has Z/4; an even cycle has a free incidence defect, but the Gram also carries the cyclic Z/L torsion. Thus positivity does not mean integral saturation.

Replay outline: for each L construct Q with diagonal a²+b² and add ab at both shifted positions (both additions hit the same entry at L=2), compute det(Q), and gcd of determinants of delete-one-row/delete-one-column submatrices. All integer determinants can be computed by Bareiss elimination. The expected pair of invariants is given above.

## Information boundaries and archive connections

- [Marked integral tensor separation](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849): real spectrum and integral saturation are different reads; our recurrence computes the latter at all primes.
- [Perpendicular fixed-port correction](https://github.com/eliottcassidy2000/math/commit/4ee030eb6cb0c4242770bc7bd41e41b7153c11f1): the literal period rather than ambient order governs the parity of a cyclic seam.
- [Prime-power zero mask tree](https://github.com/eliottcassidy2000/each-problem/commit/b60bbee16bb9ff461f833899b65d3026c45b0703) extends the zero issue to larger cores; the doublet formula is a separate weighted two-support condition.
- [Peer marked alternating Smith substitution](https://github.com/eliottcassidy2000/each-problem/commit/0cbdfa336c91153ea9e6b63ff43d5e479991820a) similarly gives actual invariant factors beyond a scalar determinant; here two recurrence state variables are enough.

A positive two-term Gram remains a real spectral statement about a specified chart. This exact integral law does not establish the source's unproved link to physical two-sheet decorrelation, nor any unrestricted LRC statement.
