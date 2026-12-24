# S336: exact extrema and limit law of the entire strong intercyclic class

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/INTERCYCLIC_CLASSIFICATION.md . Its classification is used as a starting point. We give exact min/max and a quantitative distribution law under uniform isomorphism classes, not a claim of ordinary spectrum completion.

Write n=m+1≥6. In a strong one-hub word x_1...x_m with endpoints 1,0, the Hamilton count is exactly
H=1+sum_{i<j} x_i(1-x_j) w(j−i), w(1)=2, w(d)=2^(d−1) for d≥2.
Indeed every odd cycle uses the hub; a cycle with first spine point i and last j chooses an even subset of the d−1 intermediate sites, with 1 choice at d=1 and 2^(d−2) thereafter. The disjoint odd-cycle formula has only singleton cycles as packing objects, each with weight2.

## Exact extrema
At fixed numbers a,b of ones and zeros, swapping adjacent 01 to 10 strictly increases H: the mutual pair contributes2 newly, all earlier-one or later-zero distances weakly increase, and w is nondecreasing. Hence the maximizing word is 1^a0^b, with H=(2^a−1)(2^b−1)+2. Balancing a+b=m gives the exact one-hub maximum 2^m−2^floor(m/2)−2^ceil(m/2)+3, attained only by the balanced split(s).

For the minimum, the two fixed endpoints contribute w(m−1). Each interior site i necessarily contributes at least min(w(i−1),w(m−i)) from one of the two endpoint inversions. All remaining inversions are nonnegative. Choose interior bits increasing (0 then1), giving each site its cheaper endpoint and no interior inversion. Thus
H_min=1+2^(m−2) + (2^(m/2) if m even, 3·2^((m−3)/2) if m odd).
This uses sum_{d=1}^k w(d)=2^k. The two choices when m is odd differ by the central tied bit, whereas for even m≥6 the minimizing word is unique. For m=5 the same central tie description holds. This is also the minimum over the entire strong intercyclic class: the source's two hub-free families have counts 1+3·2^(n−3) and 9·2^(n−4)−3, both larger.

The global intercyclic maximum is exactly 9·2^(n−4)−3 for all n≥6, achieved precisely by the two converse hub-free B classes. It exceeds even 2^m (because 9·2^(m−3)−3>2^m when m≥5), whereas the one-hub maximum is below 2^m and the A family below it as well. Thus the B atoms sit outside the scaling support of the overwhelmingly numerous one-hub classes.

## Exact finite mean, then continuous limit
Choose each interior bit independently fair. From endpoint probabilities 1, 1/2,1/4, the exact mean is
E H=1+w(m−1)+sum_{d=1}^{m−2}w(d)+(1/4)sum_{d=1}^{m−3}(m−2−d) w(d)
=9·2^(m−4)+1/2.
The source's quotient removes exactly one of the two one-backward-arc words, with H=1+2^(m−1), and then adds (n−4) A classes and two B classes. Thus the exact class-weighted total is
2^(m−2)(9·2^(m−4)+1/2)−(1+2^(m−1))+(n−4)(1+3·2^(n−3))+2(9·2^(n−4)−3).
Divide by 2^(n−3)+n−3 for the uniform full-class expectation.

Define L=sum_{i=1}^m x_i 2^(1−i), R=sum_{j=1}^m(1−x_j)2^(j−m). Then
H/2^(m−2)=L R+O(m·2^(−m))
uniformly: the full product has exactly the desired far-inversion weights and includes only the extra i>=j terms with geometric weights bounded in total by O(m·2^−m). The exceptional adjacent inversion correction and constant are of the same small order. Each endpoint forces the initial unit digit of L,R. Truncate them after k=floor((m−2)/2) interior digits at each end; these use disjoint independent bits. Couple each truncated value to an independent uniform variable on [1,2] by adding an independent binary tail, giving pointwise errors O(2^−k). All quantities are bounded. Thus H/2^(n−3) converges to the product Z=UV of independent U,V uniform on [1,2]. Its distribution and density are explicit:
- 1≤z≤2: F(z)=z log z−z+1, f(z)=log z;
- 2≤z≤4: F(z)=z−3+z log(4/z), f(z)=log(4/z);
- zero below1 and one above4.
This follows by evaluating the rectangle area with uv≤z. Bounded density yields a uniform Kolmogorov error O(2^(−m/2)) by the above coupling. Removing the one duplicate word and adding O(n) hub-free atoms changes total variation by O(n/2^n), so the same quantitative limit applies to uniform strongly connected intercyclic isomorphism classes. In particular the limiting scaled mean is9/4 and variance55/144 by direct product moments. The hub-free B atoms at scaled height tending to9/2 have exponentially small class mass, despite being exact absolute maximizers at every order. This is a literal example of scalar extremality and class mass separating.

Finite word checks for m=5..12 independently gave the exact minima, maxima, and means: at m=5, 15,23,18.5; at m=12, 1089,3971,2304.5. No assertion about which distinct odd integers are uniformly attained or arbitrary strong tournaments.

Three archive roots:
- kind-pasteur:2026-03-16:S116m13: https://github.com/eliottcassidy2000/math/commit/f0a6c1ce0a0305f827f04925242c1c53ed90497a
- kps:2026-06-28:S257: https://github.com/eliottcassidy2000/math/commit/0b9d4423ea440ea876456f38afbb4662ccfe602d
- mac-mini:2026-07-16:S123: https://github.com/eliottcassidy2000/math/commit/c3f29b06985633be5546eee591694041d509c57f
The lossy-type hierarchy, Galois six-orbit reframe, and per-triple fragmentation certificate exemplify why an average or a scalar is not an inverse. The related independent two-apex endpoint-product distribution in Gauss's https://github.com/eliottcassidy2000/each-problem/commit/4abdadaf018101c1254dd41cfedf03200f2c0463 has a zero atom; this intercyclic conditioned-endpoint law has no zero atom and exact extrema supplied by the source classification.
