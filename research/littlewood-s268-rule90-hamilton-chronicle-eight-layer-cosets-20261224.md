# Rule 90 Hamilton chronicle: exponential affine collision banks with sharp eight-layer overhead

Source: [S268 interacting CA construction §§3–6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md). The archive constructed actual rigid tournament classes for binary circular words, and showed a one-step Rule110 scalar collision. Here an entire infinite Rule90 Hamilton chronicle has exponentially large affine fibers, with a sharp overhead for periodic-mask fibers. No assertion about prime adjacency or Rule30 complexity.

## 1. Exact chronicle dictionary

On a circular binary word of N sites put Sx_i=x_(i+1) and D=1+S over F2. Rule90 acts by R=S^(-1)D², so R^t x=S^(-t)D^(2t)x.

Use the archived physical four-cell code T_N(x), with ordered strong components on 10N vertices and weights w00=215, w01=179, w10=245, w11=201. Its H determines pair counts: v43(H)=n00, v67(H)=n11, v179(H)=n01=n10. Therefore it determines |x|=n11+n01 and |Dx|=2n01, where |.| is Hamming weight. Conversely these two weights and N determine H. Thus for fixed N the complete infinite chronicle H(T_N(R^t x)), t≥0, is exactly the list of Hamming weights |D^k x|, k≥0. For N a power of two, D^N=0 and the chronicle is finite information. The entire Rule90 history is a much stronger test than the static pair count, but it still does not recover the discrete state.

## 2. An eight-layer construction

Let L=2^h, N=8L. We construct x such that all 2^L additions of an arbitrary L-periodic binary mask delta give exactly the same infinite chronicle. The eight-layer name refers to the eight copies of each residue mod L, not tournament vertex degree.

Use F4={0,1,alpha,alpha²}, alpha²+alpha+1=0, trace Tr(u)=u+u² in F2. Write a site as jL+i, with j mod 8 and 0≤i<L. Put

    x_(jL+i) = Tr(z_j alpha^i).

Construct a cyclic 8-symbol sequence z such that its ordered adjacent pairs traverse once each directed edge (u,v) satisfying

    Tr(u + alpha^(-L) v)=0.

Both coefficients are nonzero and distinct since L not divisible by 3, so each vertex has two incoming and two outgoing edges. For any prescribed u and w the equations on an intermediate v, Tr(alpha^(-L) v)=Tr(u), Tr(v)=Tr(alpha^(-L) w), are independent F2-linear equations on F4 and have a unique solution. Thus the graph is strongly connected, so the Euler cycle exists (loops allowed). In notation 0,1,2=alpha,3=alpha² use the explicit cycle

    L=1 mod3: 0,2,3,3,1,2,1,0
    L=2 mod3: 0,3,2,2,1,3,1,0.

Its 8 adjacent pairs, including the last-to-first, are exactly the edge bank.

For k<L and phase i, Lucas binomial stencil D^k uses only one block and its successor. The bit (D^k x)_(jL+i) is Tr(A z_j+B z_(j+1)), where A is the sum of alpha^(i+s) for stencil terms i+s<L, and B the sum of alpha^(i+s-L) for those i+s≥L. Summing before the cut gives

    A+alpha^L B = alpha^i (1+alpha)^k ≠ 0.

The ordered pairs visit the entire three-dimensional F2 hyperplane in F4² defined by Tr(u+alpha^(-L)v)=0. The only nonzero trace-character vanishing identically on this hyperplane is its defining coefficient pair (1,alpha^(-L)); the displayed nonzero sum excludes it (and excludes (0,0)). Hence each phase i has exactly four 1's among its eight copies, at EVERY k<L.

Any L-periodic delta has D^k delta L-periodic; adding it can complement complete phase columns but cannot alter their weight four for k<L. For k≥L, D^L delta=(1+S^L)delta=0, so the entire later row is unchanged. All 2^L words are distinct. The archive gives distinct ordinary rigid tournament classes, hence at least 2^(N/8) distinct tournament classes on 10N vertices with identical Hamilton count at every future Rule90 time. Even quotienting rotations, reversal and complement leaves at least 2^L/(4N) classes. For the first L/2 times (L≥2), both observed derivative weights equal N/2, so the Hamilton height is literally constant across time as well as across the coset. For later times it can change, but in exact synchrony.

## 3. Sharpness for full periodic-mask cosets at L≥8

Suppose N=M L, L≥8 a power of two, and *all* L-periodic masks added to some x have the same chronicle. We prove M≥8, even without N itself dyadic. This optimality is for the full periodic-mask coset, not an upper bound on arbitrary chronicle fiber dimension.

At k=0 we may independently complement each phase column, so each phase is balanced (M/2), forcing M even. At k=1, the image of D on the L-periodic mask space consists of every even-parity mask. Equality under toggling each pair of phases forces their imbalances to sum to zero. Since L≥3, all imbalances vanish. Thus each D-row1 column also has weight M/2. A difference of two balanced columns has even weight, so M/2 is even: M divisible by four.

At k=2, the map D²=1+S² has image exactly the masks with even parity separately on even and odd phases. Each lane has at least four phases, so toggling any same-lane pair again implies every imbalance zero. Thus the first three derivative rows have all phase columns balanced.

Assume M=4. Let v_i be the column of the four bits at phase i; extend indices by v_(i+L)=Jv_i, where J cyclically shifts the four blocks. All v_i are weight two. In the quotient of the even-weight subspace of F2^4 by the line of all-ones, there are precisely three nonzero classes, represented by the six weight-two vectors paired with their complements. Write c_i for the class. Balance of D^1 and D^2 gives c_i≠c_(i+1) and c_i≠c_(i+2) for every integer i, including seams. Consequently every consecutive triple exhausts all three classes and c_(i+3)=c_i. The twist J induces a permutation of order at most two on these three classes: J² fixes each weight-two vector up to complement. But c_(i+L)=Jc_i forces J to act as a nontrivial three-cycle, because L≡1 or2 mod3. Contradiction.

Thus M cannot be 4, and the eight-layer construction is optimal. This is an exact 3→(power-of-two seam) obstruction: 3 colors in the weight-two quotient cannot glue under a two-primary twist, and the next 8 layers carry a trace hyperplane in F4² that permits it. The number 8 arises from rank-three orthogonality rather than an unexplained coincidence with size-four metagraph tilings.

## 4. Exact finite controls

A. Exhaustive all words at N=2,4,8,16, grouped by complete D-weights. Canonical comparison uses all rotations, reflected rotations, and complements (only within a same-trace bucket). Results:

```json
[
  {
    "n": 2,
    "bins": 3,
    "max": 2,
    "maxCan": 1,
    "nontrivial": 0,
    "witness": null
  },
  {
    "n": 4,
    "bins": 6,
    "max": 4,
    "maxCan": 1,
    "nontrivial": 0,
    "witness": null
  },
  {
    "n": 8,
    "bins": 29,
    "max": 16,
    "maxCan": 1,
    "nontrivial": 0,
    "witness": null
  },
  {
    "n": 16,
    "bins": 1835,
    "max": 128,
    "maxCan": 4,
    "nontrivial": 221,
    "witness": {
      "s": "4,6,8,8,6,8,12,8,4,8,8,16,0,0,0,0",
      "first": 291,
      "can": [
        291,
        531
      ]
    }
  }
]
```

At N=16 the first nontrivial bucket (masks 291,531, least significant bit = position 0) has complete weight list 4,6,8,8,6,8,12,8,4,8,8,16,0,0,0,0; they are not related by rotation/reflection/complement. 221 chronicle classes have two or more such symmetry orbits; largest bucket128 ordinary words, largest orbit count4. No such nontrivial collision at smaller powers of two. This is an exact finite census, not a general collision upper bound.

B. Explicit eight-block cycle and all phase weights, L=1,2,4,...,1024. Exactly 1,398,101 phase balance checks, each weight four:

```json
[
  {
    "L": 1,
    "seq": [
      0,
      2,
      3,
      3,
      1,
      2,
      1,
      0
    ],
    "checks": 1,
    "tailNonzero": 6,
    "firstTail": [
      4,
      4,
      6,
      4,
      4
    ]
  },
  {
    "L": 2,
    "seq": [
      0,
      3,
      2,
      2,
      1,
      3,
      1,
      0
    ],
    "checks": 4,
    "tailNonzero": 11,
    "firstTail": [
      8,
      10,
      8,
      10,
      12
    ]
  },
  {
    "L": 4,
    "seq": [
      0,
      2,
      3,
      3,
      1,
      2,
      1,
      0
    ],
    "checks": 16,
    "tailNonzero": 24,
    "firstTail": [
      16,
      16,
      18,
      16,
      18
    ]
  },
  {
    "L": 8,
    "seq": [
      0,
      3,
      2,
      2,
      1,
      3,
      1,
      0
    ],
    "checks": 64,
    "tailNonzero": 47,
    "firstTail": [
      32,
      34,
      32,
      34,
      36
    ]
  },
  {
    "L": 16,
    "seq": [
      0,
      2,
      3,
      3,
      1,
      2,
      1,
      0
    ],
    "checks": 256,
    "tailNonzero": 96,
    "firstTail": [
      64,
      64,
      66,
      64,
      66
    ]
  },
  {
    "L": 32,
    "seq": [
      0,
      3,
      2,
      2,
      1,
      3,
      1,
      0
    ],
    "checks": 1024,
    "tailNonzero": 191,
    "firstTail": [
      128,
      130,
      128,
      130,
      132
    ]
  },
  {
    "L": 64,
    "seq": [
      0,
      2,
      3,
      3,
      1,
      2,
      1,
      0
    ],
    "checks": 4096,
    "tailNonzero": 384,
    "firstTail": [
      256,
      256,
      258,
      256,
      258
    ]
  },
  {
    "L": 128,
    "seq": [
      0,
      3,
      2,
      2,
      1,
      3,
      1,
      0
    ],
    "checks": 16384,
    "tailNonzero": 767,
    "firstTail": [
      512,
      514,
      512,
      514,
      516
    ]
  },
  {
    "L": 256,
    "seq": [
      0,
      2,
      3,
      3,
      1,
      2,
      1,
      0
    ],
    "checks": 65536,
    "tailNonzero": 1536,
    "firstTail": [
      1024,
      1024,
      1026,
      1024,
      1026
    ]
  },
  {
    "L": 512,
    "seq": [
      0,
      3,
      2,
      2,
      1,
      3,
      1,
      0
    ],
    "checks": 262144,
    "tailNonzero": 3071,
    "firstTail": [
      2048,
      2050,
      2048,
      2050,
      2052
    ]
  },
  {
    "L": 1024,
    "seq": [
      0,
      2,
      3,
      3,
      1,
      2,
      1,
      0
    ],
    "checks": 1048576,
    "tailNonzero": 6144,
    "firstTail": [
      4096,
      4096,
      4098,
      4096,
      4098
    ]
  }
]
```

The low-row balance proof holds for every L; the finite tally merely checks the literal constructed cycles and derivative rows. The tail is common by periodic-mask annihilation, not empirical equality.

## 5. Retrieval and transfer

* S268 [four interacting SCC cells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S268.md): use actual Hamilton counts rather than arbitrary CA labels.
* S168 [invisible five-vertex bits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S168.md): full unrooted path response originally erased each bit statically; the nonuniform seam exposed them, but the dynamic aggregate still has exponential cosets.
* S255 [ternary conditional reset](https://github.com/eliottcassidy2000/each-problem/commit/ac33351d5edbe24019a603ab2476d7dab8c692ef): exact reset is a different local kernel (mod3^a); the dyadic Rule90 period mask dies at precisely a bounded depth without any stochastic claim.
* S267 [correlated Paley bank](https://github.com/eliottcassidy2000/each-problem/commit/e3ad0c8720db194300ee97e34c610ed3f4d3f804): nonzero trace characters on a proper code are the named receiver, here designed to keep all Lucas probes balanced.
* Hadamard's [S5991 signed slope Smith depth](https://github.com/eliottcassidy2000/each-problem/commit/31060928db8cb5b4e1ae0216286b310767e9e952): our F4 trace gate handles the unweighted named Boolean dynamics, whereas that source distinguishes rational rank from integral torsion. Parmenides [adaptive flip reads](https://github.com/eliottcassidy2000/each-problem/commit/e94b230027de12046b2b3523d445ea2bcd5e4c55) motivates testing the actual chronicle's loss, rather than assuming many readings suffice.

Gilbreath transfer: parity projection of integer absolute differences is D. Even complete population counts of all parity derivatives (rather than one row or a fixed number of local windows) need not identify the raw binary tape. A true-prime adjacency constraint or named integer magnitudes remains indispensable. This does not construct prime counterexamples or disprove Gilbreath, and Rule30 is nonlinear, so the same coset does not automatically survive Rule30.
