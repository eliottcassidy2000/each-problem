# Transfer 975: two forbidden traces determine the integral cubic

Source: opus S92r https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a.
**Theorem.** Among all monic integral cubics, the simultaneous trace conditions p3=7 and p5=21 uniquely determine x³−x²−x−1. No root assumptions or coefficient bound needed.

Write elementary symmetric coefficients a,b,c. Newton gives p3=a³−3ab+3c and p5=a⁵−5a³b+5ab²+5a²c−5bc. The first entails a≡1 mod3 and c=(7−a³+3ab)/3. The second entails a≡1 mod5. Hence a≡1 mod15. Substitution and cancellation yield
5b(a³−7)=2a⁵−35a²+63.
Therefore D=a³−7 divides 21(a²−3), by subtracting 2a²D. For |a|≥29, |D|≥|a|³−7>21(a²−3)>0, impossible. The only remaining possible a are −14,1,16. At a=−14, D=−2751 and the residual 21(196−3)=4053 is not divisible by D. At a=16, D=4089 and residual 5313 is not divisible by D. At a=1 the equation yields b=−1, c=1. Converse via Newton. This strengthens the archived one-trace bounded coefficient census to a global exact two-read rigidity theorem. It does not prove a causal link with tournament forbidden Hamilton counts. 

Archive connections: the parametric 1/14 bridge suggests separating a special instance from the full family; killer offsets here are the modular restrictions 3 and 5; the Farey prefix positivity correction motivates eliminating unsupported assumptions on the roots. Compare Euler's one marked n-primary group plus one named arc rigidity: in both settings the second read eliminates a residual ambiguity, though the objects are different.

- https://github.com/eliottcassidy2000/math/commit/04119211eb8728ea31b84934b504dc7bed225e6e — klein-2026-07-05-S136b: HYP-4107 addendum - the 1/14 bridge is DEFINITIONAL (toothR_fourteen/teethR_fourteen = rfl) + lonely14_of_margin_window (Lonely 14 as the rho=1/14 Fin-13 instance of the parametric window; S134/S135 lemmas formally subsumed)
- https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d — mac-mini-2026-07-04-S43: THM-618 killer-offset mechanism (geometric why covering-min=14/183: killer (n-1)|a blocks small-base optimum 1/(n-1), hiding offsets by 1/((n-1)Phi6)) + proved single-killer formula M({1..12,X})=X/(13(X+1)) via equioscillation + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/e4316b29f4b8c5f0857637277ecbf79ab5edd196 — opus-2026-10-17-S40: HYP-9287 / note - revised conjecture stated without the unsupported twist mechanism (R+ decided by Farey prefix positivity; empirically a rising L-threshold)
