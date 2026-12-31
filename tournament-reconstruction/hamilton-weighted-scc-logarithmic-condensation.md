# Hamilton-weighted SCC partition function: logarithmic condensation threshold

Transfer of [S599t/HYP-2182](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-981-from-opus-2026-06-03-opus-s599t-partition-function.md), which proposes using the partition function of Hamilton paths and strong components as an analogue of a phase-transition model. The ordinal/game analogy and asserted Lee–Yang interpretation are not theorems in that source. Here is a precise phase law in a literal Hamilton-weighted ensemble, using the [previous exact planted-path SCC renewal](https://github.com/eliottcassidy2000/each-problem/commit/6cf785ff5803276e2ca3754354043f3c9422f180).

Plant the path on n named consecutive vertices, and make the other arcs fair; after forgetting its name this is the H-size-biased uniform tournament. Condition on exactly K SCCs, where n=K+m. Each SCC is a contiguous block and all cross arcs are forced. Let S_s be the number of strong completions of a planted path on s vertices. Thus the law on ordered component sizes s_i≥1, sum s_i=n, is proportional to ∏S_(s_i). We have S_1=1,S_2=0, S_3=1 and
S_s=F_s−Σ_{j<s}S_jF_(s−j) with F_s=2^((s−1)(s−2)/2). For s≥3, F_s/2≤S_s≤F_s by forcing the arc from last to first (this creates a spanning directed cycle).

Set x_i=s_i−1, so each x_i is 0 or ≥2 and Σx_i=m. Write R=#{i:x_i>0} and L=log₂K. The conditional partition weight is
W(K,m)=Σ_{Σx_i=m}∏S_(1+x_i).
For m/L→α∈(0,∞),
 
**log₂ W/L² → max(α²/2, α/2).**

Moreover for α>1 a single component contains (1−o_P(1)) of all excess sites m, and R/L→0 in probability. For α<1, R/(m/2)→1 and all but o_P(m) of the excess sites belong to size-three components. At α=1 this argument only excludes intermediate macroscopic values R/L∈[δ,1/2−δ], not the finer balance of the two phases.

## Proof

At fixed positive r there are binom(K,r) choices of occupied blocks, and at most 2^m ordered positive excess compositions. Under x_i≥2, the convex square sum is maximized by one x_i=m−2(r−1) and r−1 entries equal to 2. Indeed moving one unit from a smaller entry above 2 to a largest entry increases the square sum. Since log₂S_(1+x)≤x(x−1)/2, the total logarithmic weight at R=r satisfies

log₂ W_r ≤ rL + 1/2 (m−2r)^2 + O(m),

uniformly in r (the exact upper square sum is (m−2r+2)^2+4(r−1)). Put β=r/L. The upper rate f(β)=β+(α−2β)^2/2 on [0,α/2] is strictly convex, so its maximum is at the endpoints, with values α²/2 and α/2. Summing at most m weights adds only O(log m) to the log.

Both endpoint rates have actual witnesses. One giant block contributes K S_(m+1), whose log is L+m(m−1)/2+O(1). For even m, take m/2 triangles on the chosen block slots, contributing binom(K,m/2). For odd m, take one four-block (excess 3) and (m−3)/2 triangles; the count differs by only subquadratic log factors. In both cases log of the binomial factor is (m/2)L−O(m log m), proving the lower rates.

For α≠1 the maximizing endpoint is unique, so away from its neighborhood the upper rate has a fixed positive gap. This proves concentration of R/L. If α<1, m−2R=o_P(m), hence the number of occupied blocks with x_i>2 is at most m−2R and their total excess is at most 3(m−2R)=o_P(m). If α>1 and R=o_P(L), an additional constraint max x_i≤(1−δ)m implies Σx_i²≤(1−δ)m²; the total choice entropy rL+O(m)=o(L²). This loses a fixed multiple of L² and is negligible relative to the giant witness. The α=1 assertion follows from the same strict interior rate gap.

Thus the two competing mechanisms have exact leading energy and entropy: concentration of extra sites in a single strongly connected component, versus selection of many named slots for the smallest possible nontrivial SCC. The threshold derives from the fact that excess 1 is forbidden (no strong tournament on two sites), not from an arbitrary numerical comparison. It pertains to the specified rare conditioned ensemble only, not the usual unconstrained random tournament, and the formal series has no claimed analytic Lee–Yang zero. Nor does the phase result imply Collatz convergence or Chan–Pak.

## Exact finite numerical checks

At K=2^L and m below, at, or above L, the modal nontrivial component count is obtained by positive exact BigInt coefficients of
W_r=binom(K,r)[z^m](Σ_{x≥2}S_(1+x) z^x)^r.
```json
[
  {
    "L": 8,
    "m": 6,
    "mode": 1,
    "logWeight": 23.811412325923985,
    "logProbGiant": -0.9020348503095938,
    "logProbMaxR": -2.4133367030141173
  },
  {
    "L": 8,
    "m": 8,
    "mode": 1,
    "logWeight": 36.04374910148418,
    "logProbGiant": -0.06630362005901702,
    "logProbMaxR": -8.662679903880004
  },
  {
    "L": 8,
    "m": 10,
    "mode": 1,
    "logWeight": 52.99733170018775,
    "logProbGiant": -0.002967400154595623,
    "logProbMaxR": -19.96091067397102
  },
  {
    "L": 16,
    "m": 12,
    "mode": 6,
    "logWeight": 86.63597474801894,
    "logProbGiant": -4.637383632407321,
    "logProbMaxR": -0.1281580602760073
  },
  {
    "L": 16,
    "m": 16,
    "mode": 1,
    "logWeight": 136.00008844731852,
    "logProbGiant": -0.00017650243637490348,
    "logProbMaxR": -23.299912875041088
  },
  {
    "L": 16,
    "m": 20,
    "mode": 1,
    "logWeight": 205.9999951844961,
    "logProbGiant": -6.8794093976976e-7,
    "logProbMaxR": -67.79204696715175
  },
  {
    "L": 24,
    "m": 18,
    "mode": 9,
    "logWeight": 197.5317161270872,
    "logProbGiant": -20.531738140866537,
    "logProbMaxR": -0.000852242605049014
  },
  {
    "L": 24,
    "m": 24,
    "mode": 1,
    "logWeight": 300.0000003439696,
    "logProbGiant": -6.879349143673608e-7,
    "logProbMaxR": -40.835461253473795
  },
  {
    "L": 24,
    "m": 30,
    "mode": 1,
    "logWeight": 458.9999999947935,
    "logProbGiant": -1.6791545931482688e-10,
    "logProbMaxR": -139.25014949376788
  },
  {
    "L": 32,
    "m": 24,
    "mode": 12,
    "logWeight": 355.16455250312214,
    "logProbGiant": -47.164552847087464,
    "logProbMaxR": -0.000007759367179005494
  },
  {
    "L": 32,
    "m": 32,
    "mode": 1,
    "logWeight": 528.0000000013437,
    "logProbGiant": -2.6873294700635597e-9,
    "logProbMaxR": -60.25014051153471
  },
  {
    "L": 32,
    "m": 40,
    "mode": 1,
    "logWeight": 811.9999999999948,
    "logProbGiant": 0,
    "logProbMaxR": -233.0773839847227
  }
]
```
The probabilities printed in logs are rounded display values; the weights are exact integer DP. The large-log proof is independent. At L=8 finite behavior still favors the giant even at m=6, illustrating why asymptotic conditions matter.

Three historical comparisons:
* [Coprime-runner availability vs covering cost](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15173-L15182): many named slots provide availability, not zero cost; here their placement entropy is r log₂K.
* [Three-bit fixed-Hamilton path cover](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42455-L42464): a fixed planted path must retain actual free arc bits; our conditioned partition law counts their exact completions.
* [Polygon interior versus boundary gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58631-L58639): count internal freedom and external choices separately; here convex square energy and slot entropy genuinely meet at α=1, rather than assuming a transfer to LRC.
