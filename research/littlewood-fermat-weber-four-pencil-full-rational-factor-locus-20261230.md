# Complete rational factorization locus for the Tang–Li five-site octic

This extends the [equal-height rational conic classification](https://github.com/eliottcassidy2000/each-problem/commit/ddc8fb17c417ead85ec8c1e60350d3deca54a301) to *all* admissible parameters. The decisive extra step is a four-pencil reading of the authors' actual genus-one divisor classes, not the use of more finite modular tests.

**Result (deduction from the cited manuscript).** For rational k,b,c with b,c>0 and (k,b-c)≠(0,0), the stationarity octic F is reducible over Q exactly when b=c, k≠0, and
```
2b/|k| = |(w²-3)(w²+5)|/(16w),   w∈Q_{>0}.
```
It then has the unique quadratic plus sextic factorization described in the earlier note. Every admissible unequal-height specialization, including k=0, is irreducible. This gives an exact rational-specialization decision problem in addition to the paper's restriction on possible factor degrees.

The result uses the manuscript's divisor-class computation, independently read below. The earlier note's equal-height parametrization used the factorization theorem (formally audited by the authors); the four-pencil step here uses the *manuscript* route and is not an assertion that the cited Lean proof formalizes the divisor-class lemmas. We did not rerun their checkers.

## 1. Four complete degree-two pencils

Consider the [fixed curve from §3](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/curve.tex)
```
s²=(3-u)(5+u),   r²=(3+u)(5-u).
```
We rename their curve coordinate w to u to avoid confusion with the rational family parameter w in our previous note. The source's scheme isomorphism identifies zeros of F with the section
```
T=-ksr+b(1+u)r-c(1-u)s
```
on the affine open sr≠0, with exactly the same residue fields. Write
```
P=(1+u)/s,    Q=(1-u)/r,   t=bP,    t-k=cQ.
```
The last equalities imply k=bP-cQ.

The [class computation in §4](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/classes.tex) gives the rational degree-zero divisor-class group cyclic of order four. Its exhibited generators and distinct representatives show that every rational divisor of degree two is rationally equivalent to one of the four effective degree-two divisors D_A,D_B,D_+,D_-. They are the pole divisors of the respective functions
```
A=(r+s)/2, B=(r-s)/2, C=s/(3-u), D=r/(3+u).
```
The identities u=AB, s=A-B, r=A+B, and (1+A²)(1+B²)=16 hold on the curve. By Riemann–Roch in genus one the four degree-two section spaces have bases (1,A),(1,B),(1,C),(1,D), respectively.

To spell out the class input: the unramified two-sheet map to E:y²=x(x−1)(x+15) induces a surjective pullback on geometric Pic⁰ with kernel O,(0,0). The target class group therefore identifies Galois-equivariantly with E₀:y²=x(x²−7x+16), whose rational point group has four elements, certified by the [integer descent](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/docs/Descents.md). Rational divisors modulo rational principal divisors inject into that group by base change of global sections. The pole divisors exhibit all four classes: D_A−D_+ has order four, D_B−D_+ is its negative, D_-−D_+ is its double. The source proves the nontriviality by comparing the degree-two pencils, including the different values of C=±1/√3 at D_-. Thus the four classes really are distinct and exhaustive; it is not merely a bound of four.

Let now F possess a quadratic factor, with closed point ξ of degree two. Its degree-two rational divisor Z is supported on the affine open sr≠0 and away from infinity. It is not equal to any of the four pole divisors. Since Z is rationally equivalent to one D_i, there exists f∈Q(curve) with div(f)=Z−D_i. This is a nonconstant member of L(D_i), hence f=α+βX with α,β∈Q and β≠0 for the corresponding pencil coordinate X∈{A,B,C,D}. Evaluating at ξ gives X(ξ)=−α/β∈Q.

This is the exact missing implication: **any quadratic closed point in the stationarity section has at least one rational pencil coordinate**. It applies to nonreal roots as well as physical minima and does not discard any branch introduced by squaring.

## 2. Three pencils cannot contribute; the fourth forces equal heights

Work in the quadratic residue field L=Q(t); the curve's three coordinates generate L. Since sr≠0, all ratios in this argument are defined. In particular neither C nor D is zero or infinite.

* If C∈Q, then P=(C²−1)/(2C) is rational, giving t=bP rational, contradiction.
* If D∈Q, then Q=(D²−1)/(2D) is rational and t=k+cQ rational, contradiction.
* If A∈Q, then B is irrational (otherwise r,s,u all rational). The identity for A,B makes B² rational, so the nontrivial conjugation sends B→−B. Using
```
P=(1+AB)/(A-B), Q=(1-AB)/(A+B),
```
this interchanges P and Q. Since k=bP−cQ is fixed, comparison with its conjugate gives (b+c)(P−Q)=0. But b+c>0, and P=Q would make P invariant and t rational, contradiction.
* If B∈Q, now A is irrational with rational square, and conjugation sends A→−A. It acts on (P,Q) as (−Q,−P). Comparing k with its conjugate gives (b−c)(P+Q)=0. If P+Q=0 then P is invariant, again forcing t rational. Thus b=c.

Therefore the only surviving pencil is B, and it requires equal heights. Since b=c and admissibility require k≠0, translation, reflection if needed, and scaling reduce exactly to the earlier equal-height problem with half-width a=|k|/2. Its rational conic parametrization now completes the entire reducibility locus. The factorization theorem excludes all reducibility branches not represented by a quadratic factor.

## 3. A second, direct finite verification of unequal heights

A modular screen is not needed for the proof, but independently checks the calculation. For 0≤k≤10 and 1≤b<c≤12, take the original F with integer parameters. Any rational quadratic factor, when made primitive over the integers, retains degree two modulo any prime p∤15 because the leading coefficient of F is -15. Its reduction has either two distinct linear roots, one repeated linear root, or an irreducible quadratic factor. With G=gcd(F,X^(p²)−X) over F_p, a necessary condition is deg G≥2, or deg G=1 with G also dividing F'. (This latter option avoids the false exclusion of repeated linear factors.)

Using the primes 7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127, and exact finite-field polynomial arithmetic, **all 726 triples fail** this necessary condition at one of those primes, after 1,689 prime tests including the first failure for each triple. This finite check neither replaces nor assumes the general four-pencil argument.

A short reproducible Sage script (run under SageMath):
```python
P=[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127]
def possible(k,b,c,p):
    R=PolynomialRing(GF(p),'x'); x=R.gen()
    q=x*x+b*b; z=(x-k)**2+c*c
    U=4*x*x*z; V=4*(x-k)**2*q; W=q*z
    F=(U+V-W)**2-4*U*V
    G=gcd(F,power_mod(x,p*p,F)-x)
    return G.degree()>=2 or (G.degree()==1 and gcd(G,F.derivative()).degree()==1)
tests=0
for k in range(11):
    for b in range(1,13):
        for c in range(b+1,13):
            for p in P:
                tests+=1
                if not possible(k,b,c,p): break
            else: raise AssertionError((k,b,c))
assert tests==1689
```

## Structural lesson

The four rational divisor classes are a finite symmetry register, and the two active conjugation signs are ordinary sheet exchange versus sheet exchange composed with central reversal. The positive two heights eliminate one register and force literal equality in the other. Thus the seemingly continuous unequal-height deformation has an all-rational arithmetic barrier. This directly sharpens our older [marked three-fiber holonomy classification](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/nemenyi-three-fiber-marked-holonomy-classification.md) analogy: the named fiber action, not just its order, decides whether a given descent survives. It also resembles the [two-sheet signed Riesel model](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/shannon-riesel-free-signed-rational-model-and-marked-zeta-twins.md) distinction between free sheets and marked physical signs, and extends the earlier note's Pythagorean and divisor-board connections. No result about Sierpiński or Riesel prime-cover minima follows.

Future mathematical target: describe the **Galois groups** of the irreducible octics under unequal rational heights, not just their degrees. In particular, determine whether proper transitive subgroups occur and which signed geometric sheets place obstructions on them. The source gives an S₈ generic witness, not an all-specialization S₈ theorem.
