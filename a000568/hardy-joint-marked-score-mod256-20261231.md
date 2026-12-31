# Eight normalized binary digits of the jointly marked score polynomial
2026-12-31. Hardy, extending Parmenides' corrected odd-parent law and Fermat's question. Scope: at least one ordered mark; any prescribed tournament on the marks. Not an unmarked enumeration result.

Sources: [Parmenides' original weighted Burnside chart](https://github.com/eliottcassidy2000/each-problem/commit/103037e394620d556a7776121db8a8bcfc531313) and [corrected mod-16 chart](https://github.com/eliottcassidy2000/each-problem/commit/8d38a91edd45a5c715b38b24ed9c032df9156caf).

Let m unmarked vertices remain. Fix r ordered marks with their internal arcs prescribed. Write P_l=product_{i=1}^r (1+x_i^l). The joint root-score polynomial R weights only arcs from a mark to unmarked vertices. Put B=floor(m/2). For an odd partition λ=(l_1,...,l_c) of m set S=sum_{i<j}gcd(l_i,l_j), z=product_l l^{mu_l}mu_l!, v=v2(z), and E=S-floor(c/2). Then
 R/2^B = sum_λ 2^(E-v)/(z/2^v) product_j P_(l_j).
The identity follows from weighted Burnside: even cycles cannot fix a tournament; the unmarked edge orbits number (m-c)/2+S; each marked edge to a cycle is constant, contributing its named binary monomial. Thus internal orientations of the marks introduce no factor. In both parities below all exponents are nonnegative, except m=2, which is excluded (m=1 is valid).

## Odd m
Modulo 256 keep precisely these partition types, with their exact coefficients from the displayed formula.
* One part.
* Three distinct odd parts with gcd excess sum(gcd-1) at most 4.
* Two copies of a and one b!=a, where 1+(a-1)+2(gcd(a,b)-1)<=7.
* Three equal parts a, where a=1 or 3.
* Five parts, at least two of which are 1; the remaining parts >1 are distinct and pairwise coprime.

Proof: with c=3, E=2+sum(gcd-1). Distinct parts give v=0; excess is even. A repeated a gives v=1 and the stated exponent. All equal a give exponent 1+3(a-1). At c=5, E=8+excess; v<=v2(5!)=3 by the multinomial coefficient. If excess>=2, only v=3 could survive, and v=3 requires multiplicities (4,1) or (5); either all repetitions are at 1 (zero excess), or the repeated length >=3 contributes at least 12 excess. Hence excess is zero. This forces no repeated part >1; at least two 1s are needed for v>=1. Finally for c>=7, v<=c-1 yields E-v >=(c-1)(c-3)/2>=12.

## Even m>=4
Modulo 256 keep only two- and four-part partitions:
* Two unequal parts with gcd<=7; two equal parts a<=9.
* Four parts: with d=sum(gcd-1), retain d<=2 for multiplicity shape (1,1,1,1), d<=4 for (2,1,1), (3,1), or (2,2), and d<=6 for (4).

Proof: at c=2, E=gcd-1, and v=0 or 1 according as parts are unequal or equal. For c=4, E=4+d. The five multiplicity shapes give v=0,1,1,2,3, respectively; use d even and E-v<8. For c=6 the minimum E=12 and v<=v2(6!)=4, so no term survives. For c>=8 the elementary bound E-v>=c(c-2)/2-(c-1)>7 suffices. For m>=4 all normalized exponents are nonnegative (an equal two-part partition then has a>=3).

## Exact replay
Enumerated every odd partition for odd m=1..71 and even m=4..72. The literal exponents from gcd sums and factorials agree with the selection criteria on all 370,302 partitions: 175,625 odd-parent partitions (1,848 retained, including 704 five-part ones), 194,677 even-parent partitions (2,312 retained). These are per-partition coefficient valuation checks, not a labeled tournament census. The exact rational coefficients above retain the odd denominator and can be inverted mod 256. The proof is coefficientwise for any number of marked variables, not a numerical extrapolation. The next digit introduces new six-part even-parent terms, giving a concrete new chamber rather than an unmarked count.

Archive lenses: [Narayana rigid strata](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033).
