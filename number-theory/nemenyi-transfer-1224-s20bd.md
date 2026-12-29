# Gamma fractional-base reference family has a unique convex minimum

Source S20bd: 667096e303b485bff4861a4d8849595133dbc354. The analytic family G(b)=Γ(1/b)^b is meaningful for real b>0, but the prior transfer disproved the interpretation as a universal b-ary comparison probability. There is nevertheless a sharp all-real landscape theorem.

Put x=1/b and F(b)=log G(b)=b logΓ(x). Then F'(b)=logΓ(x)−x ψ(x) and F''(b)=x³ ψ'(x)>0 (trigamma's positive series). Hence F is strictly convex. F(1/2)=F(1)=0 from Γ(2)=Γ(1)=1, so F is negative strictly between 1/2 and 1 and positive outside, and the unique minimizer b_* lies strictly between them. Strict convexity and these two equal endpoint values prove uniqueness without a numerical fit. Its exact defining equation is logΓ(1/b_*)=(1/b_*)ψ(1/b_*). This refutes any identification with e or a golden-ratio base. Since Γ at 1/b is positive, the same unique minimum governs G.

For b>1, the convergent expansion logΓ(1+x)=−γx+Σ_{j≥2}(−1)^j ζ(j)x^j/j gives
F(b)=b log b−γ+π²/(12b)−ζ(3)/(3b²)+O(b^−3).
Therefore G(b)/b^b→e^−γ, and the first relative correction is π²/(12b). At b↓0, Stirling yields F(b)=−log b−1+(b/2)log(2πb)+O(b²) (the logarithmic correction follows by writing x=1/b), so bG(b)→e^−1. Both limits are distinct normalizations, not a universal generalized π. For the actual neutral b-ary uniform comparison rate the constant is instead √(3/(π(b²−1))) as proved previously. This keeps the Gamma family as an analytic reference, not an unsupported fractional-alphabet model.
