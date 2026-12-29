# The finite ternary observer of the phase-candidate surplus

Use the [exact cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f31339f1be3f0a98f460b4aa618a26337fdf1a74) for the [candidate count](https://github.com/eliottcassidy2000/each-problem/blob/c86420158d837c47b940b43a801ed013db29c642/collatz/lossless-interior-phase-quotient-count.md). Define e_j=floor(j log_3 4) and Q_j=3^e_j. The exponent can also be written ceil(j log_3 4)-1, not ceil(j log_3 4). Indeed the cutoff u<=(4^M) at power index M+j is equivalent to 3^(1+v_3(M+j))>=4^j. Thus the surplus is
```
E(M)=sum_{j>=1} 1[M=-j mod Q_j].
```
For Haar M in Z_3 this is an almost surely finite integer and belongs to L2, since Q_(j+1)>=3Q_j and the squares of the indicator norms are 1/Q_j. The exponent convention also reproduces the collaborator's reported mean 0.487603305785...; the ceiling without minus one would divide that mean by three.

## Sharp decision rule with a finite ternary register

Given only M mod 3^k, set E_k to the sum over e_j<=k. **E_k is the unique minimum-error exact-value prediction under 0–1 loss.** Let J be the first j with e_j>k. On any observed residue class, the chance of a hit from index j>=J is either 0 or 3^k/Q_j. The total chance of any unknown hit is at most 3^k sum_{j>=J}1/Q_j < (3/2)3^k/Q_J <=1/2. The strict inequality follows because the exponent sometimes jumps by two. All unknown contributions are nonnegative, so the known value is the unique conditional mode. This applies even to arbitrary nonlinear predictors of the known residue.

The exact minimum error is the Haar measure of the union of the unseen cylinders. It is between 1/Q_J and 3/(2Q_J). More precisely, its difference from the easily summed tail sum_{j>=J}1/Q_j is nonnegative and at most 3/(2Q_(J+Q_J)): all the cylinders from J through J+Q_J-1 are disjoint. Two such indices differ by less than Q_J and therefore cannot share the shallower residue. The error is thus asymptotic to the tail sum, not just bounded by it.

## Every ternary conductor is present

For a primitive character of conductor 3^k, with k>=1, take J' to be the first index with e_j>=k. Its Fourier coefficient of E is
```
sum_{j>=J'} exp(2 pi i a j/3^k)/Q_j,        3 does not divide a.
```
An individual indicator has this coefficient if its modulus is at least the conductor, and zero otherwise. The first term has modulus 1/Q_(J'); all later terms sum absolutely to less than 1/(2Q_(J')). The coefficient is nonzero, with magnitude between 1/(2Q_(J')) and 3/(2Q_(J')). Hence no nonzero 3-adic translation preserves E almost everywhere; no finite ternary register can recover the exact total.

Finite check: truncating after eight cylinders, checked the conditional mode on every class at each of k=0,...,10 (88,573 named Classes total). No empirical assumption is used for the full law. This is a theorem about the cutoff-dependent necessary candidates, not about a physical Collatz orbit.