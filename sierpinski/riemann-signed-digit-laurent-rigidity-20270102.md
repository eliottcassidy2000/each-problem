# Signed-digit factorization barrier for the five Sierpiński candidates

2027-01-02. A partial theorem, not a prime witness or a proof of minimality. The proof gives a finite deterministic wall against *all* arbitrary sparse signed-binary factorizations, not just a prescribed exchange or polynomial family.

## Theorem

Let k>1 be odd and let some odd prime divide k exactly once. Suppose k 2^n+1=GH with G,H>1 integers. Let r,s be the minimum numbers of signed powers of two required to represent G,H, respectively (exponents nonnegative, coefficients ±1). Then

    n <= (r+s-1) floor(log2(rs+k+1)) binom(r+s-2,r-1).

In particular, at every n>=47,322,511, none of the five remaining candidate sequences can have a factorization whose two minimal signed-digit weights add to at most 21. This bound is about simultaneous sparsity; it does not exclude dense factors.

## Proof

A minimal signed power representation has distinct exponents, since equal-exponent terms can be combined or canceled to reduce its weight. Each factor is odd, so exactly one exponent in each representation is zero. Write G=sum_i e_i 2^{x_i}, H=sum_j f_j 2^{y_j}, with x_1=y_1=0. We may regard the remaining exponents, and n, as an integer vector of length r+s-1.

Expand GH-1-k 2^n=0 into rs+2 signed terms, the last two having coefficients -1 and -k. The sum of absolute coefficients is L=rs+k+1. Put D=floor(log2 L). Sort these terms by their actual exponents (ties arbitrary), and separate two consecutive terms whenever their exponent gap exceeds D. Every resulting cluster sums to zero at the original exponents: the lower prefix at any break is a multiple of 2^{E}, where E is the next exponent, and its absolute value is at most L 2^{E-D-1}<2^E. Subtract successive prefix equalities.

Inside each cluster impose a linear equation for every adjacent pair, setting its exponent difference equal to the actual difference. The right sides have absolute value at most D. The exponent expressions are 0, n, or x_i+y_j. This finite system has the original exponent vector as a solution.

Suppose a rational kernel vector has nonzero n-coordinate. Scale it into an integer vector v and change its sign so m=v_n>0. Each cluster then has the same v-exponent in all its terms. Thus the original zero sums yield an identity in Z[t,t^{-1}]:

    (sum_i e_i 2^{x_i} t^{v_{x_i}})
    (sum_j f_j 2^{y_j} t^{v_{y_j}})
    = 1+k 2^n t^m,

where v_{x_1}=v_{y_1}=0. The reciprocal polynomial t^m+k2^n is Eisenstein at the given odd prime. Hence the right side is irreducible in Q[t,t^{-1}]. One of the two factors must be c t^j; since the factors have integer coefficients and the right side has constant coefficient 1, c=±1. At t=1 that factor is ±1, contradicting G,H>1. Therefore every kernel vector annihilates n: the n-coordinate is uniquely determined by the finite linear system.

Choose independent rows spanning its row space and independent pivot columns including the n-column. Such a pivot bank exists since the row space contains the n-coordinate functional, equivalently the n-column is independent of the other columns. Let its size be h=a+b+1, where a<=r-1 x-columns and b<=s-1 y-columns. Set the free coordinates to zero (this retains n). Cramer's rule expands the numerator for n along the replaced n-column. Each cofactor is an (a+b)-square matrix whose columns fall into an x block and y block. In either block every row has at most one +1 and one -1; these are transposed submatrices of directed incidence matrices and totally unimodular. Laplace expansion by the a x-columns bounds the absolute determinant by binom(a+b,a). Thus

    |n| <= h D binom(a+b,a)

because the denominator is a nonzero integer. Both factors are nondecreasing in a,b, proving the result. There is no hypothesis on how the exponents in the factorizations vary with n.

## Ordinary binary weights

A different, stronger bound applies when signs are forbidden. For n>log2(k), let a=v2(G-1), b=v2(H-1). If a and b differ then min(a,b)=n; if both are at least n, the same size obstruction arises. Indeed G,H >= 2^n+1 would imply GH>k2^n+1. Consequently a=b<n and 2^{2a}<GH. Expanding GH-1 as the sum of w(G)w(H)-1 positive powers has minimum exponent a. Binary carrying reduces it to the binary expansion of k2^n; the chain needed to eliminate the lowest exponent a crosses all n-a levels, requiring at least n-a individual carries. Each carry reduces the number of terms by one. Therefore

    w(G)w(H) >= n-a+w(k)+1.

For all five candidates, k<2^17 and w(k)>=5. At n>=47,322,511, a< (n+17)/2, hence n-a>=ceil((n-16)/2), so at least one factor has at least 4,865 nonzero ordinary binary digits.

## Exact candidate bank

The prime factors of 21181,22699,24737,55459,67607 are respectively
59*359, 22699, 29*853, 31*1789, 67607, all squarefree. For r+s<=21, r,s>=2, the maximum theorem bounds are respectively 25,865,840; 25,865,840; 25,865,840; 27,713,400; 29,560,960, strictly below the current PrimeGrid unfinished-work frontier 47,322,511 (https://www.primegrid.com/server_status_subprojects.php , Jan 2 2027). So every remaining untested factorization must have total signed-digit complexity >=22. Even a two-term signed factor must be accompanied by a factor of minimum signed weight >=1839,1839,1839,1776,1720 respectively.

Exact replay (Python 3):
```python
from math import comb, isqrt
ks=[21181,22699,24737,55459,67607]
F=47322511
def bound(k,r,s):
    return (r+s-1)*((r*s+k+1).bit_length()-1)*comb(r+s-2,r-1)
def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
for k,fac,M,S in zip(ks,[[59,359],[22699],[29,853],[31,1789],[67607]],
                     [25865840]*3+[27713400,29560960],
                     [1839,1839,1839,1776,1720]):
    assert all(prime(p) and k%p==0 and k%(p*p)!=0 for p in fac)
    assert max(bound(k,r,s) for r in range(2,20)
               for s in range(r,22-r))==M<F
    assert bound(k,2,S-1)<F<=bound(k,2,S)
assert 4864**2 < (F-16+1)//2+6
```

Independent hosted integer replay verified all five bank maxima and 301 actual proper factor pairs in small squarefree k examples (k in {3,5,7,11,15,21,33,35,55,77,105}, n=1..17), including the unsigned carry bound whenever its valuation hypotheses apply. This is a proof in integers with a finite arithmetic replay, not a Lean kernel check.

## Next gate

Combine this no-sparse-factor theorem with a structural theorem that a proposed algebraic compositeness mechanism necessarily generates low signed-digit weight. The exponent cluster proof converts a putative long-lived sparse pattern into a genuine Laurent factorization and then rules it out via Eisenstein; unlike a fixed-family exclusion it allows the exponents and signs to change arbitrarily with n. It says nothing about unrestricted dense prime factors, which are a genuine remaining obstruction. The five actual prime witnesses remain open. No minimality claim is warranted.
