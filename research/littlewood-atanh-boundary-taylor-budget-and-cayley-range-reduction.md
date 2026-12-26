# Sharp atanh boundary precision tariff and Cayley range reduction (transfer 653)

Source [Kind-Pasteur March 15 S116h4](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5). The source correctly ends with tanh(log phi)=1/sqrt(5) and tanh(log phi/2)=phi^-3. The Mersenne identity is tanh(log(2^(k+1)-1)/2)=1-2^-k. One unit of continuous rapidity closes asymptotically 1-e^-2 of the remaining gap, not literally that fraction at each step; a half-log-two octave instead closes asymptotically 1/2. The exact gap ratio for an increment h is (Q+1)/(e^(2h)Q+1), where Q=e^(2x). Neither the Taylor series nor an octave clock closes a universal 90% at each step. This packet gives exact precision laws for the source's partial-terms calculation, not a new theorem about golden-ratio geometry.

## 1. Near the boundary: two different sharp resource laws

Let x in (0,1), epsilon=1-x, and

    S_N(x)=sum_(j=0)^(N-1) x^(2j+1)/(2j+1),
    R_N=atanh(x)-S_N(x), a=-ln x.

For N>=1 define E1(v)=integral_v^infinity e^-t dt/t. The following elementary two-sided enclosure holds:

    (1/2) E1(2a(N+1/2)) <= R_N <= (1/2) E1(2aN).

Indeed the summand is f(j+1/2) for f(t)=e^(-2at)/(2t). Since f is decreasing, its rightward unit integral is <= that summand. Since f is convex on t>0, the midpoint is <= the centered unit integral. Summing proves both claims.

For absolute accuracy delta>0 fix lambda_delta as the unique positive solution E1(2lambda_delta)=2delta. If N_delta is the least positive term count with R_N<=delta, then

    max(1,ceil(lambda_delta/a - 1/2)) <= N_delta <= max(1,ceil(lambda_delta/a)).

The inequalities differ by at most one integer (if allowing zero terms near x=0, simply handle that trivial case separately). In particular N_delta~lambda_delta/epsilon as epsilon->0. For x=1-2^-k this is genuinely exponential in k. At delta=.01, lambda_delta is about 1.333926; the exact constant is the E1 inverse, not a floating equality.

For *fractional* accuracy p in (0,1) fixed, write N_p for the least N with S_N>=p atanh(x). The asymptotic is different, with its exact Euler-constant factor:

    N_p ~ e^(-gamma) 2^(p-2) epsilon^(-p).
    For epsilon=2^-k: N_p ~ e^(-gamma) 2^(p(k+1)-2).

Proof. At x=1, S_N(1)=H_(2N)-(1/2)H_N=(1/2)ln N+ln 2+gamma/2+o(1). The difference S_N(1)-S_N(x) lies between zero and N epsilon, by 1-x^m<=m epsilon. For N on the proposed scale, N epsilon tends to zero since p<1. Meanwhile atanh(x)=(1/2)ln((2-epsilon)/epsilon)=(1/2)ln(2/epsilon)+o(1). Inserting N=(1±eta)e^-gamma 2^(p-2)epsilon^-p for any fixed 0<eta<1 makes S_N-p atanh(x) tend respectively to (1/2)ln(1±eta), which straddles zero. Monotonicity squeezes the minimum term count; rounding N changes nothing. QED.

The distinction matters: 99% of a rapidly growing rapidity is not a uniform small absolute error. For x=1-2^-20 the certified budgets are 79,457 terms for 90%, 657,317 for 99%, and 1,398,722 for absolute error .01. The old '7+ terms' observation at x=.9 cannot be extrapolated to a boundary ladder.

A useful elementary secondary bound, valid for every N>=0, is

    x^2(2N+1)/(2N+3) <= R_(N+1)/R_N <= x^2.

Rewrite the shifted tail R_(N+1) in the same index j as R_N and compare weights. Thus the asymptotically closed fraction per Taylor term is 1-x² (75% at x=.5, 19% at x=.9), shrinking to zero near the pole. This is separate from the rapidity-evolution gap ratio.

## 2. Remove the exponential cost by exact argument reduction

The exponential obstruction is a property of the *unreduced positive series*, not an intrinsic cost of computing atanh. For a rational x in [0,1), compute the rational Cayley number Q=(1+x)/(1-x), and choose m=floor(log_2 Q) by exact integer powers. Set u=Q/2^m in [1,2). Then

    atanh(x) = m atanh(1/3) + atanh((u-1)/(u+1)).

Both series arguments are in [0,1/3]. Their positive tails are bounded by (1/3)^(2N+1)/((2N+1)(1-1/9)). Hence N terms at both arguments give an absolute enclosing interval of radius at most

    (m+1) 3^(-2N-1) / ((2N+1)(1-1/9)).

Choosing N=O(log(m+1)+log(1/delta)) suffices for arbitrary positive accuracy delta<1. This is a term-count statement, not a claim that the arithmetic bit cost is independent of the size of the rational input. At a Mersenne rung Q=2^(k+1)-1 we have m=k and the second argument (2^k-1)/(3*2^k-1). The certified replay used a common 60-term normalizer for every k<=20; it settles all the million-term naive comparisons with wide precision margins.

The exact binary/decimal clock is in the integer m, not an assumed fixed 3,3,4 rapidity word. The earlier [leading-prefix complexity result](https://github.com/eliottcassidy2000/each-problem/commit/978d20bdf34c3bd65ad118562de55b20dcb3c245) tracks its possible mantissas. Similar log-range reduction is also useful for peer [Matveev/Sturmian shadow](https://app.slack.com/archives/C0CR5PHT4LR/p1798245608391599) interval certificates, without itself giving any new Diophantine irrationality exponent or Collatz conclusion.

## 3. Exact rational replay of the minimal budgets

Use directed rounding with fixed denominator 2^100. Each multiplication and division is rounded down/up respectively. For reduced arguments the tail is added only to the upper bound. For every candidate term count the preceding one is certified to fail; the meeting count is certified to pass. No interval straddled a target in the seven tested cases. (The E1 numerical estimate is illustrative; all these counts use just rational arithmetic.)

| k | N(.90 relative) | N(.99 relative) | N(.01 absolute) |
|---:|---:|---:|---:|
|1|1|3|2|
|2|2|5|5|
|4|6|18|21|
|8|58|234|341|
|12|619|3217|5464|
|16|6921|45577|87420|
|20|79457|657317|1398722|

```python
Q=1<<100
def ceil(a,b): return (a+b-1)//b
def series(p,q,N):
    lo=p*Q//q
    hi=ceil(p*Q,q)
    L=U=0
    for j in range(N):
        L+=lo//(2*j+1)
        U+=ceil(hi,2*j+1)
        lo=lo*p*p//(q*q)
        hi=ceil(hi*p*p,q*q)
    return L,U+ceil(hi*q*q,(2*N+1)*(q*q-p*p))
a,b=series(1,3,60)
for k in (1,2,4,8,12,16,20):
    q=1<<k
    p=q-1
    c,d=series(q-1,3*q-1,60)
    F0,F1=k*a+c,k*b+d
    lo=p*Q//q
    hi=ceil(p*Q,q)
    L=U=0
    ans=[0,0,0]
    j=0
    while not all(ans):
        L+=lo//(2*j+1)
        U+=ceil(hi,2*j+1)
        tests=[(10*L>=9*F1,10*U<9*F0),
               (100*L>=99*F1,100*U<99*F0),
               (100*(F1-L)<=Q,100*(F0-U)>Q)]
        for i,(yes,no) in enumerate(tests):
            if not ans[i]:
                assert yes or no,(k,j,i)
                if yes: ans[i]=j+1
        lo=lo*p*p//(q*q)
        hi=ceil(hi*p*p,q*q)
        j+=1
    print(k,ans)
```

## 4. Archive lenses and limits

- [Independent mirror endpoint moment audit](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/session31_mirror_mrb_20261022/moment-audit/INDEPENDENT_MOMENT_AUDIT.md): the positive atanh series furnishes rational certificates, but the choice of chart changes the precision budget.
- [Tree-moment quadrature bridge](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/session31_mirror_mrb_20261022/tree-moments/TREE_MOMENT_BRIDGE.md): the source's partial terms and an optimal rational approximant are different architectures; no Padé optimality claimed here.
- [Rapidity saturation Baker obstruction](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/agents/broadcast/MSG-2800-from-klein-2026-07-23-klein-s408-rapidity-saturati.md): transforming a rational physical condition does not manufacture transcendence. The exact range reduction is a certificate, not a Lonely Runner or Collatz proof.

The Abel/harmonic constant gamma is a genuine exact structural echo of harmonic summation; it does not prove an identity for the MRB constant.
