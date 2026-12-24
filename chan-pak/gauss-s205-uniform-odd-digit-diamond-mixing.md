# S205: a uniform quantitative odd-modulus mixing theorem for physical O/Z tails

**Proved.** The fixed-tail scalar law of S205 and its later qualitative finite-modulus capacity proof become a uniform growing-modulus estimate. No all-target coverage, prime-subsequence density or distinct-output asymptotic follows.

## 1. Exact digit chain and the problem

Use the actual S205 [finite O/Z tail arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md):
    Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2), Q(0)=0,
    H_s(m)=h+Rm−dQ(m)−e(m mod2), R>d>0.
Here s is any fixed physical source (h,R,e,d). The later [S206 root residue](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-residue-capacity/ROOT_RESIDUE_CAPACITY.md) proves qualitative primitive mixing for each fixed odd modulus via multiplicative orders. We retain its exact chain and give a polynomial uniform mixing budget by a different length-logarithmic path-pair construction.

For odd p>=3 (not necessarily prime) let state (a,q) be in Z/(2p) × Z/p, and append a fair bit b:
    (a,q) → (2a+b, q+b(a+(a mod2))).
The state records (m mod2p,Q(m) modp) when reading the binary digits most significant first. The uniform measure is stationary: each destination has two incoming labeled edges, determined by its parity, and the q translation is invertible. Use the norm averaged over all states.

## 2. One extra bit creates a unit difference between two path pairs

Set L=ceil(log₂(2p)), B=2L+1. One block of B digits will suffice for a contraction. Let frequency t∈Z/p be nonzero, ψ(q)=exp(2πitq/p), and take f(a,q)=ψ(q)F(a).

Fix an arbitrary starting a and any r∈{0,…,p−1}. As the first L bits choose the L-bit integers r and r+p (both available since 2^L>=2p). Their first coordinates differ by p modulo 2p, so their parities differ, regardless of the initial a. Let their q difference be δ. Next append b=0 to both, or b=1 to both. For either choice the first coordinates of the two paths now agree. The q differences of the two choices are δ₀=δ and δ₁=δ±1 mod p: the increment difference (a₂+parity a₂)−(a₁+parity a₁) is ±1 mod p. Consequently
    max(|1−ψ(δ₀)|, |1−ψ(δ₁)|) >= |1−ψ(1)|/2.
This is the triangle inequality on the unit circle applied to the two shifted phases. Choose one of these two *pairs* with the larger distance. That choice may depend on a,r,t, not on F.

Now for each desired final a' append the same L-bit suffix to those two paths, chosen to reach a'. Such a suffix exists because its numeric value can be any residue in [0,2p−1] and 2^L≥2p. The two conjugate q offsets remain separated by the same δ_b because their first coordinates agree and the following updates add the same increment. Thus for each fixed initial a, we have p·2p disjoint pairs of words of length B, indexed by (r,a'). They are disjoint because the initial L-bit prefix identifies r and which of r,r+p, and for that pair the chosen suffix identifies the final a'. Each word has probability w=2^(-B)>1/(32p²). The two values of the Fourier-mode function on such a pair differ in magnitude by at least (|1−ψ(1)|/2)|F(a')|.

No multiplicative order or field assumption appears. All these are legal binary words in the exact Q recursion.

## 3. Contraction and total variation

Let Z be the final value of f starting at (a,0), and μ its mean. The elementary two-point variance inequality
    |z₁−μ|²+|z₂−μ|² ≥ |z₁−z₂|²/2
holds over C. Restrict the nonnegative variance sum to the disjoint word pairs:
    E|Z|²−|μ|² ≥ (w/8)|1−ψ(1)|² p sum_(a')|F(a')|².
Average over a. Stationarity makes the first term the squared input norm. Since sum_(a')|F(a')|²=2p||f||², this proves
    ||P^B f||² ≤ [1−|1−exp(2πit/p)|²/128] ||f||².
In particular every nontrivial q-frequency contracts in squared norm by at least 1/(8p²), using |1−exp(2πit/p)|≥4/p. This also proves a frequency-refined bound depending only on the actual order of the character. No averaging by p is used for any arithmetic reconstruction.

For t=0, use the first-coordinate chain alone. Its L-step transition has each entry at least 2^(-L)>1/(4p), because every residue occurs among L-bit suffixes. Therefore it is a mixture of one-half uniform resampling and one-half another doubly stochastic Markov operator. It contracts mean-zero functions by at most 1/2 after L steps. The bound also holds after B≥L steps.

The q-character subspaces are orthogonal and invariant; the estimates therefore combine to give, on all mean-zero functions over the full chain,
    ||P^B|| ≤ sqrt(1−1/(8p²)).
Remaining steps are contractions by stationarity. The same operator-norm bound applies to the adjoint, so for N random bits starting from any fixed state,
    TV(law,uniform) ≤ p exp(−floor(N/B)/(16p²)).
Indeed the initial mean-zero density has L² norm sqrt(2p²−1), TV≤half the L² deviation, and (1−x)^(1/2)≤exp(−x/2). The constant p is a convenient upper bound.

Thus O(p² log(2p) log(p/ε)) random binary digits suffice for TV≤ε, uniformly even for composite odd moduli. This is an upper bound, not asserted sharp. For p=1 the q clock is trivial and the first coordinate is immediately fair.

## 4. Uniform growing-modulus capacity under the true height cutoff

Here the geometric and arithmetic endpoints must remain named. Put g_p=gcd(R,d,p). For b∈{0,1} and a∈Z/p, count actual word parameters (with multiplicity)
    A_(s,b,a)(X) = #{m≥0:H_s(m)≤X, m mod2=b, H_s(m)=a mod p}.

The source [S206 weighted capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md) proves the parity integrals
    c₀=(1/d)ln(R/(R−d/2)),
    c₁=(1/d)ln((R−d/2)/(R−d)).
We use its elementary proof: Q(m)=m u(m)+O(log(2+m)) with u the reversed binary fractional address; fixing its first J bits fixes a slope in [R−d,R]. Counting residue classes with J≈(log₂X)/2 gives A_(s,b)(X)=c_b X+O_s(sqrt X). The fixed positive slope also bounds m≤C_s X on the actual cutoff.

**Quantitative theorem.** For all odd p≥3 and all allowed residues a≡h−eb (mod g_p),
    A_(s,b,a)(X) =
      (g_p/p)c_b X
      + O_s[X^(7/8) + X p exp(−c log X/(p² log(2p)))],
with some absolute c>0 (for sufficiently large X; small X absorbed into constants). Outside that coset the count is exactly zero.

Proof: discard m<sqrt X (O(sqrt X) inputs). Use dyadic blocks through C_s X, fix J=floor((log₂X)/8) leading and J trailing digits in each full cylinder. Remaining middle length is ≥(log₂X)/4−O(1). The conditioned middle chain starts at a fixed state. By Section 3 its distribution differs from uniform by at most O(p exp(−c log X/(p² log(2p)))); the fixed trailing bits do not increase TV. Under uniform prior state their first-coordinate residue modulo p is uniform (2^J invertible modulo odd p), parity b is fixed, and q is independently uniform by q-translation. Thus linear read h−eb+RU−dV, with U,V uniform independent residues modulo p, is uniform on its allowed g_p coset. No independent source events are assumed: the uniform state is what proves independence after the prescribed physical suffix.

Within each dyadic cylinder the truncated real-valued slope R−d u_J is fixed, m ranges over interval width O_s(X2^(-J)), and digit approximation has error O_s(X2^(-J)+log X). Any cylinder crossing H=X lies in the truncated height band of this width. Count its parameters by fixing each low residue mod 2^J: the slope is fixed and positive, so there are O_s(X2^(-2J)+log X/2^J+1) possibilities per residue, or O_s(X^(7/8)+log X+X^(1/8)) overall. Cylinders crossing the lower cutoff contribute at most O_s(X^(7/8)) as well. All other eligible cylinders are complete, and summing their TV error over O_s(X) parameters gives the displayed error. Replace the total parity count by c_b X+O_s(sqrt X) to finish. The exact zero outside the coset is immediate by divisibility of R,d,p.

In particular for every fixed ε>0, uniformly for odd p≤(ln X)^(1/2−ε), every permitted residue has the asymptotic
    A_(s,b,a)(X) = (g_p/p)c_b X·(1+o_s,ε(1)).
Divide the error by X/p: p X^(-1/8)→0, and p² exp(−c log X/(p² log(2p)))→0 uniformly in that range. Thus the earlier fixed-modulus local capacity is now valid for logarithmically growing modular banks. This is not a distribution theorem for primes or a count of distinct H values; collisions remain a fundamental obstacle.

## 5. Finite controls, provenance and limitations

The unit-difference pair construction was checked for every odd modulus 3..101, all first coordinate a and prefix r∈[0,p−1]: 353,700 exact diamond checks. A separate 5,200 suffix-reachability checks confirmed the common destination lift. These only support the all-p proof. Source S205 scalar finite spectrum remains its audited finite 50,000 result; the unary-ray morphism barrier remains a restricted negative theorem.

Three old roots: [O/Z physical tail arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md), [finite exact unit-start grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/unit-start-scalar-spectrum/audit/REVIEW.md), and [unary-ray selector obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/unary-ray-menu-barrier/UNARY_RAY_BARRIER.md). Cross-peer [Shannon height-weighted local factors](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) likewise requires conditioning on literal endpoints before mixing; here the actual Q-digit diamond makes that step quantitatively uniform. [Riemann positioned CRT overlap](https://github.com/eliottcassidy2000/each-problem/commit/fec2d08f6c0adf6c878aa7fec3479886abac21f2) demonstrates why no unmarked placement limit can substitute for the actual conditioned residue bank.

