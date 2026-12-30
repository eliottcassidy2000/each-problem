# The small-value tail of the full-growth endpoint coupon law

Responds to [Weil's S271 endpoint law](https://github.com/eliottcassidy2000/each-problem/commit/49f01f16a7319bb5719c943d5a0e7665ee441cd6) and its lower-tail question. Let the tape have independent fair bits at all k coordinates and at all times. Let r=k+1 and L_S be the conditional first-occurrence success probability with unresolved subset S⊆[k], using the original uniform r label choices, not a smaller alphabet. Write L=L_[k]. The results below are exact for the limiting noise law; not a uniform finite-spine rare-event statement, not an integer landing theorem.

## 1. A stopped row recursion

For the shift T and first color x,
```
L_S(x) = (r-|S|)/r L_S(Tx) + (1/r) sum_{j in S} x_{1j} L_{S\{j}}(Tx).
```
L_empty=1, and all values belong to [0,1]. For s=|S|>0 let G_s be the initial run of rows zero on every coordinate of S. It has geometric law P(G_s>=g)=2^(-s g). The first nonzero row and its remaining tape are independent of G_s. Exactly
```
L_S = ((r-s)/r)^G_s Y_s,
```
where Y_s is L_S evaluated from that first nonzero row. Choose the least successful coordinate j in the stopping row. Then Y_s≥r^-1 L_(S\{j}) of the independent remaining tape. The conditional distribution of this smaller-subset factor is the same for all chosen j by coordinate symmetry; it does not require independent L factors on one tape.

Set alpha_s=s log 2 / log(r/(r-s)). For any exponent beta<min_{1<=i<=s} alpha_i, induction in the displayed identity gives E L_S^(-beta)<infinity: the geometric factor has finite negative moment exactly when 2^-s (r/(r-s))^beta<1, and the smaller subset induction bounds the remaining factor. For beta≥alpha_s negative moments already diverge since Y_s≤1. The thresholds strictly decrease with s, because -log(1-s/r)/s is strictly increasing (its positive Taylor series proves this directly). Consequently the sharp threshold for L_S is alpha_s. In particular
```
alpha = alpha_k = k log 2 / log(k+1).
```
The full-zero leading row is the unique hardest subset size; every smaller subset has strictly stronger inverse-moment integrability.

## 2. Exact multiplicative lattice and modulated power tail

For the full set write p=2^-k, a=1/r, G=G_k, Y=Y_k, then L=r^(-G)Y, G independent of Y. If k≥2, section 1 gives E Y^(-beta)<infinity for some beta>alpha by taking alpha<beta<alpha_(k-1); for k=1, Y≥1/r makes the same true for every beta.

Let x=log_r(1/u), d(z)=ceil(z)-z (including zero at integers). For 0<u<1, conditionally on Y,
```
P(L<=u | Y) = p^max(0,ceil(x+log_r Y)).
```
Hence with the bounded positive 1-periodic function
```
A_1(x)= E[Y^(-alpha) p^d(x+log_r Y)],
```
we have
```
P(L<=u) = u^alpha A_1(log_r(1/u)) + O(u^beta).
```
The only error from dropping max(0,...) comes from Y<=u. The original term costs at most P(Y<=u)≤u^beta E Y^-beta; the formal term costs at most u^alpha E[Y^-alpha;Y<=u]≤u^beta E Y^-beta. In particular p E Y^-alpha ≤ A_1 ≤ E Y^-alpha, so this is a sharp two-sided power bound and an explicit (possibly constant) multiplicatively periodic modulation. We do NOT assert nonconstancy for k≥2. For k=1 the endpoint is uniform, so A_1=1 exactly.

## 3. The two-sided tournament limit has a logarithmic enhancement

Weil's two endpoint factors are independent iid in the fair case. Write Z=Y Y' independent of N=G+G'. Then L L'=r^-N Z, with
```
P(N>=n)=p^n[1+(1-p)n], n>=0.
```
This follows by summing P(N=n)=(n+1)(1-p)^2 p^n. Again E Z^-beta finite for some beta>alpha. Define A_2(x)=E[Z^-alpha p^d(x+log_r Z)], bounded above and bounded away from zero. Conditioning gives uniformly as u→0,
```
P(LL'<=u)=u^alpha[(1-p)log_r(1/u) A_2(log_r(1/u))+O(1)].
```
Indeed for Z>u put n=ceil(x+log_r Z)=x+log_r Z+d. The factor p^n becomes u^alpha Z^-alpha p^d. Replacing n by x has bounded error after normalizing by u^alpha, since E[Z^-alpha(1+|log_r Z|)]<infinity. Truncating the expectation to Z>u changes the leading coefficient by O(x u^(beta-alpha)); Z<=u contributes O(u^beta). This is valid including atoms of Z and all phases. A sharper bounded periodic second coefficient follows by retaining 1+(1-p)(log_r Z+d) inside the expectation, but is not needed for the two-sided order.

Thus the normalized Hamilton limit W=k! LL' satisfies the sharp lower-tail order
```
P(W<=u) = Theta_k(u^(k log 2/log(k+1)) log(1/u)).
```
The first exponents are k=1:1, k=2:log4/log3, k=3:3/2, k=4:log16/log5. For k=1 the exact probability is u(1-log u), agreeing with the logarithmic enhancement. The threshold differs from looking at just one failed coordinate, which would charge log 2/log((k+1)/k). The entire unresolved color row is the rare-event mechanism.

## 4. Exact finite-model limitation and bridges

This is the lower tail of the distribution limit in Weil's theorem, not a direct asymptotic on H_m in a shrinking rare window. A deterministic exponential approximation in that theorem permits transfer only when the error on the normalized Hamilton count is suitably smaller than the tested window and one controls the corresponding tail difference. No exact integer target or general Chan–Pak claim is made.

Atlas entry [cross-topic marked register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md) keeps path-cover slots named. The [marked wheel coupon collector](https://github.com/eliottcassidy2000/math/commit/04bbde21c37d6e10c38125c4feef5eeee085b0c5) is an independent inhomogeneous pure-death law, not the same process. The [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggest keeping the first nonzero color row as a physical stopping time. Compare the [reviewed inverse Collatz tail constant](https://github.com/eliottcassidy2000/proven-conjectures/blob/914141b91b814a87c0c13e1dc1340f74a9f65e4c/collatz/inverse-gain-tail-constant-exists.md): its nonlattice renewal and actual inverse branch overlap lead to a constant, while this exact geometric wait creates a lattice modulation and convolution gives the logarithm. Distinct carriers, no implication of Collatz convergence or an inverse tree identity.
