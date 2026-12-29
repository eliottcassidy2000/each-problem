# The fractional score-fiber ladder is an exact Stieltjes meromorphic function

Source [S20bl](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388). Write f(n)=Γ(n−3/2)/(sqrt(π)Γ(n−1)) and z=n−3/2, c_j=binom(2j,j)/4^j. The analytic continuation has the convergent partial fraction expansion
f(n)=(1/π) Σ_{j≥0} c_j/(z+j).
For Re z>0 this follows by expanding (1−t)^−1/2 in the beta integral, integrating t^{z−1} term by term. Local uniform convergence away from z=−j follows from c_j=O((j+1)^−1/2); hence equality extends meromorphically. This corrects the archived pole interpretation: n=3/2−j are simple poles, positive residues c_j/π; n=1,0,−1,… are simple zeros, not poles. On each real interval between consecutive poles, f′=−π^−1 Σ c_j/(z+j)^2<0, with limits +∞ and −∞, giving one zero, at the named integer. For n>3/2 the beta moment is positive and completely monotone, and for 1<n<3/2 f is negative. Near n=1, f(n)=−2(n−1)+O((n−1)^2).

The two half-step ladders pair exactly:
f(n)f(n+1/2)=1/[π(n−3/2)]
where defined, by Γ(z+1)=zΓ(z). Thus the integer and half-integer values are reciprocal weighted partners, rather than two independent probability models. For finite pole bank j≤K and n in a fixed compact set avoiding poles the truncation error is O(K^−1/2), with an explicit geometric bound: if K≥2 sup|z|, tail ≤(2/π)Σ_{j>K}j^−3/2 = O(K^−1/2). This is a genuine continuous observer on a meromorphic parameter and identifies its exact sign changes. It does not create actual fractional vertices, an F1 field, or physical fermionic probabilities.
