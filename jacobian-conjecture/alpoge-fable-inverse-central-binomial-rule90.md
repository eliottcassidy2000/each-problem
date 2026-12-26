# All-depth binary coefficient pairs in the Alpöge–Fable inverse

Source [S59m](https://github.com/eliottcassidy2000/math/commit/120a30325ba920df47738bfab5c7eb722762d3d3) measured the minimum 2-adic coefficient valuations at total degrees 1..12 as (-1,-1,-3,-3,-4,-4,-7,-7,-8,-8,-10,-10). Here we identify explicit nonzero paired coefficients at every depth, with exact valuation determined by the total number of binary ones. This proves unbounded paired dyadic descent as a named-coordinate statement, not that those are always the global minima across all three components.

## Closed formal inverse equation

Use [the cubic fiber chart](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6), and write R=1/T for the branch at the origin (where T=y+1/x is unbounded). Its formal inverse equation is

    c=2R-bR²+2aR³,
    R=c/(2-bR+2aR²).

This has a unique formal series R with zero constant term over Q. Then the three inverse coordinates are

    L=1-bR+3aR²,
    x=R/L,
    y=b-3aR,
    z=a L³ - y²(L²+3L).

One can verify by substitution: u=1+xy=1/L and the original relations give the stated z. Also x=d(R²)/dc because dR/dc=1/(2L). The formulas are regular at the origin, where L=1. They give all coefficients without repeated three-variable composition.

## Exact coefficient pairs

At a=0, solve 2R-bR²=c, so R=(1-sqrt(1-bc))/b, interpreted as a formal series (numerator divisible by b). Therefore L=sqrt(1-bc) there, so

    x|_(a=0) = [(1-bc)^(-1/2)-1]/b,
    [a] y = -3[1-sqrt(1-bc)]/b.

For each n>=1:

    [b^(n-1)c^n] x = binom(2n,n)/4^n,
    [a b^(n-1)c^n] y = -3 binom(2n,n)/(4^n(2n-1)).

The coefficients occur at consecutive total degrees 2n-1 and 2n. Their ratio is -3/(2n-1), a 2-adic unit, so their valuations agree exactly. Legendre's digit formula for factorials gives

    v2(binom(2n,n)) = s2(n),
    v2(both coefficients) = s2(n)-2n,

where s2(n) counts the ones in the binary expansion. At n=2^k this is 1-2^(k+1), yielding unbounded descent. At n=2^k−1 it is k−2(2^k−1). For n=1..6 these named coefficients exactly attain the source's 12 recorded minima, but we do not assert the minimality property in arbitrary degree.

The first coordinate on this slice is a central-binomial series, while the second coordinate has a Catalan-type extra odd denominator. A literal Rule 90 row after n steps from a single seed contains 2^s2(n) occupied sites: mod 2, (1+X)^n factors as product of (1+X^(2^j)) over occupied binary positions, and the Laurent shift in Rule 90 changes no count. Thus 2^v2(binom(2n,n)) is exactly the number of occupied sites in that row. The normalized rational coefficient's dyadic denominator is exactly 4^n divided by that count. This is a precise bridge, not a resemblance between plotted staircases.

## Optional full coefficients

Lagrange inversion in c/2 gives, for n=1+j+2i,

    [a^i b^j c^n] R = (-1)^i/n * binom(n+i+j-1,i+j)*binom(i+j,i) / 2^(n+j),

and zero unless this degree condition holds. For x=d(R²)/dc, the coefficients at n=1+j+2i (now n is the exponent of c) are

    [a^i b^j c^n] x = (-1)^i * binom(n+1+i+j-1,i+j)*binom(i+j,i) / 2^(n+j).

In fact the exponent condition for x follows by extracting c^(n+1) from R²; the derivative cancels the Lagrange factor 1/(n+1) and the leading factor 2 cancels one power of two. y=b−3aR follows immediately; z is the displayed finite polynomial in R. These formulas give additional exact mixed coefficient banks for the arithmetic tensor geometry/marked moments program.

## Replay of the named pair arithmetic

```python
from math import comb
from fractions import Fraction
def v2(n):
 return (abs(n)&-abs(n)).bit_length()-1
def val(x): return v2(x.numerator)-v2(x.denominator)
for n in range(1,1001):
 c=Fraction(comb(2*n,n),4**n)
 d=-3*c/(2*n-1)
 assert val(c)==val(d)==n.bit_count()-2*n
```

This proves the all-depth pair phenomenon independently of the source's finite measured minima, and exhibits a direct connection to binary quantizer grids and Rule 90. It does not imply normality of pi, Collatz convergence, Fermat prime finiteness, or the remaining plane Jacobian conjecture.
