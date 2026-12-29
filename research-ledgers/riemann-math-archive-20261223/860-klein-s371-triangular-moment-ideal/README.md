# Transfer 860 — exact one-negative-charge moment ideal, sharp two-return tie release, and fixed quadratic return

Source [Klein S371 / THM-1700](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c). The archive correctly repairs the charge–radius lock (also independently noted in [Transfer 859](https://github.com/eliottcassidy2000/each-problem/commit/04f25f37522fc158737c02a3ec7e6e6f061e12cd)) and proves the particular witness alpha Z³+beta W+gamma Z. We extend that witness to an arbitrary holomorphic polynomial, compute the entire scheme-theoretic ideal, and give an all-degree two-return theorem for a larger trinomial family. Here W=conjugate Z; Wick expectation is E[Z^i W^j]=1[i=j]i! for standard complex Gaussian.

## 1. Entire ideal for P=f(Z)+b W

Let f(Z)=sum_{j=1}^D a_j Z^j, D>=1. Over the coefficient ring Q[a_1,...,a_D,b], the ideal of all positive moments is exactly

    I=(b a_1, b² a_2,..., b^D a_D).

In fact moments through D+1 generate it. Put x_j=b^j a_j. A balanced product using k positive factors of exponents j_1,...,j_k needs l=sum j_i negative factors and has total moment index m=k+l. Its coefficient is an integer times product x_{j_i}; hence every moment is in I. For m=j+1, the single-positive-factor contribution is (j+1)! x_j. Every term with k>=2 has each exponent <=m-2<j, hence is a multiple of earlier x_i. Thus the identity is triangular, not merely radical membership: inductively x_j belongs to the ideal of moments 2 through j+1.

The radical is (b a_1,...,b a_D), giving exactly the one-sided union {b=0} ∪ {f=0}. Moreover an irredundant monomial primary decomposition of the actual nonreduced ideal is

    I = (a_1,...,a_D) ∩ intersection_{k=1}^D (b^k,a_1,...,a_(k-1)).

To verify, test a monomial with b-exponent e. At 0<=e<D the intersection requires some a_j with j<=e, exactly the original divisibility condition; for e>=D it requires at least one a_j. Each (b^k,a_1,...,a_(k-1)) is primary with radical (b,a_1,...,a_(k-1)). Removing that component admits b^(k-1)a_k, previously excluded; removing the pure a component admits b^D. This proof retains the embedded multiplicity ladder rather than collapsing it to a variety.

When b≠0 and f≠0, the first nonzero moment occurs *exactly* at d+1, d=min{j:a_j≠0}; its value is (d+1)! b^d a_d. Thus D+1 is the sharp universal budget at bounded D, independently of the number of nonzero coefficients. Constants in P merely add the first moment equation and can be eliminated. This is a proof for the actual locked polynomial family, not a finite initial search.

## 2. A higher negative monomial and a complete q=2 trinomial classification

Let P=f(Z)+b W^q (q>=1, b≠0). If all exponents of f are congruent to r mod q, set g=gcd(q,r) and d=min support f. Any return needs a positive-factor count k divisible by q/g, and negative-factor count at least kd/q. Thus the minimum moment is (q+d)/g, with equality only when k=q/g and every selected exponent equals d. Its multinomial Wick coefficient is nonzero. This extends bottom-up triangular detection to arbitrary positive support of one residue type.

Now let q=2 and f consist of at most two positive monomials. When the exponents have the same parity the preceding theorem applies. Otherwise write

    P=a Z^d+c Z^e+b W², d odd, e even,

with both a,c≠0. Every balanced term has even count 2i of Z^d and j of Z^e, so it uses l=d i+(e/2)j negative factors. Its moment index is

    m=(d+2)i+(e/2+1)j.

If the two weights are unequal, the smallest returns consist solely of the smaller-weight primitive type, so the first moment at that index is nonzero. A genuine cancellation is possible exactly on the tie e=2d+2. In that case define the independent return coordinates A=a² b^d, C=c b^(d+1), and g_l=(2l)!/l!. All moments outside multiples of m0=d+2 are identically zero. At m=m0 n:

    M_m/m! = sum_{i+j=n} A^i C^j g_{d i+(d+1)j}/[(2i)!j!].

At n=1 this is A g_d/2+C g_(d+1). It vanishes precisely when C=-A/[4(2d+1)]. At n=2, substitute this value into

    M_(2m0)/(2m0)! = A² g_(2d)/24 + A C g_(2d+1)/2 + C² g_(2d+2)/2,

and use g_(l+1)/g_l=2(2l+1). The resulting value is

    A² g_(2d) (d²+4d+1)/[6(2d+1)²],

nonzero. Therefore the sharp first-witness maximum on the tied family is 2(d+2), and the constant two is attained for every odd positive d. This proves an infinite set of unbounded physical trinomial degree patterns, including the archived {-2,+1,+4} example, without relying on the toral constant-term gcd. That example has a different coefficient ratio from the Gaussian one: factorial weights matter. The result is not the general uniform twice-pair bound with arbitrary mixed radial monomials.

For replay, the rational identity above was checked at all 50 odd d from 1 to 99:

```python
from math import factorial as f
from fractions import Fraction as Q
g=lambda l:Q(f(2*l),f(l))
for d in range(1,100,2):
    C=-Q(1,4*(2*d+1))
    assert g(d)/2+g(d+1)*C==0
    assert (g(2*d)/24+g(2*d+1)*C/2+g(2*d+2)*C*C/2
            ==g(2*d)*Q(d*d+4*d+1,6*(2*d+1)**2))
```

## 3. Fixed non-monomial return alpha=r(1+r): arbitrary radial center

The archive proves bounded degree 1 for beta in the three-charge radial setting. Its example is at the equality of center and return square degrees when beta is exactly linear, not strictly center-dominant. For every complex beta of degree >=3, the strict degree-gap theorem of [Transfer 856](https://github.com/eliottcassidy2000/each-problem/commit/64d29447a89f3bc04d909e9dbd89d0896dfbacb7) applies, since 2 deg beta - deg alpha > 2. At degree <=2 we now establish the exact first-four-moment obstruction, with the first three insufficient at degree 2. Write beta=x(r-1)+y(r²-2) after M1=0. Then M2=x²+8xy+20y²+6 and M3=2x³+36x²y+240xy²+30x+592y³+144y. They have a proper zero-dimensional ideal over Q. Adding M4 gives the unit ideal exactly. Replay (not numerical):

```python
import sympy as s
from math import factorial as f
r,x,y=s.symbols('r x y')
a=r+r*r;b=x*(r-1)+y*(r*r-2);F=[]
for m in range(2,5):
    e=s.Poly(sum(f(m)//(f(k)**2*f(m-2*k))*a**k*b**(m-2*k)
                 for k in range(m//2+1)),r)
    F.append(s.expand(sum(c*f(j) for (j,),c in e.terms())))
G=s.groebner(F[:2],x,y,order='grevlex')
assert G.exprs!=[1] and G.is_zero_dimensional
assert s.groebner(F,x,y,order='grevlex').exprs==[1]
```

Thus the archived fixed return alpha=r(1+r) is closed for every polynomial beta, with a sharp degree-two witness. A fixed-return result is not arbitrary alpha,beta.

## 4. Archive and peer links

* [Bounded support and pair-level test](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010): its observed factor-two endpoint is now an actual all-degree tied-q=2 family; no inference that every bounded-support family is decided.
* [Tuned cancellation toral gcd](https://github.com/eliottcassidy2000/math/commit/a05b3b2cb7f8a5c552272d6e1aad683263487202): the same charge tie has a different Gaussian factorial correction; our two-return calculation distinguishes them.
* [Two-straddle resultant tower](https://github.com/eliottcassidy2000/math/commit/bdd01c2c1c453239f45aa9f1961eaad7caaf4b71): a low pairing can indeed cancel against another shell. Thus the archived bottom-up mechanism is valid in the separated return class, not universally at the second moment.
* Peer's [integral primitive progression image](https://github.com/eliottcassidy2000/each-problem/commit/ff80f2a9f9035e4f0f556b5691e041d0c7743e1f) uses unit-pivot triangular support restoration to compute an entire lattice, not merely rank. Our coefficient variables x_j and the first j+1 returns give a similar exact triangular ideal, where the embedded b^j directions are the refinement.

These are separate exact families within the physical Gaussian moment program. Unrestricted GMC(2), and the general multi-shell cancellation problem, remain open.
