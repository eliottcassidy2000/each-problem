# Pythagorean Frey curves: a single Paley character reads the next torsion rung

Source: [opus S68 modular triangle and Frey bridge](https://github.com/eliottcassidy2000/math/blob/4e88a9401adb3d1960053263d9254e8582149053/05-knowledge/results/attractors_modular_triangle_world_abc_genealogy_20261028.md). Its order-four point on the Pythagorean Frey curve is inherited. This extends it to an exact finite-field order-eight test.

Let a=m²-n²,b=2mn,c=m²+n², with integers m>n>0. Fix a prime p≡3 mod4 with p not dividing 2abc. Put E:y²=x(x-a²)(x+b²) over F_p and let chi be quadratic character. Then
```
16 divides #E(F_p)   iff   E(F_p) has a point of exact order 8
                     iff   chi(2c)=+1.
```
Consequently, since 8 always divides #E(F_p), the residue modulo16 is exactly 0 or 8 according to whether the single Paley arc 0->2c exists. For the Frobenius trace t=p+1-#E(F_p), this reads t≡p+1 or p-7 mod16 respectively. This is a local trace bit, not a global rank theorem.

## Proof
Recall the split cubic elementary halving criterion: a point P=(x,y) is twice a rational point iff all x-e_i are squares, including zero, for the three distinct roots e_i. Necessity follows by evaluating the tangent factorization at each root: for P=2R the tangent to R meets -P, so l(e_i)^2=(e_i-x_R)^2(x-e_i); if R were a root then P is infinity, which is excluded. For sufficiency choose r_i with r_i²=x-e_i and r_1r_2r_3=-y. The usual explicit half has x_R=x+S_2 and y_R=-y-S_1 S_2, where S_1=sum r_i, S_2=sum_{i<j}r_i r_j. Direct verification: x_R-e_i=(r_i+r_j)(r_i+r_k), hence product equals [(r_1+r_2)(r_1+r_3)(r_2+r_3)]²=(S_1S_2-r_1r_2r_3)²=y_R². The line of slope -S_1 through R also passes through -P; expanding cubic minus line-square gives (X-x_R)²(X-x). Thus it is tangent (also with multiplicity three if coordinates coincide), proving 2R=P.

Here the only nonzero 2-torsion point divisible by 2 is (a²,0), whose differences to the other roots are a² and c². At the root 0 there is difference -a², and at -b² difference -b², both nonsquares since chi(-1)=-1. Hence rational 2-primary group has exactly two cyclic factors, one of order exactly 2 and the other of order at least 4. It has order divisible by16 iff the latter factor reaches order8.

The four halves of (a²,0) have coordinates x_+=a²+ac or x_-=a²-ac, with two y choices each (by the explicit halving formula with r_i=0,a,c, changing signs). At x_+, the three differences are a(a+c), ac, c(a+c); their characters satisfy that the product is a nonzero square. At x_-, they are a(a-c), -ac, c(c-a), also product a nonzero square. Thus the x_- branch is the only candidate when chi(ac)=-1, and x_+ only when chi(ac)=+1. Since a+c=2m², a-c=-2n², and m,n nonzero mod p by good-reduction assumption, the extra condition on the selected branch is
chi(2a)=chi(ac), equivalent to chi(2c)=1. Both y signs behave identically under the criterion. This proves every implication.

## Exact check and archive connections
For m=2,...,35, 1<=n<m (595 pairs), and primes p≡3 mod4 below 400, count E(F_p) via explicit character sum, discarding p|abc. All 22,481 good pairs verify the equivalence; 10,838 have order divisible by16. Primitive restriction unnecessary for the finite-field identity provided reduction is good.

The old X(4) -> X(2) Euclid cover provides the algebraic factorization; the Eisenstein K7 and Gaussian K5 residue-field maps provide explicit finite geometry; S76's seven named guards show how a marked one-bit read differs from a global symmetry claim. Here it is literally one orientation of the Paley tournament, on the hypotenuse coordinate doubled, that determines the next torsion rung. The bridge does not assert any information about the global Birch–Swinnerton-Dyer rank or all Fermat primes.
