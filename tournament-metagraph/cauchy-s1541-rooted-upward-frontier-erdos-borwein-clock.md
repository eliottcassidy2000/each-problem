# S1541 — the random upward frontier has an Erdős–Borwein tail constant

Transfer [oracle S3-cont, 2026-05-29](https://github.com/eliottcassidy2000/math/commit/e865bf222eed8725de27a2f069c0c65ccc82450c). The actual pinned StaircaseModel.lean proves the climb direction of THM-330, leaving the no-crossing direction axiomatic. Here we strengthen the ordinary mathematical proof to an exact marked random clock. No new Lean kernel claim.

## Deterministic clock

Fix the descending Hamilton chart on 0,...,n−1: adjacent edges i+1→i forced, all other arcs fair independent. Charge upward arcs one, downward arcs zero. From 0 put R_0=0 and R_{t+1}=max({R_t} ∪ {j: some i≤R_t has i→j}). Every vertex ≤R_t is reachable using ≤t upward arcs: descend freely from a maximal reachable vertex along the base path. Induction also proves no vertex >R_t can be reached with that budget. Thus the least t with R_t=n−1 is exactly the optimal upward-arc budget; this is not shortest ordinary path length. If the frontier stops early, the prefix is closed under all outgoing arcs. This proves the formerly deferred direction of THM-330: any cut lacking an upward crossing is a closed proper prefix, hence no strong tournament. Conversely the recurrence strictly increases at every nonterminal frontier when all cuts have upward crossings.

## Exact two-state transfer for the fair chart

Initialize (a,b)=(−1,0). At a strict previous transition a→b the rows indexed ≤a have no upward arc beyond b. The newly live rows a+1,...,b have not been exposed and are independent of the past. If b<n−1, their maximum target R' satisfies, for b≤c≤n−1,

 P(R'≤c | a,b)=2^{−[(b−a)(n−1−c)−1[c=b]]}.

The subtraction is the single prohibited consecutive arc b→b+1 when c=b. Adjacent target probabilities are CDF differences, and (b,b) is absorbing failure, b=n−1 absorbing success. This Markov chain computes every finite exact budget distribution using O(n²) possible state pairs and O(n³) one-step operations. Counts are exact dyadic rationals; no simulation needed.

Brute all charts n=3..7, listing counts for budgets 1,2,... then failure:
```
3: 1,0 ; failure 1
4: 4,1,0 ; failure 3
5: 32,18,0,0 ; failure 14
6: 512,384,7,0,0 ; failure 121
7: 16384,14080,308,1,0,0 ; failure 1995
```
Exact integer-mass dynamic program independently matched the historical SCC recurrence through n=30.

## First two levels

For n≥4, P(R_1<n−1)=1/2 and P(R_2<n−1)=(n+2)2^{−n}. Indeed R_1=0 has mass 2^{−(n−2)}, and R_1=b for 2≤b≤n−2 has mass 2^{−(n−b)}. The next frontier misses the endpoint with conditional probability 2^{−b}, except b=n−2 where the last arc is forced and the probability is 2^{−(b−1)}. Sum. The two extreme missing cuts each have mass 2^{−(n−2)} and their intersection is 2^{−(2n−5)}; all interior missing cuts together have probability O(n2^{−2n}), since cut k fixes k(n−k)−1 independent bits. Hence
 P(strong, budget>2)=(n−6)2^{−n}+O(n2^{−2n}).

## Sharp third-level constant

Let E_n be the event of a strong chart needing more than three upward arcs. Its first frontiers satisfy 0<b<c<d<n−1. In fact c≤n−4: if c=n−3 and d=n−2, the only newly live row at the next step is n−2, whose arc to n−1 is forced downward, so eventual success is impossible. Write k=n−3−c≥1 and b≥2.

Ignoring the requirements to increase at step three and to succeed later gives the pointwise bound
 P(E_n,R_1=b,R_2=c) ≤ 2^{−(n−b)}2^{−b(n−1−c)}2^{−(c−b)}
 = 2^{−2n}·8·2^{−(b−1)k}.

The first factor is exact, second is the CDF upper bound, third requires every newly live row to miss n−1. The dominating double sum is finite (less than 16 after multiplication by 8), proving a uniform O(2^{−2n}) bound.

For each fixed b,k, let n→∞, so c=n−3−k grows. Exact step two CDF difference is (1−2^{−b})2^{−b(n−1−c)} once c>b+1. At step three the contribution d<n−2 has an extra factor at most 2^{−(c−b)} relative to missing only the endpoint, so disappears after scaling. The d=n−2 contribution is precisely (1−2^{−(c−b)})2^{−(c−b)}. At the fourth step the newly live rows c+1,...,n−2 have k independent opportunities to reach n−1, so eventual success has probability 1−2^{−k}; failure stops forever. Thus
 lim 2^{2n} P(E_n,R_1=b,R_2=n−3−k)
 =8·2^{−(b−1)k}(1−2^{−b})(1−2^{−k}).

Dominated convergence over b,k gives an absolutely convergent positive constant. With q=2^{−k}, summing over b yields 8q(3−q)/(4−2q)=4q+4q/(2−q). Summing over k gives

 **lim 4^n P(E_n) = 4 Σ_{j≥1} 1/(2^j−1) = 4 E_B ≈ 6.42678060966116.**

Here E_B is the Erdős–Borwein constant. Conditioning on strong connectivity gives the same limit since the strong probability tends to one. This is a structural occurrence of a famous transcendence/irrationality-theme constant, not a numerical fit. We do not assert transcendence of E_B. In particular the cost is ≤3 except with exponentially small probability among strong fixed-path charts; not a uniform bound for every chart or an estimate for uniform unmarked tournament classes. n=7 already requires four upward arcs on one chart.

## Reproducible mass replay

Use total mass 2^{(n−1)(n−2)/2} at (−1,0). For each live state mass W, compute cumulative mass at target c by right shifting W by (b−a)(n−1−c)−1[c=b], and subtract successive cumulative masses. Absorbing states carry mass unchanged. All shifts exact because newly revealed independent bits have not yet been constrained. The complete chain reaches its terminal state by n steps. Scaling its final success minus success at t=3 by 4^n over total mass gives 4.1142578125 at 9, 6.168829785194248 at 12, 6.425803947750547 at 20, and converges to the proved expression.

## Archive lenses

[Rooted size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) insists on the correct named fiber. [Klein S168 mirrored score parity](https://github.com/eliottcassidy2000/math/commit/812abf952ef60cfc567f7da2bf59e7cb1af713be) uses marked reflection pairs; the present frontier is analogous in requiring endpoints, but not reflection-invariant. [Codex S24 block-frequency transfer](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430) groups physical channels before absolute values; here exact CDF differences precede limits. [Opus S61 multi-tightener confinement](https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c) separates local cover from global tightness; here the final fourth-step condition 1−2^{−k} is essential, and omitting it gives a wrong constant. Compare Nemenyi's compressed forward-window chain: both retain a moving boundary instead of multiplying independent marginal cover probabilities. No Lonely Runner implication or global Hamilton height theorem claimed.
