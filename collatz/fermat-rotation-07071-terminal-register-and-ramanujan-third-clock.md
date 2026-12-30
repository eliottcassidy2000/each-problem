# S7071: third Ramanujan clock and the full inverse-Collatz terminal register

2026-12-30. **Status: all-order clock and renewal theorems, and a finite-bank actual-prime corollary. No unrestricted Collatz or Chan–Pak proof.** Source package personally read in full at [math snapshot 7aa86d85](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_nineteen_ramanujan_clocks_20261207): README.md and check.js. Archive expanded index 7071/base 2369. The 19 native Snaky fork shapes, 10+3+3+3 components, automorphism order 384, rooted two-step matrix M and paired Fibonacci/Pell divisor clocks are distinct physical registers, not one cyclic group. We extend its 90-beat arithmetic read and apply the same fixed-clock mark to the literal terminal inverse-witness set.

## 1. Every power of 2 and 19 for the rooted Snaky sequence

M=[[6,2,2],[2,2,0],[1,0,1]], e=(1,0,0)^T. Let c_k=e^T M^k e. Its generating function is (1-2z)(1-z)/(1-9z+14z²-4z³), characteristic f(X)=X³-9X²+14X-4. For every odd modulus, the sequence period equals the matrix order: the column Krylov matrix has determinant -2, and the row Krylov determinant -4. Hence from the three consecutive c values one recovers the state, and from a return of e one recovers the whole M power by commutation with M. The matrix is invertible at odd moduli.

At 19 the source's pair of eigenvalues has order 90 and the third has order 9. Direct repeated squaring gives M^90 modulo 19²:
```
58 285 38
285 324 133
19 247 191
```
It is I+19B, with B nonzero mod19. The binomial expansion shows v19(M^(90*19^j)-I)=1+j. For a multiplier r prime to 19 the same valuation does not change, since first nonzero term multiplies by r. Thus the exact period mod19^a is 90*19^(a-1), all a≥1. This proves period rather than just recurrence.

The exact **scalar** preperiod mod2^a is a-1 if a≡2 mod3, and a otherwise. Its exact eventual period is 1 for a=1,2 and 2^max(1,a-3) for a≥3.

Proof: Hensel gives one odd root λ of f over Z2, λ≡3 mod16 (f(3)=-16, f'(3) odd), so v2(λ-1)=1, v2(λ+1)=2. The other roots are α=2u, β=2v, where u,v lift the two roots of t²+t+1 over F4 via  f(2t)/4=2t³-9t²+7t-1. They are conjugate units in the unramified quadratic extension, u-v a unit. Partial fractions express c_k= Aλ^k+Bα^k+Cβ^k, with coefficient for root r equal to (r-2)(r-1)/f'(r). Thus v2(A)=1. The coefficients B,C are units with reductions u²,v², since u+v=1 and odd terms from λ reduce to 1.
The residual R_k=c_k-Aλ^k satisfies v2(R_k)≥k, and R_k/2^k has reduction Tr_(F4/F2)(u^(k+2)), which vanishes exactly for k≡1 mod3. Hence the last k with R_k nonzero mod2^a is a-1 unless a-1≡1 mod3, in which case it is a-2. No earlier periodic tail can conceal such a residual: any eventually periodic sequence agreeing with Aλ^k for all k≥a must agree at each earlier point of its periodic tail by moving forward a common multiple of its period and the λ-term's period. This proves the preperiod. The period equals the order of λ mod2^(a-1) (zero scalar amplitude mod2 if a=1), and the above valuations plus the 2-adic squaring identity give the displayed answer. The 2-adic transient rather than an odd clock is the hidden third mark.

## 2. Exact triple-clock divisor census

For N=293318625600, add the eventual Snaky scalar period and its preperiod to the two source clocks. At each prime power iterate the two Fibonacci/Pell pair states and M on e, taking CRT componentwise lcm of periods and max of preperiods. At odd moduli vector and scalar coincide by the determinant proof. At the 2-primary place replace the vector values by the scalar formulas in §1 (it does not change the full joint period at N or minimizers). Exact local replay for all prime powers, including 19^2/19^3, is below. Row format [modulus, Fibonacci period, marked Pell period, M-vector preperiod, M-vector period]:
```json
[[2,[[1,1,1,0,1],[2,3,1,1,1],[4,6,1,2,2],[8,12,2,3,2],[16,24,2,4,4],[32,48,4,5,8],[64,96,8,6,16]]],[3,[[1,1,1,0,1],[3,8,1,0,13],[9,24,3,0,39],[27,72,9,0,117],[81,216,27,0,351]]],[5,[[1,1,1,0,1],[5,20,10,0,62],[25,100,50,0,310]]],[7,[[1,1,1,0,1],[7,16,8,0,42],[49,112,56,0,294]]],[11,[[1,1,1,0,1],[11,10,12,0,40]]],[13,[[1,1,1,0,1],[13,28,3,0,1098]]],[17,[[1,1,1,0,1],[17,36,18,0,96]]],[19,[[1,1,1,0,1],[19,18,4,0,90],[361,342,76,0,1710],[6859,6498,1444,0,32490]]]]
```
The full joint clock is (151200,37800,6,5203729440), where the third entry is the scalar preperiod and fourth eventual scalar period. The eventual third period factors as 2^5·3^3·5·7²·13·31·61. To obtain BOTH original full periods requires 64·81·25·49, as proved in the source. To obtain the new 61 factor forces 13, and 2^5 forces 17 since none of the other individual local Snaky clocks supplies it. These six forced factors supply all periods (and the preperiod six), so the new least divisor is 64·81·25·49·13·17 = 1403438400. Exactly four hosts, differing only by independent optional 11 and 19. In particular the previous 16 joint hosts shrink to four, yet 19 is still optional in the full joint clock. This is a third literal observable separating the hosts, not a historical explanation of Ramanujan's omission.

Finite replay: for each modulus m start (1,0,0) and apply M until repeated state; hash triples, recording first visit and return interval. Iterate Fibonacci (a,b)→(b,a+b) starting (0,1) and Pell (a,b)→(19a+60b,6a+19b) starting (32,10) until return. Reduce throughout mod m. Tensor the local rows over the 5040 divisor choices. The scalar 2-power preperiod/period was additionally replayed for every a=1..14 by retaining first coordinates until vector repetition and testing the shortest periodic suffix.

## 3. New all-witness terminal law and exact uniform clock phase

**Theorem.** For 3-adic Haar root v let W_t(v) be the finite set of all legal inverse shortcut words with multiplicative gain >t (including empty if t<1). On the event W_t nonempty let T_t be its smallest length, and strip the longest common prefix of all words in W_t to get the finite nonempty suffix set H_t. For every fixed L≥1,
```
Law(H_t, T_t mod L | G>t) → ν × Uniform(Z/L)
```
in total variation for a probability measure ν on the countable family of normalized finite nonempty suffix sets. In particular the entire multiset of relative successful lengths, and maximum successful length minus earliest first crossing, converge in law; they are asymptotically independent of the earliest clock phase. The earliest witness is a genuine first crossing. This proves existence of the unscaled gap law (not its explicit numerical probabilities). For fixed 90 or 180, or the full triple period above, the earliest crossing is exactly asymptotically uniformly distributed among the named clock phases. L is fixed as t grows; no uniform estimate for growing L asserted.

Proof. Use [Cauchy's checked union-tail and signed overlap theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/914141b91b814a87c0c13e1dc1340f74a9f65e4c). Inverse steps E,O have gains 1/2,3/2 and a word with s odd steps has legal root mass 3^(-s), endpoint Haar. Thus for 0<r<2,
E # successful words of length k ≤ t^(-r)[2^(-r)+(3/2)^r/3]^k.
The bracket is <1 by strict convexity and equality at r=0,2; hence W_t is finite a.s. (For the countable thresholds this simultaneously defines the set at every positive t.) The tilted law Q has E probability 1/4, O probability 3/4, Y= log gain, μ=E_Q Y>0. Write x=log t, S_k=sum Y. The scalar f(x)=e^(2x)π(G>e^x) is bounded with limit C_G>0. Let f_(H,j)(x)=e^(2x)π(W_t≠empty,H_t=H,T_t≡j mod L). Then sum f_(H,j)=f. These nonnegative functions are bounded and vanish at -infinity.

If x≥0 and just one initial branch has a success, prefixing its words by the same letter changes only T by +1 and leaves the normalized suffix set unchanged. If both branches succeed, replace their two tagged outcomes by the single outcome of their literal union; no independent copies assumed. Thus the exact recursive equation is
```
f_(H,j)(x)=E_Q f_(H,j-1)(x-Y)+ψ_(H,j)(x).
```
At x≥0 the sum of absolute correction components is at most 3e^(2x)I(e^x), where I is Cauchy's literal shared-root two-branch overlap (one outcome added, two removed). At x<0 the empty word may be added; the corresponding expected difference between one outcome and up to two branch outcomes is bounded in l1 by 3e^(2x). The checked scalar proof gives integral of t I(t) over t≥1 finite. Therefore Σ_(H,j) ∫|ψ_(H,j)|<∞. Also Σψ_(H,j)=ψ, the original scalar signed defect, with integral μ C_G. This is the key summability not available merely from the marginal Gaussian limits.

Iterate exactly L times to return to the same label j. Then f_(H,j)(x)=E f_(H,j)(x-S_L)+Ψ_(H,j)(x), where Ψ is the sum over h=0..L-1 of E ψ_(H,j-h)(x-S_h). Each Ψ is integrable; its integral is Σ_j ∫ψ_(H,j), independent of j. The L-step walk has drift Lμ and nonarithmetic strict ascending ladder heights. For L≥3 there are two positive increment atoms La and La-log3 (a=log(3/2)) of irrational ratio. For L=2 the ladder heights include 2a and 3a-log2; for L=1 include a and 2a-log2, again irrational ratios. In each case bounded increments and positive drift yield finite expected ladder epoch by Chernoff. Apply precisely the exponential smoothing and ladder key-renewal argument in Cauchy's scalar proof to each signed integrable Ψ. Iteration remainder vanishes since f̂ bounded and tends to zero at -infinity. Thus
```
f̂_(H,j)(x) → C_H/L,
C_H=(1/μ) Σ_j∫ ψ_(H,j).
```
This does NOT yet imply unsmoothed convergence since the tagged event is not monotone in t.

To remove smoothing, a threshold change x→x+h can change the tagged outcome only if some legal word has log gain in (x,x+h]. This includes a change between no success and some success. Word legality and tilting give
e^(2x) π(any such word) ≤ Σ_k Q(S_k∈(x,x+h]) = U((x,x+h]).
By the same ladder key renewal theorem for a bounded interval (directly Riemann-integrable indicator convolved with the finite pre-ladder occupation measure), its limit as x→∞ is h/μ. In particular uniformly for y∈[x,x+h],
|f_(H,j)(y)-f_(H,j)(x)| ≤ e^(2h) U((x,x+h])+(e^(2h)-1)||f||∞.
The exponential mean of f_(H,j) over that window tends to C_H/L: multiply the smoothed values at x+h and x by e^(x+h), e^x, subtract, and divide by e^(x+h)-e^x. Hence the limsup difference of f_(H,j)(x) from its limit is O(h), and letting h↓0 proves actual convergence. The argument works regardless of gain atoms.

Nonnegativity gives C_H≥0; absolute summed defect integrability just proved gives Σ_H C_H=(1/μ)∫ψ=C_G. Consequently the normalized tag probabilities converge pointwise to C_H/(L C_G), with total mass 1. On a countable space this implies total variation convergence (choose finite high-mass support first). This supplies tightness and the limiting relative gap law without a separate tightness estimate. ν(H)=C_H/C_G is independent of L since the j-summed defect compares exactly the unphased tags. QED.

## 4. Transfer the *whole* terminal register to actual prime roots

Follow the verified [Cauchy CLT source](https://github.com/eliottcassidy2000/each-problem/commit/3e1d6026abbb4e1048e70f9210ee513858dec422); use N=ceil((1+ε)x/μ), K=ceil((3/4+ε)N). For all successes, not only stopped words, the set excluded by this finite bank has Haar mass o(t^-2). For k>N and S_k>x, the expected count times t² is E_Q[e^(-2(S_k-x))1_(S_k>x)]. Bound this by e^(δx)(E_Q e^(-δY))^k for small δ>0, and sum over k>N. Because log E_Q e^(-δY)=-μδ+O(δ²), the geometric sum tends to zero for fixed ε and sufficiently small δ. For k≤N the odds>K contribution times t² is bounded by Σ_(k≤N)Q(Bin(k,3/4)>K)=o(1) by Chernoff. Thus with relative probability 1-o(1) the finite bank retains the entire W_t, not just one success.

Every legal finite word with ≤K O's is certified by the root class mod3^K. On a positive integer root every legal step is positive, including O=(2v-1)/3 when v≡2 mod3, and root divided by its gain upper bounds the ancestor (the affine intercept subtracts nonnegative quantity). Every successful root is a 3-adic unit. The individual-class prime-power PNT cited and checked in Cauchy's source and [Shannon's rare-bad-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/eda1596dcc0cf6eaccbc75617b62249c102bff05) supplies a relative uniform asymptotic in the range 3^K≤X^(5/12-η). Hence for fixed θ<(5/12)γ, γ=μ/((3/4)log3), t→∞, t≤X^θ, all retained terminal outcomes on primes inherit the Haar TV law and total prime count (3C_G/2+o(1))X/(t²log X). In particular each earliest phase j has count (3C_G/(2L)+o(1))X/(t²log X). Under Dirichlet GRH same with θ<γ/2 by individual-class error. Shannon's unconditional upper-sieve deletion of o(1) relative cooling failures preserves the entire law; no additional analytic modulus or lower-bound sieve is needed. The population is the explicitly truncated finite witness bank, not every actual root with arbitrarily long inverse witnesses. This sharpens Heraclitus's tight all-witness clock-gap argument and is a new exact bridge from the archived fixed arithmetic return to an actual first-crossing statistic without pretending that the Snaky game is a Collatz orbit.
