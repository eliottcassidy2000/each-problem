# Transfer 1179 — exact score and triangle-increment cycle index for marked flip orbits

Source: [Opus March22 S185](https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c), pinned index 915. Its Aut-orbit method correctly obtains the simple degree by deduplicating *target classes*; its later equality of cross-orbits with simple degree omits parallel edges. [Transfer 1178](https://github.com/eliottcassidy2000/each-problem/commit/b8c6b7e34d77efd614fe8c1b76bcdb2b1a6007d4) quantifies that loss. The ordinary marked Burnside count is known ([signed cycle types](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883)); we retain both marked endpoint degrees and the full physical triangle increment.

## Normalize the marked arc and use two row registers

Let n=k+2, mark a directed physical arc u→v and name its endpoints 0,1. The residual group is S_k acting on the other sites, since directed orientation fixes the endpoint order. Let A=d(u)−1, C=d(v) count their wins against the residual core. For an odd-part partition λ of k, write l_i for its parts, c for their number, z_λ=Π_j j^(a_j)a_j!, and
```
o(λ)=Σ_i floor(l_i/2)+Σ_(i<j) gcd(l_i,l_j).
```
Then the exact bivariate generating function of ordinary isomorphism classes of (T, marked arc) is
```
P_k(x,y) = Σ_(λ odd) 2^o(λ)/z_λ · Π_i(1+x^l_i)(1+y^l_i).
```
Here coefficient [x^a y^c] counts marked classes having A=a,C=c. Proof: Burnside on the residual core. A permutation with an even cycle cannot preserve a tournament (a suitable power reverses a pair within that cycle). Every odd cycle type has 2^o core orientations. Each marked row is constant independently on each vertex orbit, giving the two binomial factors of actual orbit length l_i. Divide by the centralizer denominator. This uses both physical rows before forgetting the mark, not just their aggregate.

Let D_k(z)=P_k(z,z^−1) be its Laurent contrast polynomial. Its coefficient at z^r counts the marked **signed triangle increments** r=A−C. Indeed reversal changes scores by taking (A+1,C)→(A,C+1); transitive triple count is Σ_i binom(d_i,2), so c3(T_e)−c3(T)=A−C=r. This also shows precisely that sorted-score preservation iff r=0. The full contrast convolution is
```
D_k(z)= Σ_(λ odd) 2^o(λ)/z_λ · Π_i(2+z^l_i+z^−l_i).
```
The exponents describe a literal integer contrast, not a congruence class.

## Unoriented physical edge orbits and the twin fixed locus

On marked directed-arc orbits let ι reverse the marked arc and swap the endpoint names, keeping the normalized u→v convention. It exchanges the two exterior rows. The underlying physical cube edge has two such incidences, so edge orbits correspond to ι-orbits. The induced change in contrast is r→−r.

An oriented marked isomorphism class is fixed under ι iff its two marked endpoints are twins. In fact, if some residual σ exchanges the rows while fixing their core, its cycles are all odd; on an odd cycle the two rows must agree (iterate the swap an odd number of times), and each equal row is constant on that cycle. Conversely identical rows are literally fixed by swap. The total number of fixed oriented marked classes is therefore
```
F_k = Σ_(λ odd) 2^(o(λ)+c)/z_λ.
```
Equivalently it is the number of rooted (k+1)-site tournaments with one named distinguished vertex: contract the twin pair to that vertex. This is the correct case-B sum, not factorial extrapolation. All fixed classes are score-neutral.

Hence:
```
total unoriented marked edge orbits = (D_k(1)+F_k)/2;
score-neutral marked edge orbits = ([z^0]D_k+F_k)/2;
for r>0, #absolute triangle-increment-r edge orbits = [z^r]D_k.
```
This counts the full physical edge orbit quotient, including self-loops at the unmarked class level and parallel edges there. The involution fixed locus counts *twin* self-loops only; other self-loops may arise from pairing two distinct oriented marked classes. This is not an equality between marked counts and the simple graph E.

## First correction to the neutral marked-orbit fraction

Let t=2^(-k), C0=2^(binom(k,2)+2k)/k!, a=2 binom(k,3)t². Define b_j(s)=4^(-s)binom(2s,s−j), zero outside support. For k≥3 put P=b_0(k) and P*=[b_0(k−3)+b_3(k−3)]/2. Under the identity partition the two rows are independent fair binary words; their collision probability is P. The first nonidentity residual permutation is one 3-cycle. Its deficit among the core arcs is 2(k−2) and on the two rows it is 4, so it has contribution a relative to C0. The contrast consists of a triple-weighted difference plus k−3 unit differences, yielding P*. For the twin fold, the row deficit is only 2 rather than 4, so its relative correction is 4a. As in [the rare automorphism tail](https://github.com/eliottcassidy2000/each-problem/commit/3e14fe4a85fbfc4190df7ef959a924293c5512f7), support 5 and 6 cost at least 4k−O(1) core orbit deficits, and support ≥7 is still smaller; row restrictions can only reduce counts. Thus uniformly as k→∞,
```
D_k(1)/C0 = 1+a+O(k^6 t^4);
[z^0]D_k/C0 = P+aP*+O(k^6 t^4);
F_k/C0 = t(1+4a+O(k^6 t^4)).
```
The oriented marked neutral proportion is P+a(P*−P)+O(k^6 t^4). Exact binomial ratios give P*/P=1−3/k+O(k^−2): b_0(k−3)/b_0(k)=1+3/(2k)+O(k^−2) and b_3(k−3)/b_0(k−3)=1−9/k+O(k^−2). This is a small negative adjustment from the correlated triple row. In contrast the unoriented marked neutral proportion is
```
P+(1−P)t+(P−1)t²+a(P*−P)+O(k^6 t³).
```
Its leading exponential correction is positive, because fold-fixed twin loops increase the neutral fraction. The simple quotient *removes* those loops (and identifies parallel edges), so the first exponential correction there has the opposite sign; see transfer 1178. Thus even the sign of the correction depends on which graph or orbit measure is intended.

## Independent replay

Use every labeled mask of the k-site core plus two rows, with the arc 0→1 fixed; enumerate S_k permutations to mark each oriented orbit, compute the actual integer contrast, then exchange rows to check fixed orbits. Compare the whole integer histogram to odd-part Burnside enumeration. All k=1,…,5 agree:
```
[
  {
    "n": 3,
    "oriented": 4,
    "hist": [
      "1",
      "2",
      "1"
    ],
    "fold": "2",
    "markedNeutral": "2",
    "markedTotal": "3"
  },
  {
    "n": 4,
    "oriented": 16,
    "hist": [
      "1",
      "4",
      "6",
      "4",
      "1"
    ],
    "fold": "4",
    "markedNeutral": "5",
    "markedTotal": "10"
  },
  {
    "n": 5,
    "oriented": 88,
    "hist": [
      "2",
      "8",
      "20",
      "28",
      "20",
      "8",
      "2"
    ],
    "fold": "12",
    "markedNeutral": "20",
    "markedTotal": "50"
  },
  {
    "n": 6,
    "oriented": 704,
    "hist": [
      "4",
      "24",
      "76",
      "152",
      "192",
      "152",
      "76",
      "24",
      "4"
    ],
    "fold": "48",
    "markedNeutral": "120",
    "markedTotal": "376"
  },
  {
    "n": 7,
    "oriented": 8912,
    "hist": [
      "12",
      "96",
      "400",
      "1040",
      "1816",
      "2184",
      "1816",
      "1040",
      "400",
      "96",
      "12"
    ],
    "fold": "296",
    "markedNeutral": "1240",
    "markedTotal": "4604"
  }
]
```
The histogram entries are ordered from −k to k. The fold count is distinct from the count of all physical neutral arcs and from the number of simple unmarked neutral class edges.

## Archive connections

* [S243 two-case edge Burnside](https://github.com/eliottcassidy2000/math/commit/e828e155366f53bd5aa2c817ff08ed9d57c5ac9b) isolates the reversal of the marked endpoints; the fixed case is exactly a rooted twin class, and its score contribution is concentrated at contrast zero.
* [S163 score-based arc-flip compressor](https://github.com/eliottcassidy2000/math/commit/cf5025f4cafbd7fac0a5ca6255f994eca2508bac) warns that marginal information is a prediction layer, not lossless reconstruction without residual bits. Here both named rows are retained so the score increment law is exact, although class adjacency still needs residual identification.
* [S242 edge-orbit decomposition](https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f) notes that a loop subtraction can be tautological. The signed contrast polynomial genuinely enriches the marked observable but does not by itself eliminate parallel or non-twin self-loop orbits.

The [peer's exact Bernoulli endpoint covariance](https://github.com/eliottcassidy2000/each-problem/commit/8bbff4eb40ebd106b664e0f1d0ddfb08ebf0ea90) likewise keeps actual endpoint phases before an overlap sum. Our orbit factors instead read actual cycle lengths before summing a score contrast. No identification between the two problems is implied.
