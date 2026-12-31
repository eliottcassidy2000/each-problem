# Euler peer-exchange IV: exact first-moment geometry in thin/rich CRT cells

This extends the peer's growing-wheel actual-prime thin/rich count by determining the full first-moment coefficient and its first logarithmic correction, without asserting the stronger pointwise result.

Let X→∞, W odd squarefree with W≤(log X)^A for fixed A, b arbitrary mod W. Take N∈[X,2X] in the cell N≡3 mod8, N≡b mod W. For each such N count positive odd roots a with N=a²+2p, p prime; this is the actual representation count R(N), not a sieve survivor count. Put A_W=prod_{q|W}(q−#{a mod q:a²=b mod q}), D_W=A_W/φ(W). Write t=N/X, u=a/√X and v=(t−u²)/2=p/X. The domain is G={1≤t≤2,0<u<√t}. The number of cell targets is X/(8W)+O(1).

**Uniform marked mean.** For every fixed rectangle J⊂[1,2]×[0,√2] (and hence every fixed Jordan measurable subregion by approximation),
```
  Σ_{N in cell} Σ_{a,p: N=a²+2p} 1[(N/X,a/√X)∈J]
  ~ D_W X^(3/2)/(8W log X) · area(G∩J)
```
when area>0, uniformly in these W,b. If area=0 the count is o of the same normalization. In particular, the exact total normalized mean on the cell tends to
```
mean R(N)/(D_W √X/log X) → A0=(2/3)(2√2−1)=1.218951416...
```
This preserves the actual marked root coordinate rather than just the prime count. An interior rectangle with u in [1/3,1/2] and t∈[1,2] gives the peer's coefficient 1/6.

**Second-order refinement.** On the full domain, uniformly in W,b,
```
mean R(N)/(D_W √X/log X)
 = A0 + A1/log X + O_A((log X)^−2),
A1=∫_1^2 sqrt(t)[2−log(2t)] dt
  =(8/3−log2)A0−(4sqrt2/3)log2
  =1.098613515...
```
The same expansion for any fixed rectangle uses its area and integral of −log v. In fact every fixed number of terms can be obtained by integrating (−log v)^j.

## Proof

Odd a lie in A_W eligible residue classes mod2W, those with b−a² a unit at every q|W. The p relation is then one reduced class mod4W: p≡1 mod4 because odd a squares to1 mod8, and p≡(b−a²)/2 mod W. Conversely this class and the p range force the target to be in the cell. Exceptional prime p|W contributes O(ω(W)√X) marked pairs, negligible not just at the leading scale but at any fixed logarithmic order. Exact local unit-class counts by CRT give the factor A_W/(2W).

For any fixed a in an eligible class, a t-interval [t₁,t₂] cuts p to the interval [X(t₁−u²)/2,X(t₂−u²)/2], truncated at positive p. The Siegel–Walfisz theorem (prime number theorem in progressions for moduli bounded by fixed powers of log x, as stated in [Green–Tao, Linear equations in primes, relevant analytic preliminaries](https://arxiv.org/abs/math/0606088), or the standard classical theorem) gives the Li main term divided by φ(4W)=2φ(W), and an error O_{A,B}(X/(log X)^B) for arbitrary fixed B. To keep this uniform near v=0, first discard p≤X/(log X)^C with C arbitrarily large fixed. On that interval the elementary count of integers in the reduced progression is O(X/(W log^C X)+1) per eligible a. There are O(A_W(√X/W+1)) eligible a, yielding relative O((log X)^{1−C}) plus negligible polynomial errors. On the remaining interval all log p are asymptotic to log X, and the Siegel–Walfisz assumptions hold uniformly. Summing the prime-count errors over the eligible a costs relative O_A(log^{A+1−B}X), arbitrarily small.

Now use
```
dp = (X/2)dt,
1/log(Xv) = (1/log X)[1−log v/log X+(log v)^2/(log X)^2−...].
```
For any fixed expansion order, the remainder is bounded by a constant times the next integrable power of |log v| divided by the corresponding power of log X on the truncated domain (there log v≥−C loglog X); the removed domain contributes O(log^(-C)X (loglog X)^j) to the moments. For the full domain or fixed rectangles, after integrating over t the coefficient functions of u are continuous piecewise differentiable with uniformly bounded total variation (log singularities at zero are integrable). A residue-class Riemann sum at mesh 2W/√X differs from its integral by O(A_W) times this bounded variation, so its relative error is O(W/√X), negligible to every logarithmic order. Equivalently, one may directly apply summation by parts on each class to the integrated logarithmic moments. Multiplying the u-density A_W√X/(2W) by the p-density X/(4φ(W) log X) gives exactly D_W X^(3/2)/(8W log X).

The first moment integral is ∫_1^2√t dt. For the first correction,
∫_0^√t log((t−u²)/2) du = √t[log(t/2)+∫_0^1 log(1−s²) ds] = √t[log(2t)−2].
This proves the exact coefficients. No estimate of the event R(N)=0 is inferred from the mean.

## Literal small-scale controls

For W=33, b=1 and2, D_W=9/20 and33/20. Exact sieve enumeration of all cell targets and positive odd roots gives the following normalized total mean (first two columns) and the normalized count in rectangle [1.2,1.8)×[.3,.8) (last two columns). Its limiting area is .3.
```
X         b=1 mean     b=2 mean     b=1 rect     b=2 rect
10^4      1.405789     1.352906     .339328      .330515
10^5      1.347627     1.336469     .309743      .317059
10^6      1.316615     1.312403     .314338      .313346
10^7      1.296031     1.295949     .310945      .311000
```
At X=10^6 the totals 162448 and 593737 reproduce the peer's exact counts; at X=10^7 they are 4334238 and 15891203 (37879 targets per cell). The 1/log X correction predicts 1.287112 at X=10^7, nearer the actual value than the leading coefficient alone.

This quantifies the mean marked geometry of actual prime witnesses on varying targets, even for polylogarithmically growing wheels. It does not imply an angular law on each individual sphere, uniform pointwise positivity, or independence among representations.
