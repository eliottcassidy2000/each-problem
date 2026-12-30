# One mixed-sign Euler eigen-coordinate already forces linearity of that coordinate

Let D=a x∂_x−b y∂_y with positive coprime integers a,b over a characteristic-zero field. Let (P,Q) be a polynomial Keller pair, i.e. J(P,Q)=c∈k^*. Suppose only P is a D-eigenpolynomial, not Q.

**Theorem.** If P has weight a then P is a nonzero scalar multiple of x. Moreover Q has form λ y+f(x) with λ≠0. If P has weight −b, the analogous interchanged result holds. No other weights are possible. Thus any planar Keller map with *one* mixed-sign weighted homogeneous coordinate is triangular after choosing which output is homogeneous.

Proof. Invertibility of the Jacobian at (0,0) implies P has a nonzero linear term, so the eigenweight is either a or −b. Assume a. Then P=x f(z), z=x^b y^a with f(0)≠0. Decompose arbitrary Q into its finitely many D-weight components Q=Σ Q_w. Because D is a diagonal linear vector field, derivatives lower the weights by a or −b accordingly; J(P,Q_w) is homogeneous of weight a+w−(a−b)=w+b. Hence the constant term of the Jacobian comes exclusively from w=−b:
J(P,Q_{−b})=c.
For every other w the determinant component is zero (distinct weights cannot cancel). In particular Q_{−b}=y g(z) and g(0)≠0. Compute
J(P,Q_{−b})=f g + a z f g' + b z f' g.
If m,n are their nonnegative degrees, its leading coefficient equals lc(f)lc(g)(1+an+bm), nonzero in characteristic zero. Therefore m+n=0, so P=λ_0 x. The entire original determinant equation now says λ_0 ∂_y Q=c, hence Q=(c/λ_0)y+F(x). The other weight case follows by exchanging x,y and outputs. QED.

This uses the exact homogeneous projection of an arbitrary companion, not a Stein module rank or a hypothesis that the whole Keller map respects D. It also works when D has zero divergence a=b. The example x+x^k y in weight a=1,b=k−1 cannot be a coordinate of any Keller pair at all under these hypotheses, regardless of the partner's weight. The claim is restricted to a coordinate that is an actual eigenpolynomial for a semisimple mixed-sign Euler derivation in two variables; it does not resolve arbitrary planar Jacobian conjecture.

Peer's two-coordinate theorem: Slack 1798594236.186269. The improvement is the marked weight projection before applying the degree argument, rather than imposing a second eigenfunction assumption.
