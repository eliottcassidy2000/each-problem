# Three rational probes solve the proportional residual cubic at binary rank

2026-12-30. Extends the [rank-three local quadratic branch](https://github.com/eliottcassidy2000/each-problem/commit/428351fa0590041dae036695c4a5d367773134ff) and independently complements Hadamard's general conjugate-secant escape (Slack 1798619181.474599). This is an unconditional positive witness algorithm for a specific affine cubic family.

## 1. The exact normal form

Consider
    F=t(a y1²+b y2²+P(t))+c=0,
a b c≠0, P(t)=p2 t²+p1 t+p0 over Q. A binary subform can be selected from any nondegenerate quotient of rank≥2 by diagonalizing and assigning the remaining completed-square variables zero.

If d=−b/a is a rational square, say d=β², the binary form factors as a(y1+βy2)(y1−βy2). Choose t=1 (or any preferred nonzero rational t), set the first factor's inner coordinate equal to 1 and the other to (−c/t−P(t))/a, then solve two linear equations.

Otherwise formally adjoin β with β²=d, and put t=β. Let
    h0=−p2 d−p0,  h1=−p1−c/d.
Then H(β)=−c/β−P(β)=h0+h1β. For a positive rational probe z put over Q(β)
    y1=(z+H(β)/(az))/2,
    y2=(z−H(β)/(az))/(2β).
Their form value is H(β), so the point is on the affine cubic. Write y_i=A_i+β B_i:
    A1=(z+h0/(az))/2,  B1=h1/(2az),
    A2=−B1,             B2=(z−h0/(az))/(2d).
All four are rational.

The conjugate line is t=s, y_i=A_i+s B_i. F on the line is a rational polynomial of degree at most three with roots β and −β. Its cubic coefficient is
    C3(z)=a B1²+b B2²+p2
         =h1²/(4az²)−a/(4d)(z−h0/(az))²+p2.
In particular z² C3 is a quadratic in z², with NONZERO leading coefficient −a/(4d). At most two positive z fail. Choose the first of 1,2,3 with C3≠0. The line polynomial is then exactly
    (s²−d)(C3 s−c/d)
because its constant term is c. Therefore
    t*=c/(d C3),     y_i*=A_i+t*B_i
is a rational AFFINE point satisfying the original F. Moreover t*≠0, as required by the residual normal form.

This requires rational arithmetic only (the quadratic field was used to prove the formula); no Hasse–Minkowski, norm-solving, BSD, high-genus cover, prime search or nontermination assumption. It gives explicit control of the possible omitted-parameter values too: t*(z) is nonconstant, so for m specified forbidden rational t-values, at most 2m positive z hit them, in addition to the at most two zeros of C3. A bank of 2m+3 consecutive positive integers is sufficient. Thus the formula even supplies infinitely many distinct rational t-values.

The three-probe count is sharp for the ordered bank 1,2,3. Take a=1,b=−2,d=2,c=1,p2=1/8,p1=−1/2,p0=−9/4. Then z²C3=−(z²−1)(z²−4)/8, so the first two probes fail. The bank of three works universally.

## 2. Transfer to reducible leading cubic

Suppose an affine cubic has a rational linear leading factor x=L, with other coordinates y spanning ker L. It has form
    F=x Q(y)+R(y)+ℓ_x(y)+c(x)
where Q,R are homogeneous quadratics, ℓ_x is linear in y of x-degree≤2 and c has degree≤3. If Q≠0 and R is not proportional, use the previously reported degree≤5 polar grid to choose v with Q(v)≠0 and Q(v)∇R(v)−R(v)∇Q(v)≠0. Put x=−R(v)/Q(v), making F linear in the v-direction with nonzero linear coefficient for a suitable y; a Boolean grid finds it.

If R=rQ, at x=−r the quadratic part vanishes. A nonzero linear part gives a rational witness and a zero constant is immediate. Otherwise the constant c0≠0 and all y-linear terms vanish there, so with t=x+r:
    F=t[Q(y)+L_t(y)+P_t]+c0,
L_t linear in y with coefficients of t-degree≤1, P_t of t-degree≤2. If L_t is nonzero on the radical of Q for some t≠0, a bounded t-grid and one linear solve gives a witness. Otherwise complete squares over Q in the nondegenerate quotient, an affine linear y-shift in t. The equation is precisely the normal form above on any selected nondegenerate binary subform if rank Q≥2. Hence EVERY reducible leading cubic with that rank condition has an unconditional primitive-recursive rational witness. Factoring the leading form and finding its rational linear factor, when not supplied, is a finite polynomial-factorization task. This does not include rank-one/no-linear escape or general irreducible leading forms.

The precise cubic coefficient on the transformed conjugate line is Q(B_y)+p2 (and not merely Q(B_y)); the fixed p2 does not affect the leading z² coefficient. This is why the chosen line cannot remain a degree-two secant going to infinity.

## 3. Exact replays and archive links

Exact BigInt rational arithmetic checked 15,000 inputs: nonzero a,b in [−3,3], nonsquare d=−b/a; p2,p1,p0 in [−2,2]; c∈{−2,−1,1,2}. For each, the first nonzero C3 produced a point evaluating exactly to zero. This small census needed at most two probes; the displayed rational sharp example shows that two probes are not sufficient for unrestricted coefficients.

- [Berggren orientation square-class classification](https://github.com/eliottcassidy2000/math/commit/8eeaae71cee5b47ecb2c1dbf6cd0d39685ba22dc): a split quadratic chart is distinguished from genuine local-global arithmetic. Here a quadratic splitting chart is a temporary aid, and the conjugate secant descends the *actual* point.
- [Primitive pencil linear collision bank](https://github.com/eliottcassidy2000/math/commit/cb0729472bf617975a04e99a881db728daa27935): a fixed conjugate collision count gives a small bank; in our formula a quadratic in z² excludes at most two positive probes.
- [Eight-plane Hodge denominator-pencil obstruction](https://github.com/eliottcassidy2000/math/commit/423f79dc7f321ddc24d0bce37b4ad20484653560): a finite polynomial vanishing test must be performed on the *actual* denominator chart. Here precise C3 rather than an unmarked quadratic norm is the secant denominator.

This is a strictly scoped unconditional PR witness theorem, not yet the unrestricted cubic witness algorithm.
