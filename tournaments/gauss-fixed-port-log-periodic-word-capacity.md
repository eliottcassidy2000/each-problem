# Exact log-periodic word capacity of every fixed-port bank

Transfer KPS S19, [THM-5085 fixed-port tail formula and HYP-9655](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s19_fixed_port_tails_20261109/PROOF.md#2-closed-form). The source asks for a base-3 capacity theorem. We calculate the full phase-dependent asymptotic capacity of a single core and its logarithmic mean, and a finite-bank obstruction when the summed capacity is too small. This counts words, not distinct values, and does not exclude every finite bank.

## 1. Normalize the digit chart

For base x>=2 let fixed core state be (h_0,R,Delta,d) with d=H_x(T-u). For canonical tail word (no trailing sink), encode bridges by integer N>=1 with length n=1+floor(log_2 N), binary digits b_i indexed i=1,...,n from low weight. Write V=rev_n(N)/2^n. The source gives h(N)=h_0+(x/2)(R N+Delta b_1-d Q(N)), where
    Q(N)=sum_{j<i} b_i b_j 2^(i-j-1)+sum_i b_i b_(i+1).
But N V=sum_{i,j} b_i b_j 2^(i-j-1); the diagonal and the i<j geometric tails have size O(n), and the additional adjacent term also O(n). Thus
    h(N)=(x/2) N (R-d V)+O_core,x(log(2N)).
For the natural value lane m(N)=(h(N)-1)/x the leading coefficient is A(V)=(R-d V)/2.

Always R>=d>0 because path (u) contributes d. If R=d then u has no outgoing arc (any outgoing arc contributes a positive even-path weight). Thus h_0=d, Delta=-d. Initial bridges leave the whole state unchanged by the source transfer; the first sink changes R to 2d, Delta to 0, leaving h_0,d fixed. Every nonconstant value from this degenerate core is therefore in the nondegenerate normalized core's bank; keep the one constant value separately. For word counts use this normalization (otherwise there are infinitely many redundant words).

## 2. Exact dyadic phase capacity

Assume R>d. In the octave N in [2^(n-1),2^n), the reflected Hammersley grid (U=N/2^n,V) converges to independent U uniform [1/2,1], V uniform [0,1]. A quantitative coupling: partition the bits into high and low halves; the first determines U to mesh O(2^(-n/2)), the second determines V at same mesh size. Add uniform random offsets on the rectangles. Each rectangle occurs with equal multiplicity, so the coupling error is O(2^(-n/2)). This also handles odd split lengths and the leading-bit restriction. Let Y=U(R-dV)/2 and G(t)=P(Y<=t). It has a bounded density since R>d and U is uniform with a bounded density, even conditional on V. Therefore the h-to-m approximation and coupling give uniformly in t
    # {N in octave: m(N)/2^n <= t} = 2^(n-1)G(t)+O_core(2^(n/2)+n).
All relevant partial octaves have n within O_core(1) of log_2 X, since m(N)~Theta(N); below these all words are counted, above none. Summing the complete and partial octaves, for X=2^(ell+theta), 0<=theta<1, the normalized capacity satisfies
    # {N>=1: m(N)<=X}/X
      = C(theta)+O_core(X^(-1/2)+log(X)/X),
    C(theta)= (1/2) sum_(j in Z) 2^(j-theta) G(2^(theta-j)).
The infinite geometric tail converges; upper tail is identically zero. C is continuous and 1-periodic by a shift of j. The O(1) contribution of the original core and normalizations changes nothing. This is an exact phase profile, not a simple constant approximation from the average scale.

## 3. Logarithmic mean and bank criterion

Integrate theta from 0 to 1. Substitution t=2^(theta-j) partitions the positive axis and gives
    integral_0^1 C(theta)dtheta
     = [1/(2 ln2)] integral_0^infty G(t)/t² dt
     = E[1/Y]/(2 ln2)
     = E[2/(R-dV)]
     = (2/d) ln(R/(R-d)).
Here E(U^-1)=2 ln2, and Tonelli gives the middle equality. This normalized alpha-lane mean is independent of x except through the actual physical core state. In absolute h height the capacity is divided by x.

For a finite bank of normalized cores i, their attained union up to alpha-height X has size at most X sum_i C_i(theta)+o(X), by counting the canonical words and then forgetting multiplicity. If min_theta sum_i C_i(theta)<1, there is a subsequence of integer cutoffs with a positive fraction of missing alpha-sums. In particular the explicit sufficient condition
    sum_i (2/d_i) ln(R_i/(R_i-d_i)) < 1
rules out cofiniteness (indeed a positive deficit on at least one open band of logarithmic phases). The crude per-core bound 2/(R-d) follows from the pointwise minimum slope, and the logarithmic mean improves it strictly for d>0. When summed capacity exceeds one the count supplies no obstruction: overlaps and near-collisions control the missing values. This does not settle HYP-9655 for arbitrary banks or Chan-Pak.

## Historical connections
- [One-apex binary product density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md), shared reflected digit geometry.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), phase persists across dyadic scale changes.
- [Ray offset and frozen bridge](https://github.com/eliottcassidy2000/math/commit/c6b43e22d63533b397bd7a05fa4befb3aa56d4cb), physical normalization before counting addresses.
- [Shannon's physical erasure budget](https://github.com/eliottcassidy2000/each-problem/commit/3602356fa5dcf0bdc5d428fb9d92c7e05b1e2d7d) gives a complementary capacity/realization distinction; this theorem bounds how many words can hit the lane, not how evenly they hit it.
