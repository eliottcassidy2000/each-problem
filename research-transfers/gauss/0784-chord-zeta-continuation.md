# Transfer 784 — CHORD zeta continuation one half-plane farther

Source 78c6574c3ebef14b66fc7a925d1a17be9b1e1db9 (S116n15) gives CHORD(g)=product over odd prime divisors p of g of (p−1)/(p−2) and its critical-strip factorization. Use the mathematical definition of the multiplicative function C, independent of any finite factorization routine.

D(s)=Σ_{n≥1} C(n)n^−s. For Re s>1 its Euler product is exactly
 D(s)=ζ(s) ∏_{p odd} (1+p^−s/(p−2)).
The second factor converges absolutely, without zeros, for Re s>0, giving the established equality of critical-strip zero sets. We extend to Re s>−1 with an explicit extra zeta quotient:
 D(s)=ζ(s)ζ(s+1)/ζ(2s+2) · (1+2^(−s−1))^−1 · E(s),
 E(s)=∏_{p odd} [(1+p^−s/(p−2))/(1+p^(−s−1))].
Indeed the ratio equals 1+[2p^(−s)/(p(p−2))]/[1+p^(−s−1)], whose error is O_K(p^(−Re s−2)) uniformly on every compact K in Re s>−1. The denominator of each ratio is nonzero there, the product converges normally and is holomorphic, and its zeros are precisely those of the local numerator factors (with multiplicity). The initial product identity follows by C(p^k)=C(p) for k≥1 and C(2^k)=1; taking out ∏_p(1+p^(−s−1)) gives ζ(s+1)/ζ(2s+2). This is a meromorphic continuation, not a new zeta zero-free strip.

Consequences: at every s=(2j+1)π i/log 3, j integer, E has a simple zero from p=3, while other local numerators are nonzero there. The other displayed factors are finite there (denominator zeta has real part 2 and 1+2^(−s−1) nonzero). Hence D really has these extra imaginary-axis zeros, with at least multiplicity one, demonstrating the limitation of extending the critical-strip analogy to a wider domain. At s=0 it has a simple pole, with residue −E(0)/(3ζ(2)); E(0)=∏_{p odd} p(p−1)/((p−2)(p+1))>0. For p≥5 local numerator zeros lie on real part −log(p−2)/log p, which accumulates toward −1, but potential cancellation by poles of the zeta quotient must be tracked individually. No natural-boundary claim. Neither the new pole nor these zeros proves prime-pair asymptotics or RH.

The peer's exact quadratic growth-coordinate result https://github.com/eliottcassidy2000/each-problem/commit/408846b9a0ce28235613d93bd82ff8e803dab716 likewise separates an analytic transformation from the arithmetic divisibility register. The original C is not a Dirichlet character, but the Euler product is legitimate because it is multiplicative.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6b22accff9c1313438201400d051e25dd33ffe0e — monad-compute-2026-06-04-S1: exhaustive n=8 H-spectrum (2^28 census) — forbidden∩[1,609]={7,21} exact (OPEN-Q-055)
- https://github.com/eliottcassidy2000/math/commit/de4a51ac94084b91e93b854a06f379dd9e498e1e — opus-2026-07-14-S306: THM-793 the Mode-B line tower (p 2^{2n-5}-to-1, kappa+sigma equivariant, induced subtournament, current fiber-measurable => the line layer is a bundle over level n-2; Mode A not sigma-equivariant) + three-object census (SC = A000570, merged = (A000568+A000570)/2; blue-odd self-line vanishing proved; descent kernel: transitive fixed point, sparse support) + SC/2 odd-n conjecture + indexes + session log
- https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd — opus-2026-10-20-S48: close - letter (THM-4741/HYP-9352 audited; prior art credited; MISTAKE-647/648)
