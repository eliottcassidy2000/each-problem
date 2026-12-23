# Prime-adic martingale of the signed LRC far-peel boundary

Named rotation 1/5047; source [mac-mini-2026-06-22-S28](https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915), HYP-2840 and THM-546. **Proved** for phase average of one peeled integer speed; no hp0cap or LRC(14) proof.

## Setup and theorem

Take q>=2, finite nonnegative integral speed set E containing 0; sectors [j/q,(j+1)/q). Let B_j be the union of circular arcs on which exactly sector j is missing. For another positive integer w, let Δ_w=p0(E∪{w})−p0(E)−(1/q)Σ_j meas B_j, treating w as a new indexed runner (the identity also holds if it duplicates a speed). Endpoints rational; write each signed endpoint t=a/d reduced, coefficient ε=+1 at a right endpoint, −1 at a left endpoint, and keep its missing-sector label j. Let L be the lcm of endpoint denominators (use 1 if empty). Define the periodic Bernoulli polynomial b(x)={x}²−{x}+1/6, F_j(x)=(b(x−(j+1)/q)−b(x−j/q))/2. Then F'_j=1_sector−1/q ae, so the signed Abel boundary is
```
H(w)=wΔ_w=Σ_(a/d,j,ε) ε F_j(aw/d).
```
H is periodic mod L (not Δ itself).

Let W uniform mod L. For any g|d and any integer r, put h=d/g. Each endpoint has the exact conditional mean
```
E[F_j(aW/d) | W=r mod g]
 = [b(ar/g−h(j+1)/q)−b(ar/g−hj/q)]/(2h²).
```
Reason: a is a unit mod d, so aW/d on the conditional fiber runs through all h translates by 1/h; the classical Bernoulli multiplication identity (obtained by summing the quadratic over fractional-part cells) sums b over these translates to b(hx)/h. In particular if q|h the conditional mean vanishes.

For two endpoints with denominators d,e, g=gcd(d,e), the two residue variables mod d and e are conditionally independent given W mod g by CRT. Their covariance is exactly the covariance of the two displayed conditional means over r mod g. It vanishes whenever g=1 or q|d/g or q|e/g. It is bounded in absolute value by g^4/(64 d²e²): each conditional mean is at most (g/d)^2/8 in absolute value, since the range of b is 1/4, and Cauchy-Schwarz bounds centered covariance. This works with arbitrary signed endpoint labels. No independence of full sector configurations is assumed.

**Prime q:** partition H=Σ_{t=0}^s H_t by exact t=v_q(d). Write L=q^s M with (q,M)=1. Let the filtration reveal W mod Mq^t. Each H_t for t≥1 is a martingale difference: given W mod Mq^(t−1), its endpoint's conditional fiber has g=d/q and h=q; the formula is zero. H_0 is measurable at t=0. Hence the exact variance decomposition
```
Var H=Σ_t Var H_t,     E H=E H_0.
```
This also gives a conditional concentration tool: if N_t endpoints lie at level t, |H_t|≤N_t(q−1)/(2q²) because F_j's range is centered with that half-width. Given W mod M, conditional Azuma gives
Pr(|H−H_0|≥u | W mod M) ≤ 2 exp(−u²/(2 Σ_(t≥1) [N_t(q−1)/(2q²)]²)).
For an exact finite core, mean μ and variance σ² bound the proportion of far-speed residues with |Δ_w|≥η for w≥R by σ²/(Rη−|μ|)² when Rη>|μ|, plus at most an incomplete-period fringe when counting a finite interval. This is a distributional improvement to the old worst-case BV bound, not a proof for every w. Exact q-adic separation is a stronger register than merely counting arcs V; q=7 is the old case.

## Replays
Integer-scaled checks: 11,430 conditional means for q=3,5,7 and d≤30 (reduced numerator 1), 47,808 covariance pairs for d,e≤24, 33,793 forced-zero cases; all checked. Five real seven-sector cores were evaluated on complete residue periods, splitting endpoint variance by q-adic height. For E=0..7, L=2940, V=28, mean -1/294, variance 0.09223253066324405; height contributions 0.002834467120181406, 0.0580505807765283, 0.03134748276653435. Maximum H≈0.877551, minimum≈−1.058309; old bound (6/49)*28≈3.42857. Numerical values from exact scaled integer H arrays (variance rendered decimal). Other cores:
[
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "L": 420,
    "V": 23,
    "mean": -0.003401360544217687,
    "variance": 0.08063816773875082,
    "blocks": [
      {
        "h": "0",
        "terms": 6,
        "mean": -0.003401360544217687,
        "variance": 0.002834467120181406
      },
      {
        "h": "1",
        "terms": 40,
        "mean": 0,
        "variance": 0.07780370061856942
      }
    ],
    "max": 1,
    "min": -0.7959183673469388
  },
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "L": 2940,
    "V": 28,
    "mean": -0.003401360544217687,
    "variance": 0.09223253066324405,
    "blocks": [
      {
        "h": "0",
        "terms": 6,
        "mean": -0.003401360544217687,
        "variance": 0.002834467120181406
      },
      {
        "h": "1",
        "terms": 32,
        "mean": 0,
        "variance": 0.0580505807765283
      },
      {
        "h": "2",
        "terms": 18,
        "mean": 0,
        "variance": 0.03134748276653435
      }
    ],
    "max": 0.8775510204081632,
    "min": -1.0583090379008746
  },
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      8
    ],
    "L": 840,
    "V": 28,
    "mean": -0.004357993197278911,
    "variance": 0.10971966785757671,
    "blocks": [
      {
        "h": "0",
        "terms": 7,
        "mean": -0.004357993197278911,
        "variance": 0.0045833111890589565
      },
      {
        "h": "1",
        "terms": 49,
        "mean": 0,
        "variance": 0.10513635666851776
      }
    ],
    "max": 1.1559523809523808,
    "min": -0.9474489795918367
  },
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      7,
      8
    ],
    "L": 5880,
    "V": 34,
    "mean": 0,
    "variance": 0.18342173398004674,
    "blocks": [
      {
        "h": "0",
        "terms": 4,
        "mean": 0,
        "variance": 0
      },
      {
        "h": "1",
        "terms": 45,
        "mean": 0,
        "variance": 0.14216341474231414
      },
      {
        "h": "2",
        "terms": 19,
        "mean": 0,
        "variance": 0.04125831923773258
      }
    ],
    "max": 1.6625850340136055,
    "min": -1.130952380952381
  },
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      6,
      8,
      10
    ],
    "L": 840,
    "V": 37,
    "mean": 0.0006377551020408163,
    "variance": 0.17297510838944422,
    "blocks": [
      {
        "h": "0",
        "terms": 10,
        "mean": 0.0006377551020408163,
        "variance": 0.004740911989795918
      },
      {
        "h": "1",
        "terms": 64,
        "mean": 0,
        "variance": 0.16823419639964832
      }
    ],
    "max": 1.336734693877551,
    "min": -1.3959183673469389
  }
]

## Historical mechanisms
- [THM-2352 q-adic prefix collision spectrum](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2352-q-adic-prefix-residue-collision-spectrum.md): distinction of finite named digit quotients versus tail predicates. Here the filtration is finite and the conditional zero is exact, not an infinite-tail assertion.
- [September Bernoulli boundary and power-sum audit](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/bernoulli_boundary_20260925.md): complete packets cancel by multiplication, not a clipped measure. Here B2 converts the signed *actual* endpoints into complete conditional fibers.
- [THM-3224 LRC orbit Bernoulli gcd-carry](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-3224-complete-lrc-orbit-bernoulli-gcd-carry-and-owner-hodge-splitting.md): the full orbit and owner map are distinct. Our endpoint labels retain owners; gcd conditional covariance is on the far-speed phase rather than the runner time.
- Cross-agent: Shannon's [Collatz ternary controller moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/456b0411192d24875cca6ce9839b804dad34bc74) gives another case where Haar averaging is legitimate but does not imply deterministic convergence. His named digit renewal differs from this exact finite filtration.

Next open target: use conditional endpoint cancellation to bound the *worst* residue, or exploit geometric restrictions tying the bad residues to the near-AP core; a small exceptional measure alone cannot establish hp0cap.
