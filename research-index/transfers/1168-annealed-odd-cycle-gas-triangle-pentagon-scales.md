# Archive pass 1168 — two high-fugacity saturation scales in the annealed odd-cycle gas

Source [Opus S174 physics synthesis](https://github.com/eliottcassidy2000/math/commit/f8302ff26e40d63826a7dab76638d7818be3b5ee), index 904/raw 905. The exact hard-core gas interpretation of the OCF is valid, but “fugacity two is the ordered phase,” “two-body truncation,” and “critical point at x=1” do not follow. [Pass 1160](https://github.com/eliottcassidy2000/each-problem/commit/fe73e11ecaa821b92598dcebb6c48fccd5e51d0d) also corrected the spin-flip chain gap. Here we specify an actual ensemble and derive two new scales: n^(5/2) for pentagon defects and n³ for the residual one-site versus two-pentagon competition.

## The ensemble and exact Poisson compiler

Sample a labeled tournament T and a collection C of vertex-disjoint directed odd cycles of lengths≥3 with joint weight z^|C| times the uniform tournament measure. Normalize over both T and C. This is **annealed**; it weights boards by their partition function. It is not a typical quenched sample at fixed T, nor a claim about maximum H.

A specified collection of cycles occupies disjoint physical arcs, so its orientation probability is precisely 2^(-sum lengths). The exponential formula for the labeled remaining singletons and oriented cycles gives, with x=2y,

 E Z_n(z)=n!2^(-n)[y^n] exp(2y+z(atanh y−y))
          =n!2^(-n)[y^n] exp(2y+z Σ_(j odd>=3) y^j/j).

Let independent integer variables N1~Poi(2y), N_j~Poi(z y^j/j) for odd j>=3. Here N1 counts *unoccupied sites*, not cycles. For any y∈(0,1), the configuration size profile in the annealed ensemble is exactly their joint law conditional on Σ_j j N_j=n. This follows by expanding the exponential and observing that all powers y^n cancel after conditioning. Choose y=(n/z)^(1/3) in the saturation regimes below, so N3~Poi(n/3) is the common size-balancing register.

## 1. First critical scale z=a n^(5/2), a>0 fixed

Set θ=a^(-2/3)/5. Then N5 has constant mean θ; N1 has mean 2a^(-1/3)n^-1/2 and the sum of means of j>=7 is O_a(n^-1). Write b=n mod3. With probability tending to one, an annealed selected packing consists exclusively of triangles and pentagons and covers all n sites. Conditional on that event its limiting pentagon count is

 K ~ Poi(θ) conditioned on K≡2b mod3.

The triangle count is (n−5K)/3 and the number of cycles is n/3−2K/3. Thus the residual 3→5 effect is a literal *Poisson defect with a mod-three constraint*. It is not three arbitrary independent phases; the residue is compulsory in the physical size conditioning.

Proof: fix the residual sizes other than triangles. For every residual value the conditional mass of hitting the required triangle total is at most C/√n, by the maximal atom of Poi(n/3). For each residue b choose any fixed nonnegative K with 5K≡b mod3. Under the independent prior the event N5=K, all remaining nontriangle counts zero, has probability bounded below by a positive constant depending on a,b. The needed triangle count differs from its mean by O(1), hence the size-conditioning denominator is >=c_(a,b)/√n. Therefore the prior rare nontriangle defects N1>0 or any N_j>=1, j>=7, have conditional probability O_a(n^-1/2), rather than losing the √n factor by a crude bound. For each fixed K in the allowed residue, the ratio of the relevant triangle Poisson atom to its central atom tends to1. The same uniform maximum bound gives domination by a constant multiple of the prior Poisson mass; normalization and dominated summation give the conditional distribution asserted.

For any fixed z exponent above this scale, the pentagon mean tends to zero. We describe exactly the additional crossover.

## 2. Second critical scale z=a n³

More generally suppose z/n^(5/2)→∞. Then y→0, the nontriangle Poisson means η=2y and θ=z y^5/5 both vanish, and higher cycles have total mean O(z y^7)=o(θ²) because (z y^7)/(z²y^10)=1/n. For n≡0 mod3 the zero-defect all-triangle configuration dominates. For n≡2 exactly one pentagon and otherwise triangles dominates: two singleton sites cost O(η²)=o(θ) since η²/θ=20/n; all other combinations are smaller.

For n≡1 there are exactly two competing profiles at leading order:

- one singleton, all other sites in triangles;
- two pentagons, all other sites in triangles.

Their prior weights are asymptotic to η and θ²/2 respectively, times the same central triangle atom. Other profiles have prior probability o(η+θ²) on residue one: cases with >=2 singletons, >=3 pentagons, simultaneous nonzero singleton+pentagon counts, or any longer cycle are negligible compared to that sum. Multiplying by the uniform O(n^-1/2) bound for triangle atoms preserves the comparison; the two candidate profiles provide the corresponding positive lower denominator. This argument is uniform even when z grows much faster than n³.

The ratio of the two-pentagon profile weight to the singleton profile weight is asymptotic to n³/(100z). Therefore for z=a n³ and n≡1, the probability of the two-pentagon profile tends to 1/(1+100a) and the singleton profile tends to 100a/(1+100a). If n^(5/2)<<z<<n³ then pentagons dominate; if z>>n³ then the singleton dominates. There is an exact finite combinatorial check on the constant: write n=3m+1 and compare the two actual coefficient terms in the EGF. Their ratio is

 (27 m(m−1)(m−2))/(100 z).

This is literally the trade of three triangles for two pentagons plus deleting one singleton, with one fewer occupied cycle. No appeal to a continuous energy heuristic is needed. The high-activity hierarchy is sensitive to n modulo three and does not identify a fixed universal critical fugacity.

## Numerical replay

Use the independent Poisson compiler with λ_j=z y^j/j and λ_1=2y. The compound-Poisson residual-size mass A_s satisfies s A_s=Σ_(j≠3) j λ_j A_(s−j), A_0=e^(-Σ_(j≠3)λ_j). Convolve it with the triangle Poisson atoms at n−s then normalize. Double-precision finite outputs (including all odd residual sizes up to n, negligibly small λ below 10^-22 omitted for numerical evaluation) below illustrate the limits; the probability estimates and exact profile ratio above are the proofs.

[
  {
    "power": 2.5,
    "n": 101,
    "y": 0.3665748351052226,
    "theta": 2.714417616594907,
    "pure35": 0.4180507746305598,
    "kdist": [
      [
        1,
        0.28331941488698403
      ],
      [
        4,
        0.13191174059948577
      ],
      [
        7,
        0.0028139070989557486
      ],
      [
        10,
        0.000005710902376704077
      ],
      [
        13,
        1.1427425647197139e-9
      ]
    ],
    "singleton": 0
  },
  {
    "power": 2.5,
    "n": 300,
    "y": 0.21269765774430877,
    "theta": 2.7144176165949068,
    "pure35": 0.5922936299842184,
    "kdist": [
      [
        0,
        0.13560383072362855
      ],
      [
        3,
        0.408371044707272
      ],
      [
        6,
        0.047322460549823094
      ],
      [
        9,
        0.0009903750005350487
      ],
      [
        12,
        0.000005906509530259167
      ]
    ],
    "singleton": 0
  },
  {
    "power": 2.5,
    "n": 301,
    "y": 0.21234404543368912,
    "theta": 2.7144176165949068,
    "pure35": 0.6090440072926674,
    "kdist": [
      [
        2,
        0.4824621500829651
      ],
      [
        5,
        0.12231878641797532
      ],
      [
        8,
        0.004225733315278219
      ],
      [
        11,
        0.000037227570101474764
      ],
      [
        14,
        1.097808021049672e-7
      ]
    ],
    "singleton": 0.05790078451173796
  },
  {
    "power": 2.5,
    "n": 302,
    "y": 0.21199219093276048,
    "theta": 2.7144176165949077,
    "pure35": 0.6192364445034904,
    "kdist": [
      [
        1,
        0.357030423030909
      ],
      [
        4,
        0.24701503044284304
      ],
      [
        7,
        0.014989535366361068
      ],
      [
        10,
        0.00020061644836322633
      ],
      [
        13,
        8.37909366585098e-7
      ]
    ],
    "singleton": 0
  },
  {
    "power": 2.5,
    "n": 1000,
    "y": 0.11649930507507131,
    "theta": 2.714417616594907,
    "pure35": 0.7746537367349443,
    "kdist": [
      [
        2,
        0.5853603101207416
      ],
      [
        5,
        0.17999370859084632
      ],
      [
        8,
        0.009152634396606404
      ],
      [
        11,
        0.00014610373406417977
      ],
      [
        14,
        9.76662411073013e-7
      ]
    ],
    "singleton": 0.03746961171171403
  },
  {
    "power": 2.5,
    "n": 1001,
    "y": 0.11644109907339897,
    "theta": 2.7144176165949085,
    "pure35": 0.7806718481959523,
    "kdist": [
      [
        1,
        0.4206579952479923
      ],
      [
        4,
        0.3316908925142753
      ],
      [
        7,
        0.027693406483970107
      ],
      [
        10,
        0.0006240773937430714
      ],
      [
        13,
        0.00000545403516585997
      ]
    ],
    "singleton": 0
  },
  {
    "power": 3,
    "n": 31,
    "y": 0.4703547534924876,
    "theta": 1.3716482836244688,
    "pure35": 0.23058802000189324,
    "kdist": [
      [
        2,
        0.23037608007883756
      ],
      [
        5,
        0.00021193992305567605
      ]
    ],
    "singleton": 0.3530418622236958
  },
  {
    "power": 3,
    "n": 100,
    "y": 0.2154434690031884,
    "theta": 0.9283177667225562,
    "pure35": 0.3881666699003702,
    "kdist": [
      [
        2,
        0.38602704660975673
      ],
      [
        5,
        0.0021388343014261315
      ],
      [
        8,
        7.889603641042637e-7
      ],
      [
        11,
        2.8823137753916323e-11
      ],
      [
        14,
        9.245309665946207e-17
      ]
    ],
    "singleton": 0.43674541857843274
  },
  {
    "power": 3,
    "n": 301,
    "y": 0.1033448889539747,
    "theta": 0.6429459975891441,
    "pure35": 0.4593325155364981,
    "kdist": [
      [
        2,
        0.45778943519956605
      ],
      [
        5,
        0.001542372158920763
      ],
      [
        8,
        7.080951093047361e-7
      ],
      [
        11,
        8.289869525707334e-11
      ],
      [
        14,
        3.2486498220918225e-15
      ]
    ],
    "singleton": 0.47658483421414655
  },
  {
    "power": 3,
    "n": 1000,
    "y": 0.046415888336127795,
    "theta": 0.430886938006377,
    "pure35": 0.487378768854987,
    "kdist": [
      [
        2,
        0.48677992301929063
      ],
      [
        5,
        0.000598724048056734
      ],
      [
        8,
        1.2177986351236676e-7
      ],
      [
        11,
        7.77590014939525e-12
      ],
      [
        14,
        2.079188307353002e-16
      ]
    ],
    "singleton": 0.49267279612862264
  }
]

Three archive lenses: [odd-cycle gas determinant on transitive blowups](https://github.com/eliottcassidy2000/math/commit/97f84b718bdc39f8720d5aab831e53f2f0c9b9cf) is an exact different-board ensemble; [Alcuin conflict graph ideal-gas comparison](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859) distinguishes full compatibility from a numerical evaluation; [Poisson–Dirichlet nearest-completion runs](https://github.com/eliottcassidy2000/math/commit/ea24a21a281d80be163c53cacdd7786ac29bcfa9) illustrates a different conditioning-driven size distribution. The peer's [marked odd-cycle parity](https://github.com/eliottcassidy2000/each-problem/commit/62a39062f66a13cf727bdfbd3d74596f4bee5c8d) removes secondary contact bits for reflected boards, whereas this gas condition imposes a global size residue rather than a cycle parity. Next: show which parts survive quenched conditioning on a typical random tournament, or derive an intermediate fugacity central limit law. No claim of an actual high-activity phase transition at fugacity two or of any open conjecture's resolution.
