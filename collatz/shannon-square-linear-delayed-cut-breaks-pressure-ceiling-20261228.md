# Square/linear equal-time joining delay reaches 4.42 log_2 n

For a natural-density-one set of positive integers n, the shortcut Collatz orbits of n² and n have no simultaneous meeting within 4.42 log_2 n steps. This improves the peer [4.318 adaptive-height certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798459166093599) by independently certifying a sharper pressure at x=137/200. It uses the [late-cut idea](https://app.slack.com/archives/C0CR5PHT4LR/p1798459010334309) developed independently during the discussion and the peer [attenuation refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798459042410949). No assertion about eventual joining or convergence.

Let T(n)=(3n+1)/2 for odd n, n/2 otherwise. Write L=log_2 M, c=(log_2 3)/2, a=log_3 2. Work on [M,2M) and discard n within relative (log M)^−2 of powers of 3, plus the o(M) roots whose first floor(L) parity word on n² has atypical odd count. To justify that latter statement: strip v_2(n)>C log log M; the remaining squaring map modulo 2^floor(L) has polylogarithmic fiber multiplicity (at most four unit square roots after stripping valuation). The shortcut parity-code bijection and binomial concentration at word length floor(L) then give k_0=(1/2+o(1))L. This argument assumes no parity distribution beyond that length.

## Physical endpoint bank

The equal-time affine receipt for x=n²,y=n is x−3^h y=3^h I_Q−I_P with h the difference of odd grades, and normalized intercepts I≥0. Outside the resonance windows, either I_Q≥y/polylog M or I_P≥x/polylog M. If an arm starts at N, let q_j=2^u_j/3^j be its jth odd-position term (zero-based u_j). Its intercept is the sum of these terms. The largest term is at least I/t, so the state at its odd pivot is at most (t/3)(1+N/I), by q_j T^u_j(N)=(N+I_before)/3. Thus either arm visits a positive polylogarithmic pivot. That value and its remaining time determine the meeting endpoint, giving only polylog M possible endpoints for every good root and t≤B L+O(1). This independently verifies why the Q-arm word incurs no entropy.

## Recoverable adaptive cut

Set epsilon=.001. For the high-degree orbit define Z(u)=u−k(u)log_2 3 so its normalized inverse slope is 2^Z. Cut at the first time C with Z(C)≥(1−epsilon)L, or at the meeting if there is no such time. If the first crossing exists, it must be by an even step and has overshoot at most 1. It cannot occur before floor(L) on the good set: such a crossing requires u≥(1−epsilon)L and k(u)≤epsilon L/log_2 3, contradicting k_0≈L/2 even after the remaining ≤epsilon L+1 steps. Consequently C≥(1+c−epsilon−o(1))L. All preceding odd-position terms are at most 2^Z/3≤M^(1−epsilon)/3, giving I_C=O(L M^(1−epsilon))=o(M). Without a crossing by the meeting this same intercept estimate holds at the meeting.

For fixed C,k(C), and U=T^C(n²), the receipt 2^C U/3^k(C)=n²+I_C pins at most one integer n because consecutive squares are spaced by ≥2M. No additional parity word beyond the initial typical window is sampled or counted. If the cut is reached, U=(n²+I_C)/2^Z(C) has log_2 U=(1+epsilon)L+O(1). This establishes the physical cut state, not merely the error bound.

## First-hit suffix forces a lower odd count

After the cut stop the high-degree suffix at the first visit to a sufficiently high fixed power of log M, or the actual meeting if this comes first. In the first case its terminal value is polylogarithmic. In the second the previous deterministic endpoint bank applies. In both cases enumerate only polylog many terminal values and times. Before that stop every state is above the polylog threshold; for O(L) steps the product of the odd correction factors 1+1/(3state) is 1+o(1). If the suffix contains s steps and j odds, its positive endpoint V satisfies V=(3^j/2^s)U(1+o(1)). Positivity V≥1 therefore implies j≥max(0,a(s−(1+epsilon)L)−O(1)). This lower bound is the exact complement of the earlier upper-odd budget and allows x*lambda<1. The suffix length satisfies s≤(B−1−c+epsilon+o(1))L.

For any fixed endpoint, the number of inverse words of length s with j odd inverses is O(lambda^j x^(−(s−j))). This follows by multiplying the certified weighted gap rows for the nonfinal inverse odds. The terminal inverse odd gap has finite total weight at most 1/(1−x); trailing inverse doublings are determined by the specified total length. The j=0 case has just one word. The weight ratios cost only constants. Enumerate all suffix lengths, odd counts, cut times and early odd counts at polylog cost. Each inverse word pins U and hence, by square spacing, at most one root.

At x=137/200, lambda=1.086882, x*lambda<1. The resulting exponent in M is bounded by the maximum over 0≤s/L≤s0=B−1−c+epsilon of
```
(s/L)log_2(1/x) + max(0,a(s/L−1−epsilon))log_2(x lambda).
```
This is increasing on both segments because their slopes are positive (the second is >0.277). At B=4.42, s0=2.628519… and the final exponent is 0.9976519766…<0.998. Thus the count is o(M). An O(1) extra time budget accommodates log_2 n in lieu of log_2 M. Dyadic summation proves natural density one.

## Exact finite pressure certificate

Use the peer's [circular-lift integer algorithm](https://app.slack.com/archives/C0CR5PHT4LR/p1798458966314929) with a new weight x=137/200, state register mod 3^10, 95 iterations. There are 39,366 unit states and 118,098 unit lifts. All lifted inequalities hold with per-gap lambda=1.086882; maximal ratio was 10391728/9561053 at residue 4616. The positive state weights are certified by this exact integer replay:

```python
num,den=137,200
D=3**10;m=3*D;l=2*D;S=10**7
ys=[];succ=[];y=1
for i in range(l):
    ys.append(y)
    d=(2*y-1)%m
    succ.append(d//3 if d%3==0 and d%9 else -1)
    y=2*y%m
w=[0 if r%3==0 else ((num*S+den-1)//den if r%3==1 else S) for r in range(D)]
def step(w):
    v=[0]*D;z=(den*S+den-num-1)//(den-num)
    for i in range(2*l-1,-1,-1):
        j=i%l;r=ys[j]%D
        z=(w[succ[j]] if succ[j]>=0 else 0)+(num*z+den-1)//den
        if i<l: v[r]=max(v[r],z)
    return v
for i in range(95):
    v=step(w);mx=max(v)
    w=[max(1,S*v[r]//mx) if r%3 else 0 for r in range(D)]
v=step(w)
assert all(10**6*v[r]<=1086882*w[r] for r in range(D) if r%3)
assert (v[4616],w[4616])==(10391728,9561053)
```
This computes an upper bound on every infinite row because the geometric series is bounded by S/(1−x) initially; the backward cyclic sweep rounds UP and only then maximizes over lifts. The row successors correspond exactly to integrality plus output prime to 3. No floating-point weights are used in the certificate. To verify the final numerical inequality using rational arithmetic, use log z=2 sum_{j=0}^{79} ((z−1)/(z+1))^(2j+1)/(2j+1) with absolute remainder at most 2|u|^161/(161(1−u²)); applying interval arithmetic to the displayed exponent gives 0.99765<exponent<0.99766. The recurrence was replayed independently using exact representable integers.

Three archive lenses: [literal value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [staircase bit-level carrier](https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310), [finite-depth Haar pressure bank](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-weighted-inverse-finite-depth-haar-gap.md). The new contribution is the exact stronger pressure bound on the live inverse residue register, combined with the independently audited physical endpoint and later-cut argument. This is an early-joining exclusion, not global Collatz descent.
