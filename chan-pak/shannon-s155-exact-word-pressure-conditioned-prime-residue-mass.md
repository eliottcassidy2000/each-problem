# S155: exact mixed-word height exponent, full-state injectivity, and conditioned congruence mass

Rotation 65/5413. Source [S155 sparse family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/sparse/NOTE.md) proves an upper exponent ≈0.28452464 using minimal per-letter expansion17 and8. [S155 four-prime orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md) proves synchronized residue coverage at four primes; [S154 continuation](https://github.com/eliottcassidy2000/each-problem/blob/1f4816b73ca1049df66abf93297fff69f971f44a/chan-pak/shannon-s154-all-good-prime-mixed-prefix-strong-approximation.md) extends it to every modulus coprime to30. The new result is a sharp two-sided exponent for *distinct full physical states*, a rigorous numerical bracket for that exponent, the same two-sided growth in every fixed attainable state-residue class, and a lower exponent for distinct scalar outputs. No prime-infinitude claim.

## 1. Disjoint projective branches give full-state injection

Use row actions A=[[11,18],[4,7]], B=[[5,8],[2,3]], state z=(Y,X), ratio r=X/Y. The two actual maps on r are

    g_A(r)=(18+7r)/(11+4r),     g_B(r)=(8+3r)/(5+2r).

For all positive r, g_A(r)>18/11>8/5≥g_B(r); the ranges are disjoint. In fact I=[1559/1000,168/100] is an invariant closed interval for both (check the two endpoints using their derivative signs + and −), and after either first step from z0=(25,34) the ratio lies in I. The seed ratio34/25 is outside I. Hence every nonempty history's final ratio identifies its last letter exactly, and applying the indicated rational inverse determines its predecessor. This stops precisely at the seed; equality of full states implies equality of finite words. Distinct physical prefix words thus yield distinct full (Y,X) states, even before retaining B parity. This does not show scalar Y injectivity. Independent diagnostic: among all 1,048,576 even-parity words of lengths0..20 no equal Y was observed, but we neither infer nor use an all-length scalar injection.

## 2. Exact pressure and count at every height (not just an upper exponent)

For any starting ratio r0∈I use normalized row (1,r0), and for a word w let f(w) be its final Y. If A_w is the matrix product of that chronological word, then f_r(w)=α_w+β_w r, where its first column is (α_w,β_w). For every nonempty word α_w,β_w>0. For any r,s∈I:

    D^(-1) ≤ f_r(w)/f_s(w) ≤ D,    D=U/L=(168/100)/(1559/1000).

The same holds for empty word. Because the actual intermediate ratio stays in I, f(wv)/(f(w)f(v)) lies in [D^(-1),D]. Also each letter grows Y between fixed constants a>1 and b<∞, for instance a=8, b=18. This follows immediately from 11+4r and5+2r on I.

Define Z_k(t)=Σ_|w|=k f(w)^(-t), for t≥0. The quasi-multiplicativity gives

    |log Z_(k+l)(t)−log Z_k(t)−log Z_l(t)| ≤ t log D.

Subadditivity and superadditivity applied after respectively adding and subtracting t log D give the existence of P(t)=lim log Z_k(t)/k. For completeness, for each fixed k apply the displayed inequality at multiples of k and let the multiplier grow; this yields |log Z_k(t)−kP(t)|≤t log D. Growth bounds imply

    P(t)−v log b ≤ P(t+v) ≤ P(t)−v log a   (v≥0).

So P is continuous strictly decreasing, P(0)=log2, and it has a unique zero δ. At t=δ EVERY Z_k lies between D^(−δ) and D^δ.

Here is a stopping-tree proof of exact Θ height growth at δ. At depth N assign each word probability proportional to f(w)^(-δ). For a fixed finite prefix u, sum its descendant weights and use quasi-multiplicativity and the uniform bounds on Z. The resulting cylinder probability, uniformly for N≥|u|, lies between D^(−3δ) f(u)^(-δ) and D^(3δ) f(u)^(-δ). By successive subsequences on the countable tree of prefixes take a consistent limiting probability measure on infinite words (or use the consistent finite cylinder masses directly).

For T≥1 stop each infinite word at the first prefix with f(w)>T. Its weight is at most bT, since last-letter growth≤b. The stopped leaves form a finite complete prefix code, their probabilities sum to1, and each probability is bounded above and below by constants times T^(−δ). Thus number of leaves is Θ(T^δ). The whole stopped tree is full binary, so number of internal nodes is leaves−1. The internal nodes are exactly the words with f(w)≤T, because every letter increases f. Consequently

    #{w:f(w)≤T}=Θ(T^δ)                                   (A)

for ALL T≥large, not merely an upper bound at exponents larger than δ. Constants depend on the chosen fixed start but δ does not (bounded ratio for all r in I). For the actual seed, split nonempty words by their first letter and use its new ratio in I and its fixed first multiplier. Together with §1 this proves Θ(T^δ) DISTINCT FULL STATES (Y,X) with Y≤T.

## 3. Exact block brackets and a rigorous numerical certificate

For every block length k define δ_k^− and δ_k^+ respectively by

    Σ_|w|=k (α_w+β_w U)^(−δ_k^−)=1,
    Σ_|w|=k (α_w+β_w L)^(−δ_k^+)=1.

Repeating arbitrary length-k blocks, or comparing their partition sums at multiples of k, gives δ_k^−≤δ≤δ_k^+. The interval width is ≤ δ_k^+ log(D)/(k log a): at a fixed exponent ratio bounds cost at most D^t, and the block weights contract by at least a^(−kv) when increasing t by v. Thus these are convergent exact brackets; no estimate from a fitted eigenvalue of an average matrix is needed.

For k=8 (256 matrices) we certify

    0.281 < δ < 0.2816.

Let K=10^9, rational cost C=(den α+num β)/den, trial exponent a/b. Compute floor(K C^(−a/b)) by comparing integers l^b(den α+num β)^a ≤ K^b den^a. At δ_test=281/1000 using U=168/100, sum of floors is 1,002,776,916 >K. At δ_test=176/625 using L=1559/1000, sum of floors is 999,092,686 and adding256 (rounding bound) yields 999,092,942 <K. This proves the strict bracket using integer powers only. Double-precision diagnostics at k16 give roughly [.2812551746,.2814610512]; these are not used for the certified numerical inequality. Each lower/upper block root is a well-specified monotone computable real, and their common limit determines the exponent exactly.

Replay of the integer certificate:
```python
A=(11,18,4,7); B=(5,8,2,3)
def mul(a,b): return (a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3])
words=[(1,0,0,1)]
for _ in range(8): words=[mul(w,g) for w in words for g in (A,B)]
K=10**9
def floor_sum(a,b,num,den):
    bound=K**b*den**a
    result=0
    for w in words:
        D=(den*w[0]+num*w[2])**a
        lo,hi=0,K+1
        while hi-lo>1:
            m=(hi+lo)//2
            if m**b*D<=bound:lo=m
            else:hi=m
        result+=lo
    return result
assert floor_sum(281,1000,168,100)==1002776916>K
assert floor_sum(176,625,1559,1000)==999092686 and 999092686+256<K
```

## 4. Height-conditioned residue mass and scalar lower bound

Fix any modulus M coprime to30. The independently proved S154 group theorem gives a transitive primitive-pair orbit with both B parities. For any prescribed primitive pair and prescribed parity, all current reachable states admit a positive repair suffix of length at most some L_M: the finite marked orbit graph is strongly connected, since generators are invertible and their inverses have positive realizations. Choose one such suffix deterministically per current residue state, and multiply height by at most b^(L_M) (up to the fixed initial step). Different original histories can merge into the same repaired word only if they were prefixes of that word, of lengths in an interval of at most L_M+1 possibilities. By (A), for each fixed target residue pair/parity, the number of DISTINCT actual full states of height≤T with that target is Θ_M(T^δ). This is not equidistribution with an explicit leading constant; constants may depend on M and the target; it is a uniform-in-height two-sided growth exponent for each fixed reachable target, strictly stronger than infinitude of a congruence class.

For any target H residue mod M select a primitive even pair by prescribing X≡1 and required Y (affine companion H=3Y+20, or separately 3Y+22). The modulus is coprime to3. Let R=ord(A mod M); if M=1 choose R=1. From each such state consider two scalar reads

    H0=3Y+c,    H1=3(αY+βX)+c

with c=20 or22, (α,β) the first column of A^R, β>0. The second read corresponds to appending the actual q-only positive block; it preserves parity and the original full residue. They are both actual companion counts in the SAME scalar residue class and are ≤C_M T. The ordered pair determines the full state uniquely (solve first for Y, then X). If there are F_M(C_MT) distinct scalar outputs in that class up to C_MT, then at most F_M(C_MT)^2 such pairs. Combining with (A) gives the rigorous two-sided scalar count bounds

    Ω_M(T^(δ/2)) ≤ F_M(T) ≤ O_M(T^δ).

The exponent δ for scalar counts would follow from full scalar injectivity or a subpower collision bound, which is not established. The two-read lower bound does not assume either. It gives nontrivial growth of distinct integers in every fixed congruence class despite the severe sparse global support. The original S155 almost-all-primes exclusion in each reduced class still follows, now with upper exponent δ rather than any σ>0.28452464. No simultaneous-primality conclusion.

## 5. Archive dictionary

* [S154 group orbit](https://github.com/eliottcassidy2000/each-problem/blob/1f4816b73ca1049df66abf93297fff69f971f44a/chan-pak/shannon-s154-all-good-prime-mixed-prefix-strong-approximation.md) gives an exact finite-group lift; here bounded positive suffix lengths transfer it into a height-conditioned count. Local reachability and exact support are still separate.
* [S153 critical affine collision](https://github.com/eliottcassidy2000/each-problem/blob/615b7434c0e41e7c69ec03a120c3ed1a38250d6d/chan-pak/shannon-s153-critical-affine-collision-gap-and-fibonacci-normal-form.md): history pressure can overcount due to affine collisions. For the present two-dimensional projective address this issue is removed by disjoint ratio branches, but scalar projection may still collapse states.
* [S149 biased two-ended entropy](https://github.com/eliottcassidy2000/each-problem/blob/77f3a2a1b39b9274bd6061f53189b01272c23c6d/chan-pak/shannon-s149-fixed-weight-one-apex-entropy-and-extrema.md): common finite weight couples two ends; here the invariant ratio creates bounded distortion rather than iid scalar expansion. The stopping tree prices the actual height, not nominal word length.
* [Peer S269 fixed-score Moon CRT](https://github.com/eliottcassidy2000/each-problem/commit/69c684201a6af6f91b93072595adf59d3333c377) retains dyadic and 7-adic marks simultaneously but never hits multiples of7. Our fixed residue mass theorem depends on the full reachable orbit, not mere independent local tests. Its scalar lower bound uses two actual reads preserving a chosen residue and can be used as a test in other sparse carriers.

This is a precise sparse family theorem at height and congruence levels. No open global number-theory or tournament spectrum problem is claimed solved.
