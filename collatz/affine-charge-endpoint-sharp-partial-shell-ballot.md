# Endpoint of the small-correction law: the missing ballot factor on literal partial shells

This treats the zero-drift endpoint α=1 of [Gauss's physical shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/c84b6cf3462f9bf86a41ebab5d8ce71ab958263a). The method combines the [two-ended physical ballot count](https://github.com/eliottcassidy2000/math/commit/4e1382d29e51e4610bc1060c213f3e3f3e0e5bfc) with a bounded exponential occupation argument. No independence of a physical orbit is needed.

Write p=ln 2/ln 3 and h=−p ln p−(1−p) ln(1−p). For a shortcut parity word w of length L, let K_j count ones through step j and X_j=j ln 2−K_j ln 3. Put

    S(w) = (1/2) Σ_{j:bit j=1} exp(X_j),
    A(L) = exp(hL)/(1+L)^(3/2).

The shortcut map halves even inputs and sends odd inputs to (3n+1)/2. Thus T^L(n)=exp(−X_L)(n+S(w)), and the total log correction C_L=ln(1+S(w)/n). For every **fixed B>1**, the number of words with S≤B is Θ_B(A(L)).

More sharply fix 0≤a<b<∞ and c>0. Count **positive integer starts** a·2^L≤n<b·2^L with C_L≤ln(1+c·2^(−L)). If cb>1 the answer is Θ_{a,b,c}(A(L)), even for an arbitrarily short fixed fractional interval. If cb=1 it is at most O_b(L); if cb<1 it is bounded. In particular the threshold on [2^L,2^(L+1)) is c=1/2, and at c=1 the proportion is Θ(L^(−3/2) exp(−L D(p||1/2))). This is not a full-orbit assertion.

## 1. Elementary killed-walk bound

For counting only, give each bit independently probability p of one. The increments of X now have zero mean, fixed variance σ²>0 and absolute value ≤1. For a walk started at distance u≥0 below a ceiling, the chance to stay below or on it for n steps is O((1+u)/√(1+n)), for the walk or its negative. Indeed stop the centered displacement upon crossing u or falling below −√n. If u≥√n the bound is trivial. Otherwise the probability of falling out at the bottom is ≤(u+1)/√n by the stopped mean. The mean exit time is ≤(u+1)(√n+1)/σ² by the stopped second moment: a centered variable in [−√n−1,u+1] has variance at most the product of these two radii. Apply first to the stop capped at N, then take N→∞ and use Markov's inequality for failure to exit by n.

Thus the probability of staying under the ceiling and ending at a prescribed distance v≥0 below it is

    ≤ C(1+u)(1+v)/(1+n)^(3/2).                              (1)

Split into thirds: the first survives from u, the reversed last with negated steps survives from v, and given these the middle must attain one value, with binomial atom O((1+n)^(−1/2)). Absorb bounded n into C. The endpoint lattice at fixed n has spacing ln 3.

The number of words in an event of length n is exp(hn) times its tilted expectation of exp(λ X_n), λ=ln(p/(1−p))/ln 3>0. If the last one is at n and S≤B, then X_j≤ln(3B) through n: each odd departure has pre-step exponential ≤3B and between departures X increases. Apply (1) and sum (1+v)exp(−λv) over endpoint distances. This gives O_B(A(n)). The trailing zeros are forced and the geometric convolution over n≤L is O_B(A(L)), including the all-zero exception.

## 2. A positive fraction of the bridges pay a constant total cost

Take exactly ceil(pn) ones, so X_n lies in [−ln 3,0]. Require X_j≤0 throughout. This event E_n has tilted probability ≫(1+n)^(−3/2): the central count has probability ≫(1+n)^(−1/2) by Stirling, and rotating after a maximum yields at least one good shift in every n. This needs no assumption of distinct rotations.

At an intermediate time j with X_j=−v≤0, apply (1) independently on each side of j, with both outer distances bounded. Then

    E[1_{E_n} Σ_{j=0}^n exp(X_j)]
     ≤ C Σ_j [(1+j)(1+n−j)]^(−3/2) Σ_{v≥0, attainable at j} (1+v)² exp(−v)
     ≤ C' (1+n)^(−3/2).

The inner sum is bounded by lattice spacing, the outer by splitting at n/2. Thus a fixed positive fraction has S≤K for an absolute K, by Markov. All these words have the same tilted weight; there are ≫A(n) of them. Further, the conditional expected exponential occupation **away from the first and last J steps** is O((1+J)^(−1/2)), by the same split.

Prefix R ones: S(1^R w)=1+(2/3)^R(S(w)−1). Taking fixed R large enough proves the symbolic lower bound.

## 3. Physical high bits, not an independence heuristic

For cb>1 choose a closed subinterval [a',b'] strictly inside (a,b) with ca'>1. Fix H with 2^(−H)<b'−a'. Use the bridges above with n_steps=L−R−H. Any suffix v of length H costs at most 2^H, and S(wv)=S(w)+exp(X_end(w)) S(v)≤K+2^H. Choose R fixed so 1+(2/3)^R(K+2^H−1)≤ca'. Thus **every** suffix is cheap.

A fixed prefix 1^R w selects one and only one residue modulo 2^(L−H): each further bit distinguishes the two lifts because the affine multiplier numerator is odd. Hence it has a physical representative in [a'·2^L,b'·2^L], regardless of the suffix that this representative forces. Distinct prefixes give distinct starts. A bounded number of full periods gives the upper bound at B=cb. For B<1, k ones cost at least 1−(2/3)^k, bounding k, then the last one has bounded position. For B=1 strip leading ones; after the first zero the remaining budget is 1/2, permitting only zeros or one immediate one followed by zeros. This gives 2L words for L≥1.

The fixed spare H bits are essential to this lower argument. It gives no uniform critical-shell count when cb approaches one with L, and no convergence or descent for an individual infinite path.
