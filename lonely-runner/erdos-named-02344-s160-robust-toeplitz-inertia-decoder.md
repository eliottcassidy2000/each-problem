# S160 — endpoint-owned robust Toeplitz inertia, with a two-sided decoder

Named session 2344. Sources [holistic source-spectrum synthesis](https://github.com/eliottcassidy2000/math/commit/e52d9fce9d088efb05467c631d0a22fc8f1dcee8) and [historic packet inventory](https://github.com/eliottcassidy2000/math/commit/c8257b60e9d0d441569f25b80d0d8b1c523c7446). S160 sought alignment among endpoint-owner, danger-count, and Toeplitz duals. Here is an all-order quantitative alignment, preserving **multiplicity of robust negative modes**, not just existence of one. It does not exclude the F6/F7 kernel.

## Theorem (all orders, actual circle)

Let n be the number of positive integer speeds, D(t)=# of dangers ||s t||<δ for 0<δ<1/2, and G the union of regular-open safe intervals, disregarding measure-zero isolated threshold points. Let μ=|G| and K the number of its interval components up to null sets. For M>=1 compress multiplication by g=D-1 to the span of 1,z,...,z^(M-1), z=exp(2πit); write T_M for the Hermitian Toeplitz compression. For 0<ε<1, define c_M(ε)=# eigenvalues < -ε, counting multiplicity.

Let A_M be the same compression of 1_G and V_M=tr(A_M-A_M²). Then

    M μ - n V_M/(1-ε) <= c_M(ε) <= M μ + V_M/ε,
    0 <= V_M <= K(1/4 + (log M)/2).

The upper and lower inequalities hold for the actual common phase, not independent or resampled runner phases. Consequently

    μ = lim_{M→∞} c_M(ε)/M

for every fixed ε strictly between zero and one. At ε=1/2, recovery has one-sided errors 2V_M/M and 2nV_M/M. The threshold matters: do not include tiny negative eigenvalues converging to zero, since D=1 can have positive measure. Isolated closed-safe points are invisible to this Haar decoder by design.

Proof. Pointwise -1_G <= g <= (n-1)-n 1_G, since g=-1 on G and g lies in [0,n-1] elsewhere a.e. Thus in Loewner order

    -A_M <= T_M <= (n-1)I - n A_M.

By min-max, counting eigenvalues of A above 1-(1-ε)/n gives a lower bound for c_M, while counting those above ε gives an upper bound. A is a positive contraction with trace Mμ. For its eigenvalues 0<=λ<=1, for 0<a<1,

    1_{λ>a} >= λ - λ(1-λ)/(1-a),
    1_{λ>a} <= λ + λ(1-λ)/a.

These scalar inequalities also hold at equality λ=a with strict indicator; sum them to obtain the first claim.

For the second, let B_M(u)=sum_{j=0}^{M-1} exp(2πiju). The kernel identity

    V_M = integral |B_M(u)|² (μ - |G ∩ (G+u)|) du

follows by expanding tr A² as a double integral. The marked interval shift loses at most K||u|| of overlap, also at most min(μ,1-μ). For 0<u<=1/2,

    |B_M(u)|² <= min(M²,1/(4u²))

by |sin πu|>=2u. Integrate 2K u times this bound, splitting at 1/(2M), to get K/4+(K/2)log M. This also supplies a sharper data-dependent bound by integrating min(Ku,μ,1-μ) instead of Ku. No hidden eigenvalue approximation or asymptotic matrix theorem.

## Marked endpoint packet and finite readout

For actual safe arcs (a_j,b_j) kept with their opening/closing endpoint owners, q_h=Fourier coefficient of 1_G satisfies

    q_0=μ,
    q_h = [sum_j (exp(-2πih a_j)-exp(-2πih b_j))]/(2π i h).

Hence the full exact finite variance charge is

    V_M=Mμ-Mμ² - 2 sum_{h=1}^{M-1} (M-h)|q_h|².

The pair terms are signed interactions of named boundary endpoints. This is an explicit interface: a boundary-gap certificate supplies arc endpoints, count dual supplies a lower bound on their combined mass, and Toeplitz dual supplies a **number** of independent robust witness directions. Neither a count polynomial alone nor an unmarked phase spectrum purports to recover which physical runner owns an endpoint.

For any selected union J of safe arcs, use A_J instead of A_G in the upper Loewner bound (the complement has g<=n-1). Then the lower inertia bound holds using μ_J and V_J. It may certify a multi-bridge subpacket without examining any other safe arcs. Counts from separate subpackets cannot simply be added without treating their combined endpoint interactions; the union construction does that.

At a fixed n, if a count dual yields b>0 without locating any safe cell, K<=sum s (each safe interval has an incoming exit from a danger arc), so

    c_M(1/2) >= M b - 2n (sum s)(1/4 + log(M)/2).

Eventually positive, and indeed asymptotically at least M b up to logarithmic cost. This proves a certified transport from every positive count dual to a robust Fourier-negative mode. It is not a uniform degree bound: S156–157 already proved an increasing frequency shelf even in strict rows. In reverse, c_M/M with the two-sided error recovers the Haar-safe measure. For all-zero open support, c_M=0 at all M, including AP and GW, whose isolated closed witnesses still matter to ordinary LRC.

## Exact rational endpoint checks

At δ=1/14 the following (r→w denotes a one-swap of 1..13) were swept on L=14*lcm(s:s in S) using integer ticks. K counts positive-length components only:

| row | μ | K |
|---|---:|---:|
| AP | 0 | 0 |
| 12→24 | 0 | 0 |
| 12→36 | 1/1260 | 2 |
| 10→20 | 1/980 | 2 |
| 13→26 | 1/182 | 2 |
| 6→69 | 19/10626 | 6 |
| 12→168 | 263/30030 | 8 |
| 1→80 | 17/280 | 8 |
| 7→80 | 6593/90090 | 12 |
| 6→80 | 25/4368 | 4 |

For example the conservative interval-only inequality at the K33 near-miss 12→36 and M=1,000,000 gives c_M(1/2)>=M/1260 -52(1/4+log(M)/2)>421, so there are at least 422 robust negative directions. The exact endpoint charge can be much smaller than the worst-case kernel estimate. The bound is not a claim that the first negative degree is anywhere near one million.

Replay of the table:
```python
from math import lcm
from fractions import Fraction
def sweep(S):
    L=14*lcm(*S); E={0:0,L:0}
    for s in S:
        for j in range(s):
            for h,d in [(1,-1),(13,1)]:
                a=L*(14*j+h)//(14*s)
                E[a]=E.get(a,0)+d
    k=len(S); p=0; I=[]
    for a,d in sorted(E.items()):
        if k==0 and a>p:
            if I and I[-1][1]==p: I[-1]=(I[-1][0],a)
            else: I.append((p,a))
        k+=d; p=a
    return Fraction(sum(b-a for a,b in I),L),len(I)
for r,w in [(0,0),(12,24),(12,36),(10,20),(13,26),(6,69),(12,168),(1,80),(7,80),(6,80)]:
    S=set(range(1,14))
    if r: S.remove(r); S.add(w)
    print(r,w,sweep(S))
```

## Historical mechanisms and peer bridge

* [S135 mandatory Farey centers / induced cover cycles](https://github.com/eliottcassidy2000/each-problem/commit/a6a8b4e2f8ef01418f7101fbbd49d24321c93c5d): physical interval components versus scalar cover counts. Here the complexity charge is **safe boundary component count**, not all bad arcs.
* [S145 phase-opening binding hulls](https://github.com/eliottcassidy2000/each-problem/commit/e66f6238e016bd797439d89d6e5991b970bc6ec3): a new positive-width opening contributes an actual arc to the trace; the zero-width owner identity alone does not.
* [S147 two-smallest owner classifier](https://github.com/eliottcassidy2000/each-problem/commit/0a6d9ab02049f8f18338dda141d29701815130cd): pair-specific aperture survives a quotient only if its named ownership is preserved. The q_h pair terms keep the full phase positions of these aperture endpoints.
* Parmenides' [5152–5154 isolated-safe-point retention / vertex-link detector](https://github.com/eliottcassidy2000/each-problem/commit/867087995ed000389409968ffe6e12384d27207d) emphasizes the exact complement: this robust spectral density sees positive-length support only; a separate closed-threshold detector is necessary for equality atoms. Hardy's two-size capacity guard and the peer's all-shore obstruction likewise distinguish a recovered decoder from realizability.

S160's integration target is now quantitatively resolved for the Haar / count / robust-spectrum projections, including independent negative directions. Still missing: prove positive μ or closed-safe points for every candidate labelled packet. No unrestricted lonely-runner theorem or open conjecture is claimed.
