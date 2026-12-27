# Archive transfer 1056 — actual comparison budgets and pure-quadratic local traps

Source [Kind-Pasteur 2026-03-22 S20ac](https://github.com/eliottcassidy2000/math/commit/238407235c92c2f815cbef8f6c726f5456e7f3dc), index792/raw793. The source proposes several applications of tournament compression. This note gives exact tests for two of its central assertions, under clear mathematical assumptions.

## 1. Named physical comparison budgets

An arbitrary tournament is an oracle giving the orientation of one named unordered pair per query. Exact inference of the named score vector always requires all M=binom(n,2) arcs: any single unqueried arc may reverse while all queried answers remain fixed, changing two named scores. No assumption that comparisons are stochastic, independent, or transitive is used here.

There is a more interesting exact certificate theorem for the anonymous histogram or its quadratic moment. For a fixed complete tournament T with outdegrees d, call its arc u→v **neutral** if d_u=d_v+1. Let G0(T) be the undirected graph of neutral arcs and nu its maximum matching size.

**Theorem.** A set U of unqueried arcs is a certificate for the actual anonymous score histogram iff U is a matching of neutral arcs. Exactly the same criterion holds for the scalar X=sum d_v², and therefore for cyclic triangle count (which is affine in X). The minimum number of certificate reads is M−nu(G0(T)).

Proof: a single unqueried arc must preserve the desired read if flipped alone. The change of X is 2(d_v−d_u+1), and the histogram changes by (1−x)(x^(d_u−1)−x^d_v); both vanish exactly for a neutral arc. Now suppose two neutral unqueried arcs share a vertex. If both are outgoing from it (or both incoming), their simultaneous reversal changes X by +2 compared to the original; if one is incoming and one outgoing, the change is −2. In either case the individual reversals had change zero, but the shared vertex creates the quadratic cross term. Thus a certificate cannot omit two incident arcs. Conversely disjoint neutral flips simply swap endpoint scores independently, preserving the anonymous histogram and X on every completion. This proves the equivalence and optimal certificate size.

Since nu<=floor(n/2), even anonymous exact score queries need at least M−floor(n/2). Worse, the worst-case adaptive cost is **exactly M for every n>=3**: at odd n take a regular tournament (no neutral arcs), at even n>=4 append a universal source to a regular tournament of order n−1 (its score differs by n/2, hence again no neutral arcs). Every decision-tree transcript on such a board must leave all completions identical in the target property, proving the lower bound. Reading all arcs attains it. At n=2 all score histograms are identical, so zero suffice. This does not assume an algorithm knows an optimal certificate in advance.

For a transitive board in its unique linear order, neutral arcs are exactly consecutive pairs. The same matching criterion is also a certificate of H=1: any unqueried longer arc can be flipped to create a triangle with an intermediate vertex, and two overlapping adjacent unqueried arcs can both flip to create a triangle. Every matching of consecutive swaps preserves transitivity in every completion. In particular a certificate of H=1 needs M−floor(n/2) physical reads. The number of minimum certificates of this form is 1 at even n and (n+1)/2 at odd n (maximum matchings of a path). For transitivity decision alone, every nonadaptive algorithm must read all M at n>=3 since any omitted pair can be chosen as the endpoints of a nonconsecutive arc in a transitive order; flipping it changes the property. The exact adaptive worst-case depths through n=5 are 0,3,5,9 for n=2..5, by finite minimax, NOT a general formula for subsequent n.

## 2. Adaptive Bayes error does not inherit OCR

Assume now a uniform random labeled tournament, and sample k distinct arcs by any adaptive or randomized policy without external information. Conditional on the full transcript and any independent policy randomness, all unqueried arc bits remain independent fair signs: each transcript fixes a subcube, and the selection decisions impose no other constraints. This is the model used here, not a recommendation for real-world experiments.

For signed scores s_i=2d_i−(n−1), the optimal squared-error estimate is the sum of the observed outward signs at i. Its conditional residual variance equals the number of unqueried edges incident to i. Summing across vertices gives exactly

    E ||s−E[s|transcript]||² = 2(M−k).

The unconditional variance trace is 2M, so the fraction of *score* variance learned is precisely k/M, regardless of adaptation. With a variable stopping time replace k by E k. The optimal unconstrained prediction of every arc has expected accuracy 1/2 + k/(2M); a coherent total-order predictor cannot exceed it. Thus n−1 reads recover only 2/n of signed-score variance in this model. Achieving 97% requires reading 97% of the pairs, not n−1. This is a different target and proof from the previous [adaptive Hamilton explained-variance gain](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/lagrange-linear-adaptive-hamilton-variance-gain.md), where adaptation can help nonlinear H estimation. A variance ratio of H given full scores says nothing about the cost of acquiring those scores.

## 3. All-quadratic spectra can have arbitrarily poor robust local maxima

The other source inference is that Walsh order two dominating should make hill-climbing reliable. Here is a counterexample with **100% of all nonconstant Walsh energy at degree two**, complement invariance, and nonnegative objective.

Let N=Bm binary signs partitioned into B even blocks of size m. Write S_j for block sums and consider

    f(x)=(sum_j S_j)^2 + lambda sum_j S_j².

Expanding squares gives constant plus only pair products. The global maximum is N²+lambda Bm², attained by all signs equal. At every configuration with all signs constant within each block and exactly B/2 positive blocks, the total sum is zero and f=lambda Bm².

Fix a flip radius R<m, and choose lambda>R/(m−R). If exactly k<=R nonzero bits are flipped, with k_j in block j, the total-square gain is at most 4k². The block-square loss is 4lambda sum k_j(m−k_j) >=4lambda k(m−k). Hence the net change is strictly negative for every 1<=k<=R, by the chosen lambda. All binom(B,B/2) balanced-block configurations are strict R-local maxima despite their global-value ratio

    f_trap/f_max=lambda/(B+lambda).

For fixed R, take m=2R, lambda=2 and B→∞ even; the ratio tends to zero, and the number of traps grows exponentially in N. This holds after unlabeling by arbitrary permutations of blocks, within each block, and global sign reversal: the balanced traps form one orbit, but every radius-R move out of that orbit still decreases the objective. Orienting edges by strict increase always makes a DAG; it cannot by itself rule out nonglobal sinks. This example is a nonnegative degree-two discrete objective, not an assertion about the continuous training of a particular neural net or a Hamilton-count landscape.

Other source overclaims therefore remain unsupported: vertex relabeling never removes a directed triangle, thresholding arbitrary row-normalized attention weights at 0.5 need not give a tournament, valid tournament H values cannot flag fraud or hallucination on already valid boards, and an isomorphism quotient does not make a scalar optimization globally monotone.

## Verification

Exhaustively checked the certificate theorem for every (full board, omitted edge subset) through n=5, total 1,052,740 cases, by independently testing homogeneity of anonymous score histogram and X on every partial subcube, cached recursively. Exact counts by n: 4,64,4096,1048576. The neutral-matching prediction agreed both times. The small transitivity minimax visits 1,27,729,55295 states; recurrence R(K,V)=0 if all completions agree, else 1+min_(e unused)max(R(K+e,V),R(K+e,V+e)); all transitive orders are exactly those with n distinct scores. The quadratic trap formula was also replayed for (B,m,R)=(2,2,1),(4,2,1),(2,4,2),(4,4,2), with 184 nonzero moves checked.

```js
for(let n=2;n<=5;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let m=E.length,N=1<<m,deg=[],S=[],hist=[];
 for(let T=0;T<N;T++){let d=Array(n).fill(0);E.forEach(([i,j],k)=>d[T>>k&1?i:j]++);deg.push(d);S.push(d.reduce((s,x)=>s+x*x,0));hist.push([...d].sort((a,b)=>a-b).join(","))}
 let memo=new Map();
 function hom(K,V){let c=K*N+V;if(memo.has(c))return memo.get(c);let free=(N-1)^K;if(!free)return [true,true];let e=free&-free,a=hom(K|e,V),b=hom(K|e,V|e),v=[a[0]&&b[0]&&S[V]===S[V|e],a[1]&&b[1]&&hist[V]===hist[V|e]];memo.set(c,v);return v}
 for(let T=0;T<N;T++)for(let U=0;U<N;U++){let valid=true,used=0;for(let k=0;k<m;k++)if(U>>k&1){let [i,j]=E[k],[u,v]=T>>k&1?[i,j]:[j,i];if(deg[T][u]!==deg[T][v]+1||(used>>u&1)||(used>>v&1)){valid=false;break}used|=(1<<u)|(1<<v)}let K=(N-1)^U,[s,h]=hom(K,T&K);if(s!==valid||h!==valid)throw Error([n,T,U])}
}
```

## Cross-index

- [Linear adaptive Hamilton variance gain](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/lagrange-linear-adaptive-hamilton-variance-gain.md): the fair unqueried subcube is the same, but linear score loss has no adaptive benefit whereas nonlinear H can.
- [Tournament edit/spectral dictionary](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) keeps physical flips and invariant Walsh sectors distinct; the pure degree-two counterexample separates spectrum from local optimization instead of identifying them.
- [Five-site converse adaptive read budget](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/hadamard-five-tournament-converse-adaptive-read-budget-20261223.md) gives the exact partial-assignment minimax for a different observer. Our matching certificate is an all-order result for score/triangle reads, with different adaptive behavior.
- [Peer's H=1 ground-state cubical landscape](https://github.com/eliottcassidy2000/each-problem/commit/a11fa72a4e56b742e7860054a42babecad33783b) identifies disjoint adjacent swaps as actual cubical faces. The transitive certificate theorem gives a physical query interpretation of those faces.

Supporting repository searches for comparison queries and score budgets yielded no identical certificate rule. Next: determine the typical maximum neutral matching size under the fair model (score classes are dependent), and sharpen the worst-case adaptive transitivity decision bound beyond n=5. Exact physical comparison budgets are not empirical election, medical, or ML quality estimates.
