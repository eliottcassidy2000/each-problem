# Characteristic-p root product: exact Frobenius defect

Complements the [finite carry decision](https://github.com/eliottcassidy2000/each-problem/commit/d467664e31240fb5442ca84a544eea0be196ae5e) and the archived characteristic-zero Weierstrass closing. Here p is a prime, K a perfect field of characteristic p, M positive with p∤M, and R endpoint coefficients nonzero, degree d>M. Adjoin Mth roots of unity and an Mth root of R(0). The equation x=s φ(x), φ^M=R, φ(0) unit has a unique formal solution via coefficient recursion (the Mth-root series exists because M is a unit). Let t=s^M and P(t)=∏_{ζ^M=1} x(ζ s). Invariance under ζ makes P a series in t, with leading c t, c=(-1)^(M−1)R(0).

The **formal derivative** identity, which unlike formal logarithm never divides by the moment index, remains valid:
 t P'(t)/P(t) = Σ_{m≥0} CT((z^-M R(z))^m) t^m.
Proof: apply formal residue change of variable s=z/φ(z) to x(s)^a s x'(s)/x(s), with a=0 and integer n. The coefficient at s^n is [z^n]φ(z)^n; summing ζ filters multiples of M. On the left sum s x'(ζs)ζ/x(ζs)=s d_s P/P=M t P'/P, and the factor M is invertible. This is a formal Laurent identity, so works in any characteristic with p∤M. 

Consequently all positive CT moments vanish iff (P(t)/(ct))'=0, which in characteristic p is exactly
 P(t)/(ct) ∈ K_ext[[t^p]]
where K_ext is the coefficient field used for the formal root construction. Over perfect K_ext this is exactly a pth power of a unit formal series. The scalar quotient need not be constant. The characteristic-zero argument's last derivative-to-constant step fails at exactly this Frobenius defect. If p|M then root-of-unity averaging degenerates, so this particular proof does not cover that ramified case; the separate carry automaton does.

Explicit example: p=2, f=z+z^-1, M=1, R=1+z². The small root is x=t(1+x²), hence x=Σ_{j≥0}t^(2^(j+1)−1) by direct substitution. Then x/t=1+t²+t⁶+t¹⁴+... is a nonconstant square, and t x'=x. All positive moments vanish although f straddles zero. The example is an exact Rule-90-like Frobenius exponent ladder and not a counterexample to the characteristic-zero theorem. More generally, composing any such zero-moment Laurent polynomial h with a polynomial P with P(0)=0 preserves all positive moment vanishing, explaining coefficient-specific counterexamples outside the generic residue obstruction.
