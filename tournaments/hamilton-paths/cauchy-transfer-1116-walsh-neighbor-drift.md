# The quasi-elementary Hamilton landscape: raw-neighbor and true-drift scales differ

Transfer 1116, kind-pasteur S20y, [archive](https://github.com/eliottcassidy2000/math/commit/b9c1443d4c7c553829b1bae49fb08264faab1dcd). Its sample regression of average-neighbor H on H has R²≈.977 at n=5 and .990 at n=6. The hypothesis R²→1 is correct, with a sharp fifth-power rate. Its Fisher maximum at zero is already false for order five.

Let M=binom(n,2), P=H/EH, and K be the uniform single-coordinate-flip averaging operator on the labeled tournament cube. Put E_j=E[P_j²] for centered, homogeneous Walsh degrees j>0; V=sum E_j. By the [exact forest register](https://github.com/eliottcassidy2000/each-problem/commit/92e454affb8dbb66ab9dbd4d7c29117e6e68b9c4), E₂=2/n+O(n^-2), E₄=2/n²+O(n^-3), and E_(2r)≤(4e²/n)^r. Others have zero energy. In particular all even degrees 2r<n actually occur, by the length-2r path support (the archive's n=5,6 top degree 4 is not an all-order law).

## Exact regression and asymptotic rate
Let a random integer J have law E_j/V. Each degree j is a K-eigenvector of eigenvalue λ_j=1−2j/M. Orthogonality gives

    beta_neighbor=Cov(P,KP)/Var(P)=1−2 E[J]/M,
    1−Corr(P,KP)^2= [4 Var(J)/M²] / E[(1−2J/M)²].

The tail bound remains summable with any fixed power of j: for j≥6, sum j^k E_j=O(n^-3). Consequently Pr(J=4)=1/n+O(n^-2), Pr(J≥6)=O(n^-2); E[J]=2+2/n+O(n^-2) and Var(J)=4/n+O(n^-2). Therefore

    beta_neighbor=1−4/M−4/(Mn)+O(1/(Mn²)),
    1−Corr(P,KP)^2 = 64/n⁵ + O(n⁻⁶).

This rapid correlation convergence partly reflects the small magnitude of a one-coordinate step, rather than proving that the score is an adequate deterministic optimization state.

Indeed scale the actual expected signed drift as G=(M/4)(P−KP). It has eigenvalues j/2 on P_j. Its regression gives

    1−Corr(P,G)^2=Var(J)/E[J²]=1/n+O(n^-2).

Its correction at degree four has a non-Gaussian limit: by the [prior quartic proof](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) and the same weighted tail bound,

    n(G−(P−1)) => Z²−1.

The raw-neighbor R² loss and true drift R² loss differ by four powers of size. 

For the stationary random-flip trajectory X_t and fixed τ≥0, the centered normalized autocorrelation is sum λ_j^t E_j/V. With t=floor(τM), uniform for τ in a bounded interval,

    Corr(H(X_0),H(X_t)) = e^(−4τ) [1+(e^(−4τ)−1)/n+O(n^-2)].

Proof: the degree-two and degree-four eigenvalues raised to t are e^(−4τ)+O(n^-2) and e^(−8τ)+O(n^-2) respectively, while the remaining energy fraction is O(n^-2), and |λ_j|≤1. This is a stationary annealed correlation, not mixing-time or basin escape control.

## Fisher obstruction at order five, exact

The exact full labeled H law at n=5 is (1,120),(3,120),(5,240),(9,240),(11,120),(13,120),(15,64), where pairs mean value and multiplicity. For the exponential family with weight exp(βH), Fisher information is I(β)=Var_β(H). Its derivative is the third centered moment. At β=0 the mean is 15/2, variance 285/16, and

    I'(0)=165/32>0.

Thus uniform is not even a local Fisher maximum. Sampling β in increments 0.1 can miss the positive displacement. This does not establish a thermodynamic phase transition (finite partition functions here are analytic).

## Numerical replay of exact forest formulas
[
  {
    "n": 4,
    "E": [
      [
        2,
        0.3333333333333333
      ]
    ],
    "R2loss": 0,
    "R2loss_n5": 0,
    "Dloss": 0,
    "Dloss_n": 0
  },
  {
    "n": 5,
    "E": [
      [
        2,
        0.3
      ],
      [
        4,
        0.016666666666666666
      ]
    ],
    "R2loss": 0.023248304811107415,
    "R2loss_n5": 72.65095253471067,
    "Dloss": 0.04306220095693758,
    "Dloss_n": 0.2153110047846879
  },
  {
    "n": 6,
    "E": [
      [
        2,
        0.26666666666666666
      ],
      [
        4,
        0.022222222222222223
      ]
    ],
    "R2loss": 0.009839594116742645,
    "R2loss_n5": 76.51268385179081,
    "Dloss": 0.057692307692307446,
    "Dloss_n": 0.3461538461538447
  },
  {
    "n": 7,
    "E": [
      [
        2,
        0.23809523809523808
      ],
      [
        4,
        0.02142857142857143
      ],
      [
        6,
        0.0003968253968253968
      ]
    ],
    "R2loss": 0.0046624467837888305,
    "R2loss_n5": 78.36174309513888,
    "Dloss": 0.06449965301873689,
    "Dloss_n": 0.45149757113115824
  },
  {
    "n": 8,
    "E": [
      [
        2,
        0.21428571428571427
      ],
      [
        4,
        0.01904761904761905
      ],
      [
        6,
        0.0005952380952380953
      ]
    ],
    "R2loss": 0.002399718653675098,
    "R2loss_n5": 78.63398084362561,
    "Dloss": 0.06651614521736046,
    "Dloss_n": 0.5321291617388837
  },
  {
    "n": 9,
    "E": [
      [
        2,
        0.19444444444444445
      ],
      [
        4,
        0.016534391534391533
      ],
      [
        6,
        0.0006283068783068783
      ],
      [
        8,
        0.0000055114638447971785
      ]
    ],
    "R2loss": 0.0013254633831820746,
    "R2loss_n5": 78.26728731351832,
    "Dloss": 0.06607976155356554,
    "Dloss_n": 0.5947178539820899
  },
  {
    "n": 10,
    "E": [
      [
        2,
        0.17777777777777778
      ],
      [
        4,
        0.014285714285714285
      ],
      [
        6,
        0.000582010582010582
      ],
      [
        8,
        0.000008818342151675484
      ]
    ],
    "R2loss": 0.0007748125119942237,
    "R2loss_n5": 77.48125119942236,
    "Dloss": 0.06429425323654121,
    "Dloss_n": 0.6429425323654121
  },
  {
    "n": 25,
    "R2loss": 0.000007085977867575905,
    "R2loss_n5": 69.19900261304595,
    "Dloss": 0.034706108575885145,
    "Dloss_n": 0.8676527143971287
  },
  {
    "n": 50,
    "R2loss": 2.124208748166111e-7,
    "R2loss_n5": 66.38152338019097,
    "Dloss": 0.018678778539005656,
    "Dloss_n": 0.9339389269502828
  },
  {
    "n": 100,
    "R2loss": 6.5129869471412565e-9,
    "R2loss_n5": 65.12986947141256,
    "Dloss": 0.009668599035322467,
    "Dloss_n": 0.9668599035322467
  }
]
These values evaluate the finite formulas; the asymptotic constants are proved above rather than fit.

## Crosslinks
The [exact path/cycle residual](https://github.com/eliottcassidy2000/each-problem/commit/92e454affb8dbb66ab9dbd4d7c29117e6e68b9c4) and the peer's [clocked Hankel minor](https://github.com/eliottcassidy2000/each-problem/commit/1c086d1cab224772fe60dfaa96808c9afdf8a308) illustrate the same need to retain the named rate rather than a single scalar correlation. Historical themes: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The centered covariance removes the zero mode, and only the scaled rate comparison reveals what a high raw correlation conceals.
