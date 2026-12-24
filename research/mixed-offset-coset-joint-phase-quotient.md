# Mixed offset cosets: the exact joint phase register

This answers the mixed-coset question left by the [one-coset dihedral histogram](https://github.com/eliottcassidy2000/each-problem/commit/4706097c5d5d150363259ace1de5a1d7a930fc86). Consider integer base speeds B=dB', and labeled offset families J_0=a+dP and J_1=a+c+dQ, with 0<c<d and both families nonempty. Fix 0<rho<1/2, put f(u)=1[||u||<rho], and suppose all actual speeds are positive and distinct.

## Physical torus quotient

The arrangement on (x,y) consists of the threshold strips for bx and y+jx, marking each speed. The group of translations preserving every marked strip is exactly cyclic of order g=gcd(d,c), provided that d is the gcd of the bases and all within-family differences (use gcd of the full nonempty list). Indeed a translation (s,t) must satisfy bs=0 mod 1 for every base and t+js=0 for every offset: a nonempty proper circular interval has trivial translation stabilizer. Subtracting the offset equations gives the gcd condition, and t=−as modulo 1 identifies each translation. Without the maximality assumption on nominal d, the exact marked order is instead gcd of the bases and all offset differences. In either case at least the order-g group acts. The earlier proof now applies with g in place of d, since all offsets are a mod g. Reflection pairs the translation orbits freely on the nonzero vertex-charge support: on the marked quotient its fixed points have integer or half-integer phases in all strips, so are not threshold vertices. In particular if gcd(d,c)=1 there is no nontrivial marked translation quotient under the exact gcd hypothesis, even if each individual coset alone compresses by d.

## A conditional joint quotient that still saves work

Use x=(s+k)/d, 0≤s<1, k mod d, along the physical line y=Wx. Let A=W+a. The base phases are b's. The first family uses common phase A(s+k)/d plus ps; the second uses (A+c)(s+k)/d plus qs. Thus for any s we can average the full histogram polynomial over the following orbit in the two common-phase coordinates:

    ((A s)/d,(A+c)s/d) + (k/d)(A,A+c), 0≤k<d.

The time histogram is the integral of this conditional histogram over s. To account for both offsets together one needs only H=d/gcd(d,A,c) distinct phase pairs, each repeated d/H times. This can be strictly smaller than d when g>1; even for g=1 this describes the exact coupling. The same calculation works for any number of cosets: the direction is the vector of their actual starts and the order is d divided by the gcd of its entries and d. The physical quotient and the conditional quotient are distinct: the latter fixes s and acts on the remaining sampled phase data.

The marginal orders are h_0=d/gcd(d,A) and h_1=d/gcd(d,A+c), with H=lcm(h_0,h_1). The marginal orbit averages factor for every possible pair of tests iff gcd(h_0,h_1)=1. Indeed each projection is onto, and the joint orbit fills the product precisely when H=h_0h_1. Equivalently the mixed Fourier character indexed by (m,n) survives exactly when A m+(A+c)n=0 mod d. This is the joint mark which is lost by retaining merely h_0,h_1 or by averaging each family separately.

## Physical witness at the usual threshold

Take d=5, B={5}, J={0,1}, rho=1/14, and the conditioning value s=1/3, giving physical times t=(1+3k)/15 for k=0,...,4. Both W=6 and W=7 have marginal order five for each fast family and exactly one inside-threshold tick in each marginal. At W=6 those ticks are k=3 and k=4, respectively, whereas for W=7 both are k=4; this is read from residues modulo 15: the threshold admits residues 0,1,14 only. The base is outside the threshold throughout this fiber. The mixed histogram is therefore (3+2z)/5 versus (4+z²)/5. All tests are strict off the walls, so the difference persists for s in an open interval around 1/3. This is a conditional histogram obstruction; it makes no claim about cancellation after integrating all fibers or about the unrestricted Lonely Runner problem.

## Cross-links

The [marked phase-deficit atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/marked-phase-deficit-and-grid-shift-euclid.md) records the rank-one constraint before forgetting a phase; here it is the exact surviving character relation. The [peer divisor-stratified signed 1/8 table](https://github.com/eliottcassidy2000/each-problem/commit/e017200317a307327b85471a8a01c433f1a2999c) likewise distinguishes local returns and a common return, but the present orbit is additive, not its multiplicative one.
- [Lucas doubling trace versus product](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): retain the simultaneous inputs before comparing the trace contribution and the product, as for these coupled phase reads.
- [Pair-normalized Pascal mass](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): the second grade tests a real pair contact, not the product of the first grades.
- [Structure-times-window width](https://github.com/eliottcassidy2000/math/commit/6f81a3d1330e3b8f1d4aeb23e242ed79a9a163c5): a fixed arithmetic shape can depend on the surviving phase interval; the example has an open interval of disagreement, not a tie on a wall.
