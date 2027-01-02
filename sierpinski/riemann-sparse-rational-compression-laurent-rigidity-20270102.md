# Sparse rational-expression rigidity, including dense factors

2027-01-02. Extension of the signed-digit factorization barrier (dbdbb3fcb1a289588a56f4b9ca941ea55e66188c). The same obstruction can act on a compressed rational expression of a dense factor, e.g. a quotient with a geometric-series denominator. No primality or minimality conclusion.

## Theorem

Let k>1 be odd and have an odd prime divisor of valuation one. Suppose

    GH=1+k2^n,   G=A/B>1,   H=C/D>1,

with G,H,A,B,C,D positive integers. Suppose H does not divide B and G does not divide D (in particular B<H and D<G suffice). Let a,b,c,d be the minimum signed-binary weights of A,B,C,D. Put

    L=ac+(k+1)bd,  E=floor(log2 L),  R=a+b+c+d-3.

Then

    n <= R E binom(R-1,a+b-2).

The denominators can grow, can have changing exponents, and need not be small as integers relative to their own factors. The restrictions prevent the denominator from containing the entirety of the opposing factor. In particular this covers quotients with sparse geometric denominators even if the integer quotients have dense ordinary and signed expansions.

## Proof

Since G,H are odd, divide A,B by their shared exact power of 2 and do likewise for C,D; all four are now odd. This does not change their minimum signed weights: distinct exponents in a minimal representation have minimum exponent exactly the 2-adic valuation. In each odd representation the exponent zero is present exactly once, by the parity argument.

Expand

    AC-BD-k2^n BD=0

into ac+2bd terms. Their sum of absolute coefficients is L. Sort exponents and split at gaps exceeding E. Every resulting cluster sums to zero: the prefix at a split is divisible by 2^(next exponent) but has absolute value strictly less than that. Impose the actual adjacent exponent differences inside each cluster; their magnitudes are at most E. Each exponent is x_i+z_j for AC, y_i+w_j for BD, and n+y_i+w_j for the shifted BD bank. Variables are all nonzero-position exponents and n.

If a rational kernel vector has nonzero n component, scale and orient it to an integer vector with n component m>0. As all exponents in a cluster now carry equal Laurent t-degrees, the lifted cluster identities give

    A(t) C(t) = (1+k2^n t^m) B(t) D(t),

in Z[t,t^-1], and the four evaluations at t=1 are the named integers. The binomial on the right is primitive and irreducible over Q[t,t^-1] by reciprocal Eisenstein. Therefore it divides A(t) or C(t) there. By Gauss's lemma (multiply by a power of t if necessary) the divisibility holds over Z[t,t^-1]. At t=1, N=GH divides A=GB or C=HD, forcing H|B or G|D, contrary to the stated denominator hypotheses.

Hence the n-coordinate is fixed by the linear system. Choose an independent row bank and pivot columns including n, with a'<=a+b-2 columns belonging to A,B and c'<=c+d-2 columns belonging to C,D. The nonsingular pivot dimension is h=a'+c'+1; set free coordinates to zero without changing n. In the determinant for n, expand along the right-hand-side column and then along the a' first-ratio columns. Each block has rows with at most one +1 and one -1; it is a submatrix of a transposed directed incidence matrix and totally unimodular. Thus each cofactor is at most binom(a'+c',a') in absolute value. The determinant denominator is a nonzero integer, so n<=h E binom(a'+c',a')<=R E binom(R-1,a+b-2), as required.

## Five-candidate certificate

All five candidates are squarefree (factorizations in previous note). For each, maximize the displayed bound over positive a,b,c,d with total <=23. The maxima, in the order 21181,22699,24737,55459,67607, are 38,798,760; 38,798,760; 38,798,760; 40,646,320; 40,646,320, all below the current 47,322,511 search frontier. Thus no future proper factorization at that frontier can have total signed rational-expression complexity <=23 without one denominator hiding the whole opposite factor.

Python integer replay:
```python
from math import comb
ks=[21181,22699,24737,55459,67607]
F=47322511
def bound(k,a,b,c,d):
    R=a+b+c+d-3
    E=(a*c+(k+1)*b*d).bit_length()-1
    return R*E*comb(R-1,a+b-2)
for k,M in zip(ks,[38798760]*3+[40646320]*2):
    assert max(bound(k,a,b,c,T-a-b-c)
        for T in range(4,24)
        for a in range(1,T-2)
        for b in range(1,T-a-1)
        for c in range(1,T-a-b))==M<F
```

## Structural interpretation

This is an intensional syntax-to-arithmetic transport: four marked sparse words and a finite gap chart force a polynomial identity in an otherwise fictitious variable. The actual arithmetic values are the specialization at one, not a formal ansatz assumed from the outset. It extends the two-word theorem to dense quotients that have sparse compression; denominator overlap is precisely the obstruction to detecting the true factorization. It gives a new route for testing rational exchange-form and geometric-series mechanisms without a prescribed family. It does not show that arbitrary proper factor pairs have such representations, so does not by itself produce a prime. A Lean kernel replay is not claimed.
