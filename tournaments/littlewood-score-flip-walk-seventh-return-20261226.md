# Score-observed flip walks, and a seventh-return cospectral separator

Transfer 839, raw ordinal 576, Opus S90df [source](https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04). The source's raw F matrix is indeed symmetric and its row sums are correct. Its Formula B is not: F_ij/s_i need not equal F_ji/s_j (already 1 vs 3 at n=3). If s_i is the labelled orbit size and M=binom(n,2), the Markov matrix is P_ij=F_ij/(M s_i). Its stationary distribution is s_i/2^M, because pi_i P_ij=F_ij/(M2^M). Raw symmetry, not normalized symmetry, is the reason. Formula F's self-converse characterization also fails: literal converse reverses every arc; self-converse means distance zero after relabeling, not a one-flip loop. A loop can occur in a non-self-converse class.

We study the stochastic observation of the **sorted score list**, with one uniformly chosen arc flip per time, repetitions allowed. A linear trajectory of observations is distinguished from a nested query that can branch into all hypothetical next states.

## 1. One-step response, and branching closure

Let h_i count vertices of score i; N_ij count directed arcs from score i to score j. Flipping such an arc changes h by e_(i-1)-e_i+e_(j+1)-e_j. Its prefix-sum vector is +1 at i-1 and -1 at j, except when i-1=j, in which case it is zero. Thus a single nonzero score-histogram change identifies the ordered score pair exactly. The missing adjacent high-to-low counts can be recovered individually by subtracting the reverse counts from h_i h_j. The within-grade count is binom(h_i,2). Hence the one-step score response is equivalent to the full two-score contact histogram, not the original adjacency.

The archive already notes failure of folded-score Markov closure at every n>=5; independently, the two five-site masks 8 and 10 (bits on lexicographic pairs i<j, bit1 means i->j) both have sorted scores (1,1,2,3,3), yet have respectively four and two flips keeping that score list. Adding a common sequence of sources retains this discrepancy: a source-to-old flip cannot keep that padded original score histogram unless it exchanges consecutive scores, and the counts of such contacts depend only on the shared score histogram. So the ordinary score partition is not strongly lumpable at any n>=5.

Start the nested refinement with sorted scores, and replace every color by the old color and the multiset of colors of all M named flip targets. This is the standard weighted equitable closure, not the law of one observed history. Direct exact enumeration gives:

| n | successive distinct colors |
|---:|---|
|3|2|
|4|4|
|5|9,11,12|
|6|22,37,55,56|
|7|59,168,414,456|

All ordinary classes separate through n=7 at depth at most 3. The three regular seven-site masks 17976, 22066, 85298 first separate in this branching refinement at depth 3 (1,1,1,3 distinct colors). But their *linear* histories through three flips are equal. This difference is not a numerical coincidence.

## 2. Exact structural blindness of short linear histories

For every regular tournament on n vertices, the joint law of the first three score observations is a function only of n. For four or five observations it is a function only of n and tr(S^4), where S is the skew adjacency (+1 for an outgoing arc, -1 incoming, zero diagonal).

Proof: for a prescribed history, classify the ordered list of chosen unordered edges by its vertex-identification pattern and initial orientations. After each flip, every named score equals the common initial score plus the net signed changes at touched vertices; hence the score history is determined by this pattern. Repeated arc flips use the same original orientation, with the direction alternating. The number of occurrences of each pattern is an injective oriented motif count with at most as many distinct edges as flips. One can count by fully ordered endpoint lists and divide by 2^r, avoiding arbitrary automorphism factors. Set-partition inclusion-exclusion converts each such injective count into homomorphism sums (loops or oppositely oriented constraints vanish; coincident directed edges reduce to one constraint).

For a motif with at most five distinct directed edges, expand each adjacency entry A=(J-I+S)/2. Terms involving I identify vertices; constants remove edges. If repeated skew edges result, remove double edges by S_ij^2=1-[i=j] (including the indicated contraction) and extract a sign for reversed arcs. A skew factor of degree one at any vertex vanishes when summed because S1=0. Isolated vertices only contribute n. The remaining simple undirected support with minimum degree at least two and at most five edges is a triangle, a quadrangle, a pentagon, or the diamond K4-minus-one-edge. For a triangle or pentagon the only product is a sign times an odd skew trace, zero. For a diamond orient its four side edges from the two degree-three vertices toward the two degree-two vertices; swapping the degree-three labels negates the product because the shared edge reverses, but permutes the other four factors. Hence its sum is zero. A quadrangle contributes a signed tr(S^4). The empty pattern depends only on n. This proves the claim, also for every subword of the observations.

Four flips already distinguish the three seven-site regular founders by observing return to regularity. The exact number of four-step returns is
```
 M + 6 C(M,2) + 24 c4(T).
```
This follows because the set of edges flipped an odd number of times must be balanced, and at size four it is a directed quadrangle. At size zero the patterns are four flips of one edge or two flips each of two edges. At order 7 the three masks have c4=28,24,21 and return counts 1953,1857,1785. The full three-step history histograms agree; of 238 distinct four-step histories, 55 have different counts. Thus even the exact score law is not a substitute for the branching refinement.

## 3. Return probabilities at every length via a balanced-support polynomial

Let E_T(z)=sum_F z^|F|, summing all arc subsets F whose directed indegree equals outdegree at each vertex in the *original* tournament T. Equivalently
```
 E_T(z) = CT_(x_1,...,x_n) product_(i->j in T) (1+z*x_i/x_j).
```
If C_r is the number of ordered r-flip sequences returning to the original **named** score vector, then
```
 sum_(r>=0) C_r t^r/r! = cosh(t)^M E_T(tanh(t)).
```
Indeed each edge is flipped an odd number of times iff it belongs to F; its exponential contribution is sinh(t) when odd, cosh(t) when even. The score change is precisely the negative divergence of F. For regular T, returning to the score multiset and returning to the named vector are identical events, so C_r/M^r is the literal observed return probability. At z=1 the polynomial counts the entire named score fiber; the intermediate coefficients retain the distance from the chosen founder. For regular T it is palindromic by taking complements of balanced subsets.

For regular cospectral T, E_T coefficients through order six agree. At orders 0,1,2 the entries are 1,0,0. At 3,4,5 they count simple directed cycles and hence are tr(A^k)/k: no shorter directed cycle decomposition is possible. At size six, a balanced set is either a directed 6-cycle or two *edge-disjoint* triangles. Let o_r count unordered directed triangle pairs sharing r vertices, r=0,1,2. This gives E_6=c6+o0+o1. On the other hand tr(A^6)=6c6+3c3+6(o1+o2) by splitting a repeated closed walk into triangles; a repeated single triangle gives three starts, distinct intersecting triangles give six. Therefore
```
 E_6=tr(A^6)/6 - c3/2 + o0-o2.
 o0-o2 = C(c3,2) - sum_v C(t_v,2),
```
where t_v counts triangles containing v. In a regular tournament with n=2m+1, the edges from outneighbors of v to its inneighbors number m²-binomial(m,2)=m(m+1)/2, which is t_v independent of v. All entries on the right are thus spectral (and n). Regular skew cospectrality implies ordinary adjacency cospectrality since A=(J-I+S)/2 and S1=0.

**The seventh return breaks that spectral equivalence.** For the archived nine-site regular cospectral pair, connected by reversing the triangle 012, its row outmasks are
```
 (156,105,58,480,202,337,389,294,23)
 (154,108,57,480,202,337,389,294,23).
```
The [prior complete spectrum certificate](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) verifies common skew traces at 2,4,6,8 of -72,1064,-17448,301384. Both have E coefficients through six (1,0,0,30,74,176,691). At seven they give **1985 versus 1982**, respectively. Therefore C_7 differs by 3*7!=15120; their score-return probabilities differ by 15120/36^7. This identifies the first different return time exactly. It does not rule out a different six-step history (the full history law was proved spectral only through five).

The complete E-polynomials are computed by the meet-in-the-middle balance register (two halves of 18 arcs, using divergence vectors rather than graph isomorphism). A separate direct enumeration of 8,347,680 seven-element subsets per founder verifies the first differing coefficient. This is a new observable beyond spectrum, not a new Hamilton extremum.

## Archive connections

* [Joint metagraph walk memory](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/00-navigation/HN.md): corrects a scalar Markov read by retaining hidden-state memory.
* [Score-fiber cycle reversal arity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/nemenyi-crypto-219-tournament-pin-cycle-arity.md): same-score reachability needs literal balanced arc supports.
* [Incidence closure](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/incidence_closure_20261113/closure/PROOF.md): weighted stable partitions are not single linear trajectories. Its native line operator is distinct from the present arc-flip operator.
* [Euler's endpoint-mask transfer](https://github.com/eliottcassidy2000/each-problem/commit/b584c1455ce76f7c0e558911877f33165ecc04a7) similarly keeps the support before assembling a count. Here balance, rather than disjointness, selects the surviving edge subsets.

## Exact replays

The first script builds the class graph and successive branching colors from literal labeled masks. The second computes the two balanced-support polynomials in full, and the third enumerates seven-arc sets directly. No external package is needed.

```js
function perms(n){return n===0?[[]]:perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)]))}
let out=[];for(let n=3;n<=7;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let M=pairs.length,idx=Array.from({length:n},()=>Array(n));pairs.forEach(([a,b],i)=>idx[a][b]=idx[b][a]=i);
let maps=perms(n).map(p=>[Uint32Array.from(pairs.map(([a,b])=>1<<idx[p[a]][p[b]])),pairs.reduce((s,[a,b])=>s^((p[a]>p[b])?(1<<idx[p[a]][p[b]]):0),0)]);
let canon=new Int32Array(2**M).fill(-1),rep=[],sizes=[];for(let x=0;x<canon.length;x++)if(canon[x]<0){let id=rep.length,ct=0;for(let [t,s] of maps){let y=s,z=x;while(z){let b=z&-z;y^=t[31-Math.clz32(b)];z^=b}if(canon[y]<0){canon[y]=id;ct++}}rep.push(x);sizes.push(ct)}
let scores=rep.map(x=>{let s=Array(n).fill(0);pairs.forEach(([a,b],i)=>s[(x>>i)&1?a:b]++);return s.sort((a,b)=>a-b).join(",")});let nei=rep.map(x=>pairs.map((_,i)=>canon[x^(1<<i)]));let intern=arr=>{let mp=new Map;return arr.map(s=>{if(!mp.has(s))mp.set(s,mp.size);return mp.get(s)})};
let col=intern(scores),bank=[col],counts=[new Set(col).size];while(true){let newc=intern(nei.map((r,i)=>col[i]+":"+r.map(j=>col[j]).sort((a,b)=>a-b).join(",")));if(new Set(newc).size===counts[counts.length-1])break;col=newc;bank.push(col);counts.push(new Set(col).size)}
let reg=rep.map((_,i)=>i).filter(i=>scores[i]===Array(n).fill((n-1)/2).join(","));let regCounts=bank.map(b=>new Set(reg.map(i=>b[i])).size);let groups=[];for(let k=0;k<bank.length;k++){let mp=new Map;for(let i=0;i<rep.length;i++){let a=mp.get(bank[k][i])||[];a.push(i);mp.set(bank[k][i],a)}groups.push([...mp.values()].filter(a=>a.length>1).map(a=>a.map(i=>rep[i])))}
let hist=nei.map(row=>{let h={};for(let j of row)h[scores[j]]=(h[scores[j]]||0)+1;return h}),witness=null;for(let i=0;i<rep.length&&!witness;i++)for(let j=i+1;j<rep.length;j++)if(scores[i]===scores[j]&&bank.length>1&&bank[1][i]!==bank[1][j]){witness={masks:[rep[i],rep[j]],score:scores[i],h:[hist[i],hist[j]]};break;}
out.push({n,N:rep.length,counts,reg:reg.map(i=>rep[i]),regCounts,groups:groups.slice(-1),witness});
if(n===7){const histories=d=>reg.map(i=>{let h={};function go(i,p,k){if(!k){h[p]=(h[p]||0)+1;return}for(let j of nei[i])go(j,p+";"+scores[j],k-1)}go(i,"",d);return h});for(let d of [3,4]){let h=histories(d),keys=new Set(h.flatMap(Object.keys));console.log({d,keys:keys.size,diff:[...keys].filter(k=>new Set(h.map(x=>x[k]||0)).size>1).length})}}
}console.log(out)
```

```js
function spectrumEuler(rows){let n=rows.length,arcs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)arcs.push((rows[i]>>j&1)?[i,j]:[j,i]);let M=arcs.length,base=2*n+1,w=arcs.map(([i,j])=>base**i-base**j),k=M>>1;function bank(ws){let h=new Map(),key=0,count=0,prev=0;for(let t=0;t<2**ws.length;t++){let g=t^(t>>1);if(t){let d=g^prev,i=31-Math.clz32(d);if(g&d){key+=ws[i];count++}else{key-=ws[i];count--}}let a=h.get(key);if(!a){a=new Uint32Array(ws.length+1);h.set(key,a)}a[count]++;prev=g}return h}let a=bank(w.slice(0,k)),b=bank(w.slice(k)),E=Array(M+1).fill(0);for(let [key,x] of a){let y=b.get(-key);if(!y)continue;for(let i=0;i<x.length;i++)if(x[i])for(let j=0;j<y.length;j++)if(y[j])E[i+j]+=x[i]*y[j]}return {E,a:a.size,b:b.size}}
let rows=[[156,105,58,480,202,337,389,294,23],[154,108,57,480,202,337,389,294,23]];let ans=rows.map(spectrumEuler);console.log(ans);console.log(ans[0].E.map((a,i)=>[i,a,ans[1].E[i],a-ans[1].E[i]]).filter(x=>x[3]));
```

```js
function direct(rows,k){let arcs=[];for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)arcs.push(rows[i]>>j&1?[i,j]:[j,i]);let b=new Int8Array(rows.length),cnt=0,checks=0;function f(a,k){if(!k){checks++;if(b.every(x=>!x))cnt++;return}for(let i=a;i<=arcs.length-k;i++){let [u,v]=arcs[i];b[u]++;b[v]--;f(i+1,k-1);b[u]--;b[v]++}}f(0,k);return {cnt,checks}}let rr=[[156,105,58,480,202,337,389,294,23],[154,108,57,480,202,337,389,294,23]];console.log(rr.map(r=>direct(r,7)));
```
