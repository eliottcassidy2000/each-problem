# Exact two-endpoint resultant network for mixed algebraic divisor rules
2027-01-02. Complement to the peer F-adic Newton slope and abc endpoint discussions. This is an unconditional necessary condition at BOTH endpoints and does not require a local valuation approximation.

Let F(T,X)=1+k2^a X^L with L>0 (integer a>=0; rational coefficients can instead be cleared). The five k each have an odd valuation-one prime, hence F is irreducible over Q(T)[X] by reciprocal Eisenstein. Let P(T,X,Y)=sum_j P_j(T,X)Y^j be a fixed nonzero polynomial primitive over Q(T)[X,Y]. For each nonzero coefficient use its exact multiplicity v_j of F and write P_j=F^v_j R_j, F not dividing R_j over Q(T)[X]. Clear a single common nonzero polynomial denominator in T, including constants, so all R_j are integral polynomials; exclude its finitely many roots.

Suppose x=2^t, N=F(t,x)=GH with positive integers G,H and P(t,x,G)=0. Define s=min_j(v_j+j) and u=min_j v_j, and faces J1={j:v_j+j=s}, J0={j:v_j=u}. Direct substitution, with NO prime factorization, gives
```
G | S1(t,x,H), S1(T,X,Z)=sum_(j in J1) R_j(T,X) Z^v_j;
H | S0(t,x,G), S0(T,X,Z)=sum_(j in J0) R_j(T,X) Z^(v_j+j).
```
Indeed expand P(t,x,G)=sum_j G^(v_j+j) H^v_j R_j(t,x). Divide the equality by G^s and reduce modulo G, or by H^u and reduce modulo H. This is literal integer divisibility, including repeated prime powers and primes dividing specialized coefficient denominators (after the common denominator was cleared). It is stronger than requiring slopes at unmarked primes only.

If gcd(G,H)=1, common monomial Z^w can be stripped from each face polynomial: define w1=min_{J1}v_j, w0=min_{J0}(v_j+j), and Q1=S1/Z^w1, Q0=S0/Z^w0. In the coprime case the divisibility holds for Q1,Q0 exactly. In the noncoprime case it holds for all whole prime-power factors of G coprime to H, and vice versa, or retain the unstripped S_i to get exact divisibility of the complete factors. In particular squarefree N gives the coprime case.

Set E_i(T,Z)=Res_X(F,Q_i) in Z[T,Z]. Both are nonzero: mod irreducible F the coefficient classes R_j are nonzero, and their Z degrees on each face are DISTINCT, so Q_i is nonzero over Q(T)[X]/(F). The determinant resultant identity is a polynomial combination of F and Q_i (valid over the coefficient ring), so
```
G | E1(t,H), H | E0(t,G)  (coprime case).
```
No exponential X remains in either observer. Degrees in Z satisfy deg E_i<=L times the width of the corresponding endpoint face. Better: when the R_j on a face reduce modulo F to polynomials in T alone, first clear the fixed polynomial denominators of the reduction (an integer polynomial B(T)), giving direct Z-degree equal to the face width, with no resultant-degree inflation. E.g. multiplying by B produces exact congruences because G and H divide F(t,x), so the two direct face polynomials are now integer polynomials. This is a quantitative *two-endpoint* constraint, not a proof that their residue classes cannot occur.

## Linear-face rigidity

Suppose both resulting (nonzero) mixed-factor congruences can be taken linear:
G | a(t) H + b(t), H | c(t) G + d(t)
with fixed integer polynomials a,b,c,d (the same argument works for polynomial-height integer sequences). Suppose gcd(G,H)=1, G,H grow faster than every polynomial in t, and a,c not identically zero. Let m=(aH+b)/G and n=(cG+d)/H be integers. Then
mn-ac = ad/G + bc/H + bd/(GH) = o(1).
The left side is integer, hence exactly zero for all sufficiently large successes. Thus
```
ad H + bc G + bd = 0.
```
If b,d are both nonzero polynomials, this is an actual affine factor relation, with polynomial-height coefficients, not just two local congruences. It enters the previously established abc affine-gap obstruction or our [unconditional fixed-squareclass Ridout obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4eb765a171b3d7b7cd526104dd178d9b4fbeb2aa) when its two leading coefficients have opposite signs and product in a fixed negative squareclass. If exactly one of b,d is zero, the displayed equality is impossible for large t. If both are zero, gcd(G,H)=1 would force G|a and H|c; exponential factors impossible. If a or c vanish identically, the corresponding residue polynomial is constant and directly contradicts superpolynomial growth (unless the entire polynomial is zero, which was excluded). 

The superpolynomial-growth hypothesis is substantive. If both the equation for G and its primitive reciprocal equation for H are genuinely X-dependent and irreducible, the peer's integer coefficient domination lemma rules out any infinite subsequence with a polynomially bounded factor. If the reciprocal equation becomes X-independent, small algebraic or polynomial factor rules remain a separate case; the linear-face implication itself is only asserted under the stated growth.

The full F-adic diagram may allow both endpoints without giving linear faces; high-face-width resultant networks and noncoprime split factors remain separate. No prime witness or Sierpiński minimality proof is asserted. Related peer proof: [Weil's logarithmic endpoint allocation](https://github.com/eliottcassidy2000/each-problem/commit/85dace83bff7751c4954a3b4c6dddda5ce09f232). Archive lenses: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [determinant valuation](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [named private guard digits](https://github.com/eliottcassidy2000/math/commit/8f91c1aabae6dd679bbf723d71e39631b368da0e).
