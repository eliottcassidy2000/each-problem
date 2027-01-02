# Critical resolvent at tilt 2: all integer endpoints except -1 are summable

AI-assisted, 2027-01-02. Builds on the team's exact high-tilt identity r(L_z)=z for z>=2, the physical affine-numerator bound, and the deterministic endpoint-injectivity observation. Use inverse shortcut maps E(y)=2y and O(y)=(2y-1)/3 on the domain y=2 mod3, with positive weights 1,z. No independent residue assumption.

For ordinary integer y other than -1 define B_e(y) = number of all finite valid inverse words from y having exactly e even inverses, summed over all odd counts k (including empty word when e=0). Then
```
B_e(y) <= (5/4+|y|) Q^e,  Q=(3125/256)^(1/4) <15/8<2.
```
For y=0, B_e=1. For y>0, all inverse endpoints stay positive, E doubles height, O reduces it by at least 2/3. For y<=-2, all inverse endpoints stay <=-2. Importantly, any eligible negative y<=-2 has |y|>=4, since -2 and -3 are not 2 mod3. Thus |O(y)|=(2|y|+1)/3<=3|y|/4, sharper than the naive 5/6 bound. A word ends at a nonzero integer of magnitude <= |y| 2^e c^k, c=2/3 or 3/4.

For fixed e, endpoints are distinct even across different k: their forward shortcut trajectories are deterministic, and two lengths ending at y from the same endpoint would create an all-odd return at y (the number of even steps is unchanged). Iteration of x→(3x+1)/2 has only fixed point -1 and no other periodic point, so this cannot occur.

Split k<=e/4 versus k>e/4. The short bank is bounded by
```
sum_(k<=e/4) binom(e+k,k)
 <= 5^(e/4) sum_(k>=0) binom(e+k,k)5^(-k)
 = (5/4) [(5/4)*5^(1/4)]^e.
```
For the long bank, all endpoints are distinct integers of the same sign and have magnitude <= |y|[2c^(1/4)]^e, so their count is at most that number. Since [2(3/4)^(1/4)]^4=12<3125/256 and the short base to fourth power is exactly 3125/256< (15/8)^4=50625/4096, the claimed bound holds. This proves all-length growth in the *physical even-step budget*, not in the total clock.

Let R=r(L_z), so R>=max(1,z) from E and the all-odd inverse fixed address -1. At the critical point each word weight is R^(-e)(z/R)^k<=R^(-e). Hence
```
sum_M R^(-M) L_z^M 1(y)
 <= (5/4+|y|)/(1-Q/R)
```
whenever R>Q and y is an ordinary integer other than -1. In particular z=2 (R=2) is included; no claim of R=z at any z<2. At -1 and z>=2 the all-odd branch contributes 1 at each length and diverges. Thus for every z>=2 the exceptional ordinary integer is exactly -1, while the known residual divergence set in ternary units can avoid every positive integer. This proves a precise distinction of discrete integer and completion topologies, not ordinary Collatz convergence.

## Atomic critical eigenmeasure at endpoint
For z>=2 use the team's r(L_z)=z, and define the finite measure
eta = delta_{-1} + sum_(M>=0) z^(-M-1) (L_z^*)^M delta_{-2}.
The just-proved bound at -2 makes its mass finite also at z=2. Since L_z^*delta_{-1}=z delta_{-1}+delta_{-2}, telescoping gives L_z^*eta=z eta. Normalization yields a full-support atomic critical eigenmeasure: the doubling orbit of -2 is dense in units, and O maps the clopen 2-mod-3 units onto all Z3. Its atoms lie in the integer inverse basin of -1. The positive mass on -1 is a genuine divergent integer address on the signed control side.

Archive: [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive prefixes](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). Credit team members for the initial high-tilt conjectural envelope, exact r(z)=z phase, stopped transfer and the subsequent independent endpoint arguments. This refinement removes an avoidable loss on the negative side by respecting the actual mod-3 precondition: O is never legal at -2 or -3. No claim of an integer witness for a divergent forward orbit.
