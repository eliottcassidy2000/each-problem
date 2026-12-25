# Score-monotone Hamilton paths have a sharp annealed logarithmic rarity

Transfer 514/5413, index 250. Source [Kind-Pasteur March 14 S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd) compares score-monotone and interleaved paths at order 5. Its OCF interleaving identification with alpha2+ is not valid, and the prior entropy/variance constants are finite-size observations. The [lex substitution boundary](https://github.com/eliottcassidy2000/each-problem/commit/8ae71e259126d6a805b2ed190c300321c05fc152) and [cyclic triple run count](https://github.com/eliottcassidy2000/each-problem/commit/72ea30971c91dc81343a62948fd3cc086f659b42) address the separate modular case. Here is a sharp asymptotic for the literal score-monotone statistic.

Let T be uniform labeled tournament on n sites. Let H count directed Hamilton words, M those whose full-tournament outdegrees along the word are weakly monotone (either direction). The probability p_n that a uniformly planted directed Hamilton word in a compatible uniform tournament is score-monotone is exactly E M/E H. This follows by permutation symmetry, since the pin event has probability 2^(1−n) and E H=n!2^(1−n). Equivalently p_n=E_Q[M/H] where Q is H-size bias. Then
```
log p_n = −(1/2)n log n + O(n log log n).
```
In particular the steep negative n log n exponent is exactly 1/2, not merely a finite-order interleaving trend. The lower side is actually exp(−.5n log n−O(n)). Logs natural.

## Upper bound by revealing almost all internal arcs
By labeling symmetry pin the increasing word 1→2→...→n. Choose any m=ceil(n/log n) reserved labels, and let S be all other labels. Condition on all arcs within S, plus the pinned backbone arcs. For each i in S its remaining unknown score is shifted Binomial(m−a_i,1/2), where a_i≤2 counts cross edges fixed by the spine. These binomials are **independent conditional on the revealed arcs**, since they use different unordered edges between S and the reserve. Each score atom has probability at most C/sqrt(m−2). If the entire word is monotone, then the score sequence restricted to S in word order is monotone. There are at most 2 binom(n+|S|−1,|S|)≤2·4^n such sequences, using outdegrees 0..n−1. Therefore
```
p_n ≤ 2·4^n (C/sqrt(m−2))^(n−m).
```
The logarithm has the stated leading upper exponent. This does not assume independent full vertex degrees or that conditioning on a random Hamilton word leaves a uniform tournament.

## Matching lower exponent from Eulerian orientations
Elementary pairing lemma: in any finite undirected graph G of even degrees d_i, the fraction of fair orientations with equal in/outdegree at every vertex is at least
```
∏_i [binom(d_i,d_i/2)/2^d_i].
```
To prove it, choose any perfect pairing of half-edges at each vertex, making an undirected circuit decomposition. Direct every circuit to obtain a balanced orientation. For any fixed balanced orientation there are exactly ∏(d_i/2)! compatible local pairings (pair each incoming half-edge with an outgoing one). The total number of local pairings is ∏ d_i!/[2^(d_i/2)(d_i/2)!]. Every local pairing admits at least one balanced orientation, so dividing by the fixed compatible multiplicity gives the claimed bound after division by 2^|E|. Revisited vertices in a circuit do not matter because each edge occurs once.

Under the planted spine condition, force the closing arc n→1 (probability 1/2 when n≥3).
* Odd n: the remaining graph is K_n minus the spanning cycle, regular even degree n−3. If orient it balanced, every tournament score is exactly (n−1)/2. All planted-word scores are equal.
* Even n≥4: additionally orient the opposite-site perfect matching from labels 1,...,n/2 towards labels n/2+1,...,n, a cost 2^(−n/2). These edges are not cycle edges. The remaining graph has even regular degree n−4. A balanced orientation leaves scores n/2 on the first half and n/2−1 on the second half. They are nonincreasing along the planted word.

In each case pairing lemma and the central binomial lower bound c/sqrt(d+1) give p_n≥exp(−.5n log n−O(n)). Together with the upper bound this closes the leading log rarity on both parities.

## Uniform tournament interpretation
This is not only tiny in the size-biased average: for every fixed ε>0, with probability 1−O(1/n) under the ordinary uniform labeled tournament,
```
M/H ≤ exp[−(1/2−ε)n log n].
```
Indeed Markov applied to M/E H and the upper bound gives an exception exp(−Ω_ε(n log n)); and H≥E H/2 with probability 1−O(1/n) by the [second-moment audit](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/session196/second-moment-audit/REVIEW.md). There is no analogous lower bound claimed with high probability; rare near-regular boards can contribute strongly to the expectation.

The exact finite named monotone count can also be read by endpoint matrix products. For each score class, tabulate Hamilton path counts by entry/exit labels in its induced tournament (singleton counted once on its diagonal). Multiply these endpoint matrices interspersed with the cross-arc adjacency rectangles between successive score classes, then sum the outer endpoints. Use ascending and descending score orders and add their totals (subtract H once if all scores equal). This is exact because a monotone word must traverse a score class contiguously. It keeps contacts lost in a scalar degree histogram.

## Three archive lenses
* [Empirical score Hermite projection CLT](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/nemenyi-crypto050-tournament-empirical-score-hermite-projection-clt.md) (use current pinned snapshot [file](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/nemenyi-crypto050-tournament-empirical-score-hermite-projection-clt.md)): empirical score fluctuations are a distinct read from score order along a path.
* [Tournament dictionary staircase codec](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/04-computation/staircase_codec.py): the ordered integer score register can be much smaller than the full orientation register; here the number of monotone score vectors is bounded before random edge allocation.
* [Tournament switch Walsh path forests and score fluctuations](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/tournament_switch_walsh_path_forests_and_score_fluctuations_20261210.md): keeping explicit separate vertex sums avoids treating all shared edges as independent.

The [two planted spine information law](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3) used a finite overlap register; here the conditioning trick exposes independent residual score bits for almost all vertices. Search across each-problem and supporting abstract-structures, numerology and translations found no same monotonicity exponent. No global H extremality or Chan–Pak result.

## Exact replay
All 33,866 pinned tilings at n=3..7 enumerated, score-monotone and explicit balanced-orientation witness counts checked against pairing lower bounds. Monotone counts 2,5,16,89,887 (respective totals 2,8,64,1024,32768). JS function body:
```js
function C(n,r){let p=1;for(let j=1;j<=r;j++)p=p*(n-j+1)/j;return Math.round(p)}let out=[],checks=0;for(let n=3;n<=7;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);let mono=0,witness=0;for(let b=0;b<2**E.length;b++){let d=Array(n).fill(0),a=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++)a[i][i+1]=1,d[i]++;for(let e=0;e<E.length;e++){let[i,j]=E[e];if(b>>e&1)[i,j]=[j,i];a[i][j]=1;d[i]++}let inc=d.every((x,i)=>!i||d[i-1]<=x),dec=d.every((x,i)=>!i||d[i-1]>=x);if(inc||dec)mono++;if(a[n-1][0]){if(n%2){if(d.every(x=>x===(n-1)/2))witness++}else if(d.every((x,i)=>x===(i<n/2?n/2:n/2-1))&&Array.from({length:n/2},(_,i)=>a[i][i+n/2]).every(Boolean))witness++}checks++}let g=n%2?n-3:n-4,lower=(n%2?1/2:2**(-1-n/2))*(C(g,g/2)/2**g)**n;if(witness/2**E.length+1e-12<lower)throw Error('lower');out.push({n,boards:2**E.length,mono,witness,p:mono/2**E.length,lower})}return{checks,out}
```
