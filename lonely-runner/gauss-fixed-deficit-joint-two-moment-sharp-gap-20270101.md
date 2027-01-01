# Simultaneous two-moment suppression of the fixed-deficit Chebyshev gap
2027-01-01. Extends the fixed-mean formula of Hardy and Heraclitus, and Nemenyi's individual factorial moment estimate, using the actual polynomial representation in 8a25023de493d1c05d205fcb3e6aa2019ca2ffe2.

Fix d>=0, r=M-1-d. Let L=1+tau(M,r) be the unconstrained signed norm including the origin. Consider two probability distributions on {0,...,M}, matching moments through r, with prescribed common normalized first two moments mu=E[B/M], s=E[(B/M)^2]. Assume fixed interior moment data 0<mu<1, mu²<s<mu. Let G_M be the maximum origin probability gap. Then
    G_M ~ (2/L) lambda_star,
    lambda_star=min{4(mu-s), (s-mu²)/(s-mu+1/4)}.
The second denominator is positive under the interior hypotheses. This is a genuinely JOINT constraint: the variance and the mixed complement moment both matter. The same result applies to laws on named masks by uniform exchangeable lift. It is not a physical sector-realization theorem.

## Continuous moment geometry
For a law on [0,1] with moments mu,s, the largest possible mass at 1/2 equals lambda_star. Removing lambda at 1/2 leaves moments (m0,m1,m2)=(1-lambda,mu-lambda/2,s-lambda/4). The necessary and sufficient conditions for a nonnegative measure on [0,1] with given degree-two moments are m0>=0, m1²<=m0*m2, 0<=m2<=m1<=m0. For m0>0 sufficiency follows by mixing the point mass at mean m1/m0 (the minimum second moment) with the two endpoint distribution of the same mean (the maximum). If m0=0 only the zero vector is possible.

The mixed moment m1-m2>=0 gives lambda<=4(mu-s). The determinant inequality gives
    s-mu²-lambda*(s-mu+1/4)>=0.
Both inequalities are necessary. Conversely at any 0<=lambda<lambda_star the determinant and mixed inequality are strict, m0>0, so m2>0, then m1>=m2 and m1²<=m0*m1 imply m1<=m0. Thus the residual is interior. Closure yields the endpoint lambda_star. Here lambda_star<=1 by the variance fraction.

## Signed-distribution proof
For a nonzero difference with origin gap g>0, divide by g; its signed vector q has q_0=1 and representation (-1)^t binom(M,t) f(t), deg f<=d. Its total variation S>=L. The two Jordan parts have equal mass S/2 and equal first two moments (r>=2 for large M). The original two probability laws contain these respective scaled Jordan parts plus a common nonnegative residual. Put lambda=gS/2, the common mass allocated to the normalized Jordan laws.

For every f of degree <=d, the normalized distribution proportional to binom(M,t)|f(t)| has B/M→1/2 in its first two moments uniformly in f. To see this, recenter at Z_M=(2B-M)/sqrt M; uniform finite-d L1 norm coercivity and bounded Gaussian moments give E|Z_M f(B)|/E|f(B)|=O_d(1) and E[Z_M² |f(B)|]/E|f(B)|=O_d(1). Thus first and second normalized moments differ from 1/2,1/4 by O_d(M^-1/2). Each normalized Jordan part has these same moments because the signed first two moments vanish.

For any sequence of optimal candidates, take a subsequence with lambda converging. The common residual remains nonnegative on [0,1], so its limiting moments satisfy the continuous constraints just proved. Therefore limsup lambda<=lambda_star. Since g<=2lambda/L, this proves the upper bound.

For the lower bound fix lambda<lambda_star and take a tax minimizer S=L. Its normalized Jordan moments converge to (1/2,1/4), so after assigning mass lambda to each Jordan law the required common residual is eventually strictly interior in the degree-two continuous moment cone. Such a residual is realizable exactly on the grid {0,1/M,...,1}: at any prescribed mean x in [0,1] the minimum second moment on this grid is x²+theta(1-theta)/M² where theta=Mx-floor(Mx), by the adjacent two grid points and convexity. Maximum second moment is x via endpoints. The strict continuous margins thus guarantee exact grid feasibility for all large M. Add that residual identically to both laws. They match through r and the origin gap is exactly 2lambda/L. Let lambda approach lambda_star. This proves the asymptotic.

## Examples
For mu=1/2, s=1/4+v, 0<v<1/4, the suppression factor is exactly 1-4v in the asymptotic; the variance upper cap alone cannot detect it.
For mu=1/4, s=1/12 (a nondegenerate near-low-occupancy profile), the factor is min(2/3,1/4)=1/4, compared with the mean-only factor 1/2. This separates both joint reads.
Boundary cases and moving normalized moments need a quantitative interior-margin analysis; we do not claim this asymptotic uniformly on the moment-cone boundary.

Three archive lenses: Vitali cone 2ffabee7b7193cd6b7e1bf1648714f9dfb81488d, Bonferroni guardrail 1698012dfa0c2e26aa48696c1494509611b69d3d, marked Vandermonde 25155afa4b2099c7e80367009c7b0e8de3f83a95.
