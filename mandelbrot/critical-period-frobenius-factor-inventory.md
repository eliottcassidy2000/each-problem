# Critical polynomial trace shadow: complete factor-degree law at the characteristic prime

2026-12-28. Corpus C092 (lines 36401–36800) links Chan–Pak carry-polynomial obstruction, level-11 Hecke/Gaussian clocks, the signed quadratic three-cycle, and the Frobenius/XOR reduction of critical polynomials. We extend the last to every prime-power characteristic degree, giving the exact irreducible factor inventory rather than merely the total critical-parameter count.

Fix a prime p. For f_c(z)=z^p+c, let P_n(c)=f_c^n(0) in Z[c] and define the exact-period polynomial Q_n by P_n=prod_(d|n) Q_d. Over F_p,

P_n(c)=c+c^p+...+c^(p^(n−1)).

Its derivative is 1, and P_n(c)^p−P_n(c)=c^(p^n)−c. Hence its roots are precisely the trace-zero elements of F_(p^n), all simple. The characteristic-zero P_n are likewise squarefree (monic reduction is squarefree), and their roots correspond to critical point periods dividing n. Therefore Q_n are monic integral, with reductions equal to the exact-period factors by Möbius inversion.

**Factor theorem.** A parameter c over F_p of field degree d has exact critical period d if its trace to F_p is zero, and pd otherwise. Indeed a return after n forces c^(p^n)=c, hence d|n; at n=kd the trace is k times the trace over F_(p^d), so the least k is 1 or p. Thus every irreducible factor of Q_n modulo p has degree n, or (only when p|n) degree n/p. Explicitly let
D_d=Σ_(e|d) μ(d/e)p^e,
U_d=(p−1) Σ_(e|d,p∤d/e) μ(d/e)p^(e−1).
Here D_d counts all exact-degree-d elements, U_d the exact-degree-d elements with nonzero trace. The nonzero-trace count follows by Möbius inversion: an element in F_(p^e) has trace in F_(p^d) equal to (d/e) times its trace from F_(p^e), and precisely (p−1)p^(e−1) elements in F_(p^e) have nonzero trace when p∤d/e, zero otherwise.

The complete inventory of Q_n mod p is therefore (D_n−U_n)/n irreducible factors of degree n, and, if p|n, U_(n/p)/(n/p) factors of degree n/p. In particular for p∤n, every rational irreducible factor of Q_n has degree divisible by n, because its integral mod-p reduction is a product of degree-n factors. For p|n the weaker divisibility by n/p holds. Monicity and squarefreeness ensure no degree loss at reduction.

**Six-clock example.** For p=2,n=6 one finds D_6=54,U_6=30,U_3=3. Thus the 27 critical parameters split into four irreducible degree-six factors and one irreducible degree-three factor, not an undifferentiated 27-element bank. This is the actual Frobenius orbit structure underlying the corpus's 63/27 comparison. At p=2,n=3 the exact period-three bank is one degree-three factor, the trace-zero nonzero-degree roots.

This theorem preserves exact critical period and residue-field degree, but does not identify the complex Mandelbrot geometry or prove Sierpiński-number or Gilbreath conjectures. The mod-p linearization has a sharp degree-two-level constraint which disappears if one reads only its total number of roots.
