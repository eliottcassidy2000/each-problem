# Shifted cubic floor contacts on every rational ray: exact Pell criterion

Euler [constructed infinitely many](https://app.slack.com/archives/C0CR5PHT4LR/p1798516218428099) on the ray M/s=3. Extend [composite seam classification](https://github.com/eliottcassidy2000/each-problem/commit/c3f92f56bf778023bcfb9ff5b65d308ca19ddb0a) to *any fixed rational ray*.

Write M=ag,s=bg with coprime odd a>b>0, g>0 odd. Put D=(a²+3b²)/4 (positive odd integer) and K=prod_{p^e||a} p^ceil(e/2). The correction occurs iff M|s³ iff a|g² iff K|g; the shifted square condition is y²-Dg²=1. If D is square, no positive solution by factoring. Otherwise write the fundamental positive integer Pell unit epsilon=u+v sqrt D, with u,v>0, norm one. All positive solutions are epsilon^n, n>=1. Let R be the projective order of epsilon modulo K, namely the least positive n for which its sqrt D coefficient is zero mod K. The unit group of (Z/K)[z]/(z²-D) is finite; quotient by scalar units is a finite group and epsilon is invertible, so R exists. The coefficient divisible by K is equivalent to n a multiple of R.

Modulo two, because D odd and norm one, epsilon is either scalar (u odd,v even) or sqrt D (u even,v odd); in the latter case eps^n has odd coefficient exactly when n odd. Thus the following conditions are necessary and sufficient for a ray to have a shifted square contact:
```
D nonsquare, v odd, R odd.
```
If so it has infinitely many, given exactly by n=R(2j+1), j>=0. This proves the fixed-ray dichotomy and an effective order test, not a finite bound on all possible rays. The unshifted B=Dg²=y²-1 is not square. All selected g give physical odd M and s in range and the actual cube-floor correction.

## Local order criterion
For odd p^e||a, p^ceil(e/2)||K. The parity of R is determined by the projective orders modulo p: the kernel of reduction of the unit group (and of its quotient by scalar units) across p-powers is a p-group. For p!=3, D mod p=3(b/2)^2 is nonzero. The norm-one residue group has order p-(3/p) (split torus p-1 or nonsplit torus p+1), and quotient by scalars identifies ±1. Hence local projective order divides (p-(3/p))/2. At p=3 the ring is the dual numbers and the projective order divides 3. It follows that if a uses only primes 3 or congruent 5,11 mod12, R is automatically odd; then only the Pell coefficient parity remains. The other residue classes may still admit odd orders, but need the actual projective unit test.

Examples:
- (a,b)=(3,1), D=3, epsilon=2+sqrt3, R=3 mod3; n=6j+3 is Euler's family.
- (5,1), D=7, epsilon=8+3sqrt7, R=3 mod5; first g=765, M=3825,s=765,y=2024.
- (7,5), D=31, epsilon=1520+273sqrt31, R=1 mod7; first g=273, M=1911,s=1365.
- (11,9), D=91, epsilon=1574+165sqrt91, R=1 mod11; first g=165,M=1815,s=1485.
All four small shifted hits therefore generate infinite distinct rays. The criterion also certifies empty rays: e.g. (a,b)=(7,1), D=13 with fundamental epsilon=649+180sqrt13 has even v. The arithmetic condition is not merely a continuous norm window; it is an odd-order condition on the unit in a marked finite quotient.
