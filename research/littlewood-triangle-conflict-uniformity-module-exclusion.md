# Triangle-conflict uniformity forces primeness: exact carousel and Paley bank

Transfer 492, [Opus March 13 S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), manifest index 228. The archive observed that Paley7 and carousel7 have regular directed-triangle conflict graphs (degrees 12 and 11) while the third regular class (Hamilton count 171) does not. Its overlap output is correct but the prose has wrong shared-edge counts for carousel and H=171: the actual counts are 28 and 24, not 14 and 18. The high homology claims in that source use distinct vertices, not standard GLMY. We isolate the conflict statistic and make its structural restriction all-order.

## Exact diamond register

For a regular tournament T of order n=2m+1≥3, let t_e count cyclic directed triangles containing arc e, and u(C) be the number of outside vertices unanimous to the three vertices of a cyclic triangle C (either beats all three or loses to all three). Every vertex lies in R=m(m+1)/2 cyclic triangles: the out-shore's total score, less its internal arcs, counts exactly the cyclic triples through the root. Let C_3=nR/3 and E=nm.

Each outside vertex that is mixed on a fixed cycle makes precisely one further cyclic triangle with an arc of that cycle; a unanimous vertex makes none. Thus
`Σ_{e⊂C} t_e=n−u(C)`.
A triangle intersects 3R triangles when counted once per vertex, then subtract pair overlaps and remove itself, giving
`deg_conflict(C)=3R−Σ_{e⊂C} t_e=3R−n+u(C)`.
Thus uniform conflict degree is exactly constant **unanimous apex count**. In particular, the degree histogram carries the named 4-vertex diamond count at every cycle, not just the total number of diamonds.

Also μ=E_e(t_e)=(m+1)/2, and summing the first identity over all C gives
```
E_C u(C)=n−(Σ_e t_e²)/C_3
         =(n−3)/4−3 Var_e(t_e)/μ.
```
Uniformity requires this quantity to be an integer. It is between 0 and (n−3)/4. Sharp endpoints are u=0 (carousel) and u=(n−3)/4 (doubly regular tournament). For the latter, equality in the variance identity is exactly constant t_e; in a regular tournament t_(u→v)=m−|N⁺(u)∩N⁺(v)|, so constant t_e is the usual doubly regular condition. For n≡1 mod4 the upper endpoint is not integral; among uniform boards u≤floor((n−3)/4). All intermediate integer values remain possible in principle; no all-order two-class theorem is claimed.

If u=0 every in- and out-shore of every vertex is acyclic (otherwise the root is a unanimous apex). Sort the two shores in their transitive orders A_1,…,A_m and B_1,…,B_m. Regularity gives the A→B matrix row sums 1,…,m and column sums m,…,1. The first column and the last row must be full; deleting these forces the smaller staircase, so A_i→B_j iff j≤i. This is exactly n-cycle carousel order v,A_1,…,A_m,B_1,…,B_m. Conversely carousel shores are transitive, u=0.

## General substitution law and module exclusion

For any tournament substitution T=Q[T_i], write s_i=|T_i| and define F(T;z)=Σ_C z^u(C) over cyclic triples, without assuming regularity. Every cyclic triple is either wholly within one child or uses one vertex in each of three children forming a cyclic triple of the quotient. If internal, all n−s_i outside vertices agree, so its u is u_i+n−s_i. If external, even the other vertices in its three chosen children are mixed because they see two opposite cross directions. Every other child is unanimous exactly when its quotient vertex is unanimous. Consequently
```
F(T;z)=Σ_i z^(n−s_i) F(T_i;z)
      +Σ_{C cyclic in Q} (Π_{i∈C}s_i) z^(Σ_{j unanimous to C}s_j).
```
For regular T this is the full triangle conflict-degree polynomial, shifted by 3R−n. This separates the physically named child sizes from the quotient's triple list.

**Theorem:** a regular tournament with regular triangle conflict graph has no proper nontrivial module.

A regular tournament is strongly connected: a source SCC of size s<n would have average global score n−s+(s−1)/2>(n−1)/2. If M is a proper module of size a>1, every vertex in it sees the same outside vertices, hence the induced tournament is itself regular, of odd size a≥3, and has an internal cyclic triangle. Contract M. The resulting quotient is strongly connected, so the contracted vertex belongs to a cyclic triangle (if a vertex v belongs to none then every edge between its in- and out-shore points from the in-shore to the out-shore, preventing any return from v to its in-shore). Lift that quotient cycle using two vertices outside M. The internal triangle has u≥n−a; the external triangle has u≤n−a−2 because all a−1 other vertices in M are mixed. Therefore their conflict degrees differ by at least 2.

More generally for a quotient triangle in a grouped substitution with child sizes a,b,c, an internal triangle in the a-child is separated from every external triangle on those three children by at least b+c. If there are I internal cyclic triangles in that child and J=abc external cycles on this quotient triple, the sum of squared deviations from the global mean is at least IJ/(I+J)(b+c)^2 by minimizing the sum of the two groups' squared distances to a common mean. Dividing by C_3 gives an explicit variance floor. This applies regardless of whatever happens to other triangles.

### Consequence for first path homology

The [archived integral Ferrers classification](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/cauchy-crypto007-carousel-homology-classification.md) says H1 of the transitive-subtournament complex is Z exactly for substitutions into an odd carousel, and zero otherwise. Its H1 agrees with tournament path homology in either path convention: Ω2 is generated by allowed transitive triples and differences of two two-step paths with the same forbidden shortcut. The latter relation is already a sum/difference of transitive triangle relations, since the middle vertices are adjacent in a tournament and both have the same orientation to the two endpoints. Thus the chain quotient in degree one is identical. Combining primeness with the classification yields:

**Among regular tournaments with regular triangle-conflict graph, integral H1=Z iff the tournament itself is the carousel.** In particular all rank-one regular non-carousel substitutions have a nonconstant conflict-degree histogram; the preceding lower bound prices it explicitly. The archived n7 conflict/H1 distinction now has a structural all-order extension, not an assertion about H3 or Hamilton extremality.

## Exact all-circulant bank through 41, all regular boards at 7 and 9

For cyclic step set S, t(s)=#{a∈S:−s−a∈S}. Uniformity is tested on every ordered step pair whose third step closes a triangle. We checked all 2,097,150 labeled skew sets at odd orders 3 through 41. Of these exactly 366 are uniform: 354 carousel words and 12 doubly regular words, counting the order-three overlap as DRT. All positive unanimous counts in the bank equal the DRT endpoint (orders 7,11,19,23,31 each have 2 such words; order 3 contributes 2 more at u=0). For composite orders 9 through 39 the only uniform words in this bank are the φ(n) carousel multiplier words. For n=41 it is 40. This is an exact finite census, not a proof for larger n.

The independent row-score recursion enumerates all regular labeled boards at n=7 and n=9, not just cyclic ones. At n7: 2,640 regular, 960 uniform (720 carousel, 240 DRT). At n9: 3,230,080 regular, 40,320 uniform, all carousel. The counts are retained with explicit representative bitmaps. No complete n11 regular-board enumeration was attempted.

Cyclic replay:
```js

function run(n){let m=(n-1)/2,tot=0,uniform=0,drt=0,car=0,others=[],uHist={};for(let mask=0;mask<(1<<m);mask++){let S=Array.from({length:m},(_,i)=>mask>>i&1?n-i-1:i+1),sb=Array(n).fill(false);for(let x of S)sb[x]=true;let t=Array(n).fill(0);for(let a of S)for(let b of S)if(sb[(2*n-a-b)%n])t[a]++;let first=null,ok=true;outer:for(let a of S)for(let b of S){let c=(2*n-a-b)%n;if(sb[c]){let q=t[a]+t[b]+t[c];if(first===null)first=q;else if(first!==q){ok=false;break outer}}}tot++;if(!ok)continue;uniform++;uHist[n-first]=(uHist[n-first]||0)+1;
if(S.every(a=>t[a]===t[S[0]]))drt++;else if(first===n)car++;else if(others.length<15)others.push({mask,S,t:S.map(a=>t[a]),u:n-first})}
return {n,tot,uniform,drt,car,others,uHist}}
console.log(Array.from({length:20},(_,i)=>run(3+2*i)));
```
Regular whole-board replay:
```js

function census(n){let m=(n-1)/2,all=(1<<n)-1,A=Array(n).fill(0),rem=Array(n).fill(m),counts={},boards=0,accepted=0,examples=[];let pc=Array(1<<n).fill(0);for(let x=1;x<pc.length;x++)pc[x]=pc[x>>1]+(x&1);
function done(){boards++;let K=-1,t=new Int8Array(n*n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)t[i*n+j]=t[j*n+i]=A[i]>>j&1?pc[A[j]&~A[i]&~(1<<i)]:pc[A[i]&~A[j]&~(1<<j)];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=A[i]>>j&1,b=A[j]>>k&1,c=A[k]>>i&1;if(a!==b||b!==c)continue;let x=t[i*n+j]+t[j*n+k]+t[k*n+i];if(K<0)K=x;else if(K!==x)return}accepted++;let u=n-K;counts[u]=(counts[u]||0)+1;if(!examples.some(x=>x.u===u))examples.push({u,A:A.slice()})}
function row(i){if(i===n-1){if(rem[i]===0)done();return}let len=n-i-1;if(rem[i]<0||rem[i]>len)return;function rec(j,k){if(j===n){if(k===0)row(i+1);return}let left=n-j-1;if(k>0&&rem[j]<=len-1){A[i]|=1<<j;rec(j+1,k-1);A[i]^=1<<j}if(k<=left&&rem[j]>0){rem[j]--;A[j]|=1<<i;rec(j+1,k);A[j]^=1<<i;rem[j]++}}rec(i+1,rem[i])}
row(0);return {n,boards,accepted,counts,examples}}
console.log([census(7),census(9)]);
```

Three archive bridges:
- [Substitution seam exchangeability](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/hardy_tournament_seam_exchangeable_cycle_profile_and_overlap_gap_20261211.md) keeps the actual child interfaces; the unanimous polynomial gives an exact deterministic register for this named conflict graph.
- [Rooted Ferrers winding](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md) separates the survival of the primitive class from the aggregate count; the new module obstruction tells when the uniform-degree condition excludes a nontrivial child.
- [Eisenstein Paley overlap](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/littlewood_paley_triangle_overlap_eisenstein_cm_20261211.md) retains labels of the two actual triangle partitions; the constant conflict degree here does not read that deeper marked spectrum.
- Peer [Hardy difference-coverage topology counterexample](https://github.com/eliottcassidy2000/each-problem/commit/2ccdf7c81caa98c7376d3aa60a2acf54b0c5e0ed) gives H1=Z with full differences by inflation. The new uniformity test necessarily detects this inflation. The [regular interval contraction](https://github.com/eliottcassidy2000/each-problem/commit/bb2bcc9b7f1e649c6dac56da6b4709fd8f7b6002) and [Paley7 distinct lattice](https://github.com/eliottcassidy2000/each-problem/commit/b6769db43510e099c6d97f12f9ad00330e1a4871) show why degree-4 distinct homology should not be inferred from this conflict statistic.
