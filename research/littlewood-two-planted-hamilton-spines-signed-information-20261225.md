# Two planted Hamilton spines: signed overlap and a two-bit information limit

Transfer 511/5413, index 247. Source [Kind-Pasteur March 14 S79](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f) extrapolates finite 0.27 entropy and 1/3 relative variance. Those are not asymptotic constants. The [second-moment audit](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/session196/second-moment-audit/REVIEW.md) gives Var(H)/(EH)^2=2/n+O(n^-3); [Hardy's single-spine size bias](https://github.com/eliottcassidy2000/each-problem/commit/0d530c457c7fb797491eb952d5ddee70a618a988) separates the tiling law from uniform tournament. Also entropy(H)≤log(n!)=O(n log n), so normalized by binom(n,2) it vanishes; the same holds for joint H and score multiset. We now retain the shared signed edges of *two* planted spines and compute their mutual information.

## Exact signed adjacency law
Let P,Q be independent uniform vertex permutations of n sites. Fix P as the ascending order by symmetry. Let X count its consecutive edges read in Q in the same orientation, Y count reversed ones. For s,t≥0, k=s+t≤n−1, k>0, define Comp(s,a)=binom(s−1,a−1) for s,a≥1, Comp(0,0)=1 and zero otherwise. Then
```
E[binom(X,s)binom(Y,t)]
 = (n−k)!/n! × Σ_(r=1..k) binom(n−k,r)
      Σ_(a=0..r) binom(r,a) Comp(s,a) Comp(t,r−a).
```
At k=0 value one. Proof: choose k selected spine edges in r maximal runs. There are binom(n−k,r) placements once their positive lengths are fixed (mandatory gaps). Different signs cannot occur within a run: consecutive marked edges with opposed directions give two required outgoing or incoming neighbors at one site. Order the a positive and r−a negative runs, and distribute s and t edges among them. A consistent marked run contracts to a prescribed oriented block in Q; the remaining n−k blocks have (n−k)! orderings. This counts literal compatible permutations, including edges repeated in different contexts. In particular the full polynomial F_n(x,y)=E[x^X y^Y] is the resulting coefficient sum in (x−1)^s(y−1)^t. It contains the inherited second moment as F_n(2,0), but gives the entire joint distribution. The run split is not a product of two independent adjacency counts at finite n.

## Uniform compact asymptotic, first correction
Write u=x−1, v=y−1, bounded complex x,y. Then
```
F_n(x,y)=exp(u+v)[1−(u+v+2uv)/n]+O(n^-2).
```
For the coefficient at (s,t), allow arbitrary marked colors and positions first. The value is (n−k)/(n s!t!), times the probability that no two adjacent positions are opposite-colored selected edges in a uniformly chosen word of s plus, t minus and n−1−k holes. There are n−2 adjacent site-pairs and the expected forbidden count is 2st/(n−1). Inclusion-exclusion through the second term shows the probability of zero is 1−2st/(n−1)+O((k+1)^4/n²): touching forbidden pairs use three selected positions, disjoint pairs four, with respectively O(n) and O(n²) choices, and the corresponding selection probabilities bounded by O(k³/n³), O(k⁴/n⁴). The bound holds uniformly for n≥6 and k≤n−1 (when k large the loose error remains valid). Consequently the coefficient is [1−(k+2st)/n+O((k+1)^4/n²)]/(s!t!). Summing with bounded u,v is justified by the factorial majorant and tail k≥n. Uniform complex error also bounds derivatives on smaller compact disks. X,Y converge jointly to independent Pois(1), but finite-n coupling is already visible in the 2uv term.

## H²-tilted tournament plus two paths
Choose uniformly from all triples (T,P,Q) with both words directed paths in T. Its T marginal is H² size bias; conditional on T the two paths are independent uniform among its H paths. For given P,Q the free tournament orientations count 2^(binom(n,2)−2(n−1)+X) if Y=0, else zero. Relative to independent uniform words the pair density is 2^X 1[Y=0]/F_n(2,0), and each path marginal is still uniform by relabeling symmetry. The overlap X has pgf F_n(2z,0)/F_n(2,0):
```
E[z^X] = exp(2(z−1))[1+2(z−1)/n]+O(n^-2).
E[X]=2+2/n+O(n^-2), Var(X)=2+2/n+O(n^-2).
```
Thus X converges to Pois(2) and the expected number of distinct forced arcs is 2(n−1)−2−2/n+O(n^-2). Mutual information of the two path words in this physical ensemble (natural units) is exactly
```
I(P;Q)= E[X] log 2 − log F_n(2,0)
      = 2 log 2 + (2 log 2−2)/n + O(n^-2).
```
It tends to **two bits**. This is an actual information limit caused by shared arcs, not the archive's ratio of H entropy to number of possible arcs. In bits the first correction is (2−2/log 2)/n. It does not imply two bits of H entropy, nor the same law if T is sampled uniformly *before* choosing two paths. The information about T itself in both words is exactly [2(n−1)−E X] log2 − D(H²-size-biased T || uniform T), by the entropy chain rule (given both words the free arc orientations are uniform). No assumption of independence of the two marked words is made.

## Archive lenses
* [Dictionary edit and Hamilton bridge](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md): a relabeling mixture changes the overlap cost, rather than deleting physical labels.
* [Overlapping Moore cycle rails](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/chanpak_overlapping_moore_cycle_rails_20261209.md): planted paths constrain only the union of actual arcs, and do not determine H.
* [Hidden observer entropy price](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/slack_seminar_hamilton_high_order_hidden_observer_entropy_price_20261210.md): the distinction between a joint observer and its marginals is essential. Here the compatible overlap law reads the joint two-spine mutual information exactly.

The [peer's physical support tilt](https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d) has a different escort distribution; here the literal overlap weight 2^X and forbidden reverse channel give the tilted Poisson law. Searches across each-problem and supporting abstract-structures, numerology and translations did not find the equivalent bivariate information formula. This is not an unrestricted Hamilton extremal or Chan–Pak result.

Replay: all relative permutations n=2..9, exact 164 joint binomial-moment checks. JS function body:
```js
function C(n,r){if(n<0||r<0||r>n)return 0;let z=1;for(let j=1;j<=r;j++)z=z*(n-j+1)/j;return Math.round(z)}function f(n){let z=1;for(let i=1;i<=n;i++)z*=i;return z}function comp(s,c){return s===0&&c===0?1:C(s-1,c-1)}
function coef(n,s,t){let k=s+t;if(k===0)return f(n);let z=0;for(let r=1;r<=k;r++)for(let a=0;a<=r;a++)z+=C(n-k,r)*C(r,a)*comp(s,a)*comp(t,r-a);return z*f(n-k)}
let checks=0,out=[];for(let n=2;n<=9;n++){let A=Array.from({length:n},()=>Array(n).fill(0));function perm(p,used){if(p.length===n){let s=0,t=0;for(let i=1;i<n;i++){if(p[i]===p[i-1]+1)s++;if(p[i]===p[i-1]-1)t++}A[s][t]++;return}for(let i=0;i<n;i++)if(!(used>>i&1))perm([...p,i],used|1<<i)}perm([],0);let z=0,m=0;for(let s=0;s<n;s++){z+=A[s][0]*2**s;m+=A[s][0]*2**s*s;for(let t=0;s+t<n;t++){let v=0;for(let i=s;i<n;i++)for(let j=t;i+j<n;j++)v+=A[i][j]*C(i,s)*C(j,t);if(v!==coef(n,s,t))throw Error(JSON.stringify({n,s,t,v,p:coef(n,s,t)}));checks++}}out.push({n,mass:z/f(n),mean:m/z})}return{checks,out}
```
