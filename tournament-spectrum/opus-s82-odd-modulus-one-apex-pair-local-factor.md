# Opus S82: full odd-modulus mixing and exact local pair-factor law

Source [THM-4885](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4885-one-apex-join-representation-mass-pi2-over-12.md). The one-apex triple is (g(v),e(v),1+v), with e(v)=1 on even parameters (including 0), and g(0)=1, g(2v)=g(v)+v+(v mod 2), g(2v+1)=g(v).

**Theorem.** For every fixed odd M, uniformly sampled n-bit parameters converge exponentially in total variation to independent uniform v mod M, g(v) mod M, and final bit. This joint law remains uniform in the first two registers if prescribed fixed initial and terminal digit blocks are conditioned on, with the final bit then fixed. In particular for two independent parameters u,v in complete dyadic blocks whose depths both diverge, the actual join count J=(1+u)(1+v)+g(u)g(v)-e(u)e(v) has limiting probability at residue j mod any odd prime p equal to
```
1/p + (p*(3*[j=0]+[j=-1])/4 - 1)/p^3.
```
Conditioned on both parity bits, replace the mixture by the ordinary dot-product law with shift e(u)e(v). Thus even in the limit there is a true prime-specific local bias, not a perfectly uniform count register. These are parameter-block probabilities, not yet the hyperbolic height-fence multiplicity asymptotics.

Proof: append a bit c, sending (v,g,b) to (2v+c,g+(1-c)(v+b),c). Every target has two predecessors modulo M because 2 is invertible, one per previous bit. Consequently uniform measure is stationary. We prove irreducibility on every odd modulus, as follows. On the b=0 section put t=g-v. The legal blocks 0 and 10 are the permutations
```
A(v,t)=(2v,t),   B(v,t)=(4v+2,t-v).
```
Their inverses can be implemented as positive powers on the finite section. The derived permutation C=B A^(-2) is (v+2,t-v/4). Its square is (v+4,t-v/2-1/2), while A C A^(-1)=(v+4,t-v/8). Thus D=C^(-2) A C A^(-1) is (v,t+3v/8+1/2). At v=0 the vertical increment 1/2 is a unit, so all t are accessible there. C translates v by the unit 2 and its second coordinate is a translation depending only on v. Every (v,t,0) is therefore reachable from every other such state. From a b=1 state appending 0 reaches this section; appending 1 from the section reaches every b=1 state. Irreducible. The loop at (0,g,0) from digit 0 proves aperiodicity. More explicitly, with N=2M² every ordered pair is connected by a walk of exactly L=2(N-1) via one chosen self-loop vertex, padding as needed. Hence each entry of P^L≥2^-L, and each L-step block contracts total variation by at least factor 1-N2^-L. This poor but explicit bound proves exponential mixing without a spectral conjecture. Prescribing a fixed prefix simply sets the start state; a fixed suffix acts by bijections on (v,g) for each starting parity, leaving uniform (v,g) exactly uniform.

For the prime local factor, the joint laws for u and v become independent uniform two-vectors (1+u,g(u)), (1+v,g(v)), independent of e(u),e(v). Their dot product has chance 1/p+(p-1)/p³ of zero, and 1/p-1/p³ of every other residue: the zero first vector occurs with chance p^-2 and every nonzero first vector has equal-size fibers. The subtraction of e(u)e(v) shifts by -1 with probability 1/4. This gives the stated formula. For composite M, CRT gives product of prime-power dot-product distributions *conditional* on these parity bits; averaging the common shift, rather than multiplying unconditioned factors, is necessary.

Replay: for M=3,5,7,9,11,13,15,21,25 the two-arrow graph has exactly 2M² states, indegree two everywhere, and BFS from (0,1,0) reaches all states. The graph theorem above proves arbitrary odd M, not just tested moduli. The construction parallels S185 phase lifts, S188 ternary reset compiler, and S203 eight-direction continuation lattice: the two-state seam is essential for exact arithmetic mixing.

No new pointwise coverage beyond the credited finite 2^35 result, no inference from representation mass to coverage, no proof of Chan–Pak.
