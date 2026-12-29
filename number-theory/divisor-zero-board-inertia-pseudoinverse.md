# The divisor zero board: inertia, pseudodeterminant and dual Möbius read

For n>=2, use actual nonzero residues x,y=1,...,n-1 and the symmetric board B_xy=1[n divides xy]. This is precisely the retained complement-row carry of the product-floor law. See [earlier valuation operator and F=U+S connection](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/floor-sums-divisor-balance-valuation-transfer-and-smith-slot.md); that Markov Jordan clock is not this static symmetric operator.

Unit rows are zero. Nonunit residues group by proper nontrivial divisor d=gcd(x,n), with w_d=phi(n/d) positive multiplicity. Write m=tau(n)-2, Z_de=1[n|de] on these m distinct divisor names, W=diag(w_d), and U the matrix whose column d is the class indicator divided by sqrt(w_d). Then B=U sqrt(W) Z sqrt(W) U^t. Order proper divisors increasingly. Let A_df=1[f|d] (lower unitriangular incidence), and R the permutation matrix of divisor complement d↦n/d. Then Z=AR. Thus det Z=det R=±1 and the nonzero eigenvalue product of the full real board is
 det R * prod_{1<d<n,d|n} phi(d).
This retains the entire multiplicity loss rather than merely rank.

Inertia: A=I+N, N strictly triangular nilpotent. The finite binomial series C=sum_{j=0}^{m-1} binom(1/2,j)N^j satisfies C²=A and C R=R C^t, because A R is symmetric. Consequently Z=C R C^t, congruent to the involution R. Its positive and negative ranks are (m+f)/2,(m-f)/2 where f=1 if n is a square, 0 otherwise. The full board adds n-1-m zero eigenvalues. All formulas include m=0 (prime, zero board with empty determinant convention). Thus the difference of positive and negative ranks is exactly the square indicator, not merely squarefreeness.

Most strikingly the actual Moore–Penrose inverse has the literal dual residue formula. On unit rows or columns it is zero. For nonunit labels d=gcd(x,n), e=gcd(y,n),
```
B^+_xy = mu(n/(de))/(w_d w_e), if de divides n;
          0 otherwise.
```
Here mu is the ordinary integer Möbius function. Proof: A^-1_df=mu(d/f) for f|d by Möbius inversion on the divisor poset; any interval between proper divisors stays in that poset. Since Z^-1=R A^-1, it has the given complement-divisibility entry. The full pseudoinverse is U W^-1/2 Z^-1 W^-1/2 U^t, since U has orthonormal columns and B vanishes on their orthogonal complement. This proves the formula including signs and all residue multiplicities.

At prime p both ranks zero; at p³ there is one positive and one negative eigenvalue. At p²qr, or n=60, there are five of each, while the pseudodeterminant remembers actual primes through the phi product. The dual table is supported on de|n instead of n|de and its Möbius factors suppress repeated prime jumps. Thus the weighted inverse gives a concrete Ferrers reconstruction and arithmetic Möbius cancellation on the same floor observer. It neither factors an unknown n without residue access nor proves a prime/Collatz conjecture.
