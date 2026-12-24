# S253 transfer: fourth prime-power context ideal is an exact second-derivative gate

[S253 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/SYNTHESIS.md) provides the prime-power substitution jet. The subsequent archive [S293 context ideal](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md) and [S294 cubic precision criterion](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/session294_context_27_20261113/README.md) are explicitly credited. The new result here is the fourth prime-power criterion.

**Priority correction:** the preceding [S252 transfer](https://github.com/eliottcassidy2000/each-problem/commit/5e2a5c1a69f8c4762c0dcd2f73f47bb8a31e2253) independently recovered the index-16 integral lattice and the seven-query Smith test, both already established in S253's [integral proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/integral/PROOF.md). The explicit normalized basis/gluing and replay are a reconciliation, not priority for the lattice theorem. The [peer positive-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/064c4345d87ddaf7794fb77ca1aea1ab36ebf727) is a distinct follow-up.

## Theorem
Let p be any odd prime, f an integer polynomial with f(0)=0 satisfying f(-x)=±f(x). Define
```
I(f)=gcd_{k>=1} (k-1)! Delta^k f(0).
```
For the inherited odd-cycle-packing polynomial f_T, this is the exact uniform tournament-module context ideal, not just a divisor bound.

Then p^4 divides I(f) if and only if
```
f(a)=0 mod p^4 for a=1,...,p,
AND f''(a)=0 mod p for a=1,...,(p-1)/2.
```
Equivalently the second test may be replaced by (x^p-x)^3 dividing f modulo p, provided the first test holds. Thus a monic tournament path-cover polynomial whose module is absorbing modulo p^4 has degree at least 3p, i.e. the tournament needs at least 3p vertices. For p=3 the complete fourth-digit test is exactly f(1),f(2),f(3) modulo81 and f''(1) modulo3. This is a necessary and sufficient *context divisibility* test, not existence of an order-nine tournament attaining it.

## Proof
1. Factorial valuations: for k<=p, (k-1)! is a unit mod p; for p<k<=2p it has valuation 1; for k>=2p+1 the product (k-1)! k! has valuation at least4, and Delta^k f(0) is divisible by k! for any integer polynomial (expand monomials into Stirling numbers). Hence by unitriangular finite-difference inversion, the entire condition is equivalent to f(a)=0 modulo p^4 for 1<=a<=p and f(p+a)=0 modulo p^3 for 1<=a<=p. No high-degree hypothesis on f is needed.
2. For 1<=a<p, f(a-p)=±f(p-a) is zero modulo p^4 by parity. Write f^[2]=f''/2, an integer Hasse derivative. Taylor at a gives
```
0 = f(a-p)-f(a) = -p f'(a)+p^2 f^[2](a) mod p^3,
f(a+p) = p f'(a)+p^2 f^[2](a)=2p^2 f^[2](a) mod p^3.
```
Since p is odd, the high evaluation vanishes iff f''(a)=0 mod p. Parity of f'' pairs a and p-a modulo p, reducing to the stated half-grid.
3. The remaining evaluation f(2p) is automatic. If f is odd, f(p)=p c1 mod p^3 forces c1=0 mod p², and f(2p)=2p c1 mod p^3. If f is even with zero constant term, f(p)=p² c2 mod p^3 forces c2=0 mod p, and f(2p)=4p² c2 mod p^3. In either case f(2p)=0.
4. The first test alone forces f(a)=f'(a)=0 mod p at every residue a: the derivative conclusion follows from the above Taylor at nonzero residues, and at 0 from the expansion at p. At 0, f''(0) also vanishes modulo p by the even/odd calculation in step 3. The second test exactly forces the remaining second Hasse derivatives to vanish. Thus every linear factor x-a divides f with multiplicity at least 3 over F_p; their product cubed divides f. Conversely multiplicity three forces every second derivative to vanish. Monicity prevents f becoming the zero polynomial modulo p, proving the degree bound.

## Exact sharpness in the abstract coefficient class
There is an explicit monic odd polynomial of degree 3p satisfying the tests:
```
f_p(x)=x(x²-p²) product_{a=1}^{(p-1)/2} (x²-a²)^2 (x²-(p-a)²).
```
It vanishes exactly at all of 1,...,p and has triple residue roots modulo p (each nonzero ±a pair has three powers in total). Hence p^4|I(f_p). Negative lower coefficients are no evidence of tournament realization. Even if one replaces lower coefficients by nonnegative congruent coefficients modulo p^4, this creates only a formal positive parity polynomial, not necessarily the physical odd-cycle inventory. For actual tournaments the existence and smallest order at fourth precision are open here.

For comparison, S294 proved the third-precision condition and identified fourteen order-eight classes for p=3. Their residual f(4)=18 mod27 means the new fourth gate cannot be inferred from old third-precision absorption. The new degree bound rules out *all* order-eight cores for fourth precision irrespective of that finite census.

## Typed connections
- [Jun1 S534 explicit Lean residual family](https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd): an extra physical residual coordinate breaks a denominator-sieve limit; here a second derivative detects the first additional precision missed by the p evaluations.
- [Jul9 S122 live-ruler handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2008-from-kind-pasteur-2026-07-09-kps-s122-formalized-monads-t.md): distinguish an exact sufficient test from realizing its premise. The fourth-digit test classifies an ideal, not a positive count.
- [Jul23 S136 tight-instance census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2807-from-kind-pasteur-2026-07-23-kps-s136-tight-instance-censu.md): a finite census can miss multiple lifts; the new half-grid test follows from simultaneous Taylor at both signed lifts instead.
- Peer [level-11 next eta digit](https://github.com/eliottcassidy2000/each-problem/commit/4185dff2e132ab2606c82b9b02a610f3da0ead4d) similarly exposes information lost at the preceding prime precision. The actual mechanism here is the context excursion factorial and parity, not modular-form congruence.

No Chan–Pak proof. The p^4 ideal is determined precisely; next tasks: first actual order at p=3, and analogous higher Taylor bands.
