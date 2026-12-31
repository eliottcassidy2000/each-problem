# S142: a monodromy-sensitive constant-term cutoff, with exact reciprocal width three

Actual archive [mac-mini S142 / THM-1630](https://github.com/eliottcassidy2000/math/blob/e809da198031c7e177c96ef941c97460e29937fe/01-canon/theorems/THM-1630-tnc-is-duistermaat-van-der-kallen-theorem-2.md). It correctly redirects from the classical [Duistermaat–van der Kallen classification](https://webspace.science.uu.nl/~kalle101/powers.pdf) toward the sharper effective conjecture of [Erman–Smith–Várilly-Alvarado, following Sturmfels](https://arxiv.org/abs/0908.2609): a Laurent polynomial with nonzero endpoints -M,N has a nonzero constant-term power by M+N. The general linear bound is not proved here.

[Weil transfer 171](https://github.com/eliottcassidy2000/each-problem/commit/ac4f90b7ac81aed0d8230a1a8332c2e66a7141cb) already gives the binomial cutoff binom(M+N,M). We refine it using the actual Galois orbit of the marked small subset instead of every subset.

## 1. Exact orbit bound

Let f(z)=z^{-M}R(z), M,N>=1, deg R=M+N=d, R(0)R_d !=0. Let t=1/f(z) and roots z_i of z^M-tR(z)=0 over C(t). At t=0, M roots have normalized t-valuations 1/M, and N have valuations -1/N, by the two scalings. Let S be the unique all-small M-subset. Its product U(t) has valuation 1 and leading coefficient c=(-1)^(M-1)R(0). As in Weil's residue formula, with h_j=CT f^j,
    U(t)=ct exp(sum_{j>=1} h_j t^j/j).

The field extension C(z)/C(f(z)) has degree d, the degree of the rational map. Thus the splitting group G is transitive on roots. Let O=G.S be the subset orbit and B=|O|. The products over O are **distinct**: if two subset products agreed, conjugate one subset to S; the other remains different, has valuation strictly less than 1, and cannot give the same product. Hence B is also the algebraic degree of U.

Since every root appears in the same number of members of O (transitivity), the product of all the subset products has t-valuation zero (the product of all d roots is constant). The monic orbit polynomial in X
    P(t,X)=prod_{I in O}(X-prod_{i in I}z_i)
has coefficients in C[t^-1]: each root is integral over this ring by the monic root equation after division by -tR_d, and invariant coefficients are rational in t and hence in the integrally closed ring C[t^-1].

Now P(t,ct) has highest Laurent exponent B, coefficient c^B (all roots stay bounded at t=infinity). In particular U is not identically ct. If h_j first fails to vanish at j=k, the S term ct-U has valuation k+1. Every other factor ct-U_I has valuation v(U_I)<1. Those other valuations sum to -1, since the total product valuation is zero. Thus ord_0 P(t,ct)=k. Comparing with its highest exponent B gives
    first nonzero power k <= |G.S| <= binom(d,M).

This also proves a finite effective bound directly, without invoking the qualitative theorem. The improvement for non-full monodromy is an exact orbit tariff, not a claim that G is cheaply computable.

## 2. Composition and reciprocal charts

If f=H(g(z)) for a polynomial H of degree r and a two-sided Laurent g of endpoints -a,b, then M=ra,N=rb. The inverse roots of f break into r blocks, one for each root of H(y)=1/t; each y escapes to infinity as t->0, and within every block exactly a roots escape to 0. The marked small set has a entries in each block. G preserves the block system, so
    k <= binom(a+b,a)^r
rather than binom(r(a+b),ra). In particular if f(z)=f(c/z) for c!=0, scale z to reduce to c=1. Such a Laurent polynomial is a polynomial of degree M in z+z^-1 (the symmetric Laurent basis obeys the usual second-order recurrence). Therefore k<=2^M, replacing binom(2M,M). If f(z)=g(z^s), constant terms of all powers are literally those of g, so first witness is unchanged by dilation; no use of the inflated endpoint span is necessary.

## 3. Exact first-witness maximum for reciprocal width three

After scaling, every reciprocal width-three polynomial has the form
    f=D+A(z+z^-1)+B(z^2+z^-2)+(z^3+z^-3).
If D!=0 the first witness is 1. For D=0 direct enumeration of the six exponent labels gives
    h2=2(A^2+B^2+1),
    h3=6AB(A+2),
    h4=6+24B^2+24A^2+24AB^2+8A^3+6B^4+24A^2B^2+6A^4.
These are exact expansion counts (216 and 1296 ordered step words at orders 3 and 4). If h2=h3=0, the three possibilities cover all complex coefficients:
- A=0, B^2=-1: h4=-12;
- B=0, A^2=-1: h4=-12-8A, nonzero;
- A=-2, B^2=-5: h4=-76.
Thus h1..h4 cannot all vanish, and A=0,B=i,D=0 attains delay 4. The exact sharp maximal first index in the width-three reciprocal family is **4**, stronger than the unrestricted six-step target in this subfamily. Similarly width two has sharp maximum 3 (h2=2(A^2+1), h3=6A^2 with zero constant term), and width one has 2. Whether the width-r reciprocal maximum is r+1 in general is a separate question; these three cases do not prove it.

## Crosswalk

[Marked Gram determinants](https://github.com/eliottcassidy2000/abstract-structures/commit/92a6a093bcc36ba5335fa2249dfd36941395f580) retain individual subset valuations; [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) and [fixed-pair orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) distinguish marked orbit size from an unconstrained combinatorial count. No general resolution of the Sturmfels unit-ideal conjecture or the full Gaussian moment conjecture.
