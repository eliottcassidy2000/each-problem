# Conditional hourglass fiber asymptotics retain nontrivial even and odd energies

Source: [S58 exact coupled hourglass count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/hourglass-fiber-product/fiber_product.md). In the chart c≠0 normalized by c, the shared-root base has weights w=∏r(1±X)r(1±Z), where r=1+χ, and each of the two added pairs has fiber function f_±=r(1±(X±Z)). Here q odd and χ is the quadratic character including χ(0)=0. The source shows exact finite covariance may have either sign.

**Theorem.** As q→∞ through odd prime powers, the joint distribution of the four added quadratic-character signs on the shared-root rational points approaches the uniform sixteen-pattern law with error O(q^(-1/2)) in each pattern. Hence under the uniform shared-root measure:
    E f_+=E f_−=1+O(q^(-1/2)),
    E f_+²=E f_−²=4+O(q^(-1/2)),
    Cov(f_+,f_−)=O(q^(-1/2)).
The two symmetry energies from the involution Z↦−Z have nonzero limits separately:
    Var(f_even)=3/2+O(q^(-1/2)),
    E f_odd²=3/2+O(q^(-1/2)).
Thus small covariance arises from cancellation of two substantial energies, not from asymptotic disappearance of the antisymmetric channel.

Proof. For the eight distinct affine linear forms 1±X,1±Z,1±(X+Z),1±(X−Z), every nonempty product has complete quadratic-character sum O(q^(3/2)). To see it, if a factor involves Z, fix X. Except at O(1) exceptional X the nonvertical factors have distinct roots in Z, and the vertical factor values are nonzero. Apply the ordinary Weil squarefree character-sum bound in Z. The exceptional rows contribute O(q). If only vertical factors occur, use the same univariate bound in X and multiply by q. The argument uses the classical Weil bound, as does the inherited S55 field asymptotic.

Away from the O(q) zero-form parameter pairs, each individual eight-sign pattern therefore has q²/256+O(q^(3/2)) parameter points, by expanding the product of eight indicators (1±χ)/2. The shared-root weight is 16 when all four shared signs are +1, and zero otherwise; zero rows contribute O(q) because weights are bounded. Hence the shared base chart has q²+O(q^(3/2)) points, and each prescribed added sign pattern has q²/16+O(q^(3/2)) of them. The other projective chart part c=0 contains O(q) points: the two original equations express each pair via one root, with bounded choices, and projective scaling removes a factor q−1. Fiber functions bounded by4 cannot alter the previous asymptotics there. Divide by the base count. In the uniform four-sign model f_+ and f_− are independent, each equals four with probability 1/4 and zero otherwise; the mean, second moment and covariance follow. Orthogonal symmetric/antisymmetric decomposition gives the claimed energies.

Scope: this is a large finite-field distribution law, not exact independence at any fixed q or a claim of positive rational/integer magic-square points.