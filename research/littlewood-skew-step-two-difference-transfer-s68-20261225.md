# S68 transfer: exact two-difference observer of skew step sets

Source: [Opus March 12 S68](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), chronology index 215 (pinned raw 216), pass 479. The source proposed difference-set coverage as a criterion for deep homology anomalies (HYP-559). The coverage fraction itself now has an exact arithmetic explanation. The homological implication remains a separate question.

## Joint histogram on every odd finite abelian group

Let S be uniformly distributed among skew subsets of an abelian group G of odd order n. For a named nonzero d of order l, put b=(n/l−1)/2, r=(l−3)/2, D=(n−3)/2=r+bl. Write M_d=|S∩(S+d)|. Extend the [peer's full one-coordinate law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) to the joint polynomial
```
Z(z,w) = Σ_S z^M_d w^M_2d = C_r(z,w) P_l(z,w)^b.
T(z,w) = [[w,z],[1,zw]]
C_r = 2 [1,z] T^(r−1) [w,1]^T       (r≥1)
C_0 = 2
P_l = tr(T(z,w)^l) − tr(T(−z,w)^l).
```
Here a row/column state is a binary equality mark; T_ij=z^j w^[i=j]. Consequently even for composite groups the observer needs only a two-state transfer, and a signed parity evaluation of its trace.

Proof: the central coset <d> has skew word x_1,...,x_(r+1) on the first half; the opposite half is its reversed complement; zero is absent. Put y_i=[x_i=x_(i+1)]. Adjacent and second-neighbor selected-selected edges on opposite halves combine to give
```
M_d = sum y_i
M_2d = sum_(i=1..r−1) [y_i=y_(i+1)] + 1−y_r    (r≥1).
```
The last term combines the two crossing edges at the antipodal seam. Both counts are zero for r=0. The starting x_1 is free, explaining factor 2. A noncentral coset pair contributes the analogous cyclic equality word y of length l with an odd number of 1s (l odd and the number of changes must be even). Contributions are sum y_i and sum [y_i=y_(i+1)] around the ring. For each odd mask there are two corresponding x words. The signed trace extracts precisely these masks with their multiplicity two. All coset pairs are independent.

## Consequences

* If d generates G, M_d and M_2d separately have Bin(r,1/2) law: the second register is a bijective binary change-of-coordinates from the first word, with the terminal complement retained. Given M_d=k the full second count is r−(number of changes in y + y_r). The maximum is r for k=0 and r−1 for k>0; the minimum is r−min(2k,2(r−k)+1). The latter follows by alternating as far as possible, accounting for a final 1. These endpoints are attained by arranging the runs. For r≥1 the covariance is exactly −1/4, from the terminal bit; every equality term has covariance zero with every individual bit.
* For every l≥5 the same covariance −1/4 persists, since the odd parity law on each ring has uniform marginals on fewer than l positions; for l=3 the two differences agree and covariance is 3b/4. Thus zero or weak covariance is not independence.
* The minimum of M_d is b, and conditioning on that minimum makes M_2d **deterministic**: r+b(l−2)=D−2b. Indeed every central mark is zero and every paired ring has exactly one 1. Conversely the maximum M_2d=r+bl requires all paired marks 1 and the central word all zero, so M_d=bl (for r=0 the same holds). This is an exact edge of the joint support, not an independent-binomial model.
* Parity becomes visible in mixed statistics sooner than in the marginal. For a paired ring let s_i=2y_i−1, U=Σs_i, V=Σs_i s_(i+1). The law is uniform spins conditioned on product +1. Compared with independent spins, every polynomial in U,V of total degree below (l+1)/2 has the same mean: each monomial involves fewer than l spin occurrences. At degree (l+1)/2, E[U V^((l−1)/2)] differs by l·((l−1)/2)!. A contributing term must cover every spin exactly once, selecting one unmatched vertex and the unique perfect matching of its remaining even path, with all edge orders. For the independent sum of b rings the corresponding difference is multiplied by b; central factor unchanged. This is comparison with unconstrained ring spins, not a claim that the generator joint distribution agrees to that order.

## S68 coverage census and low-degree topology

Absence of a difference requires b=0 and all central marks zero. In a prime cyclic group this leaves exactly two alternating half-words for each unordered ±d, and these are precisely the two dilates of the interval step set. An interval has precisely one missing antipodal pair in S−S (easy by taking differences of consecutive residues); all others have full coverage. Hence for p odd prime exactly p−1 of the 2^((p−1)/2) skew words have incomplete coverage and the full coverage fraction is 1−(p−1)/2^((p−1)/2). This proves the archived 25%, 68.75%, 81.25% and explains exponential approach to 1. For any noncyclic odd abelian group all nonzero differences are present. This by itself proves no deep Betti anomaly; the old homology convention must remain explicit.

Separate answer to the rooted Ω2 observer: every regular tournament of odd order n=2m+1 has rank Ω2=n m(m−1), over every field and over Z. There are nm² allowed two-step paths. For each backwards endpoint pair there is precisely one forbidden-face row, supported on its own disjoint path fiber. Every such row is nonempty: for an arc v→u, if no u→w→v existed, v would beat u plus all m outneighbors of u. The nm rows therefore have unit pivots. This is true both in the distinct and regular path conventions in degree two; no higher Betti conclusion.

## Exact replay

659,584 skew-word/named-difference comparisons, including C3², C5² and C3³. Directly compare both endpoint shifts against the enumerated central and paired factors. The enumeration validates the transfer polynomial because the factors sum exactly its terms.
```js

function add(M,k,v){M.set(k,(M.get(k)||0)+v)}
function conv(A,B){const C=new Map();for(const [a,u] of A)for(const [b,v] of B){let [i,j]=a.split(",").map(Number),[k,l]=b.split(",").map(Number);add(C,(i+k)+","+(j+l),u*v)}return C;}
function factor(r,ring){const H=new Map();for(let mask=0;mask<2**r;mask++){const y=Array.from({length:r},(_,i)=>mask>>i&1),k=y.reduce((a,b)=>a+b,0);if(ring&&!(k%2))continue;let l=0;for(let i=1;i<r;i++)l+=+(y[i]===y[i-1]);if(ring)l+=+(y[0]===y[r-1]);else if(r)l+=1-y[r-1];add(H,k+","+l,2)}return H}
function check(dim){const N=dim.reduce((a,b)=>a*b,1), V=Array.from({length:N},(_,i)=>{let n=i;return dim.map(d=>{let x=n%d;n=(n-x)/d;return x})}), to=v=>v.reduceRight((a,x,i)=>x+dim[i]*a,0), plus=(x,y)=>to(V[x].map((a,i)=>(a+V[y][i])%dim[i])), neg=x=>to(V[x].map((a,i)=>(dim[i]-a)%dim[i])), D=Array.from({length:N-1},(_,i)=>i+1).filter(i=>i<neg(i));let checks=0;for(let d=1;d<N;d++){let l=1,e=d;while(e){e=plus(e,d);l++}let H=factor((l-3)/2,false);if(N/l>1){const P=factor(l,true);for(let j=0;j<(N/l-1)/2;j++)H=conv(H,P)}const H2=new Map(),p1=V.map((_,i)=>plus(i,d)),p2=p1.map(i=>p1[i]);for(let s=0;s<2**D.length;s++){const X=new Uint8Array(N);for(let j=0;j<D.length;j++)X[s>>j&1?D[j]:neg(D[j])]=1;let a=0,b=0;for(let i=0;i<N;i++){a+=X[i]*X[p1[i]];b+=X[i]*X[p2[i]]}add(H2,a+","+b,1);checks++}if(H.size!==H2.size||[...H].some(([k,v])=>H2.get(k)!==v))throw Error([dim,d,l]);}return checks}
console.log([[5],[7],[9],[3,3],[11],[13],[15],[17],[19],[21],[25],[5,5],[27],[3,3,3]].map(check));
```

Three archive lenses: [the Rule 30 triangular Pascal observer](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/rule30-rank-mergers.md) similarly makes the retained endpoint decisive; [the disconnected star-margin exchange](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/metagraph_parity_views_20261203/COLOR.md) illustrates why separate histograms lose the pairing; [the odd/even folded difference observer](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/collatz_oscillation_gilbreath_20260926.md) distinguishes an automaton's parity transport from arithmetic realization. Same two-state architecture, different mathematical hypotheses. No Gilbreath or Collatz implication.
