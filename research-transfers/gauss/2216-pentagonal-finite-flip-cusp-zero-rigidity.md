# Transfer 2216 — finite pentagonal sign rigidity via tangential cusp zeros

Source https://github.com/eliottcassidy2000/math/commit/623cb7dd93f66d7266e3ddaf0c9c08783addaeee (KPS June 11 S3, HYP-2417). The archived hard half for finite flips is closed by tangential rather than radial approach to the Euler cusp. No assertion about infinitely many flips or the random Lyapunov constant.

**Theorem.** Let E(z)=prod_{j>=1}(1-z^j), and P any nonzero polynomial with complex coefficients. Then E+P has infinitely many zeros in the open unit disk accumulating at 1. In particular every nonempty finite change of Euler's signed pentagonal coefficients produces a denominator with an interior zero, hence its reciprocal has exponential limsup coefficient growth.

Proof. Put z=exp(-1/v), Re v>0. The exact Dedekind eta inversion (see https://dlmf.nist.gov/23.18.E5 with modular matrix [[0,-1],[1,0]]) gives
E(exp(-1/v)) = sqrt(2 pi v) exp(1/(24v)-pi²v/6) E(exp(-4 pi² v)),
with the principal square root. If P has a zero of order r>=0 at 1, write P(exp(-1/v))=c v^(-r)(1+O(1/v)), c nonzero. Set a=pi²/6, b=r+1/2, C=sqrt(2pi)/c. Then
E/P = C v^b exp(-av)(1+O(1/|v|)+O(exp(-4pi² Re v))).
All estimates are uniform on bounded-radius disks with Re v tending to infinity. Choose any logarithm L of -C, and
v_k = (2pi i k + b Log(2pi i k/a)+L)/a, k positive.
Its real part = (b log(2pi k/a)+Re L)/a tends to infinity. On v=v_k+u, |u|<=rho for any fixed rho<pi/a, uniform principal-log expansion yields
E/P = -exp(-au)(1+o(1)).
Thus 1+E/P converges uniformly there to 1-exp(-au), whose only zero on the disk is the simple zero u=0 and whose boundary modulus is bounded away from zero. By Rouché, each sufficiently large k gives one zero of E+P on the disk. The denominator P is nonzero there (the only possible nearby zero at z=1 is not reached). The v-disks are disjoint, and exp(-1/v) is injective on their union for sufficiently large k, since the exponent tends to zero. All the resulting z satisfy |z|<1 and tend to 1. This proves the claim. For finite pentagonal sign flips, P is a nonzero polynomial because all generalized pentagonal exponents are distinct; the constant denominator coefficient remains 1. Any interior zero yields a pole of its reciprocal, whose radius of convergence is strictly less than 1 by Cauchy-Hadamard. Euler's original reciprocal is analytic on the disk and its coefficients have subexponential growth. This is a complete finite-flip uniqueness result, not the infinite-sign conjecture.

The important distinction is that approaching 1 on a real ray would make E/P small and would miss the zeros. The allowed chambers are Re v ~ (r+1/2)log |Im v|/a. This makes the modular correction exponentially small in Re v while keeping the ratio at unit scale. It parallels Ramanujan's guarded two-apex equalities: the named phase, not magnitude alone, resolves cancellation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687 — codex-2026-06-04-S641: add LRC unit-distance difficulty bridge
- https://github.com/eliottcassidy2000/math/commit/7bd052cd7de73427c69af4b84701526f55566a02 — kind-pasteur-2026-07-02-S12: LRCRatWitness.lean (decidable witness gate, kernel-pure soundness) + LRCRegionDiff.lean (cut/diff/mem_diff/partition identity/extractor) + INDEX/log/le
- https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812 — kind-pasteur-2026-03-22-S20z: iso class graph + information geometry synthesis
