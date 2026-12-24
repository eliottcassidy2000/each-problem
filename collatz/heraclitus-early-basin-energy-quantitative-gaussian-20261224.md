# Quantitative Gaussian approximation for early limiting basin energy

Extends Lagrange's mixing/CLT argument in the Collatz early coalescing-Brownian limit, and uses [Hardy's exact variance coefficient and boundary correction](https://github.com/eliottcassidy2000/each-problem/commit/57da30fd526595374452fa118883a25986e1aeb1). Assume the spatially stationary coalescing Brownian interval partition at fixed a>0 with same-basin probability F_a(r)=erfc(r/sqrt(a)). Only this limiting object is studied, not a growing physical octave. Write W(x) for the whole basin width containing x, S_L for sum of squares of lengths clipped to [0,L], and sigma_a^2=8(3−2sqrt(2))a^(3/2)/(3sqrt(pi)). For L≥2,

    sup_z |Pr{(S_L−E S_L)/(sigma_a sqrt(L))≤z}−Phi(z)|
        = O_a(L^(-1/5) (log L)^(1/10)).

The rate is an elementary blocking upper bound, not claimed optimal.

## 1. Local moments, Gaussian decorrelation

If W(x)>t, either x and x+t/2 or x and x−t/2 lie in one basin (endpoints of zero probability may be ignored). The union bound gives Pr(W(x)>t)≤2F_a(t/2). Thus all moments are uniformly finite. Let X_i be the integral of W(x)−EW(0) on unit cell [i,i+1]; fractional endpoint cells have the same uniform moment bounds.

We make the peer's whole-family coupling explicit. On separated starting intervals, first run independent coalescing Brownian families; glue at their first cross-family meeting, continuing by one of the two trajectories. Order preservation implies a first cross-family contact requires the two closest endpoint paths to meet; the probability for initial separation r is F_a(r). Finite rational starting sets give the coupling and countable dense sets give the full partition, with endpoints included as necessary. To compute full widths of points in a marked interval from a clipped enlarged interval, it suffices that neither endpoint basin crosses its enclosing margin. If any basin crosses from the marked interval to a margin, the intervening endpoints are in one basin, again costing at most F_a(margin). Hence for two banks of cells separated by distance r, using margins r/3, the joint widths on each bank agree with independent full partition copies except on an event of probability O_a(exp(-c_a r²)). This holds for half-lines as in Lagrange's proof, and finite intervals suffice here. For multiple disjoint blocks separated by g, enlarge each by g/3; the adjacent gap and two margins per block give total failure O_a(number of blocks exp(-c_a g²)). No independence conditioned on successful coupling is asserted: independent copies are the original unconditioned processes on the coupling space.

For any product of at most four unit integrals, or fractional cell integrals, the product has uniformly bounded L² norm by Hölder and the eighth moments. Couple two banks as above and Cauchy–Schwarz on the exceptional event. It follows that the expectation of their joint product differs from the product of expectations by O_a(exp(-c'_a r²)). In particular summable cell covariance gives Var(sum_{i in I} X_i)≤C_a |I| for any finite set of cells, not only consecutive ones.

## 2. Fourth moment without a fourth-power block penalty

Sort four cell indices i≤j≤k≤l; gaps p=j−i,q=k−j,r=l−k. Apply the preceding factorization across the largest gap (the cells themselves have length one, absorbed by constants). If it is an outside gap, a centered singleton separates, giving O_a(exp(-c_a max(p,q,r)^2)). If it is the middle gap, the expectation is at most

    C_a [exp(-c_a max(p,q,r)^2)+exp(-c_a(p²+r²))]

in absolute value, the second term from two pair covariances. These bounds also cover coincident indices. Summing the first term over three gaps gives a finite constant per starting cell; summing the second over p,r gives a finite constant, and q has at most b choices in a b-cell interval. Accounting for permutations proves E[(sum X_i)^4]=O_a(b²). The absolute third moment is O_a(b^(3/2)) by Hölder.

Summable distance-weighted covariance also gives Var(sum X_i)=v_a b+O_a(1) for consecutive integer cells. The two clipped end basins change the whole-width integral A_L=∫_0^L W(x)dx into S_L by at most W(0)^2+W(L)^2, uniformly bounded in L². Therefore v_a=lim Var(S_L)/L=sigma_a² by Hardy's variance calculation. For fractional cells the same moment controls suffice; integer L can be used first, with fractional remainder an O_a(1) L² error.

## 3. Quantitative independent blocking

Choose integer gap g=ceil(C_a sqrt(log L)) with the constant large enough that all coupling failures are O(L^-3). Let b be of order L^(3/5) g^(2/5). Use N=floor(L/b) blocks, exactly N−1 gaps of g cells, and distribute remaining cells as evenly as possible among blocks (so no remainder of size b is discarded). All block lengths are asymptotic to b. Independent full-width copies of the blocks are simultaneously coupled to their actual counterparts with failure O(L^-3), as in step 1.

Let U be the sum of independent centered block integrals. Its variance is sigma_a² L+O_a(Ng+N), and its sum of third absolute moments is O_a(N b^(3/2)). The standard independent-variable Berry–Esseen bound gives Kolmogorov error O_a(sqrt(b/L)) after normalization by its own standard deviation, and changing to sigma_a sqrt(L) costs O_a(g/b). The discarded actual centered gap sum has variance O_a(Ng) by the arbitrary-set covariance bound. The clipping and fractional endpoint centered remainder have uniformly bounded L² norm. Thus on the successful coupling,

    (S_L−E S_L−U)/(sigma_a sqrt(L))

has the actual gap-plus-boundary error, whose tail at δ>0 is at most O_a((g/b+1/L)/δ²), plus the O(L^-3) coupling probability. Sandwich distribution functions at z±δ; the normal has bounded density. Choose δ=(g/b)^(1/3). The resulting bound is O_a(sqrt(b/L)+(g/b)^(1/3)); our b balances both terms at L^(-1/5)g^(1/5). QED.

## Scope and next required receipt

A physical-window quantitative coupling in a metric controlling the normalized clipped-energy error would transfer this bound by the same sandwich. Specifically if the normalized physical and Brownian energies (with appropriately aligned centers/scales) can be coupled to differ by over ε with probability ≤η, their normal CDF error is at most the displayed rate plus O(ε)+η. Fixed-window convergence alone provides no such uniform rate in growing L. Neither a Brownian surrogate nor its CLT proves any ordinary Collatz orbit statement.

Archive lenses: [two Mersenne blocks](https://github.com/eliottcassidy2000/math/commit/12d384c6bebaa796b314dd7f91a2bd40bef2ed37) distinguishes a quantitative histogram mixing window from a fixed central limit; [Moore packet boundary second moments](https://github.com/eliottcassidy2000/math/commit/04b69ba8644cae503e95a04b4a6d4d935f880d54) spends a second-moment slack on exceptional named sites rather than a pointwise bound; [MRB anisotropic Gaussian tail](https://github.com/eliottcassidy2000/math/commit/11c6ad87415e56eb2f9960a43bbf69092582dc7d) subtracts named drift before comparing variance scales. Here the gap integral is centered before spending its variance, and the endpoint correction is separate. 
