# S67f transfer: the Fibonacci group-algebra determinant has an exact integral Smith seam

Source [S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) asks for a proof of det(I+AA^t)=(1+m^2)F_(2m+1)^2 and discusses Toda/Cassini and Galois orbits. The [earlier Green-matrix proof](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) already gives the squared spectrum and all-parameter determinant. Here is an integral strengthening: the entire nontrivial Smith form is controlled by just three coordinates, with a special 5-primary gluing at the Fibonacci value.

Let n=2m+1>=3, A the carousel adjacency with steps 1,...,m, and t>=0 an integer. Set M=I+t AA^t, a=1+t m^2, and
```
D_0=1, D_1=1+t, D_j=(2+t)D_(j-1)-D_(j-2).
```
Write D=D_m. Then coker M has exactly the following (possibly trivial) invariant factors:
```
d, D, aD/d,     d=gcd(a,D,u_0,u_1).
```
The remaining n-3 Smith factors are 1. The pair (u_0,u_1) is given by the following explicit integral Laurent-polynomial reduction, not a large determinant search.

## Integral group-ring reduction
Let P be the circular shift and Q=P^m; Q generates the cycle and P=Q^(-2) since -2m=1 mod n. In R=Z[x,x^(-1)]/(x^n-1) with x=Q, write
```
f(x)=1+t sum_{i,j=1}^m x^(-2(i-j)), B=2+x+x^(-1), C=B+t.
```
Thus M is multiplication by f. On a nontrivial nth root eta, the square modulus of the interval multiplier is (2-eta-eta^-1)/(2-eta^2-eta^-2)=1/B(eta); on the constant mode it is m^2. Therefore the exact integral identity is
```
B f = C + t(n-2) J,   J=1+x+...+x^(n-1)
```
in R, because 4m^2-1=n(n-2). This also follows by direct convolution. Restrict to Lambda, the zero augmentation lattice. Multiplication by x-1 identifies Lambda with Z[x]/(J); its kernel before taking that quotient is precisely (J). Here B is unimodular: det B on R is 4 since det(1+Q)=2 at odd order and B=(1+Q)(1+Q^-1); its constant eigenvalue is 4. Thus on Lambda, f is equivalent to C by a literal integral automorphism.

The augmentation cokernel is Z[x]/(J,x^2+(2+t)x+1). In the rank-two quadratic ring, x is a unit. Since n is odd, x^-m J=sum_{k=-m}^m x^k=(-1)^m D_m(t), by the recurrence for x^k+x^-k (initial 1 and -(1+t)). Consequently
```
Lambda/f Lambda ≅ (Z/D)^2.
```
This is stronger than the determinant D^2 and works at every prime including 2 and primes dividing n.

Split Z^n additively as Lambda + Z e_0 using the marked vertex. f e_0=a e_0+(f-a) with the second part of sum zero. Under the above identification, its class is
```
u_0+u_1 x = B*(f(x)-a)/(x-1) modulo x^2+(2+t)x+1,
```
where a Laurent-polynomial representative f with f(1)=a is used; changing representative changes the quotient by multiples of J, hence not modulo D. B may be replaced by -t in the quadratic ring. The presentation is the three-by-three matrix with diagonal D,D,a and upper-right column (u_0,u_1). Its entries' gcd is d, the gcd of two-minors is D*d, determinant aD^2. This proves the stated invariant factors (including D=1).

## Exact Fibonacci specialization
At t=1, D=F_n from the recurrence (or the earlier Green matrix theorem). Put a=1+m^2 and d0=gcd(a,F_n). Then
```
d = d0 / 5^(v5(d0)),
Smith(M) = (d,F_n,(1+m^2)F_n/d), plus n-3 units.
```
Proof: at a prime ell not dividing n, the actual constant vector splits off from the zero-sum lattice over Z_ell, because sum(1)=n is a unit. Thus d has the full min(v_ell(a),v_ell(D)) there. For ell dividing n, ell is odd and a = (n^2-2n+5)/4 is zero modulo ell only if ell=5. At ell=5 with n divisible by 5, the quadratic ring reduces modulo 5 to F_5[x]/((x-1)^2). Since f is reciprocal, f'(1)=0. Therefore g=(f-a)/(x-1) has g(1)=0, g'(1)=f''(1)/2=m^2(m^2-1)/3 modulo 5, by summing squared exponents -2(i-j). With m=-1/2 mod5 this equals 4. B(1)=4, so Bg is a nonzero multiple of x-1 modulo 5 (coefficient 1). At least one of u_0,u_1 is a 5-adic unit; d loses the entire 5-primary common factor. Finally 5|F_n implies 5|n, since the Fibonacci sequence modulo 5 has zeros exactly every five steps (check the 20-term period). Thus the formula removes only a genuinely present seam, not an unrelated prime factor.

For example n=5 gives (1,5,25), *not* three cyclic factors of order 5; n=9 gives (17,34,34), with a genuine unglued constant overlap. At n=15 it is (2,610,15250). Direct integer Smith elimination matched the general formula at n=3,5,...,17 and t=0,...,8 (72 cases), and the t=1 specialization independently through n=23. The exact replay uses entries M_ij=delta_ij+t max(0,m-dist(i,j)), where dist is shortest circular distance, and Euclidean integral row/column operations. For the two-coordinate reduction one can use (x^k-1)/(x-1)=sum_{l=0}^{k-1}x^l for k>0 and -sum_{l=k}^{-1}x^l for k<0, and the recurrence x^2=-(2+t)x-1.

The Galois correction to S67f: at odd prime n=p, the nontrivial squared moduli are 1/(2+eta+eta^-1), one from each inverse pair. This has degree (p-1)/2 and one orbit over Q, because it generates the full real cyclotomic field. Two orbits at 13 are legitimate only after restricting to the index-two subgroup (quadratic subfield), not under full Gal(Q(zeta_13)/Q).

The new content is the full integral group plus the conductor-five gluing, not a Hamilton extremum or a new Fermat-prime restriction. Compare [two boundary Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [Lucas layer budget](https://github.com/eliottcassidy2000/each-problem/commit/a9a81c347b43547dc48bab5ef9e5e4109166d602), and [signed Pisano clock](https://github.com/eliottcassidy2000/each-problem/commit/69fcc612d494a844f5c36d5f4825909858fc2cae): the determinant alone does not decide a named integral extension.
