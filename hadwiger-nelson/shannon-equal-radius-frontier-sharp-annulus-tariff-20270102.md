# Equal-radius frontier rigidity: sharp near-tangency threshold and leading inverse constant

Actual [Frontier section of the OpenAI Hadwiger–Nelson manuscript](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/frontier.tex) read through EOF. This refines the [three-point sagitta argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798888157053249) and [two-stage inverse-length argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798888193394399), without replaying the Trace Rule or the SAT premises.

## The two-annulus theorem

Let L be a connected compact set with diameter at least ell>0 lying in both closed epsilon-annuli of circles of equal radius R>0, centers q1,q2. Suppose 0<epsilon<R. Define d=|q1-q2|. If ell>4 sqrt(R epsilon), then
    d <= max(2 epsilon, 4R epsilon / sqrt(ell²-4R epsilon)).
In particular for ell<=2R the max is unnecessary.

Proof. Nothing to prove if d=0. Put the centers at (+/-d/2,0); write any point z=(x,y) and a=2R epsilon/d. Difference of its squared center distances gives |x|<=a. The average gives
    (R-epsilon)²-d²/4 <= |z|² <= (R+epsilon)²-d²/4.
In particular the squared radii about the midpoint vary by at most 4R epsilon.

If L contains a point with y=0 and d>2epsilon, that point must lie between the two centers: outside this interval the two center distances differ by d, exceeding the permitted 2epsilon. Inside it both distances are at least R-epsilon, so d>=2(R-epsilon). The above average then bounds |z|²<=4R epsilon throughout L, implying diam L<=4 sqrt(R epsilon), a contradiction. Thus for the nontrivial case d>2epsilon, connectedness forces all points of L onto ONE side of the center line.

Choose any two points z,z' on that same side. Because yy'>=0, (y-y')²<=|y²-y'²|. Hence
    |z-z'|² <= (x-x')²+|x²-x'²|+4R epsilon
             <= 4a²+4R epsilon.
For the final inequality, exchange x,x' so x²>=x'², then the left two terms are 2x(x-x')<=4a². Taking diameters and rearranging yields the bound. When d<=2epsilon the first term in the displayed max covers it. If ell<=2R, the second term is already greater than 2epsilon.

The branch separation uses equal radii and actual connectedness. A disconnected pair of circle intersection points need not determine their centers.

## Both the threshold and the leading constant are sharp
At d=2(R-epsilon), set
    L={(0,y): |y|<=2 sqrt(R epsilon)}.
Every distance to either center is between R-epsilon and R+epsilon. This common continuum has diameter exactly 4 sqrt(R epsilon), while d tends to 2R as epsilon tends to zero. Thus one cannot remove the near-tangency threshold, or replace it by a smaller fixed constant times sqrt(R epsilon) and retain a uniform O(epsilon/ell) estimate.

Now fix 0<ell<2R and take epsilon sufficiently small. Set
    d=(4R epsilon-2epsilon²)/ell,
    L={(x,sqrt(R²-d²/4-x²)): |x|<=ell/2}.
This is a connected arc and its endpoints have distance ell. Its two squared center distances are precisely R² +/- d x, in the required intervals since |dx|<=2R epsilon-epsilon². Thus d ell/(R epsilon)=4-2epsilon/R. Together with the theorem this proves that the optimal leading constant for fixed ell is EXACTLY 4, not merely the correct power of ell. (The arc's diameter is at least ell, which is all the upper result requires.)

## Application within the actual frontier argument
In the source's common selected subsequence take delta_n=d_H(L_n,L) and epsilon_n=tau_n+delta_n. For each point z in L choose z_n in L_n at distance <=delta_n. The near/far sandwich for a single comparison gives min distances <=1+tau_n, max >=1-tau_n. Since their difference is <=delta_n, both are within epsilon_n of one. Thus L lies in the two common unit annuli about the literal q_(n,j), as required. Fix any ell<=min(diam L,2), positive; eventually ell>4 sqrt(epsilon_n). The centers then satisfy
    |q_(n,1)-q_(n,2)| <= 4epsilon_n/sqrt(ell²-4epsilon_n).
This uses the source's actual common continuum and improves the inverse diameter dependence, but supplies no rate on delta_n, no new Trace Rule, and no full proof replay. It also distinguishes the nearby tangency branch from the well-conditioned shared-arc branch.

Three archive lenses: [Gaussian-to-Eisenstein tiling projection](https://github.com/eliottcassidy2000/math/commit/bb0d8d6ecbf9974372216215385da2ab5eab6a7e) distinguishes two-dimensional geometry from its one-axis shadow; [Petersen/dodecahedral marked cuff cover](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd) keeps the orientation lost by forgetting the marked branch; [quartic edit stability](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) likewise needs an inverse estimate with a sharp exceptional shell. These are proof-move connections, not deductions of the plane coloring theorem from those topics.
