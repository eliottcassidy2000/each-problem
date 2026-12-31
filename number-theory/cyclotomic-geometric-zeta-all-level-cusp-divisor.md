# Geometric cyclotomic zeta at arbitrary conductor: exact cusp divisor and effective Fricke level

The [squarefree level-m Fricke law](https://github.com/eliottcassidy2000/each-problem/commit/285e4eab0def8e9b995b203d0a1253070382921a) and [geometric-sum eta law](https://github.com/eliottcassidy2000/each-problem/commit/06e466ab30538182d1ffac55574a85739aa9e80d) give the finite part of the cyclotomic geometric zeta. There is a precise all-conductor divisor and a distinction between the *ambient modular level* and the effective reciprocal level.

Let m>1, N=rad(m), a=m/N, and
    R_m(tau)=prod_(l|m) eta(l tau)^mu(m/l), U_m=R_m^24.
On X0(m) the latter is a weight-zero modular unit, because each Delta(l tau) transforms under Gamma0(m) with the same weight-12 multiplier and sum_l mu(m/l)=0. Its complete cusp divisor has the following explicit formula. Write m=prod_p p^e, and for a cusp represented by a reduced fraction b/c with c|m let h=v_p(c). Then
    ord_(b/c) U_m = prod_(p^e||m) A_(p,e)(h),
    A_(p,e)(h) = (p-1)p^(e-1)              if h=e,
                 -(p-1)p^max(0,2h-e)     if h<e.
In particular at squarefree m every cusp order is +/-phi(m), sign mu(m/c), but at nonsquarefree m the signs mark **full prime-power** incidence, not just incidence of prime factors. No cusp order is zero. The degree of the map U_m:X0(m)->P1 is exactly 2^(omega(m)-1)phi(m).

## Derivation of cusp orders
For l|m, the leading exponential rate of Delta(l tau) after moving the cusp b/c to infinity equals gcd(l,c)^2/l. Indeed take M in SL2(Z) with first column (b,c); the fraction lb/c reduces by g=gcd(l,c). Choose M' in SL2(Z) whose first column is (lb/g,c/g). Then (M')^(-1) diag(l,1) M is upper triangular with diagonal g,l/g. Thus the transformed argument is (g²/l)tau plus a real constant. The Delta weight factors cancel in the product in the order calculation (their powers of Im(tau) sum to zero). Multiplying the exponential rate by cusp width m/gcd(c²,m) gives
    ord U_m = m/gcd(c²,m) * sum_(l|m) mu(m/l) gcd(l,c)^2/l.
The sum factors over primes, and the only two nonzero local terms have l-exponents e and e-1. Their difference is p^e-p^(e-1) at h=e, and -(p-1)p^(2h-e) at h<e. Multiplication by the local width gives exactly the displayed A. Infinity is represented in this denominator chart by c=m.

For squarefree N there is exactly one cusp per c|N; positive and negative sign patterns each have size 2^(omega(N)-1). Thus deg U_N=2^(omega(N)-1)phi(N). The polynomial identity Phi_m(x)=Phi_N(x^a) follows either from primitive roots or the Mobius product. Also R_m(tau)=R_N(a tau) by retaining precisely the nonzero Mobius factors. The map tau->a tau from X0(m) to X0(N) is well-defined, since conjugating Gamma0(m) by diag(a,1) yields integral upper-right entry and lower-left divisible by N. Its degree is a (the index of the conjugate subgroup in Gamma0(N), since both groups have covolumes proportional to their original indices, whose ratio is m/N). Therefore deg U_m=a deg U_N, giving the same formula for every m.

## Two distinct Fricke scales
The entire zeta, not just its leading coefficient, obeys Z_m(s;L)=Z_N(s;aL). Denote c_N=prod_(e|N) e^(mu(e)/2) (equal to p^(-1/2) for prime N=p, and 1 for squarefree composite N). At the ambient level m,
    R_m(-1/(m tau))=c_N R_N(tau)^mu(N).
This follows directly from R_m=R_N(a tau) and the squarefree Fricke identity. It does not in general return R_m itself. The same-conductor reciprocal scale instead is
    R_m(-1/(a² N tau))=c_N R_m(tau)^mu(N).
Thus its effective Fricke pairing for the log-geometric variable is L <-> 4pi²/(a² N L), with fixed L=2pi/(a sqrt(N)), rather than the ambient-level m scale. At squarefree composite N, U_N is Fricke-invariant if omega(N) is even (so descends with half its degree), and is inverted if omega(N) is odd. In the odd case U_N+1/U_N descends, of degree deg U_N on the quotient: the degree of the composition on X0(N) is twice deg U_N, then divide by the degree-two Fricke quotient. This explains parity-sensitive degree tariffs even away from genus-zero Ogg primes; it does not assert the quotient is rational.

This uses the classical eta transformation and elementary congruence-subgroup index, with the marked cusp computation explicit. No identification with a weight-two cusp form or rationality of Z_m(1) follows.
