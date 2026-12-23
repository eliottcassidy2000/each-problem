# Exact real coordinate degree for a regular polygon and its equal-area square

S71 [archive norm and Dudeney bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session71_dissection_norm_alignment_20261026/README.md) proves the degree-four real Cartesian obstruction for triangle/square and distinguishes polygonal piece counts. Extend that exact coordinate question to every regular polygon, with a genuine exceptional dodecagon where an oblique square already works.

## The theorem

Let n>=3 and normalize a regular n-gon of side 2 with initial side from (0,0) to (2,0). Put

    t=cot(pi/n), K=Q(t), L=lcm(n,4).

Its real Cartesian coordinate field is exactly K, and [K:Q]=phi(L)/2. Its area is A=n t. Among real number fields containing those polygon coordinates and permitting any equal-area square (its rotation and translation unconstrained), the minimum degree over Q is

    phi(L)/2    for n=4 or 12,
    phi(L)      for every other n>=3.

Moreover for n other than 4 or 12, no totally real number field permits both coordinate configurations. This concerns coordinates and rigid motions restricted to their field, not the number of pieces in an unrestricted real dissection.

### Coordinate and cyclotomic field

The second side is the first side rotated by 2pi/n, so the normalized polygon coordinates generate cos(2pi/n),sin(2pi/n); all later vertices are sums of their integral rotation polynomials. These functions generate same field as t because

    cos(2pi/n)=(t²-1)/(t²+1),
    sin(2pi/n)=2t/(t²+1),
    t=(1+cos(2pi/n))/sin(2pi/n).

The denominator sin is nonzero for n>=3. In Q(zeta_L), put z=zeta_n. Then t=i(z+1)/(z-1). Thus t belongs to the real subfield of Q(zeta_L). Any automorphism fixing t either fixes i, in which case the inverse Möbius map forces it to fix z, or sends i to -i, in which case it must send z to z^-1. Since z and i together generate Q(zeta_L), these are precisely identity and complex conjugation. The stabilizer has order two, giving the asserted degree and identifying K with that real subfield.

### Complete negative-conjugate classification

The cotangent t has a negative real conjugate for every n>=3 EXCEPT n=4 and n=12.

If 4 does not divide n, use CRT to choose a unit a modulo L with a=-1 mod n and a=1 mod4; compatibility holds because gcd(n,4)<=2. This fixes i and sends z to z^-1, so sends t to -t.

If 4 divides n, L=n. It suffices to find a unit a mod n with a=3 mod4 and 0<a<n/2. This automorphism sends i to -i and z to z^a, hence t to -cot(pi*a/n)<0.

- If 8 divides n, choose a=n/2-1; it is odd, coprime to n (gcd(n,n/2-1) divides 2), congruent 3 mod4, and in the required interval.
- Otherwise write n=4m with m odd. If m=1 mod4 and m>=5, take a=m+2: it is 3 mod4, coprime to 4m, and smaller than 2m. If m=3 mod4 and m>=7, take a=m-4, with the same properties. The only uncovered m are 1 and 3, corresponding to n=4 and12.
- At n=4, t=1. At n=12, t=2+sqrt(3), whose other conjugate 2-sqrt(3)>0. Both are totally positive.

This proves the complete sign classification without any uncontrolled search of conductors.

### Norm obstruction and sharp construction

An edge (u,v) of an equal-area square satisfies u²+v²=A=n t. If the square coordinates belong to K, this identity remains a sum of two real squares under each embedding of K. A negative conjugate of A therefore excludes such a square in K. It also excludes any totally real extension of K, since the negative embedding extends to a real embedding of that extension.

For every n other than 4 and12, any successful real field containing K must have relative degree at least two. Conversely adjoining sqrt(A) in the positive physical embedding gives an axis-aligned square with that edge length, and an extension of degree at most two. It is exactly two because if sqrt(A) belonged to K, the negative embedding would contradict its square. This attains the minimum phi(L).

At n=4 the square edge length is 2 in Q. At n=12 the obstruction is absent and a NON-axis-aligned square works already over K=Q(sqrt(3)):

    A=12(2+sqrt(3)),    u=v=3+sqrt(3),
    u²+v²=24+12sqrt(3)=A.

The four vertices can be 0,(u,v),(u-v,u+v),(-v,u); their equal orthogonal side vectors are (u,v),(-v,u). Thus degree two attains the minimum. The oblique orientation matters: the axis-aligned square would need sqrt(A)=3sqrt(2)+sqrt(6), which does not lie in K.

### Small examples

- n=3: L=12, K=Q(sqrt3), minimum degree 4, matching S71.
- n=5: L=20, deg K=4, minimum degree 8.
- n=6: L=12, minimum degree 4.
- n=8: L=8, deg K=2, minimum degree 4.
- n=12: L=12, deg K=2, minimum degree 2 (exceptional oblique norm).

This generalizes the older Gaussian norm sign obstruction and the 3/4/5 angular-charge comparison, with a genuine precise exception at twelve instead of matching numerical counts. The S66 complement-shell symmetry is also a useful analogy for selecting a particular real embedding; it is not a number-field automorphism claim. Cutting and moving arithmetic polygons inside K would preserve K-coordinate polygon unions, so the sign obstruction excludes every such restricted dissection, not merely a three-piece one. The cited Dudeney optimality theorem and general real polygon dissections allow arbitrary coordinates and are not implied by this norm argument.
