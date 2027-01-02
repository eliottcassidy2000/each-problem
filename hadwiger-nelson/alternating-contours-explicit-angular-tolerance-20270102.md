# Alternating contours: explicit angular margins from the actual hole geometry

Full [Alternating contours around two holes](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/pants.tex) read, blob 493ed91845b6207559de2162ce2ef40e730bce23. The source constructs active sides via flipping AA witnesses with complementary companions; clopen obstacles/pocket pieces; dust-avoiding polygonal neighborhoods; influence zones with an other-angle lift; and disjoint outermost contour iteration. The initial choice of angular margin η and comparison tolerance δ is by compactness and asymptotic radiality. The following gives explicit parameters for each actual kind of hole, under the preceding geometric and palette hypotheses. It does not estimate convergence of the nested frontiers.

## Majority-disk ray chart (section 39)

Use the source's unique ray angle, so exterior p=c(u)+r u, q=c(v)+s v, where u=g(p), v=g(q), r,s>=λ=sqrt(R^2-D^2/4), c is even, and D bounds the diameter of the three samples. Translate one sample to zero. The longitudinal median m and transverse midrange h are each D-Lipschitz on the unit circle in chordal distance (each underlying projection is), and |m|,|h|<=D. Thus |c(u)-c(v)|<=4D|u-v| and, by evenness, also <=4D|u+v|.

Put κ=|u+v|. Then
|p-q| >= |r u-s v|-4D κ
        >= (r+s)sqrt(1-κ^2/4)-4Dκ.
For κ<=1, sqrt(1-κ^2/4)>=1-κ^2/4, so
|p-q| >= 2λ-(4D+λ/2)κ.
If |p-q|<=1+3δ<2λ, this forces κ>= (2λ-1-3δ)/(4D+λ/2) in the κ<=1 case. When κ>=1 the circular distance in turns is <=1/3. Since κ=2sin(pi(1/2-d(u,v)))<=2pi(1/2-d(u,v)), an explicit sufficient margin is

η=min(1/6, (2λ-1-3δ)/(2pi(4D+λ/2))).

For the actual R=.72 and D<=1.00001, λ>.518 and λ<=.72. With δ=1/200 and π<22/7, the numerator is >.021 and the denominator <28, so η=1/1500 satisfies the claimed angle rule (both are <.01). This is a common sample-independent tolerance in the majority-hole case.

## Radial hole, including the double root

Let the radial boundary ρ be L-Lipschitz in chordal direction and satisfy ρ(u)+ρ(-u)>=1+e, with e>0. For actual double-root holes this is supplied by the [explicit Lipschitz radius](https://github.com/eliottcassidy2000/each-problem/commit/f0902531b4ea312505c869b8c566b303fcf08728), with L the chosen inf-convolution constant and e the positive antipodal margin. Round holes have L=0,e=.4.

Center at zero. Write p=r u,q=s v exterior, and κ=|u+v|. If κ<=1, u·v<=-1/2, so s<=|p-q|<=1+3δ. Put s'=max(s,ρ(-u)) and q'=-s'u. Then q' is exterior and has the opposite angle to p; s'−s<=L κ since s>=ρ(v). Thus |q'-q|<=s κ+L κ<=(1+3δ+L)κ, while |p-q'|=r+s'>=1+e. Consequently |p-q|>=1+e-(1+3δ+L)κ. For 3δ<e, sufficient margin is

η=min(1/6, (e-3δ)/(2pi(1+3δ+L))).

Choose smaller η if required by the paper's <.01 condition. This provides a checkable local rate given actual double-root clearance, not a uniform lower bound for e across all possible configurations.

These bounds replace only the compactness argument for the angle tolerance. Under the subsequent coordinate transport, near-bit distance is at most 2ε+1+δ<1+3δ as in the source, so the angular rule still applies. The other-angle trace rule and outward contour iteration need their own proof; a numerical angular margin does not give a lower Hausdorff convergence rate or projected frontier diameter. The abstraction distinguishes the radial metric register from the topological degree-one register, much as the preceding compactification trap distinguishes genuine integer height from a converging phase.
