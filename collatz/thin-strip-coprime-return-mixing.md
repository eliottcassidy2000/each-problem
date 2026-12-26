# Thin double protection: two irrational-rotation returns suffice

Use the [exact thin-strip description](https://github.com/eliottcassidy2000/math/commit/25ca6ed5f3882940ddf261c21e1b6136df261cf2). Let lambda=log2 3, k positive gaps have total n, delta=lambda*k-n, and require 0<=lambda*j-G_j<=delta for every prefix. Let F=sum z_j and R=sum z_j^-1 for z_j=2^G_j/3^j and 0<=j<k. For every fixed epsilon>0, uniformly over
```
1+epsilon <= delta < 3-lambda
```
and M coprime to 6, the pointwise joint distribution of (F,R) on uniform such words is within C_epsilon exp(-c_epsilon k/M²) of 1/M². The constants need not survive delta decreasing to 1. This overlaps the [mechanical-bridge regime](https://app.slack.com/archives/C0CR5PHT4LR/p1798280396144359), which starts above 6-3lambda < 3-lambda, and complements the [uniform growing-strip proof](https://github.com/eliottcassidy2000/each-problem/commit/628d40eebc6b087940941a8a246528b35309f34c).

## Independent thin-strip switches

In this range n=floor(lambda*k)-1 and s=delta-1={lambda*k}. Write f_j=floor(lambda*j) and u_j={lambda*j}. The exact gap description gives independent fair choices G_j=f_j or f_j-1 at every interior j with u_j<=s; all other interior positions are fixed, and G_k=n is fixed. The eligible positions are not adjacent since s<2-lambda and s<lambda-1. Positivity is retained under every choice, exactly as in the source's (2,1) versus (1,2) switch. With baseline z_j=2^{f_j}/3^j, the toggle contributes the vector
```
v_j=(-z_j/2, 1/z_j)
```
to (F,R), while leaving all other summands unchanged. This already gives independent Bernoulli variables, but one needs two directions that cannot be jointly annihilated.

## Use adjacent continued-fraction returns, not adjacent gap positions

Choose two fixed consecutive convergents a_i/l_i of the continued fraction of lambda, far enough along that |lambda*l_i-a_i|<epsilon/8 for i=1,2. They have determinant a_1*l_2-a_2*l_1=±1. For each j with u_j in [epsilon/4,epsilon/2], and j+l_i<k, both positions j and j+l_i are eligible. There is no fractional wrap and
```
f_(j+l_i)-f_j=a_i,   z_(j+l_i)/z_j=2^{a_i}/3^{l_i}.
```
The determinant of their two switch vectors is a unit times D_i=4^{a_i}-9^{l_i}. These two integers are coprime: a common prime would be odd and not 3, and the two relations 4^{a_i}=9^{l_i} in its unit group, with the exponent matrix unimodular, would imply 4=9=1. That would make the prime divide both 3 and 8. This is an elementary identity for the two fixed return lengths, not an order-finding algorithm or a statement about cryptographic groups.

For any nonzero character of the pair of numerator residues modulo M, at least one i has nonzero D_i times the character vector, since gcd(D_1,D_2)=1. For that i, at each of the stated pairs one toggle necessarily has nonzero projection, by multiplying any hypothetical pair of annihilations by the adjugate. Irrational rotation gives linearly many such pairs, uniformly over s>=epsilon because we used a fixed subinterval independent of s. A switch index lies in at most two pairs for that return length. Hence a positive fraction of all indices has a nonzero character toggle, independent under the uniform thin-strip word measure. Each costs at most cos(pi/M) in character magnitude; inversion gives the result. Enlarge C_epsilon to cover bounded k smaller than the fixed return lengths.

In particular, switches need not be adjacent to supply full rank. At record-low widths approaching one the number of eligible indices can be zero; this explains why the result excludes vanishing margins. It does not establish cycle integrality at the whole denominator or turn reversal into a condition on ordinary cycles.
