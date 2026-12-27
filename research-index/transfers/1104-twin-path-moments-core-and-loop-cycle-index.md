# The true twin-flip histogram, its unique core, and exact class loop count

Transfer 1104 / 5413, chronological index 840/raw 841, Kind-Pasteur March 22 S20bw [source](https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3). The archive proposes a Wallis self-loop fraction and weighted degree identity, but its own n=5 computation rejects the fraction. Correct those two claims, then derive the entire true twin-flip histogram, not merely its leading moment.

## 1. What the Wallis fraction actually counts

For fixed marked arc a->b, let U,V be the outdegrees into the other n-2 vertices. Reversing a->b preserves the sorted score multiset iff U=V: in the multiset only the two scores U+1 and V change, to U and V+1, and equality requires them to exchange. In a uniform labeled tournament U,V are independent Bin(n-2,1/2). Thus the archive's f(n)=binom(2n-4,n-2)/4^(n-2) is exactly **score-neutral**, not isomorphism-neutral. A genuine twin pair instead requires equality of every named outside contact and has probability 2^(-n+2); its flip is isomorphic via the swap. By the near-relabeling estimates in [transfer 1103](https://github.com/eliottcassidy2000/each-problem/commit/eef6011a730ca89ee0b93f63c274ec191dedd193), all non-twin isomorphism-neutral flips together have expected count O(poly(n)2^-3n) under labeled sampling as well as under class sampling. Hence the true isomorphism-neutral fraction is 2^(-n+2)(1+o(1)), and among score-neutral marks the fraction that really loops is asymptotic to sqrt(pi(n-2))2^(-n+2). It tends exponentially to zero. The archive's identity sum_C degree(C)|C| = total_cross_flips also fails because different arcs can lead to the same neighbor class; the left side is bounded by the right, with equality only when no cross duplicate occurs.

## 2. Exact labeled twin histogram
Let X(T) count unordered pairs of physical vertices with identical outside contacts. Such a pair can be reversed by its literal vertex swap. For a uniformly labeled tournament of order n and 1<=k<n,
```
E binom(X,k) =
  2^(binom(n-k,2)-binom(n,2))
  sum_{c=1}^{min(k,n-k)} (n)_(k+c) binom(k-1,c-1)/c!
```
where (n)_r is the falling factorial. This gives the entire histogram by binomial inversion, with E binom(X,0)=1.

Proof: a chosen k-edge twin graph is a disjoint union of paths. At a vertex, two distinct twin neighbors must be on opposite sides of its arc orientation, since equality of their exterior contacts forces the three edges to form a transitive triple. Thus degree <=2, and a path has coherent orientation. A directed twin path forces every nonadjacent pair forward by successive equal contacts, so an undirected cycle of twin edges is impossible. Each nontrivial component, of length l vertices, has just two possible internal orders along the path, and common outside contacts by propagating equality. Between any two components every cross arc is identical in block direction. For component multiplicities m_l (l>=2), with c=sum m_l, s=n-k-c isolated vertices and sum(l-1)m_l=k, there are n!/(s! 2^c product m_l!) possible chosen undirected path sets. Assigning orientations gives exactly 2^c 2^binom(n-k,2) tournaments, since contraction leaves n-k blocks. Multiply and divide by 2^M. Finally sum over the multiplicities: ordered positive compositions of k into c parts number binom(k-1,c-1), and dividing by c! counts the reciprocal-multiplicity weights. This proves the formula.

For fixed k as n grows, the term c=k (disjoint marked twins) dominates by a relative O_k(1/n):
```
P(X=k) ~ n^(2k) 2^(-kn+k(k+1)/2)/k!.
```
Indeed E binom(X,k+1) / E binom(X,k)=O_k(n^2 2^-n), and for any j>=k+1, binom(j,k)<=(k+1)binom(j,k+1). The same bound controls P(X>=k). For k=1 this confirms rarity, not concentration near the positive Wallis average; conditional on a nonempty twin graph there is exactly one twin almost surely in the limit. The fixed k constants also exhibit genuine pair dependence: E binom(X,2) / ((E X)^2/2) -> 2, not 1. In general the ratio to the Poisson factorial moment at equal mean tends to 2^binom(k,2). Thus the rare tail is not an independent-Bernoulli model.

## 3. Unique twin-free core and a second exact histogram
The full twin graph is a disjoint union of transitive ordered paths. Collapse every maximal path, including singletons; cross directions are well-defined. The quotient is twin-free: if two quotient sites are twins and block A beats block B, the final vertex of A and first of B have exactly equal exterior contacts, contradicting distinct maximal components. Conversely replacing sites in a twin-free tournament by nonempty transitive paths creates exactly those components: any extra twin crossing two blocks forces the original sites to have been twins. Hence the collapse is canonical. Let R_b count labeled twin-free tournaments of order b, with R_1=1 and R_0=1. Then the exact integer count is
```
# {T on n labels : X(T)=k}
 = n!/(n-k)! * binom(n-1,k) * R_(n-k), 0<=k<n.
```
Choose a labeled twin-free quotient of order b=n-k, assign a positive size composition to the quotient, and assign labels in linear order to the blocks (n! possibilities). Every board is counted b! times, one per quotient labeling. The resulting recurrence R_n=2^M-sum_{b<n}(n!/b!)binom(n-1,b-1)R_b is exact. In particular X=n-2 is impossible (R_2=0). X=n-1 iff the board is transitive, and X=n-3 is possible via a cyclic triangle core. For unlabeled boards the corresponding core generating function counts size vectors modulo Aut(core): for a permutation g on the b sites with vertex-cycle lengths l, its contribution is product z^l/(1-z^l), averaged over the automorphism group. This gives the whole histogram once the twin-free core cycle indices are known; the label formula must not be reused as an unlabeled formula.

## 4. Exact total physical loop flips over classes, via distance one
The previous edge-orbit formula distinguishes physical flips from orbits. The raw total S_n=sum_C S(C), where S(C) counts marked physical isomorphism-neutral flips on a representative of each class, has its own exact partition formula:
```
S_n = sum_{lambda with exactly one even part 2r} r * 2^o(lambda) / z_lambda.
```
Here o=sum floor(l/2)+sum pair gcd(l_i,l_j), and z_lambda=product l^m_l m_l!. This time the even part is **any** even length, not just 2.

Proof: count (T,sigma) for which sigma(T) and T differ at exactly one edge. For each physical neutral mark there are precisely |Aut(T)| such permutations (an isomorphism coset). Summing labeled counts and dividing by n! therefore gives S_n exactly, not a labeled expectation. A signed coordinate orbit with negative holonomy must have odd mismatches; a positive one even. A distance-one permutation consequently has exactly one even vertex cycle. Its diameter orbit has r coordinate sites; pick the sole mismatch in r ways, then every signed orbit has two possible initial signs, giving r2^o labeled boards. Substitute the partition size n!/z. Inversion requires r=1, whereas distance-one does not. Do not identify the r>=2 summands individually with non-twin physical flips: a nontrivial stabilizer can supply multiple witnesses for one twin mark. The correct overall count is the coset-weighted sum above.

## Exact replay through n=7
Histogram entries are literal labeled board counts for X=0,...,n-1. S is raw sum over classes, labelled S is sum over all labeled boards, W is the analogous sorted-score-neutral marked count. T is the raw sum over class representatives of twin marks.
| n | A_n | twin histogram | S | labeled S | W | T |
|---|---:|---|---:|---:|---:|---:|
| 2 | 1 | 0, 2 | 1 | 2 | 2 | 1 |
| 3 | 2 | 2, 0, 6 | 2 | 12 | 12 | 2 |
| 4 | 4 | 16, 24, 0, 24 | 6 | 144 | 144 | 4 |
| 5 | 12 | 344, 320, 240, 0, 120 | 16 | 1760 | 3200 | 12 |
| 6 | 56 | 14528, 10320, 4800, 2400, 0, 720 | 60 | 37920 | 134400 | 50 |
| 7 | 456 | 1172816, 610176, 216720, 67200, 25200, 0, 5040 | 328 | 1503936 | 10838016 | 300 |

For each labeled mask, determine its class by all permutation images. For each representative, enumerate every mark, compare the class after flipping it, compare endpoint outside contacts, compare endpoint score difference (+1 along the arc), and weight the counts by orbit size for labeled measures. Checks: 2,131,018 raw masks across n=2..7; all 21 nonzero factorial-moment entries match the first formula, all 27 core-histogram entries match the second, all six signed-permutation partition sums match S, and all six Wallis marked totals match W. These are exact integer checks, not statistical simulation. Partition-only values for S_8 through S_12 are 3,160; 54,928; 1,722,992; 97,323,552; 9,941,203,552. The first independently matches [Weil's actual n=8 ledger](https://github.com/eliottcassidy2000/each-problem/commit/c95d2ed50305ade201a5f72511faf9a142133cdd).

### Connections and scope
- [False-twin truncation with a marked exterior path](https://github.com/eliottcassidy2000/math/commit/e6d34c6cc784cf5f054b612631e4347e305a7913) motivates retaining component shape instead of just the number of equal contacts.
- [Far-probe Wallis parity product](https://github.com/eliottcassidy2000/math/commit/2fe817614fef23e00d3c2b478064cf3a9c6243d2) is another polynomial-sized projection that cannot stand in for a literal unanimity event.
- [Neutral degree-specific repair](https://github.com/eliottcassidy2000/math/commit/ce0b8d6328497c260bce06e87a7254cd16024161) distinguishes selected pair permissions from realizing the original structure.
Supporting searches across each-problem, abstract-structures, numerology and translations for twin paths, Wallis neutrality and twin adjacency returned no indexed hits. This extends the [second simple-edge expansion](https://github.com/eliottcassidy2000/math/commit/3bb25fd1d244aef444c6341dd6f1f477a093e6a7) by giving exact finite-n loop counts and the full physical twin distribution. It does not give the higher parallel-cross correction or a Chan–Pak proof.
