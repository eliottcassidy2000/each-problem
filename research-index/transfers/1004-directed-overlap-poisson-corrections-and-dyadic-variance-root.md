# Pass 1004 — conflict-sensitive overlap law and a genuine 2-adic variance clock

Source [Opus S106](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15), pinned raw741/index740. The corrected conflict-free second moment is valid, but the archived 44% conflict-free proportion is a small-order value, not its large-order limit. We give the exact bivariate overlap generating function, its first correction including under the physical second-moment tilt, and an unexpected dyadic valuation root explaining an actual portion of the suggested prime pattern. No unspecified Von Staudt-Clausen analogy is asserted.

## 1. Exact directed overlap bank

Fix the identity Hamilton order (1,…,n) and choose a uniform independent permutation. Let a be the number of its consecutive directed edges (i,i+1), and b the number (i+1,i), i.e. conflicts. Symmetry makes this the law for a uniform ordered pair of paths. Write u=x−1, v=y−1 and (n)_k descending factorial. Their exact probability generating polynomial is

  F_n(x,y)=1+Σ_(k=1)^(n−1) 1/(n)_k Σ_(c=1)^k binom(n−k,c)
              Σ_(l_1+…+l_c=k; l_i≥1) ∏_(i=1)^c (u^l_i+v^l_i).

Proof: expand x^a y^b as the product over the n−1 identity bonds of (1+u I_forward+v I_reverse). A selected set of k bonds decomposes into c runs of consecutive bonds with lengths l_i. A permutation can contain each entire run only as one directed consecutive block; every bond in it must have the same direction relative to identity. Therefore all allowed orientation choices of that run contribute u^l_i+v^l_i, and the probability of the resulting c oriented blocks occurring is (n−k)!/n!. For ordered positive run lengths there are binom(n−k,c) placements, by distributing gaps (interior gaps at least one, boundary gaps arbitrary). This counts literal conflicts, not unsigned edge overlaps.

In particular:
- E a=E b=(n−1)/n; unsigned overlap E(a+b)=2(n−1)/n.
- E[(a)_2]=(n−2)/n, Var(a)=1−1/n−1/n².
- E[ab]=(n−2)(n−3)/(n(n−1)); a shared site cannot support opposite orientations on adjacent chosen bonds. Hence Cov(a,b)=(−2n²+3n+1)/(n²(n−1)).
- Pr(b=0)=F_n(1,0)=Σ_(k=0)^(n−1)(−1)^k(n−k)/(n k!). Equivalently D_n/n!+D_(n−1)/[n(n−1)!], where D_j is the derangement number (ordinary factorial alternating sum). Therefore Pr(b=0)=e^(−1)(1+1/n)+O(1/n!), not a limiting 44%.

## 2. First finite correction and the actual tilted overlap

Uniformly for complex x,y in any fixed compact set,
  F_n(x,y)=exp(u+v)[1−(u+v+2uv)/n+O(n^-2)].

All singleton runs (c=k) have coefficient binom(n−k,k)/(n)_k = [1−k²/n+O(k⁴/n²)]/k!, yielding the exponential and its correction −(u+v)^2−(u+v). Exactly one length-two run (c=k−1) contributes (u²+v²)(u+v)^(k−2)/[(k−2)!n] to first order; there are k−1 ordered placements of that run in the run list. Summing, the correction simplifies to −(u+v+2uv).

Uniform error proof: fix R bounding |u|,|v|. Total absolute k-term is bounded by (2R)^k/k!, because there are binom(n−1,k) selected subsets and binom(n−1,k)/(n)_k≤1/k!. Thus k>n^(1/4) is superpolynomially negligible. For k≤n^(1/4), falling-factorial products give the stated singleton error uniformly, and the one-double coefficient has relative O(k²/n) error. For total run deficit d=k−c≥2, the number of run compositions is binom(k−1,d), and binom(n−k,c)/(n)_k ≤ C n^(-d)/c!. Bounding 1/c!≤k^d/k! and binom(k−1,d)≤k^d/d! gives summed absolute terms at most C(2R)^k k⁴/(n² k!), since k²/n is small. These errors sum to O_R(n^-2). Cauchy's coefficient bounds on any bidisk of fixed radii >1 imply the same expansion in ℓ¹ of the joint probability coefficients (signed correction included), so independent Poisson(1) limits hold in total variation with O(1/n) error.

Conditioning only on no conflict gives
  F_n(x,0)/F_n(1,0)=e^(x−1)[1+(x−1)/n+O(n^-2)],
which is Poisson(1+1/n) up to O(n^-2) in total variation.

In the actual H² second-moment experiment, a pair is weighted by 2^a if b=0, and otherwise weight zero. The resulting a-pgf is F_n(2x,0)/F_n(2,0), so
  F_n(2x,0)/F_n(2,0)=e^[2(x−1)] [1+2(x−1)/n+O(n^-2)].
Thus the selected shared-forward count is Poisson(2+2/n) up to O(n^-2) TV, not Poisson(1) and not the unweighted conflict-free distribution. This is a real distribution of two permutation overlap labels under the physical tilt, not a claim that orientation signs of a tournament are dependent.

## 3. Dyadic denominator of the exact Hamilton variance

Let Q_n=n!(F_n(2,0)−1), an integer. The run law at x=2,y=0 kills odd-length runs and gives 2 per even run. Consequently
  Q_n = Σ_(k=1)^(floor((n−1)/2)) (n−2k)! Σ_c 2^c binom(k−1,c−1)binom(n−2k,c).
Since shared prescribed arcs contribute joint orientation probability 2^(−2(n−1)+a), E H²/μ²=F_n(2,0), μ=n!/2^(n−1). Hence Var H=n! Q_n/4^(n−1). This is the same variance as the independent [Walsh tail computation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), and gives the correct n7 number without enumerating ordered permutation pairs.

For every odd n=2m+1≥3 the last surviving k=m has n−2k=1 and contributes 2. All earlier terms have n−2k≥3, their factorial is even and their internal sum even. Thus Q_n≡2 mod4, v2(Q_n)=1. The exact denominator of the reduced variance is 2^(n+s2(n)−3), where s2(n) is binary digit sum (Legendre's valuation, counting multiples of powers of two).

The even n=2m≥4 case has a genuine root in the 2-adic integers, not a simple digit periodicity at all scales. Define the convergent 2-adic function
  A(m) = m−1 + Σ_(j≥2) (2j)!/8 · Σ_(c=1)^(2j) 2^c binom(m−j−1,c−1)binom(2j,c).
Here binom is the integer-valued binomial polynomial on Z_2, including negative arguments, and the convergence is uniform since v2((2j)!)→∞. The original integer Q_(2m)/8 is the same sum truncated at j=m−1: change variables j=m−k; j=1 equals m−1. Missing terms have 2-adic valuation at least v2((2m)! )−2. Therefore
  Q_(2m)/8 ≡ A(m) mod 2^[v2((2m)! )−2].

Claim: A(m)=m−1+g(m) with g(m)∈2Z_2 and v2(g(m)−g(m'))≥v2(m−m')+1. For each j≥2 the integral coefficients of the binomial terms after dividing by 8 are even (at j2, the factorial has valuation3 and the 2^c factor ensures this). For c=1 the binomial is constant. For c≥2 Vandermonde gives
  v2[binom(x+h,c−1)−binom(x,c−1)] ≥ v2(h)−floor(log2(c−1)).
Indeed each t≥1 term uses binom(h,t)=(h/t)binom(h−1,t−1); all other binomials are integral, and the identity extends by continuity to Z_2. Combining with the factorial and 2^c gives valuation ≥v2(h)+1, since v2((2j)! )≥3 and c−floor(log2(c−1))≥2. This proves the claim and convergence of the difference bounds.

The contraction m→1−g(m) on Z_2 has a unique fixed point α, and A is an isometry: v2(A(m)−A(m'))=v2(m−m') for distinct m,m'. Hence A(m)=0 iff m=α, and v2(A(m))=v2(m−α). In particular for every depth s≥1 and m≥2 with v2((2m)! )−2≥s,
  2^s | Q_(2m)/8  iff  m≡α mod 2^s.
If v2(m−α) is strictly below the factorial truncation valuation, then
  v2 Q_(2m)=3+v2(m−α) exactly.
This gives a unique eventually periodic valuation branch per depth; it does not assert the infinite root is an ordinary integer, or extrapolate the strict truncation formula across m where the error threshold is reached. The first 64 root bits were computed by lifting one bit using the finite series (all omitted summands vanish at target precision):
```json
[
  [
    1,
    "1"
  ],
  [
    2,
    "1"
  ],
  [
    3,
    "1"
  ],
  [
    4,
    "9"
  ],
  [
    5,
    "9"
  ],
  [
    6,
    "41"
  ],
  [
    7,
    "105"
  ],
  [
    8,
    "233"
  ],
  [
    12,
    "2537"
  ],
  [
    16,
    "43497"
  ],
  [
    24,
    "2140649"
  ],
  [
    32,
    "1042328041"
  ],
  [
    48,
    "182640231623145"
  ],
  [
    64,
    "10313988736863480297"
  ]
]
```
In particular α≡9 mod32 and α≡41 mod64. The tempting small-order rule v2 Q_(2m)=3+v2(m−1) first fails at n=18 (m=9). Direct comparison of the root law with the integer finite Q sum for m=2..150 gave 149 matches, with no truncation-boundary case in this range; this is a check, not the source of the theorem.

## 4. Exact finite data and limits of the prime analogy

Direct permutation enumeration, fixing the first order by relabeling, matched every joint (a,b) bin of the bivariate polynomial at n2..9, including the signed conflict-free and tilted means:
```json
[
  {
    "n": 2,
    "perms": 2,
    "conflictFree": 1,
    "prob": 0.5,
    "tiltMean": 1,
    "relativeSecondMoment": 1
  },
  {
    "n": 3,
    "perms": 6,
    "conflictFree": 3,
    "prob": 0.5,
    "tiltMean": 1.5,
    "relativeSecondMoment": 1.3333333333333333
  },
  {
    "n": 4,
    "perms": 24,
    "conflictFree": 11,
    "prob": 0.4583333333333333,
    "tiltMean": 1.8125,
    "relativeSecondMoment": 1.3333333333333333
  },
  {
    "n": 5,
    "perms": 120,
    "conflictFree": 53,
    "prob": 0.44166666666666665,
    "tiltMean": 1.9746835443037976,
    "relativeSecondMoment": 1.3166666666666667
  },
  {
    "n": 6,
    "perms": 720,
    "conflictFree": 309,
    "prob": 0.42916666666666664,
    "tiltMean": 2.0581896551724137,
    "relativeSecondMoment": 1.288888888888889
  },
  {
    "n": 7,
    "perms": 5040,
    "conflictFree": 2119,
    "prob": 0.42043650793650794,
    "tiltMean": 2.097007874015748,
    "relativeSecondMoment": 1.2599206349206349
  },
  {
    "n": 8,
    "perms": 40320,
    "conflictFree": 16687,
    "prob": 0.4138640873015873,
    "tiltMean": 2.113884868949992,
    "relativeSecondMoment": 1.2339285714285715
  },
  {
    "n": 9,
    "perms": 362880,
    "conflictFree": 148329,
    "prob": 0.40875496031746034,
    "tiltMean": 2.1198080378465667,
    "relativeSecondMoment": 1.2116126543209877
  }
]
```
The corrected integer Q and reduced Hamilton variances through n16:
```json
[
  {
    "n": 3,
    "Q": "2",
    "Qfactors": [
      [
        "2",
        1
      ]
    ],
    "variance": [
      "3",
      "4"
    ]
  },
  {
    "n": 4,
    "Q": "8",
    "Qfactors": [
      [
        "2",
        3
      ]
    ],
    "variance": [
      "3",
      "1"
    ]
  },
  {
    "n": 5,
    "Q": "38",
    "Qfactors": [
      [
        "2",
        1
      ],
      [
        "19",
        1
      ]
    ],
    "variance": [
      "285",
      "16"
    ]
  },
  {
    "n": 6,
    "Q": "208",
    "Qfactors": [
      [
        "2",
        4
      ],
      [
        "13",
        1
      ]
    ],
    "variance": [
      "585",
      "4"
    ]
  },
  {
    "n": 7,
    "Q": "1310",
    "Qfactors": [
      [
        "2",
        1
      ],
      [
        "5",
        1
      ],
      [
        "131",
        1
      ]
    ],
    "variance": [
      "206325",
      "128"
    ]
  },
  {
    "n": 8,
    "Q": "9432",
    "Qfactors": [
      [
        "2",
        3
      ],
      [
        "3",
        2
      ],
      [
        "131",
        1
      ]
    ],
    "variance": [
      "371385",
      "16"
    ]
  },
  {
    "n": 9,
    "Q": "76790",
    "Qfactors": [
      [
        "2",
        1
      ],
      [
        "5",
        1
      ],
      [
        "7",
        1
      ],
      [
        "1097",
        1
      ]
    ],
    "variance": [
      "108849825",
      "256"
    ]
  },
  {
    "n": 10,
    "Q": "699104",
    "Qfactors": [
      [
        "2",
        5
      ],
      [
        "7",
        1
      ],
      [
        "3121",
        1
      ]
    ],
    "variance": [
      "309681225",
      "32"
    ]
  },
  {
    "n": 11,
    "Q": "7046558",
    "Qfactors": [
      [
        "2",
        1
      ],
      [
        "3523279",
        1
      ]
    ],
    "variance": [
      "549367278075",
      "2048"
    ]
  },
  {
    "n": 12,
    "Q": "77951848",
    "Qfactors": [
      [
        "2",
        3
      ],
      [
        "13",
        1
      ],
      [
        "727",
        1
      ],
      [
        "1031",
        1
      ]
    ],
    "variance": [
      "4557990712275",
      "512"
    ]
  },
  {
    "n": 13,
    "Q": "939339254",
    "Qfactors": [
      [
        "2",
        1
      ],
      [
        "7",
        1
      ],
      [
        "863",
        1
      ],
      [
        "77747",
        1
      ]
    ],
    "variance": [
      "2856096227009025",
      "8192"
    ]
  },
  {
    "n": 14,
    "Q": "12250203888",
    "Qfactors": [
      [
        "2",
        4
      ],
      [
        "3",
        1
      ],
      [
        "13",
        1
      ],
      [
        "67",
        1
      ],
      [
        "79",
        1
      ],
      [
        "3709",
        1
      ]
    ],
    "variance": [
      "32591303766096075",
      "2048"
    ]
  },
  {
    "n": 15,
    "Q": "171925820798",
    "Qfactors": [
      [
        "2",
        1
      ],
      [
        "85962910399",
        1
      ]
    ],
    "variance": [
      "54888425062232887125",
      "65536"
    ]
  },
  {
    "n": 16,
    "Q": "2583922464248",
    "Qfactors": [
      [
        "2",
        3
      ],
      [
        "41",
        1
      ],
      [
        "1291",
        1
      ],
      [
        "6102101",
        1
      ]
    ],
    "variance": [
      "206233470178009399125",
      "4096"
    ]
  }
]
```
Thus primes 47 and 911 of the old uncorrected script are not the genuine new primes at n5,6; 19 and 13 are. The genuine extra prime 131 occurs for both n7 and n8. No specific divisibility criterion (p−1)|f(n) for odd numerator primes is proved or even specified by S106. Denominator primes are only dyadic, which is why the interpolated 2-adic root is the relevant genuine arithmetic analogue.

Three archive lenses: [S59 named overlap weight analysis](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/overlap_weight_analysis.py) measures a different overlap (vertex-shared cycles), reminding us to distinguish conflicts on literal arcs; [HYP-2157 overlap-order partition calculus](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/hypotheses/HYP-2157-overlap-order-partition-function-calculus.md) suggests retaining overlap order before specialization; [anti-Poisson coimage atlas](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/hypotheses/HYP-2156-anti-poisson-coimage-atlas.md) distinguishes a finite near-Poisson marginal from a literal obstruction. The recent peer [signed residue Smith bank](https://github.com/eliottcassidy2000/each-problem/commit/d6ab1d78d0db408771e7dc029549f4835654c2dd) similarly transforms factorial valuations into a precise register rather than an empirical prime list. Search of abstract-structures, translations, numerology and each-problem for overlap and variance denominator terminology returned no direct result. The exact variance and overlap law are probability/valuation results, not Chan–Pak or a Collatz proof.
