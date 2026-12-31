# S203: the exact leading triangle asymptotic in the single-arc tournament quotient

Source [S203](https://github.com/eliottcassidy2000/math/commit/6694aab138f5443087a26e1d64bf0868157b6c0c) mixes single-arc status color and off-spine tiling color. We treat the single-arc simple graph on isomorphism classes merged under converse. Write m=binom(n,2), Gamma=S_n x C2. Color an edge blue iff its endpoints have the same self-converse status, black otherwise. Black is bipartite *by definition* in this model, not in the GS tiling model. The blue status graph is not dense. Its precise triangle asymptotics are:

T(n) ~ 2 binom(n,2)(n-2) 2^(m-n)/n!.
T_blue(n) ~ T(n).
E(n) ~ E_blue(n) ~ m 2^m/(4 n!).
Thus T_blue/E_blue ~ 8(n-2)2^(-n), and global blue transitivity ~ 24(n-2)2^(-n)/(m-1), both tend to zero. The archived "complete graph" extrapolation has the wrong limiting geometry.

## Proof

Use the action on m signed slots, i.e. ordinary Hamming metric on labeled tournaments. Say a board is bad if some nonidentity g other than an ordinary vertex transposition displaces it by at most 8.

For a permutation moving k>=3 vertices, at least M>=k(n-1-k/2) unordered slots move. A prescribed mismatch vector on moved slots has probability at most 2^(-M/2) under independent uniform bits, since on each nontrivial slot cycle of length l there are l-1 independent equations, at least l/2. Signs from vertex ordering and converse do not change this bound. At most sum_(i<=8) binom(m,i) mismatch vectors are admissible. For k<=n/2 use M/2>=3kn/8-k/2 and at most n^k permutations; for k>n/2 use quadratic exponent and at most n!. For a converse times any permutation with k<=n-5, the edges on fixed vertices alone yield at least ten mismatches, so it cannot be bad; remaining large-support cases satisfy the quadratic bound. (Ordinary permutations on support size 0 or 1 are identity.) Hence the uniform probability of bad is O(2^(-1.1n)) for all sufficiently large n. This is smaller than 2^(-n) times every inverse polynomial.

Bad orbit count has the same bound divided by |Gamma|, not merely the labeled bad count: Burnside restricted to the invariant bad set gives #bad labels plus sum of nonidentity fixed counts. A plain transposition fixes no tournament, and all other nonidentity fixed sets are bounded by the same near-displacement union just estimated. Therefore bad orbits are O(2^m 2^(-1.1n)/(2n!)). In particular even multiplication by any fixed polynomial in n remains negligible at the scale of T(n).

### Local chart

Choose unordered a,b and a third site c. Freeze all arcs except ab,ac,bc, and require a,b have identical contacts to every other vertex. There are exactly
R = binom(n,2)(n-2) 2^(m-n)
labeled eight-vertex cube charts. Indeed freeze m-3 slots with n-3 equalities. The ordinary transposition tau=(a b) acts within the chart, swaps the ac,bc bits (choose consistent orientation) and toggles ab. Quotient by it is a square plus one diagonal: normalize ab to one fixed orientation, and its flip exchanges the two remaining bits. The two triangles meet along the diagonal whose endpoints have discordant a,b contacts to c.

Call a chart good if all eight of its points are not bad. For any x in a good chart, tau displaces x by 1 or 3. If some other ordinary transposition sigma displaces x by <=4, then sigma*tau is a nontransposition displacing it by <=7, contradiction. No other g can displace x by <=8 by definition. For any two chart points, distance <=3, so the only identifications are id and tau, and the only possible single-flip adjacencies up to relabeling are those on the square-plus-diagonal quotient (an additional adjacency would give d(x,gx)<=4 by triangle inequality). The chart stabilizer is exactly {id,tau}. Two good charts cannot share an entire quotient triangle: align a common discordant endpoint of the first chart to a point in the second chart. Both marked transpositions must agree (each displaces it by <=3), and the discordant endpoint determines c uniquely. The remaining frozen arcs are fixed by that aligned point. Thus exactly two triangles per good chart orbit, with orbit size |Gamma|/2=n!.

The fraction of bad charts is negligible: selecting a labeled bad point and at most binom(n,2)(n-2) chart marks accounts for them. Moreover at the UNLABELED level, select a bad orbit representative, and relabel the chart to contain it; again at most binom(n,2)(n-2) choices. Consequently bad chart orbits are also negligible at triangle scale, even times the constant number of possible triples of chart vertices.

### Every other triangle is exceptional

Lift any quotient triangle edge by edge to a three-flip walk starting at x and ending at gx. The labels of consecutive flipped slots cannot coincide, since that would repeat a vertex class. If g is identity then parity prevents a three-flip return. If g is neither identity nor an ordinary transposition, the orbit of x is bad. Otherwise g=tau=(a b). Its displacement is 1+2r, r the number of discordant outside neighbors, hence either 1 or 3.
- Displacement 3: the three distinct flips must be ab, ac,bc for the unique discordant neighbor c. They lie in the chart above.
- Displacement 1: the flip sequence must be e,ab,e (consecutive repeated slots cannot occur). If e is disjoint from a,b then tau fixes e and identifies the two intermediate vertices, contradicting triangle simplicity. Otherwise e=ac or bc, again in the chart.

Hence triangles either lie in a good chart, lie in a bad chart, or touch a bad orbit. The last contribution is at most m^2 times the number of bad orbits. This proves T(n) ~ 2R/n!.

### Color and clustering

A self-converse class has an anti-permutation with at most one fixed vertex. Its support is >=n-1 and the exact fixed-board bound above is 2^(m-Omega(n^2)) times n!, so the number of SC classes (even bounding by labeled counts) is negligible versus 2^(m-n)/n!. Triangles touching one are at most m^2 per class. Thus essentially every triangle is all NS and blue, not because the NS graph is complete but because its exceptional orbit identifications are local.

Likewise a generic labeled board has no nonidentity displacement <=2: transposition probability d<=2 is 2^(-(n-2)) per pair, and the other exceptions were bounded above. Burnside (including the same bound on fixed sets) implies almost every class has degree m (all m flips lead to distinct other classes), and V~2^m/(2n!). SC-degrees contribute negligible edge count. Therefore E and E_blue have the stated leading term. All but o(V) blue vertices have degree m, so denominator of global transitivity, sum binom(d_blue,2), is asymptotic to V binom(m,2). The asymptotic follows. This is not an estimate of the unweighted mean of local clustering coefficients.

## Exact finite check

Orbit census through order seven, direct enumeration of all labeled boards and S_n-converse classes and all quotient triangles. Columns triangles with 0,1,2,3 SC vertices:
| n | E | blue E | black E | triangles by SC count |
|--:|--:|--:|--:|:--|
|3|1|1|0|0,0,0,0|
|4|3|1|2|0,0,1,0|
|5|21|13|8|0,2,7,3|
|6|143|98|45|87,39,13,0|
|7|2123|1573|550|793,261,89,16|

The archived blue triangles 0,0,3,87,809 agree. At five the all-SC triangle count three demonstrates that a claimed tree of GS flip arcs cannot be identified with the same-status single-arc graph.

Historical joins: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [role-preserving median map](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973). Compare peer's [all-length overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): named local seam charts, rather than the mean number of edge slots, account for the first nontrivial cycle signal. This is a graph quotient triangle asymptotic, not Hamilton count or a topological classification of the tiling blue graph.


## JS replay

```js
let out=[];
for(let n=3;n<=7;n++){
 let m=n*(n-1)/2,N=2**m,mask=N-1,e=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=e.length;e.push([i,j])}
 let perms=[];
 function rec(p,b){
  if(p.length===n){
   let k=[],s=0;for(let l=0;l<m;l++){let [i,j]=e[l];k.push(1<<idx[p[i]][p[j]]);if(p[i]>p[j])s^=k[l]}
   perms.push([k,s]);return
  }
  for(let j=0;j<n;j++)if(!(b>>j&1))rec([...p,j],b|1<<j)
 }
 rec([],0);
 let cls=new Int32Array(N).fill(-1),sc=[],rep=[];
 for(let b=0;b<N;b++)if(cls[b]<0){
  let id=rep.length,seen=new Set;
  for(let [k,s] of perms){let x=s;for(let l=0;l<m;l++)if(b>>l&1)x^=k[l];seen.add(x)}
  sc.push(seen.has(b^mask));for(let x of seen)cls[x]=cls[x^mask]=id;rep.push(b)
 }
 let adj=rep.map((b,id)=>new Set(e.map((_,i)=>cls[b^1<<i]).filter(x=>x!==id)));
 let tri=0,blue=0,black=0,edge=0,types=[0,0,0,0];
 for(let i=0;i<adj.length;i++)for(let j of adj[i])if(j>i){
  edge++;if(sc[i]!==sc[j])black++;else blue++;
  for(let k of adj[j])if(k>j&&adj[i].has(k)){tri++;types[+sc[i]+ +sc[j]+ +sc[k]]++}
 }
 out.push({n,classes:rep.length,SC:sc.filter(Boolean).length,edge,blue,black,tri,types})
}
```
