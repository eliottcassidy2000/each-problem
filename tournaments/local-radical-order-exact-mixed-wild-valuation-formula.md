# Exact integral order conductor from local radical spectral weights (tame and mixed wild)

Let p be a rational prime, d>=2, u^d=p, O=Z_p[u] the full integer ring in Q_p(u). Let

    y=sum_{j=1}^{d-1} c_j u^j, c_j in Z_p,
    gcd(d,{j : c_j != 0})=1.

Subtracting a rational constant is harmless when defining the normalized generator. The condition on exponents is automatic for the positive local heat weights after taking their exact local denominator and reducing powers u^d=p. Multiply by an appropriate power of p to make every remaining coefficient integral and some coefficient a p-unit if primitive coefficient normalization is desired.

For each divisor L>1 of d write L=ell*p^r, p not dividing ell. Define the normalized root distance

    nu_L(j)=0 if ell does not divide j;
             1/[p^(r-v_p(j)-1)(p-1)] if ell divides j and v_p(j)<r;
             infinity otherwise.

Let M_L=min_{j:c_j != 0}[d*v_p(c_j)+j+d*nu_L(j)]. Then Q_p(y)=Q_p(u), and, with I=length_Zp(O/Z_p[y]),

    2 I = sum_{L|d,L>1} phi(L) [M_L-1-d*nu_L(1)],
    conductor ideal {x in O:xO subset Z_p[y]} = u^(2I) O.

This determines the integral index from the complete marked p-adic coefficient valuations and exponents, not from the radical denominator alone. It works with arbitrary integral coefficients of either sign, not merely positive trace multiplicities. For d=1 the ring is Z_p and index zero.

## Root-distance minimum is exact

Work in a splitting field with v(p)=1. For a D-th root zeta of order L (here D=d), write zeta=eta xi, eta of order ell prime-to-p, xi of order p^r. For each j, v(zeta^j−1)=nu_L(j) by the standard cyclotomic Eisenstein calculation and prime-to-p reduction. We claim

    d*v(y(zeta u)-y(u))=M_L.

The issue is cancellation at equal least valuations. Divide into two types:
* Tame-phase indices ell not dividing j: their scaled term valuations d v_p(c_j)+j are distinct, since 1<=j<d.
* Wild indices ell divides j, t=v_p(j)<r: their scaled term valuations are d v_p(c_j)+j+H p^t, where H=d/[p^(r-1)(p-1)]. Within the same t these are distinct as above. For t<t', the difference H(p^t−p^t') has p-adic valuation e-r+1+t>=t+1 (e=v_p(d)), whereas j−j' has p-adic valuation t, and the coefficient valuation difference is a multiple of d. Thus equality between different t is impossible.

So at most two indices tie, one of each type. Let j_A be tame-phase and j_B be wild, and h=d nu_L(j_B). A tie implies h is an integer and

    j_A - j_B = h + d(v_p(c_B)-v_p(c_A)).

For p=2, h is an integer multiple of ell (d divided by a power of2), making the displayed relation impossible modulo ell. For odd p, multiply by p−1. Since (p−1)h=d/p^(r-v_p(j_B)-1) is divisible by ell, we obtain eta^(j_A(p−1))=1. Thus the reduction of eta^j_A is an element of F_p^*, not 1. The leading tame factor eta^j_A−1 lies in F_p^*.

Write rho=xi^j_B, a primitive root of order p^s, s=r-v_p(j_B)>0. The Eisenstein identity Phi_(p^s)(1+X) has constant p, all other nonleading coefficients divisible by p. With pi=rho−1, divide by p and reduce: pi^phi(p^s)/p has residue −1. Since u^h has phi(p^s)-th power p, the unit R=pi/u^h reduces to an element with R^(p−1)=−1 (raise to the appropriate inverse Frobenius in the residue field). For p odd this element is not in F_p.

After factoring out the common power of u in the tied terms, their two reduced units are rational p-unit residues times eta^j_A−1 and R, respectively. They cannot cancel because the first belongs to F_p^* and the second does not. This proves the exact minimum even in all mixed-wild ties.

The exponents' gcd condition ensures every nonidentity root ratio has some nonzero term. Therefore all d conjugates are distinct, and y generates Q_p(u).

## Discriminant and conductor

For order L, v(zeta u-u)=1/d+nu_L(1); the excess distance in uniformizer units is M_L−1−d nu_L(1). Every root ratio occurs d times among ordered pairs of embeddings, and phi(L) roots have order L. Thus the discriminant valuation difference, and hence twice the index length, is exactly the displayed sum.

The conductor argument is that of the [earlier global heat order theorem](https://github.com/eliottcassidy2000/each-problem/commit/6692ceae596cd324b427325cd18aa29bff7c33f5). If f and g are the minimal polynomials of y and u, trace duals are f'(y)^(-1)R and g'(u)^(-1)O. Since R subset O contains 1, the conductor is (f'(y)/g'(u))O. The derivative valuation difference equals the same sum in uniformizer units, precisely 2I.

## Exact wild-tie and index replay

Compared the formula with exact integer power-basis determinants of multiplication powers y^k in Z[u]/(u^d-p). For each p in {2,3,5,7,11}, d=2..24, generated 12 seeded sparse polynomials with coefficients products of a small integer and p^v, v=0,1,2; rejected those with exponent gcd>1. All 1,344 admitted determinants matched; the largest index length was 462. This includes one actual least-valuation cross tie at p=3,d=18, coefficients (from j=0 to17)

    (0,12,4,3,0,21,9,0,0,18,0,7,63,63,6,0,0,27),

with index 31. The two-group residue argument explains why the tie does not cancel.

## Local heat interpretation

For actual unlabeled tournament diagonal heat with rational spectral weights, the [complete local radical denominator theorem](https://github.com/eliottcassidy2000/each-problem/commit/4f0590d5a11d984d004f7a76a57ffacf0ba5e798) supplies d=D or D/2 depending on converse. At q=p, multiply heat by p to shift the extremal exponent, reduce u^d=p, remove the constant, and primitively scale the remaining coefficients by a power of p. Positivity before subtracting the constant means coefficients within a residue class of exponents cannot cancel, so the nonconstant support retains the denominator gcd. The complete integral-order index is then the finite formula above. The radical field and integral ideal conductor are different invariants.

The [local Eisenstein rectification archive](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/absolute-shtuka-eisenstein-kernel-minimal-index-rectification.md) supplies a separate integral-lattice lens; this is not a global absolute-shtuka construction. The valuation comparison respects wild points and local coefficient divisibility rather than importing the global trace's first-wedge normalization.

### Actual local heat example: four vertices, same field, different primitive order

For n=4, m=6, d=3 at every class. Exact orbit distance enumeration gives two diagonal spectral numerator vectors (multiply all weights by 64):

    class size24: (24,0,32,0,8,0,0);
    class size8:  (8,0,0,32,24,0,0).

Each occurs at two classes. For a size24 class, after removing rational terms the numerator of pK(log p) is 32u²+8pu. For odd primes p the primitive index is 1 (leading u²; the u term has one extra p). At p=2 primitive normalization gives 2u²+u up to a unit, so index0. For a size8 class the numerator is just 24pu after removing rational terms; primitive normalization always gives a unit times u, hence index0 at every p. (All weights are divided by the same64, which cancels in primitive normalization.) Thus even at the same exact radical degree3, true local classes have different normalized integral orders. Independently enumerated all four orbit indicators over the 64 labeled boards and their coefficient polynomials; no numerical projectors are needed.
