# Isolated stars improve the random common-seam lower bound

On the same good shells as the [Poisson isolation theorem](https://github.com/eliottcassidy2000/each-problem/commit/db73318e5b0bc106df325c4ebbcbe93aa7d521db), retain a common-clean subset for K independently sampled nearby odd seams with Kd→λ in (0,∞), where d=R/N. For fixed q≥2 and N=qM, with probability tending to one one can retain at least
```
[R/q] · [1+exp(−λ) + exp(−λ){(u−1)exp(u)+1} − o(1)],
u=λ exp(−λ).
```
Relative to the isolation-only read 1+exp(−λ), the strictly positive gain is exp(−λ){(u−1)exp(u)+1}. For λ=1 this improves the coefficient before R/q from 1.367879… to 1.399810…. This is a lower bound, not the exact random-bank threshold or an estimate of either signed power mean.

## Physical stars with an isolation receipt

Use only the first two lanes [0,M) and [M,2M). Let J be the number of scanned odd moduli and G their possible bipartite collision graph. An edge from x to y has its unique label y−x. Each vertex sees visibly distinct labels, at most (1+o(1))dJ, and all but o(R) vertices in either lane have (1+o(1))dJ available neighbors. These are the same occupancy and thin-window estimates used in the Poisson note; the lower-lane version also follows by reflecting the two-lane interval. In particular dJ→∞.

Fix k≥2. Take a lower center x and an unordered k-subset of its possible upper neighbors. Call it admissible if no chosen edge label at x also labels an edge incident with a *different* selected upper neighbor. Almost every such tuple is admissible. Indeed a conflicting pair y_i,y_j gives an occupied lower point x' with
```
x'−x=y_j−y_i,
```
and both differences have magnitude at most the scan width H. Partition the lower lane into bins of length comparable to H. In each bin x,x' fall into an enlarged interval of length O(H), and the upper pair falls into another interval of length O(H) shifted by M. If E is the ordered additive energy, the number of interfering ordered quadruples in a bin is at most the geometric mean of the two bin energies, by Cauchy–Schwarz on named difference multiplicities. The physical-bin estimate is O(θ(dH)^3), θ=o(1), also for a fixed enlargement by covering it by a bounded number of bins and using Cauchy–Schwarz for the cross energy. Summing O(M/H) bins gives O(θ R(dJ)^2) conflicts. A conflicting pair has O_k((dJ)^(k−2)) extensions by the uniform degree bound. Consequently the number of admissible stars is (1+o(1))(R/q)(dJ)^k/k!.

For such a star let U be the union of all incident labels at its k+1 vertices. Require each of the k chosen labels to occur exactly once among the K samples and all other samples to avoid U. By admissibility none of those labels introduces an unwanted edge at the selected vertices. This event makes the star an isolated connected component in the first-two-lane graph. Its exact probability is
```
(K)_k J^(−k) · (1−|U|/J)^(K−k).
```
Here (K)_k is a falling factorial. Since |U|≤(k+1)(1+o(1))dJ, the expected number of isolated k-stars is at least (R/q)(λ^k exp(−(k+1)λ)/k!−o(1)). No independence among centers is assumed.

## Retention and concentration

Keep the entire lower lane, then add each upper isolate. In every actual isolated star with lower center, remove its center and add all its leaves. Components are disjoint, so the gain is k−1 each, with no double counting across centers or sizes. For any fixed cutoff k<=L this gives an expected lower bound on the maximum independent-set size α. Then letting L tend to infinity gives the coefficient claimed, using
```
sum_(k>=2) (k−1)u^k/k! = (u−1)exp(u)+1.
```
The limit can equally be written as a liminf probabilistic statement; choosing L to grow sufficiently slowly gives the o(1) form. Changing one seam sample from m to m' changes α by at most e(m)+e(m'), since adding/removing one edge changes independence number by at most one. The [thin second moment](https://github.com/eliottcassidy2000/each-problem/commit/db73318e5b0bc106df325c4ebbcbe93aa7d521db) gives Var α=O(K θ d R²)=o(R²) by Efron–Stein. Thus the expected lower bound holds with vanishing relative error in probability. It is a valid common-clean subset for the full scan on the parent because we retain nothing in the other q−2 lanes. The random bank sufficient scale from the [peer's difference-support estimate](https://github.com/eliottcassidy2000/each-problem/commit/6215c30f86249d3742957ebbe20dc7d636d7a9f8) remains unchanged.

Three unrelated archive routes: [nine-clock Petersen switch law](https://github.com/eliottcassidy2000/math/commit/b4d85904c04a86c0383df564c07480efe31b8291) likewise distinguishes the law of local components from aggregate incidence; [Fibonacci-box K4 matchings](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac) suggest retaining the exact named matching of endpoints; [weighted Pascal carry banks](https://github.com/eliottcassidy2000/math/commit/d0e9d23b46ab3828575dc5be2a07c430a3e46b6a) track collision by merging actual differences rather than comparing occupancies.

The next step is to treat non-star finite components without using independent-edge heuristics. Neither the [two signed mean conditions](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) nor the fixed-length asymptotic is proved.
