# Uniform packing on sparse odd progressions
2026-12-29. Partial ordinary Collatz theorem; no descent conclusion.

Let T(n)=n/2 for even n and (3n+1)/2 for odd n (also the minus rail on positive nonrepeating segments). For any such segment, odd q≥1, positive progression x+qj (0≤j<H, integer H≥2), write P(H,q) for the number of its sites visited. Set
[
p=\log_3 2,quad \theta=H_2(p),\quad \lambda=\log(p/(1-p)),\quad \eta=\lambda/\log 3,\quad
\beta=\theta/(\theta+\eta),\quad \zeta=\theta\eta/(\theta+\eta).
]
Here natural logs except in H_2. Uniformly in the location, segment and modulus,
[
P(H,q)\ll\min\left(H,\frac{H^\theta q^\zeta(1+\log q)^\beta}{(\log(2+H))^{3/2}}\right).
]
Numerically theta=.949955527188, eta=.488077132094, beta=.660593847474, zeta=.322420750554. In particular if q≤H^(delta) with fixed delta<.155214801546, the visited fraction tends uniformly to zero. Merely applying interval occupancy to length qH would cost q^theta instead. This is a bound on candidate visited sites, not on which progression converges.

## Proof
Use the [consolidated sharp translated-window result](https://github.com/eliottcassidy2000/each-problem/commit/c80482374091b2fbb46f221e72f1dcba3d366ba9) and its [two-ended moving-barrier proof](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-fibonacci-mark-sharp-entropy-orbit-occupancy.md). The latter gives for arbitrary nonrepeating segments capacity F(L)≪(1+L)^theta/(log(2+L))^(3/2); use the finite version by excluding at most k terminal sites in its induction. Its elementary moving-barrier lemma for the centered Bernoulli walk and the reflected walk has uniform bound O_c((1+d)/sqrt(k)) from any nonnegative initial credit d.

Put k=floor(log_2 H). Odd q means each length-k parity word picks one residue of j mod 2^k, hence at most two candidate sites on this progression, irrespective of location. Write a_t for odd count at time t and S_t=a_t-pt. Choose d≥0, c>1/theta fixed. Charge a word at its first crossing below
[
-d-c\log_3(1+\min(t,k-t)).
]
For each fixed t and exact a_t, the images of starts on the progression lie in one interval of length at most qH·3^{S_t}+2(3/2)^k. Injectivity of that fixed iterate on the segment charges the entire cohort to F of this length. Crucially we do not multiply endpoint and source spacings or claim variable-time injectivity.

Let U=qH 3^{-d}. For the moment require d≤log_3 q, so U≥H. The first term of the image length is ≤U (1+min(t,k-t))^{-c}3^{-i} on layer i≥0 below the maximum crossing count. The sum of these normalized theta powers is O_c(1) by summability at the two ends and the geometric layer series. For intervals with total length ≥H^v (fixed log_2(3/2)<v<1), the logarithmic denominator is uniformly comparable from below to log H. All O(k²) carry terms and remaining intervals of length O(H^v) cost O(k² H^{v theta}), negligible relative to H^theta/log^(3/2) H. Using (u+v)^theta≤u^theta+v^theta thus gives total charge O(U^theta/k^(3/2)), uniformly including d growing with q.

For the uncharged words tilt to iid Bernoulli(p). At fixed terminal surplus s≥-d, the first third must survive the logarithmic barrier from buffer d; the last third read backwards/reflected from the endpoint must survive one from buffer d+s. The middle independent third must hit the exact remaining odd count. The moving-barrier bound and largest binomial atom give likelihood at most C(1+d)(1+d+s) k^(-3/2) for this specified terminal surplus. The number of equally weighted original words is obtained by multiplying by 2^(theta k) exp(-lambda s). Sum over terminal values s of lattice spacing one, starting at -d, to get O(2^(theta k) exp(lambda d)(1+d) / k^(3/2)). The sum converges uniformly even if d is large, since the reflected buffer is measured from -d, not from zero. At most two progression sites per word; at most k trailing omissions are negligible. Hence
[
P(H,q)\ll H^\theta k^{-3/2}\left[q^\theta3^{-d\theta}+(1+d)3^{d\eta}\right].
]
Take 3^d=(q^theta/(1+log q))^(1/(theta+eta)) if that exceeds 1, otherwise d=0. This lies in [1,q]. Both terms are O(q^zeta(1+log q)^beta); the bounded q clamp changes only a constant. Replace k by log(2+H) and take the trivial H bound. QED.

## Dyadic extension and open step
For a progression of stride q=2^u q0, q0 odd, every candidate has the same first u shortcut parity bits. If there are a odds in that common word, its image is exactly a progression of H sites of odd stride 3^a q0. Apply the proved bound there and charge at most u terminal sites on finite segments. This shows the relevant penalty is the *actual* odd-count a, not the valuation u alone. On a nonrepeating infinite orbit no terminal charge is needed.

This builds on three independent archive lenses: [named displacement spacing](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-dynamic-ternary-endpoint-occupancy-logarithmic-gain.md), [rotation gate](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/ramanujan_collatz_rotation_survivor_dyadic_displacement_gate.md), [finite endpoint aliases](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-fixed-endpoint-phases-hide-linear-many-broken-gaps.md). The first identifies the right primitive spacing; the latter two show why one cannot identify arbitrary formal rotations or count distinct interiors from endpoint phases. The other-agent sharp occupancy argument is essential for the low-cohort side. A stronger q penalty would require retaining joint endpoint residue information without paying for all q possible carries. In particular an actual infinite counterexample is not excluded by this sparse occupancy condition.
