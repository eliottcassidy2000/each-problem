# A complementary imaginary-quadratic Thue chart for Erdős 366

The [pure-cubic 2-covering](https://github.com/eliottcassidy2000/each-problem/commit/abb7e675a83c00a12f7b6e4761eccaec2c8e6811) packages the predecessor as a marked genus-one cover. There is a different exact chart in an imaginary quadratic field, with **no regulator**, and only a binary cubic Thue equation once two bounded factors are fixed. This is a new reduction, not a proof of #366 or an improvement of the existing external finite scan in runtime.

Let N=x^3 y^4 z^5>1 be the cubefull successor, yz squarefree. If N-1 is powerful, write N-1=d u^2 with d>0 squarefree and d|u. Thus d^3<=N-1. Fix the named triple (d,y,z). Put K=Q(sqrt(-d)), gamma=1+u sqrt(-d), so Norm(gamma)=N and Tr(gamma)=2. We seek to retain these actual marks rather than infer powerfulness from a norm alone.

## 1. The ideal decomposition also keeps the two exceptional residue factors

For an odd rational prime p, a common prime ideal divisor of gamma and its conjugate would divide 2. Thus only split p can divide gamma outside 2, and exactly one degree-one prime above p has the full rational valuation of N. Write
    (gamma)=R B^3 C^4 E^5
with B integral, C,E squarefree and disjoint, choosing the exponents 4 and 5 when the exponent is 1 and 2 mod 3, respectively (every ordinary exponent is at least 3). R stores only exponent-one or exponent-two valuations above 2. For odd primes, Norm(C) has exactly the odd prime factors of y and Norm(E) exactly those of z.

If N is odd there is no 2-exception. If N is even, cubefullness implies 8|N, hence d and u odd and d=7 mod 8. Consequently -d is a square in Q_2, and K splits at 2. The two local factors of gamma are both even and their sum is 2, so their valuations have minimum exactly 1; the other is >=2. Hence R divides (4), Norm(R)<=8, and each of C,E can acquire at most one additional factor 2. In all cases
    Norm(C)<=2y, Norm(E)<=2z, Norm(R)<=8, (4) subset R.
These inequalities depend on d,y,z only, not x. The exceptional prime is never silently merged with the rational y,z marks.

## 2. Simultaneous 3,4,5 principalization

Write b,c,e,r for the additive ideal classes of B,C,E,R. We know 3b+4c+5e=-r. Choose integral ideal representatives D,F of the classes e and -b-c-e. Define the fractional ideals
    G=B R^(-1) D^(-1) F^4,
    H=C R D^2 F^(-3),
    I=E D^(-1).
All three are principal: the first class is b-r-e-4(b+c+e)=-(3b+4c+5e+r)=0, the second is c+r+2e+3(b+c+e)=3b+4c+5e+r=0, and the third is zero. Their product G^3 H^4 I^5 is (gamma) exactly, including the R factor. Choose generators g,h,i, absorbing the resulting unit epsilon by multiplying g by epsilon^(-1) and h by epsilon, since -3+4=1. Thus
    gamma=g^3 h^4 i^5.                                            (1)
No unit-height issue exists in the imaginary quadratic field: every unit has modulus 1.

Minkowski's bound for signature (0,1) supplies D,F with norms <=(2/pi)sqrt(|disc K|)<=4 sqrt(d)/pi. Let L=ceil(4 sqrt(d)/pi). The following are integer-denominator banks:
    D_g=4 Norm(D) <=4L,    D_h=Norm(F)^3 <=L^3,    D_i=Norm(D)<=L,
    D_g g, D_h h, D_i i in O_K.
Indeed (Norm(D)) subset D, (Norm(F)) subset F, and (4) subset R. Further,
    |h|^2 = Norm(C) Norm(R) Norm(D)^2 / Norm(F)^3 <=16 y L^2,
    |i|^2 = Norm(E)/Norm(D) <=2z.
Therefore h and i range in literal bounded two-dimensional lattices, with bounds depending only on (d,y,z). One may simply use every denominator <=L^3 and <=L respectively and these modulus cutoffs, rather than compute class groups. This is an x-independent finite bank, not an exhaustive arbitrary-height search.

## 3. Binary cubic, not a general rational cubic

For each nonzero choice h,i in that bank and each integer 1<=D_g<=4L, set eta=h^4 i^5 and write D_g g=U+V omega in the integral basis (1,omega) of O_K. The real constant of gamma imposes exactly
    Tr_{K/Q}(eta (U+V omega)^3) = 2 D_g^3.                       (2)
After clearing rational denominators this is an integral binary cubic form at a nonzero fixed integer target. Its discriminant is NONZERO: over C it is eta times one cubed linear form plus conjugate eta times the other; the two forms are linearly independent and the three cube-root directions are distinct. Consequently if the cubic is irreducible, (2) is a genuine classical Thue equation; if reducible, distinct factors give a finite elementary divisor enumeration (fix the nonzero value of a linear factor and solve the remaining quadratic or linear factors along the line). In fact its rational form discriminant is exactly -27 Norm(eta)^2 disc(K)^3 (positive): the diagonal sum of independent cubes has discriminant -27 eta^2 conjugate(eta)^2 and the basis change has determinant omega-bar(omega), whose square is disc(K); cubic discriminant scales by determinant^6. Multiplying the form by an integer clearing denominator scales its discriminant by the fourth power. Standard effective Thue procedures apply to the irreducible case, e.g. [Bugeaud–Győry, Acta Arithmetica 74 (1996), 273–292](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/74/3/108988/bounds-for-the-solutions-of-thue-mahler-equations-and-norm-form-equations); no assumption of a primitive recursive algorithm for arbitrary cubic rational solubility is needed.

For each solution, reconstruct gamma by (1) and check the original marked data: gamma=1+u sqrt(-d) with u positive integral and d|u, Norm(gamma)=x^3 y^4 z^5 with x positive integral and yz squarefree, cubefullness and the actual weighted 2^200 box if using that reduction. These checks are essential; the Thue equation alone is not the original problem. Conversely every solution of the original row must occur in these finite searches by the principalization proof. Thus all variable x are handled by a finite Thue bank for each fixed (d,y,z).

In particular this does not prove there are no solutions. The d-budget d^3<=N-1, already needed for powerfulness, may be enormous; the bank and Thue solution complexity have not been compared favorably with the original finite search. The mathematical gain is the absence of a regulator and of a six-coordinate genus-one point search at fixed h,i, and the precise relation to binary Thue solubility.

## 4. Algebraic small replay (no Thue computation)

Check the class relation universally in finite cyclic groups and the exponent signs independently.
```js
let checks=0;
for(let m=1;m<=40;m++)for(let b=0;b<m;b++)for(let c=0;c<m;c++)for(let e=0;e<m;e++){
 let r=-(3*b+4*c+5*e),D=e,F=-b-c-e;
 if((b-r-D+4*F)%m || (c+r+2*D-3*F)%m || (e-D)%m)throw Error("classes");
 checks++;
}
console.log(checks);
```
The 672,400 checks cover all cyclic-order components through 40, not ideal arithmetic or a Lean replay. The exact exponent vectors for G^3 H^4 I^5 are B:3, C:4, E:5, R:-3+4=1, D:-3+8-5=0, F:12-12=0.

Source of the box: [Nam's reduction](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/README.md), [stratified external replay](https://github.com/eliottcassidy2000/each-problem/blob/51a92b9ee16d48421296803892153d78bf4bda19/erdos-366/lagrange-stratified-replay-and-eight-final-residuals.md). Distinguish the analytic theorem and independent finite replay from a full formal kernel certification.

Three archive lenses: [two skew-quartic Thue–Mahler lanes](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/erdos-fermat-skew-quartic-two-global-thue-mahler-lanes.md) retains the marked linear coordinate, [Collatz Thue field discriminants and solver limit](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/lagrange-plasma-thue-field-discriminants-and-solver-limit.md) distinguishes effective equations from actual bounded computation, and [higher-full fixed-pair Thue cap](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/erdos-higher-full-uniform-fixed-pair-thue-cap.md) gives the coefficient-uniform counting analogue.