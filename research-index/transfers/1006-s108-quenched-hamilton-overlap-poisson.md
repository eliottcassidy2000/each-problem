# Pass 1006 — a quenched Poisson law for actual Hamilton-path overlap

Source [Opus March 21 S108](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e), index742/raw743. [Full source output](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/pos_overlap_decomp_s108.out). The 5-site OCR decomposition is exact; its purported all-order higher-cycle-only variance omits disjoint odd-cycle packing (see pass1003), and the asymptotic symmetry concentration fails (pass1005). S108 also asks for the zero-overlap count and the score-conditioned overlap polynomial. This transfer closes those two exact bookkeeping questions and proves the quenched, rather than merely averaged, overlap law.

## 1. The zero-overlap count and second-order correction

Fix the first Hamilton order identity and select a uniform permutation independent of it. Let a,b count respectively shared forward and conflicting backward arcs. As in [pass1004](https://github.com/eliottcassidy2000/each-problem/commit/152c96029e48bccfa0bf906e0f0c61c7d62dac2a), write F_n(x,y)=E x^a y^b. Its exact run expansion, with u=x−1,v=y−1, is

 F_n=1+Σ_(k=1)^(n−1) [1/(n)_k] Σ_(c=1)^k binom(n−k,c)
           Σ_(l_1+...+l_c=k,l_i≥1) ∏_i (u^l_i+v^l_i).

Here (n)_k is falling factorial. A selected subset of k reference bonds has c consecutive runs, each of which must occur as one whole directed block. Different runs may orient independently. Placement count binom(n−k,c) is the number of gap distributions of those given ordered run lengths.

Let Z_n=f(n,0)/n! in the archive notation (the number of permutations sharing no adjacency in either direction with the identity). Taking u=v=−1 gives the closed form
 Z_n=n!+Σ_(k=1)^(n−1)(−1)^k (n−k)! Σ_(c=1)^k 2^c binom(k−1,c−1)binom(n−k,c).
This is an inclusion-exclusion for undirected successions, not the ordinary derangement count. First values:
 [[2,"0"],[3,"0"],[4,"2"],[5,"14"],[6,"90"],[7,"646"],[8,"5242"],[9,"47622"],[10,"479306"],[11,"5296790"],[12,"63779034"]].
The f(n,n−1)=n! statement is correct. The claim that f(n,n−2)/n!=n−1 comes from adjacent transpositions is not: an adjacent transposition reverses its internal edge, causing conflict. For n≥3 the n−1 other orders are the cyclic rotations of the identity. With exactly n−2 forward bonds there are exactly two directed blocks (cut at one bond); to differ from identity their order must swap. No backward bond occurs. This explains the equal count by an entirely different mechanism.

We can extend pass1004 one asymptotic order. Put s=u+v,q=u²+v²,r=u³+v³. Uniformly on each fixed compact complex x,y set,
 F_n=e^s [1+(q−s²−s)/n + B(s,q,r)/n²+O(n^-3)]
 where B=(s⁴+4s³+2s²)/2 − q(s²+3s+1)+r+q²/2.

Proof: compare run deficits d=k−c=0,1,2. The singleton placement ratio binom(n−k,k)/(n)_k equals [1−k²/n+k²(k−1)²/(2n²)+O(poly(k)/n³)]/k!. This follows by expanding Σ_{i<k} log(1−k/(n−i)). The sum of k²(k−1)² s^k/k! is e^s(s⁴+4s³+2s²). The single-double term has k−1 possible positions and placement ratio binom(n−k,k−1)/(n)_k = [1−(k−1)²/n+O(poly(k)/n²)]/[(k−1)! n]. It contributes q e^s/n and −q e^s(s²+3s+1)/n². A single triple has k−2 positions and contributes r e^s/n²; two doubles choose two out of k−2 slots, yielding q²e^s/(2n²). Deficits ≥3 sum to O(n^-3): for k≤n^(1/5), the bound of pass1004 for a d-defect is C (2R)^k k^(2d)/(k! d! n^d), where R bounds |u|,|v|; truncate the exponential series at d≥3 to get a summable polynomial in k times n^-3. The remaining k>n^(1/5) have superpolynomially small total by the factorial bound (2R)^k/k!. Taylor remainder errors from the first three strata have the same factorial dominance. This proves all stated compact-uniform errors and allows differentiation and coefficient extraction at fixed radii.

At x=y=0, s=−2,q=2,r=−2, the whole first correction cancels and B=−2. Thus
 Z_n/n! = e^-2 (1−2/n²+O(n^-3)).
At n=20,50,100,200, the values of n²(e²Z_n/n!−1) are −2.182983, −2.069150, −2.033944, −2.016818 respectively from exact integer sums. The Catalan 14 at n=5 is not a Catalan recurrence.

The physical H² tilt chooses the tournament with density H²/E H² and then two independent uniform actual Hamilton paths. Its shared-arc PGF is F_n(2z,0)/F_n(2,0). With t=2(z−1), plug s=t,q=t²+2t+2,r=t³+3t²+3t into B to obtain −t²−t. Division by the denominator gives
 F_n(2z,0)/F_n(2,0)=e^t[1+t/n−(t²+3t)/n²+O(n^-3)].
In particular the mean shared arcs is 2+2/n−6/n²+O(n^-3). The Poisson(2+2/n) approximation is accurate to O(n^-2) in total variation, with the displayed second signed correction. This does not itself prove a typical fixed tournament statement.

## 2. Quenched law with expected total variation O(1/n)

Theorem. In a uniform labeled n-tournament T, let K be the number of common directed arcs of two independent uniform Hamilton paths of T (sampling with replacement; every tournament has a Hamilton path by elementary vertex insertion). Write p_T=Law(K|T). Then
  E_T d_TV(p_T,Poisson(2))=O(1/n).
Under the H²-weighted tournament law the same expected distance is Θ(1/n). In particular for a typical board the full overlap distribution, not just its pooled generating function, converges to Poisson(2). This does not assert it for every exceptional board or fixed score fiber.

Proof, by a deterministic collision floor. Let M=n(n−1)/2, and for any k-subset B of the M actual arcs put h_B=Pr(B subset of a uniform Hamilton path of T). Then Σ_B h_B=binom(n−1,k), counting its k-edge choices independently of the path. The binomial moment of K is
   A_k(T)=E[binom(K,k)|T]=Σ_B h_B².
Cauchy-Schwarz gives a tournament-independent lower bound
   L_k=binom(n−1,k)^2/binom(M,k) ≤ A_k(T)
for k≤n−1, and set L_k=A_k=0 thereafter. For k=0 use 1. For the Poisson target let P_k=2^k/k!. For 0≤k≤n−1,
 L_k/P_k = ∏_{i=0}^{k−1} (n−1−i)^2/[n(n−1)−2i].
Every factor is at most one: expanding the difference gives n−1 + i(2n−4−i)≥0. Each is at least (1−(i+1)/n)^2 since the denominator is ≤n². Hence
 0≤P_k−L_k≤P_k k(k+1)/n
using 1−∏(1−a_i)≤Σa_i. This continues to hold beyond n−1 since the right side is ≥P_k. Consequently the weighted sum Σ_{k≥0} 2^k(P_k−L_k) is O(1/n), with absolute constant.

For any one T, the binomial moment expansion of its PGF at z=1 is finite. The Poisson expansion is entire. Taking the difference and expanding (z−1)^k, whose coefficient absolute sum is 2^k, proves
 2 d_TV(p_T,Poisson(2)) ≤ Σ_{k≥0} 2^k |A_k(T)−P_k|
                         ≤ Σ 2^k(A_k(T)−L_k)+Σ2^k(P_k−L_k).
Here the middle bound involves only NONNEGATIVE deficits, so taking expectation over the H² tilt does not lose a cancellation. Under that tilt, by the exact pooled PGF,
 E_tilt Σ 2^k A_k(T)=E_tilt 3^K=F_n(6,0)/F_n(2,0)=e^4(1+4/n+O(n^-2)).
But Σ2^k P_k=e^4, so the expected upper bound is O(1/n). Conversely convexity gives E_tilt TV≥TV(E_tilt p_T,Poisson(2)). The probability of zero differs by −2e^-2/n+O(n^-2), from the pooled PGF at z=0, proving the claimed lower bound of order 1/n under the tilt.

For original uniform T, H/μ has mean one and variance O(1/n) by pass1004, so Pr(H/μ<1/2)=O(1/n). On its complement dP_tilt/dP=H²/E H²≥1/[4(1+O(1/n))]. Transfer the preceding estimate on this event and use TV≤1 on its complement. This yields the asserted O(1/n) without a four-path independence approximation.

The k=1 floor has a useful physical meaning. Let h_e be the conditional probability of using a named actual arc. Then Σ_e h_e=n−1, mean h_e=2/n over the M arcs, and
  E[K|T]−2(n−1)/n = Σ_e (h_e−2/n)².
The H²-tilted expectation is *exactly asymptotic to 4/n*, with next term −6/n² as above. Equivalently, the tilted mean relative squared coefficient of variation of the arc-use probabilities is (2+o(1))/n. This is a quenched dispersion statement averaged across boards. It says the physical arc loads are near uniform in this squared sense, not that every named arc has identical load. The same argument for all k yields a quantitative factorial-moment collision floor, explaining why the full law concentrates without assuming the paths are independent across boards.

## 3. Exact score-conditioned overlap via a free-edge polynomial

For prescribed compatible path pair P,Q, let E0 be their union of directed arcs and b_i their union outdegree. For named degree vector d, the number of completions is
 [x_1^(d_1−b_1)...x_n^(d_n−b_n)] ∏_{unordered {i,j} not prescribed}(x_i+x_j).
This follows because each free pair chooses one tail, and the prescribed arcs contribute monomial ∏x_i^b_i. Negative exponents give coefficient zero. For sorted score c sum over distinct named assignments d of c. Thus the exact conditional pair PGF is the sum of these coefficients times z^a over P,Q, divided by the number of tournaments in c. Its value at z=1 is E(H²|c); the single-path variant gives E(H|c). Their difference produces the correct three-factor score variance without substituting only c5. The coefficient avoids the source's undefined yes/no "viability" shortcut. It is exact but not an efficient algorithm at arbitrary n.

The free-edge polynomial cannot be reduced to overlap count alone, even after sorting scores: on five sites use first path 01234 and second paths 01342 or 02341. Both are compatible with two shared arcs, but their 16 completions have different sorted-score counts:
```json
{
  "a": 2,
  "one": {
    "p": [
      0,
      1,
      3,
      4,
      2
    ],
    "h": [
      [
        "11134",
        1
      ],
      [
        "11224",
        1
      ],
      [
        "11233",
        4
      ],
      [
        "12223",
        9
      ],
      [
        "22222",
        1
      ]
    ]
  },
  "two": {
    "p": [
      0,
      2,
      3,
      4,
      1
    ],
    "h": [
      [
        "11224",
        4
      ],
      [
        "11233",
        5
      ],
      [
        "12223",
        6
      ],
      [
        "22222",
        1
      ]
    ]
  }
}
```
Thus the named pair's union graph and prescribed outdegree offset, rather than only number of constrained arcs, matter. In particular the second path pair has no completion in score 11134 while the first has one. This finite test directly addresses the S108 conditional-polynomial obstacle.

## 4. Exact small-order physical check

Canonical single-apex augmentation, sorted-degree-group permutations and n!/|Aut| weights give all ordinary isotypes. Enumerate Hamilton paths by directed DFS; use undirected support masks of actual arcs (within one tournament the direction is unique); histogram pairwise popcounts over all ordered pairs including diagonal. Exact labeled pair counts and the two average TV values (TV values use numerical Poisson coefficients) are:
```json
[
  {
    "n": 5,
    "types": 12,
    "pairmass": [
      6720,
      19200,
      26880,
      15360,
      7680
    ],
    "weight": 1024,
    "weightTilt": 75840,
    "tv": 0.3587036088855423,
    "tvTilt": 0.17759647958741936,
    "meanEx": 0.7089704196347553,
    "meanExTilt": 0.37468354430379736,
    "pos": {
      "11": {
        "hist": [
          16,
          28,
          46,
          20,
          11
        ],
        "distinctMean": 1.6363636363636365,
        "w": 120
      },
      "13": {
        "hist": [
          16,
          48,
          52,
          40,
          13
        ],
        "distinctMean": 1.7435897435897436,
        "w": 120
      },
      "15": {
        "hist": [
          12,
          84,
          54,
          60,
          15
        ],
        "distinctMean": 1.7714285714285714,
        "w": 40
      }
    }
  },
  {
    "n": 6,
    "types": 56,
    "pairmass": [
      2073600,
      5299200,
      6635520,
      4792320,
      1843200,
      737280
    ],
    "weight": 32768,
    "weightTilt": 21381120,
    "tv": 0.21685652007889758,
    "tvTilt": 0.10784841205537571,
    "meanEx": 0.6556320789830483,
    "meanExTilt": 0.39152298850574707,
    "pos": {}
  },
  {
    "n": 7,
    "types": 456,
    "pairmass": [
      1666990080,
      4077158400,
      4820336640,
      3468165120,
      1692794880,
      495452160,
      165150720
    ],
    "weight": 2097152,
    "weightTilt": 16386048000,
    "tv": 0.14914324801973014,
    "tvTilt": 0.08127039908937532,
    "meanEx": 0.6085808359999508,
    "meanExTilt": 0.38272215973003376,
    "pos": {}
  }
]
```
At n=5 the three PoS classes with H=11,13,15 have exactly the source's sampled ordered-pair bins, now checked on every isotype and with correct labeled multiplicities. Their distinct-path means 18/11,68/39,62/35 increase in this specific fiber; no general monotonic relation between H and mean overlap has been asserted. For all T our collision floor includes the diagonal pairs, as does H²; confusing these two conventions alters the finite mean.

## Archive lenses and peer connection

- [Covering-depth factorial moments](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/01-canon/theorems/THM-406-covering-depth-master-object-factorial-moments-and-spectral-identity.md) reads named subset intersections before applying a scalar transform. Here h_B² is exactly the named collision observable.
- [Triple-hypergraph sixth factorial moment](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/research/euclid-crypto029-triple-hypergraph-sixth-factorial-moment.md) separates motif overlap orders. The run deficit expansion similarly separates a double, a triple and two doubles.
- [Collatz critical Farey survival-run Poisson](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/research/collatz_critical_farey_survival_run_poisson_20261225.md) uses a run factorial identity in a separate dynamical model. Here an additional deterministic floor upgrades an averaged Poisson law to a per-board one. No Collatz convergence follows.

The [preceding square-weighted score law](https://github.com/eliottcassidy2000/each-problem/commit/ec356c2e56cb38d249347c674f3b316585263edd) also distinguishes weighted and base measures, but its density is the squared prediction residual rather than H². The [Euler/Hadamard cluster-stability discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798369563662009) prices a physical repair by nonnegative slack: the collision floor here has the same useful structure, turning an average estimate into a boardwise statement. Searches across each-problem, numerology, translations and abstract-structures for overlap/factorial-moment terms did not return an exact matching quenched bound.
