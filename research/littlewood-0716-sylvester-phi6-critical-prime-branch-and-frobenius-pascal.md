# The Sylvester polynomial's critical-prime ladder and exact Pascal-Frobenius factor clock

Transfer 716/5413. Source [Kind-Pasteur S116m4](https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed), prime_sorting_s116m.py. The Platonic deficit denominators 1,2,3,5,3 are correct but 1 is not prime; their cyclotomic images do not prove Hamilton gaps. The maps f(x)=x²-x+1 and x²-2 differ by 3-x (not the sign in the source's displayed algebra); Lucas-Lehmer from4 goes to14, not7. The orbit of 2 under f is the familiar Sylvester sequence. We link the split-prime sorting more precisely to **the discriminant and even-characteristic root tree of the polynomial iterates**, rather than hypothesizing a universal split/inert separation of tournament paths.

## 1. Forward arithmetic and the critical orbit

For an integer seed a>=2, put x_0=a, x_(j+1)=f(x_j). The exact induction
```
x_j-1=(a-1) prod_(i<j) x_i
1/(x_j-1)-1/(x_(j+1)-1)=1/x_j
```
gives pairwise coprimality of the x_i and the convergent reciprocal sum 1/(a-1). This is the [archived Sylvester/Egyptian carrier](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/07-reflections/sylvester-mersenne-lossless.md). Every prime dividing a later term is split in the Eisenstein integers except possible 3, which occurs with exponent one. In particular from a=2 the first term3 is ramified and all subsequent terms have solely split prime factors; compositeness of 1807 is no obstruction to the recurrence.

Now mark the critical point 1/2 instead. Let P_n=f^n, P_0=x, and define
```
P_k(1/2)=c_k/d_k,
c_0=1, d_0=2,
d_k=2^(2^k),
c_(k+1)=c_k²-c_k d_k+d_k².
```
Every c_k is odd, hence the fraction is reduced. The first nontrivial numerators are 3,13,217,57073,3811958497. The integers c_k, k>=1, are pairwise coprime: modulo any odd divisor of c_j the marked orbit reaches zero, then reaches the fixed point1 and never zero again. Moreover c_k>1 for k>=1 because 3/4<=P_k(1/2)<1. Hence each contributes at least one new prime. Each numerator is a primitive Eisenstein norm N(c_(k-1)+d_(k-1)omega); no inert prime can divide it (a nonsplit prime dividing a primitive norm would divide both coordinates). The prime 3 occurs only at c_1, with exponent one. Thus the critical orbit has a second, literal prime-sorting ladder, all split after its first rung.

## 2. Exact all-depth discriminant

Let D_n=disc(P_n). Then
```
D_1=-3,
D_n=prod_(k=1)^n c_k^(2^(n-k)) for n>=2.
```
Proof: P_n is monic degree 2^n and the chain rule gives P_n'=prod_(j=0)^(n-1)(2P_j-1). By resultant multiplicativity,
```
Res(P_n,2P_j-1)=2^(2^n) P_(n-j)(1/2)^(2^j).
```
Indeed the second polynomial has degree 2^j and leading coefficient two; at each of its roots (with multiplicity), P_n evaluates to P_(n-j)(1/2). The interchange sign is positive because deg P_n is even. Multiplication over j gives the power 2^(n*2^n), exactly cancelled by the critical denominators since each d_(n-j)^(2^j)=2^(2^n). The sign converting resultant to discriminant is negative only when n=1. This proves the formula without expanding high-degree polynomials.

Thus the discriminant support grows via a new split-prime packet at each level, with exact valuation 2^(n-k) v_p(c_k) for any p dividing the unique packet c_k. This is a statement about polynomial discriminants; it does not equate them with number-field discriminants or assert that a fresh prime necessarily has odd valuation. In particular full binary-tree Galois group is not inferred from coprimality alone.

## 3. Exact odd-prime branching profile

Fix an odd prime p. If no c_k with k<=n is divisible by p, P_n modulo p has all simple roots. If p divides c_k for unique k<=n, the complete identity of monic polynomials over F_p is
```
gcd(P_n,P_n')=P_(n-k)-1/2.
```
Consequently exactly 2^(n-k) geometric roots of P_n are double, and all remaining geometric roots are simple.

Proof: any multiple root r satisfies P_n(r)=0 and P_j(r)=1/2 for some j<n by the derivative formula. The critical orbit reaches zero only after k steps, so j=n-k. Conversely such a preimage is necessarily a multiple root. P_(n-k)-1/2 is separable: a multiple root would visit the critical point at an earlier step and return to it, forcing the critical point into a cycle that could not later reach 0 and then 1. Along each root's orbit, the critical point is therefore visited exactly once. At that single step the local map has exact degree two because f(x)-f(1/2)=(x-1/2)² and the characteristic is odd. Every other step has nonzero derivative, proving exact multiplicity two. This is an all-depth binary branch ledger with the lost direction located at a named critical time.

## 4. The characteristic-two tree is a Pascal operator

Over F2 the same non-linear polynomial becomes an affine additive operator. Write F:x->x² for Frobenius and L=I+F. Since L(1)=0, for n>=1
```
P_n(x)=L^n x+1
      =1+sum_(j=0)^n binom(n,j) x^(2^j) mod2.
```
This is exactly the one-sided Pascal/Sierpinski stencil, but its shift is the literal finite-field Frobenius rather than the spatial shift of Rule90. All roots have derivative 1. If P_n(x)=0, then L^n x=1 and L^(n+1)x=0. Therefore the Frobenius orbit of x has **exact length**
```
R_n=2^ceil(log2(n+1)).
```
Indeed F^(2^s)=I+L^(2^s) in characteristic two. The smallest power-of-two return is the least 2^s>=n+1: lower powers cannot kill L^n x. Since a return of this power-of-two length exists, the orbit length divides it and no other smaller length can evade the argument.

Thus P_n factors over F2 into exactly 2^n/R_n distinct monic irreducible polynomials, all of degree R_n. For n=1,2 it is itself irreducible mod2; at n=3 two quartics occur; at n=4 two octics; at n=7 sixteen octics. Every rational monic integral factor must have degree divisible by R_n by Gauss's lemma and this reduction, but rational irreducibility at higher levels is not asserted.

There is an exact finite-field census as well. In F_(2^m) the number of roots of P_n is either 2^n if R_n divides m, or zero otherwise. Let b=2^v2(m). The possible zero-hit depths are n=0,...,b-1 (count the initial zero as depth0), and the sets are disjoint since zero maps to the fixed point1. Their total size is 2^b-1. All belong to the unique subfield F_(2^b), and exhaust it except the fixed1. Thus a finite-field orbit reaches1 iff it starts in that subfield: for a state outside, any positive-time predecessor of 1 satisfies (x)^2+x=0 and must be 0 or1; recursively an outside state reaching1 would have reached zero or already been1. This separates nilpotent Pascal memory from the periodic complement. It is not a statement about Collatz trajectories on positive integers.

## 5. Independent finite checks

- Exact polynomial composition and Bareiss Sylvester-resultant determinants through n=5 yielded absolute discriminants 3,117,2970513,503609154706904337,966797226764579734931350184708829383522657793, matching the product formula.
- Polynomial gcd with derivative at every odd prime p<=499 and stages 1,...,7: 658 exact checks, including 25 actually branched cases; the gcd polynomial agreed with the claimed critical preimage.
- Binary polynomial Frobenius-power and gcd tests through n=12: 122 checks established the exact common factor degree at each stage. For each n, gcd(P_n,x^(2^j)-x)=1 for every 1<=j<R_n and P_n divides x^(2^R_n)-x.

Three archive lenses:
- [Sylvester–Mersenne lossless dictionary](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/07-reflections/sylvester-mersenne-lossless.md): forward coprime products and the distinction between a seed orbit and its claimed intersections.
- [Rule90 seven-seam Frobenius phase](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/research/rule90_chanpak_seven_seam_frobenius_phase_20261214.md): (I+S)^(2^k)=I+S^(2^k) gives the physical Pascal clock; here the shift is F and exact orbit lengths follow.
- [Hadamard Pascal full count Smith staircase](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/research/hadamard-rule90-pascal-full-count-lattice-smith-staircase.md): keeping the actual scalar and parity carrier distinct prevents confusing an integer discriminant with the mod-two factor clock.

The [peer's forced-cycle equivariant retraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798271517029729) supplies a different example where actual branch/support geometry can outperform an aggregate count. Here the repeated root occurs at a precisely located critical time, and the entire characteristic-two factor class is forced by a named Frobenius register. Next: do all critical numerators have a prime of odd valuation, permitting a stronger characteristic-zero Galois-tree theorem? The present proof leaves that question open and does not imply a global rigidity, halting, or Collatz result.
