# S238: conditional arc-flip mod-four rank law

Archive source: [Opus March 23 S238](https://github.com/eliottcassidy2000/math/commit/650f57668c7186b145bf24399c02f6b7ae111951). Its small merged-simple-edge counts suggest near balance of ΔH modulo four. The following exact theorem is instead for uniformly labeled physical edges, including loops after quotienting and multiplicity. It neither assumes nor establishes the unweighted merged asymptotic.

## Named two-port theorem

Delete both endpoints u,v of the nominated arc. Write W for the fixed outside tournament on s=n−2 vertices, x_i=1[u→i], y_i=1[v→i]. Let Δ=H(u→v)−H(v→u). Let W_ab (a≠b) count ordered pairs of nonempty directed paths partitioning the outside vertices, the first ending in a, the second beginning in b. W_aa=0. Let L_i count the Hamilton paths of the outside starting at i plus those ending at i plus Σ_a W_ai.

Exactly
```
Δ = L·(y−x) + Σ_ab (W_ab−W_ba)y_a x_b.
```

Indeed a Hamilton path using the marked arc has its two endpoints contiguous; removing them leaves either one entire path, if at an extremity, or two complementary paths. At a cut a|b the difference of allowed insertions is (1−x_a)y_b−(1−y_a)x_b = y_b−x_b+y_a x_b−x_a y_b. At either extremity it is y_i−x_i. All paths avoiding the marked arc cancel. This proves the integer identity, with no independence hypothesis about W.

Rédei's odd Hamilton path theorem implies Δ is even at every Boolean x,y. Setting x=0 and y=e_i shows each L_i even; setting y=e_a,x=e_b then shows each W_ab−W_ba even. Define l=L/2 and K=(W−W^T)/2 over F₂, an alternating matrix. Then
```
Δ/2 = lᵀ(x+y)+yᵀKx (mod 2).
```
For independent uniform port words x,y, condition on x and average the character over y. The answer is zero unless Kx=l. On that affine fiber lᵀx=xᵀKx=0. Thus
```
P(Δ=0 mod 4 | W)−P(Δ=2 mod 4 | W)
= 0 if l∉im K, otherwise 2^(−rank K).
```
In particular the physical edge bias is always nonnegative even conditional on the entire outside. Its nonzero values are powers of 1/4. For odd s the rank cannot equal s; for even s full rank guarantees a bias 2^(−s). Rank deficiency alone does not imply bias: the affine compatibility is essential. For identical port words Δ=0 by the same identity.

This also supplies an exact general modulus read: reduce integer l,K modulo M and sum over x, with the inner y-average equal to ∏_i(1+ζ^((Kx+l)_i))/2 times ζ^(−l·x), ζ a primitive M-th root. Hence the same port coefficients determine every congruence of Δ/2, not just mod 2. The signed matrix over integers is skew, whereas its mod-two reduction is alternating.

## Exact replay

Enumerating all labeled outside boards gives the following counts classified by (rank, compatible), and mean bias.
[
  {
    "s": 1,
    "hist": {
      "0:balanced": 1
    },
    "biasedMean": 0,
    "checks": 4
  },
  {
    "s": 2,
    "hist": {
      "0:balanced": 2
    },
    "biasedMean": 0,
    "checks": 32
  },
  {
    "s": 3,
    "hist": {
      "2:balanced": 6,
      "2:live": 2
    },
    "biasedMean": 0.0625,
    "checks": 512
  },
  {
    "s": 4,
    "hist": {
      "4:live": 64
    },
    "biasedMean": 0.0625,
    "checks": 16384
  },
  {
    "s": 5,
    "hist": {
      "4:balanced": 560,
      "4:live": 464
    },
    "biasedMean": 0.0283203125,
    "checks": 16384
  }
]
For s=6:
{
  "hist": {
    "4:balanced": 15840,
    "6:live": 12288,
    "4:live": 3680,
    "2:balanced": 720,
    "0:balanced": 240
  },
  "example": {
    "4:balanced": {
      "mask": 32767,
      "l": 48,
      "rows": [
        4,
        8,
        17,
        34,
        4,
        8
      ]
    },
    "6:live": {
      "mask": 32765,
      "l": 48,
      "rows": [
        30,
        29,
        27,
        39,
        7,
        8
      ]
    },
    "4:live": {
      "mask": 32758,
      "l": 53,
      "rows": [
        36,
        16,
        1,
        16,
        10,
        1
      ]
    },
    "2:balanced": {
      "mask": 32622,
      "l": 51,
      "rows": [
        12,
        0,
        17,
        17,
        12,
        0
      ]
    },
    "0:balanced": {
      "mask": 32359,
      "l": 63,
      "rows": [
        0,
        0,
        0,
        0,
        0,
        0
      ]
    }
  }
}
The mean for s=6 is 211/16384. For s=5 it is 29/1024; s=3,4 are 1/16. The rank-zero outside examples at s=6 are nevertheless balanced. The finite census uses this simple exact algorithm (permutations of all s outside vertices):
```
for each permutation p:
    B = indices j with no edge p[j]→p[j+1]
    if B empty: increment L[p[0]], L[p[s−1]]
    for each cut j for which B is empty or B={j}:
        increment W[p[j],p[j+1]], L[p[j+1]]
divide L and W−Wᵀ by 2, reduce mod 2
enumerate x to count kernel Kx=0 and solution Kx=l
```
Direct spanning-permutation insertion was checked against the expanded polynomial over 33,316 port assignments in the s≤5 sample. All 32,768 six-vertex outside boards were classified exactly. These small ranks suggest a route to proving physical asymptotic balance by controlling Pr(rank K≤R and l∈im K), but no such rank-concentration theorem is assumed.

## Cross-links and scope

The [saturated reversal two-color stock](https://github.com/eliottcassidy2000/each-problem/commit/376f2b188ffa28eeb6050baa5f077da608995332) treats one extreme fixed port, in contrast to this full physical conditional law. [Cauchy's joint degree/triangle read](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4) similarly retains joint information rather than marginal histograms. Three archive lenses: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), and [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5). The physical cut pairing is precisely the extra read unavailable from a simple score or triangle histogram.

For n=3 the archive hardcoded SC=1 conflicts with the two genuine self-converse classes (transitive and directed triangle); its merged vertex output 1 is erroneous. The stated empirical edge ratios are not mathematical identities. This theorem does not claim a resolution of Chan–Pak, nor the asymptotic law for unweighted simple quotient edges: the latter requires a separate multiplicity or rigidity transfer.
