# Hamilton paths and cycles: the second-order non-score residual

Chronological transfer 1113, kind-pasteur 2026-03-22 S20v. [Historical source](https://github.com/eliottcassidy2000/math/commit/5349da9117bff5586190fb981af1f5fde7c65c32). The archive computed score OCR and path/cycle correlations at order five. Here we obtain the best scalar linear prediction error at growing order, not an extremal Hamilton theorem.

Let T be a uniformly random labeled tournament on n vertices, H its directed Hamilton path count, C its directed Hamilton cycle count (modulo cyclic rotation). Put P=H/(n!/2^(n-1)), Q=C/((n-1)!/2^n). Then both means are 1. Write P_j for homogeneous degree-j Walsh projection in the independent fair arc signs. Let E_j=E[P_j^2], V=sum E_j for j>0.

## Exact spectral register

For j=2r>0 and j<n,

    E_(2r) = sum_(k=1)^r 2^k binom(r-1,k-1) (n-2r)!^2 / [n! (n-2r-k)! k!],

where summands with n-2r-k<0 are omitted. Every other positive degree vanishes. Indeed a contributing set of edges is a disjoint union of k nonempty even-length paths; a prescribed forest appears in a permutation in 2^k (n-j)! ways. Reverse each path independently: odd lengths cancel, even lengths give the same signed product. There are n!/(n-j-k)! * binom(r-1,k-1)/(2^k k!) such unoriented labeled path forests (order their components and choose the positive half-length composition). Squaring the normalized coefficient gives the displayed energy.

The cycle analogue has coefficient (n/(n-j)) times that of P for every proper forest, by contracting components into cyclically ordered blocks. The only extra support is a complete undirected n-cycle, of degree n, which contributes energy W=2/(n-1)! if n is even and 0 otherwise. Thus, with w_j=n/(n-j),

    Cov(P,Q)=sum w_j E_j,
    Var(Q)=sum w_j^2 E_j+W,
    beta=Cov(P,Q)/V,
    Var(Q-1-beta(P-1))=sum (w_j-beta)^2 E_j + W.

These are finite exact rational formulas; the last is the least-squares error for predicting the normalized cycle count by the normalized path count.

## Sharp next scale

The previous [degree-four fluctuation proof](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) gives nP_4 => Z^2-1 for standard normal Z. The displayed formula independently gives E_2=2(n-2)/(n(n-1)), E_4=2/n^2+O(n^-3). In fact E_4 consists of a single length-four path and a pair of disjoint wedges. For the latter the coefficient of the product is the coefficient of the pair in P_2^2/2 times (n)_2^2/(n)_4=1+O(1/n). Contributions from overlapping wedge-pairs have squared norm O(n^-3): four-edge supports on at most five vertices have O(n^5) choices with coefficients O(n^-4); shared-edge pairs can leave a two-edge wedge with O(n) preimages, or two disjoint edges with O(1) preimages. The constant contribution is E_2/2. Consequently nP_4=(n/2)(P_2^2-E_2)+o_L2(1), consistent with the prior Gaussian limit for sqrt(n/2)P_2.

For uniform control, (n)_(2r) >= (n/e)^(2r), since its geometric mean is at least that of n!, and (n-2r)_k <= n^k. Bounding 2^k, the sum of binomial coefficients and n^k by 2^r, 2^(r-1), and n^r gives E_(2r) <= (4e^2/n)^r. For j<=n/2, |w_j-w_2|<= 4j/n for n>=4. For j>n/2, |w_j-w_2|<=n+2. Hence

    sum_(j>=6) (w_j-w_2)^2 E_j = O(n^-5),

including the exponentially small high-degree tail; W is smaller than any inverse power. By orthogonality,

    n^2 [Q-1-w_2(P-1)] => 2(Z^2-1),
    E[(Q-1-w_2(P-1))^2] = 8/n^4 + O(n^-5).

Here w_4-w_2=2n/((n-4)(n-2))=2/n+O(n^-2), and the degree-two term cancels exactly. Moreover beta-w_2=O(n^-2), from the same estimates without squaring the weights, divided by V~2/n. Changing from w_2 to the optimal beta changes the rescaled residual by O_L2(n^-1/2); subtracting its linear projection reduces mean squared error by O(n^-5). Therefore

    n^2 [Q-1-beta(P-1)] => 2(Z^2-1),
    Var(Q-1-beta(P-1))=8/n^4+O(n^-5),
    1-Corr(P,Q)^2=4/n^3+O(n^-4).

The path and cycle statistics are asymptotically almost linearly equivalent, yet the first independent-of-linear-prediction residual is even and non-Gaussian. It is *not* independent of the leading score Gaussian. This also gives the optimal linear prediction of nonclosing path count L=H-nC, since L/E[L]=2P-Q. It does not imply equal finite score fibers, deterministic tail estimates, or a complete Chan–Pak result.

## Finite replay

Direct enumeration of all labeled tournaments at n=3,4,5,6, using DFS over every directed spanning path and counting whether its last vertex points to its first, gives the following strong-board L frequency maps (C>0):
[
  {
    "n": 3,
    "spectrum": [
      [
        0,
        2
      ]
    ],
    "l2": [],
    "l1": [],
    "h7": 0
  },
  {
    "n": 4,
    "spectrum": [
      [
        1,
        24
      ]
    ],
    "l2": [],
    "l1": [
      {
        "b": 4,
        "H": 5,
        "HC": 1
      },
      {
        "b": 6,
        "H": 5,
        "HC": 1
      },
      {
        "b": 12,
        "H": 5,
        "HC": 1
      }
    ],
    "h7": 0
  },
  {
    "n": 5,
    "spectrum": [
      [
        0,
        40
      ],
      [
        3,
        120
      ],
      [
        4,
        240
      ],
      [
        5,
        24
      ],
      [
        6,
        120
      ]
    ],
    "l2": [],
    "l1": [],
    "h7": 0
  },
  {
    "n": 6,
    "spectrum": [
      [
        7,
        720
      ],
      [
        9,
        2640
      ],
      [
        11,
        5040
      ],
      [
        13,
        8640
      ],
      [
        15,
        2400
      ],
      [
        17,
        2880
      ]
    ],
    "l2": [],
    "l1": [],
    "h7": 0
  }
]

In particular the archived L=2 absence extends one order, to n=6. This is not asserted at all orders. The archive statement that HC determines H at order five is false: HC=0 allows 1,3,5; HC=1 allows 9,11; HC=2 allows 13,15. The archive invokes Moon where Hamilton-cycle existence for strong tournaments is Camion's theorem.

## Crosslinks

- [Transfer 1112's closing fraction](https://github.com/eliottcassidy2000/each-problem/commit/2c14dafd854de31fd27bd15f2ad1b63c9f13832e): the leading fluctuation of nC/H; here we remove that common linear fluctuation first.
- [Six-site named overlap](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): named support and closed-vs-simple distinctions; our regression energy is not a reconstruction of individual cycles.
- Archived [two root systems](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), and [Fourier–Toeplitz tail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47855-L47865): respectively distinguish the score and trace registers, locate a second-order correction, and require global tail bounds.
