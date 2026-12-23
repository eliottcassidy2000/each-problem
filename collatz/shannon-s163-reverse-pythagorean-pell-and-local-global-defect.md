# S163 — exact reverse Collatz/Pythagorean rails and a local–global defect at 21

2026-12-23. Historical [S163 strands](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strands/NOTE.md) classifies the forward leg-to-hypotenuse accelerated Collatz edges, and gives a subfamily of reverse edges at exponent two. We classify every reverse exponent by an exact finite Pell-unit test, prove all larger even exponents impossible, and exhibit an everywhere-locally-soluble but globally integrally insoluble rung at exponent 21. This concerns one-step edges of primitive Pythagorean triples only, not Collatz convergence.

## Exact reverse classification

Let a odd leg, b even leg, c odd hypotenuse of a positive integral right triangle, and require T(c)=a where T(c)=(3c+1)/2^v2(3c+1). Write q=v2(3c+1), A=2^q. Since c>a, q>=2. The equation 3c+1=Aa implies gcd(a,c)=1, hence the triangle is primitive. Euclid parameters u>v>0 then satisfy

    a=u²−v², b=2uv, c=u²+v²,
    (A−3)u²−(A+3)v²=1.                                  (1)

Put D=A²−9. Equivalently

    x=(D a−A)/3,  x²−D b²=1,  3x+A=0 mod D, x odd.      (2)

For forward conversion x is integral because a≡A mod3 and D≡1 mod3. Expand (Aa−1)²=9(a²+b²) to verify the norm. Conversely from x positive,b positive satisfying (2), define a=(3x+A)/D, c=(Aa−1)/3. Then a is positive odd, c integral odd, c>a for q>=2 except the zero-leg boundary a=1,q=2; b is even because D≡3 mod4 and x odd. The norm identity gives the right triangle, and oddness of a ensures the exact valuation q. Primitivity follows again from 3c+1=Aa. Thus no extra gcd or sign constraint is hidden.

D is nonsquare (for q>=3 it is strictly between (A−1)² and A²; q2 gives D=7). Let epsilon=x1+y1 sqrt(D) be the smallest positive norm-one integer unit greater than 1. Every positive Pell solution is epsilon^n, n>=1: multiply by successive inverse powers to reduce to [1,epsilon), and minimality forces 1. This is an exact all-exponent classification with a finite continued-fraction computation of epsilon at each q.

Modulo D the x coordinate of epsilon^n is x1^n, and x1²=1 modD. Modulo2 the pair (x1,y1) is either (1,0) or (0,1), so an odd power has the same parity and an even power is (1,0).

For q>=3, the target x≡−A/3 modD is not 1 (A+3<D). Thus:

    Reverse q is possible iff x1≡−A/3 modD AND x1 odd.
    If possible, all triples come from exactly the positive ODD powers of epsilon.

For q=2, epsilon=8+3sqrt7, x1≡1 mod7, and x must be odd. Exactly the positive even powers work. This completes the previous q2 subfamily: epsilon^(2j), j>=1, gives all of it (55,48,73; 13825,12192,18433; ...).

## All larger even exponents are impossible

Let L=A−3, R=A+3. They are positive coprime odd integers for q>=2 (gcd divides6 and neither is divisible by 3). Equation (1) requires (-6/p)=1 for every odd prime p dividing L or R, because reducing (1) modulo either factor gives a unit whose square is -1/6. In particular (-6/L)=1 in Jacobi notation.

For even q>=4, A=16 mod24, L=13 mod24. Quadratic reciprocity gives (-1/L)=1, (2/L)=−1, (3/L)=1, so (-6/L)=−1, contradiction. This excludes all even q except 2 without enumerating a single Pell solution.

For odd q, the same primewise test excludes entire arithmetic progressions: 2^13=3 mod19, ord_19(2)=18, (-6/19)=−1, so q≡13 mod18 is impossible. Likewise 2^8=3 mod23, ord_23(2)=11, (-6/23)=−1; q≡8 mod11 is impossible. The latter excludes odd q≡19 mod22. These are exact modular directions, not claims about infinitude of allowed q.

## A true local–global gap: q=21

The exact continued-fraction period computation below gives, for q=2..21, possible exponents

    {2,3,5,7,9,11,15,17}.

The remaining odd q<=21 are 13,19,21; q13 and q19 fail the primewise gate above. q21 is different. Here A=2097152, L=2097149=773*2713, R=2097155=5*59*7109. These factors are prime by trial division. In respective prime order 773,2713,5,59,7109 the integers 275,189,2,7,2711 solve 6w²+1=0 mod p, so all prime tests pass.

In fact equation (1) is solvable over Z_p at EVERY p, not merely at those five primes. At each divisor of L or R the root just given solves the reduced equation (set the other variable zero), with a unit derivative, and lifts by Hensel. At odd p not dividing LR the equation is a nondegenerate binary form representing 1: the two sets of residues L u² and 1+R v² each have (p+1)/2 elements, hence intersect, and at least one derivative is a unit. At p=2 set v=2, then u²=(1+4R)/L is a 2-adic unit congruent to1 mod8 and has an odd square root. Positive real solutions exist as well. These are local points with the correct parity at 2, and the defining relation excludes common prime factors of u,v.

But the period of sqrt(D) has length 66942 and its fundamental positive Pell x residue is

    D=4398046511095,
    x1 mod D = 3235173196296,
    required x mod D = (2D−A)/3 = 2932030308346.

The fundamental x is odd, but the required residue differs from both x1 and 1. Hence no global integer solution. This is a finite exact certificate of an integral local–global obstruction on the reverse edge chart, not the failure of the rational Hasse principle for conics. It is the first such failure among q=2..21, since every earlier excluded exponent has a prime obstruction.

### Reproducible exact period calculation

The usual continued-fraction theorem for Pell selects the convergent just before the period's last term when the period is even. Here every period is even because x²−D y²=−1 is impossible mod4 (D≡3 mod4). It suffices to compute convergent numerators modulo 2D; enormous Pell integers need not be materialized. The recurrence below gives the complete periods and residues (all integers, no floating point):

```python
from math import isqrt
def check(q):
    A=1<<q; D=A*A-9; a0=isqrt(D); M=2*D
    m,d,a=0,1,a0
    prev,p=1,a0
    L=0
    while True:
        m=d*a-m
        d=(D-m*m)//d
        a=(a0+m)//d
        L+=1
        if (m,d)==(a0,1): break
        prev,p=p,(a*p+prev)%M
    assert L%2==0
    return L,p%D,p%2,(q==2 or ((3*p+A)%D==0 and p%2==1))
for q in range(2,22): print(q,*check(q))
```

Exact replay results (q,period,x mod D,parity,allowed):
```
2 4 1 0 yes
3 4 34 1 yes
4 12 77 0 no
5 8 666 1 yes
6 16 1341 0 no
7 92 10874 1 yes
8 30 9360 1 no
9 156 174586 1 yes
10 96 349181 0 no
11 72 2795514 1 yes
12 1932 5591037 0 no
13 32 40265314 1 no
14 4516 89473021 0 no
15 11572 715816954 1 yes
16 19480 440487620 1 no
17 2992 11453202426 1 yes
18 48538 18741675470 0 no
19 3622 263723615909 1 no
20 79168 261788832327 0 no
21 66942 3235173196296 1 no
```

The norm-unit theorem, not the finite table, establishes the general classification. The table certifies specific q, not a pattern extrapolation.

## Historical bridges

* [S163 triple codec](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/triple_codec/NOTE.md): Gaussian-factor complement quotient is a local address; the Pell-unit comparison supplies a global gluing gate on the real integer chart. The two address families are distinct; no equivalence is claimed.
* [S163 nonuniform interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/nonuniform/NOTE.md): each prime may admit an escape separately without simultaneous escape. At q21 even all p-adic and real charts of equation (1) admit points, but the positive integral norm-one cyclic subgroup excludes the single residue.
* [S163 moving guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/MOVING_GUARD.md): exact repeats along the allowed rail arise from powers of a unit, paralleling repeated marked ternary returns, but the Pell power acts on triples not on actual tournament vertices.
* Gödel's S6039 joint finite probe wheel illustrates the contrasting principle: actual same-word local reachability is useful, yet does not guarantee the prescribed global integer endpoint. The q21 defect is a concrete arithmetic gluing test for absolute-shtuka analogies, not a reconstruction of an absolute shtuka.

The first steps on these reverse rails are not a certificate for later Collatz descent. The result constrains only the Pythagorean subgeometry of consecutive odd Collatz states.
