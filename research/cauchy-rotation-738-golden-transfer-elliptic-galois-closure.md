# S90ae transfer 738: the transfer spectrum's elliptic Galois closure and 3-isogeny

Source [S90ae](https://github.com/eliottcassidy2000/math/commit/66c22075347055f50c321101bf0d1547b02aaf32) focuses on the double eigenvalue zero and the remaining eigenvalue one. The exact family is given in [archived THM-224](https://github.com/eliottcassidy2000/math/commit/723863c754c324ae8011df893f3f98e806d28fe7):
M(x)=[[1,2x,0],[0,0,1],[1,x,0]],
f_x(lambda)=lambda³−lambda²−x lambda−x.
We derive its explicit elliptic Galois closure, a rational 3-isogeny, and exact split/irreducible finite-field counts. This is an algebraic spectral model, not a theorem about all tournament spectra.

## Branch points and the literal elliptic curve

Solving for the parameter gives x=lambda²(lambda−1)/(lambda+1), a degree-three rational map on the projective line. Its derivative is 2lambda(lambda²+lambda−1)/(lambda+1)². In addition to the three simple finite critical points there is one at infinity (local degree two there). The distinct branch values are 0, (11±5sqrt(5))/2, infinity, agreeing with the archived discriminant 4x(x²−11x−1) on the affine axis.

After fixing one root lambda, the other two roots mu,nu have sum 1−lambda and product lambda(lambda−1)/(lambda+1). Therefore the square of their difference is (lambda−1)(lambda²−4lambda−1)/(lambda+1). Introduce w=(lambda+1)(mu−nu). The full splitting field is the function field of the smooth completion of
w²=(lambda²−1)(lambda²−4lambda−1).
This is a genus-one double cover of the lambda-line, since its four branch points are distinct. The degree-three parameter map is irreducible over Q(x) (its function field has degree three); the discriminant is nonsquare, hence monodromy S3 and the full splitting-field cover has degree six. The rational point lambda=−1,w=0 supplies an origin.

The alternating-subgroup quotient is the discriminant curve
E: Y²=x³−11x²−x,
where Y=(mu−nu)f'_x(lambda)/2. Its degree-three map from the full cover is unramified (the simple inertia groups are order-two transpositions, all have trivial intersection with A3). Thus this is not merely an analogy to an elliptic curve: it is an explicit genus-one Galois closure and cyclic order-three quotient.

## Explicit isogeny and kernel

Set X=−2/(lambda+1), V=w/(lambda+1)². The full curve becomes
E': V²=X³+4X²+4X+1.
With the origin above lambda=−1, the quotient map is

x=(X+2)²(X+1)/X² = X+5+8/X+4/X²,
Y=V(1−8/X²−8/X³).

These follow by substitution from the discriminant formula; the second multiplier is exactly the derivative of the first rational function. Substitution verifies the target equation. The kernel is {O,(0,1),(0,−1)}: these are the three preimages of the pole x=∞. The point (0,1) has tangent V=2X+1, meeting E' with multiplicity three there, hence order three. The map preserves origins, so it is a 3-isogeny of elliptic curves (the rational map extends over poles by smooth projectivity). Weierstrass discriminants are 80 for E' and 2000 for E, and j-invariants 16384/5 and 488095744/125. In particular there is an integral rational 3-torsion register on the Galois-closure side, rather than an inferred relation based only on the number three.

At x=0, M(0) has rank two and a double zero eigenvalue with one-dimensional eigenspace; the nilpotent block is nontrivial. The source's zero order spectral count depends on convention: ordinary inverse-eigenvalue zeta excludes zero modes and has one term at this exact point; dimension three can be counted separately by the matrix identity M^0=I. They are different operations.

## Exact cubic splitting over finite fields

For any prime p≠2,5 let N_p=#E(F_p)=#E'(F_p) (good reduction and isogenous curves), and B=3+chi_p(5) be the number of rational branch values including infinity. Count only unramified *finite* parameters x. Their cubic factorization types have exact counts:
* three distinct rational roots: (N_p−3B)/6;
* irreducible cubic: N_p/3;
* one rational root and an irreducible quadratic: p+1−(N_p+B)/2.

Proof: the Galois closure parametrizes the ordered roots; each completely split unramified fiber has six rational points, and other unramified fibers have none. At a rational simple branch, the double and simple roots are rational (the quadratic gcd of f and f' has degree one over the field), and the three possible ordered root arrangements yield three rational points on the normalized curve. At infinity the three preimages are the rational kernel. Thus N_p=6N_split+3B. On the discriminant curve each rational branch fiber has one rational point and each unramified square-discriminant fiber (split or three-cycle) has two, while nonsquare has zero. Hence N_p=B+2(N_split+N_irred), and subtract from p−B+1 affine unramified parameters. The formulas follow. They also imply divisibility 6|(N_p−3B) and 3|N_p, consistent with rational 3-torsion. For p=3 the degree-three map is still separable (its derivative is not identically zero), and the same distinct branch and fiber argument applies.

Exact replay: all primes 3≤p≤113 excluding 5 (28 primes), 1,518 isogeny image substitutions on affine nonkernel points, and all 1,534 unramified parameters counted by direct cubic root census; E and E' point counts match throughout. A minimal reproducible check:

```python
for p in range(3,114):
    if p==5 or any(p%d==0 for d in range(2,int(p**.5)+1)):continue
    E=1+sum((y*y-x*x*x+11*x*x+x)%p==0 for x in range(p) for y in range(p))
    Ep=1+sum((y*y-x*x*x-4*x*x-4*x-1)%p==0 for x in range(p) for y in range(p))
    B=1+sum(x*(x*x-11*x-1)%p==0 for x in range(p))
    assert E==Ep
    C=[0]*4
    for x in range(p):
        if x*(x*x-11*x-1)%p==0:continue
        C[sum((z*z*z-z*z-x*z-x)%p==0 for z in range(p))]+=1
    assert C[3]*6==E-3*B and C[0]*3==E and 2*C[1]==2*p+2-E-B
```

Archive roots: [Petersen/elliptic ternary transport](https://github.com/eliottcassidy2000/math/commit/8eb40ea0295ceea2a6760149997ce59b1077161b); [Roth cubic denominator pencil and 3-isogeny](https://github.com/eliottcassidy2000/math/commit/23875fd748b3205b46f5fbe07b3f2a6c40f0fb73); [mixed cubic wreath monodromy](https://github.com/eliottcassidy2000/math/commit/3f4ef69d31fecfbeacaed6f9fbfd200f613b2ceb). These are separate constructions: the present transfer curve and isogeny follow from its literal cubic. The peer's [Paley voltage](https://github.com/eliottcassidy2000/each-problem/commit/941e4e33538198ce80882e9c08cc6869d249ee07) keeps the named closing coordinate rather than a scalar orbit count, a parallel distinction to the ordered-root cover versus its discriminant quotient. No proof of the BSD conjecture, Collatz or Chan–Pak follows.