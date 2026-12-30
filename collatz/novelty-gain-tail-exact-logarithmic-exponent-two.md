# The exact logarithmic exponent of Collatz inverse gain is two

**Theorem.** For the maximum legal shortcut inverse gain G on ternary Haar space, there is an absolute c>0 such that for every t≥1,
    c/(t² sqrt(log(2t))) ≤ π(G>t) ≤ t^-2.
In particular lim_(t→∞) log π(G>t)/log t=−2. The upper inequality is the known prefix-free squared-gain bound (see [Weaver, Paper178/v1, Eq.3](https://rstation.ai/problems/collatz/papers/178/v1)); the lower inequality is a direct address-multiplicity argument. It supersedes the limiting-exponent question left by the [twelve-digit finite policy](https://github.com/eliottcassidy2000/each-problem/commit/aec5a21aed0c63cebf12669da6426895895e027c). No hypothesis on convergence or on natural-density transfer is needed for the Haar statement.

## 1. The tilted word and its compact real register
For a chronological accelerated odd word w=(a_1,...,a_k), a_i≥1, put S_j=Σ_(i≤j)a_i, S_0=0, A=S_k. Its forward affine formula is
    y=(3^k x+C_w)/2^A,
    C_w=Σ_(j=0)^(k−1)3^(k−1−j)2^S_j.
It gives a legal shortcut reverse word on exactly the root cylinder y≡2^(-A) C_w mod3^k. Every positive target in the cylinder has a positive integer ancestor (legal intermediate inverses are positive). Its gain is g=3^k/2^A.

Give the a_i independent geometric law P(a_i=a)=3/4^a. The word probability is exactly 3^k/4^A. Mean a_i=4/3 is strictly below log₂3. The essential real register is
    C_w/3^k=(1/3)Σ_(j<k) 2^S_j/3^j.
It is tight under this law, and remains uniformly tight even after fixing A near its mean. We prove the latter claim with the required local-clock precision.

## 2. Fixed-cost bridge lemma
Let μ=4/3 and choose a constant α with μ<α<log₂3. There exist constants B,c0>0 such that for all sufficiently large k and every integer A with |A−μk|≤C0 (any fixed C0),
    P(S_k=A, a_1=2, C_w≤B 3^k) ≥ c0/sqrt(k).

Details. The local mass P(S_n=M)=binom(M−1,n−1)3^n4^(−M). Stirling at M=μn+O(1) yields ≥c1/sqrt(n). Also sup_M P(S_n=M)≤C1/sqrt(n+1), uniformly including n=0 after increasing C1. For example Fourier inversion gives this upper bound from the geometric characteristic function φ(θ)=3e^(iθ)/(4−e^(iθ)), whose modulus on [−π,π] is bounded by exp(−c2 θ²). These estimates require no arithmetic mixing input.

Fix a_1=2. The remaining n=k−1 variables have total M=A−2=μn+O(1). Write R_j for their partial sums. By the strict drift margin choose θ>0 with r=E exp(θ(a−α))<1. An ordinary Chernoff bound gives
    P(R_j>αj+b)≤ r^j exp(−θb).
After conditioning on the exact total M, independence of the remaining tail and the two local-mass estimates give
    P(R_j>αj+b | R_n=M)
      ≤ C sqrt(n+1)/sqrt(n−j+1) · r^j exp(−θb).
Summing over 1≤j≤n is bounded by C' exp(−θb) uniformly in n: through n/2 the square-root ratio is bounded, and above n/2 the geometric decay absorbs n sqrt(n). Choose b constant to make this <1/2. Thus conditionally with probability at least 1/2, for every j≥1 the full word satisfies S_j≤αj+b+2−α (and S_0=0). Its real register is bounded by the single convergent geometric series with ratio 2^α/3<1. This supplies B. Multiplying by P(a_1=2)=3/16 and the local total probability proves the lemma.

## 3. Address collisions at a fixed cost are bounded
For a fixed k,A, distinct chronological words have different integer C_w. Recover the word from C_w by subtracting the first term 3^(k−1), then taking the 2-adic valuation of the remaining expression to recover S_1, its unique least exponent. Subtract 3^(k−2)2^S_1 and continue. The last a_k is recovered from A. This is the [curried affine-register freeness](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md), used here as a collision bound rather than a uniqueness claim across all clocks.

For words in the bridge lemma, C_w lies between 0 and B3^k, so any congruence class of C_w mod3^k contains at most floor(B)+1 distinct words. Since A is fixed and 2^A is a ternary unit, the same bound holds for root cylinders. This is the missing joint-mark constraint: no independence or disjointness is assumed before this literal collision count. The bridge lemma contains at least
    c0 4^A/(3^k sqrt(k))
words because each word has the same probability. Their distinct root-cylinder union has measure at least
    c3 4^A/(3^(2k) sqrt(k)) = c3/(g² sqrt(k)).
The condition a_1=2 is unnecessary for this lower bound but keeps one named chronological endpoint mark; dropping it only enlarges the word bank.

## 4. Match any gain threshold at an exact cost
Let δ=ln3−μ ln2>0. For large t choose k=ceil(ln t/δ) and A=floor(k log₂3−log₂t)−1. Then |A−μk| is bounded independently of t and t<g=3^k/2^A<4t (in fact g≥2t). Apply the bridge count above. Since k=O(log t), this gives c/(t² sqrt(log t)); adjust c downward for the compact interval of remaining t by the simple all-odd inverse cylinder. The upper bound t^-2 is the standard squared-gain argument (first-crossing words under independent E,O weights 1/4,3/4 are prefix-free and each legal cylinder has weight divided by gain²). The matching logarithmic exponent is now proved.

## Corollary for the unit-shell novelty holes
Use the [28/13 common transportation theorem](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy-collatz-half-circle-thirteen-digit-twenty-eight-thirteenths-sharp-overhead.md) as in the preceding hole theorem: transport any depth-k unit ball to a Haar endpoint with gain g≥3^k/2^((28k+45)/13). The newly proved tail ensures
    μ(B∖{G=1}) ≥ c4 μ(B)^(1+2 q)/sqrt(1+k),
    q=(28 ln2/13−ln3)/ln3.
Thus absolute hole exponent 1+2q=1.717851246… up to the displayed logarithmic loss, rather than the finite-policy 1.733. The positive transport bound is a named independent input for this corollary; the main gain-tail theorem does not need it. This is about past ancestry on unit roots, not about infinite first-meeting component minima or ordinary Collatz truth.

The actual remaining analytic question for the gain tail is whether the square-root logarithmic loss can be removed (positive lower limit of t²π(G>t)), not its logarithmic exponent.
