# S20k: named Coxeter angle rows and exact deletion-bank fibers

Chronological archive pass 66/5413, index 867 (S20k): actual [419-line Coxeter angle script](https://github.com/eliottcassidy2000/math/blob/1f347623665246232eaa321f8e56884e84537281/04-computation/coxeter_angles_rigorous_s20k.py) read. The initial printed N90=C(n,2) is contradicted by the correct formula immediately following, 3 C(n,4). The signed/unsigned discussion correctly distinguishes orientations but its exploratory comments double-count sign sometimes. For actual arc roots e_u−e_v the signed-angle counts are exactly N120=C(n,3)+2c3, N60=2(C(n,3)−c3), N90=3C(n,4), since each transitive triangle contributes one opposite-role pair and each cyclic triangle contributes three. These counts are score-square invariants, not Hamilton counts, at every n.

**New theorem: exact fiber of a named angle-row deletion bank.** Given a tournament on fixed labels and W any set of marked deletion vertices, record every individual arc's angle histogram (row, not pairwise entries) on the parent and on each T−w, w∈W, retaining the unordered arc label. Then up to global converse this record determines every score and all arcs except those within classes of nonmarked vertices with identical (parent score, incidence-to-W vector). Within each such class it determines each vertex's internal score and no other restriction: any tournament with those internal scores can replace the class independently. Consequently n−2 marked deletion cards always suffice to reconstruct up to converse. For n≥4, n−3 prescribed cards do not suffice in the worst case. The statement is for named cards, not unlabeled reconstruction.

Proof: Let A_ij=1 if i→j and s_i=∑_j A_ij, ε_ij=A_ij−A_ji. For the root of the physical oriented arc the total dot product against all roots other than itself is 2ε_ij(s_i−s_j)−2, because the sum of roots at vertex i is 2s_i−(n−1). The row has a fixed number of nonzero entries 2(n−2), so its histogram is equivalent to the single integer R_ij=ε_ij(s_i−s_j). All distances |s_i−s_j|=|R_ij| are therefore known. A named one-dimensional distance matrix determines the points up to translation and reflection (choose a diametral pair, and every distance to one endpoint gives a coordinate); ∑s_i=C(n,2) fixes translation. Choosing the reflection selects the global converse. For all pairs of unequal scores ε is then fixed by R.

For deletion w, the score of each remaining vertex i falls by A_iw. Thus
    R_ij(T)−R_ij(T−w)=ε_ij(A_iw−A_jw).
The absolute values of these differences determine the partition of all vertices except w into its two incidence shores, up to exchange. For one marked vertex this already fixes its incident arcs up to converse. For two or more marks, choose the orientation at any first mark w0 and calibrate every other mark via the arc to w0, so all anchor orientations are fixed up to the same converse. Empty shores pose no problem. The score reflection from the parent must agree with the fixed orientation of one unequal-score arc incident to a mark whenever the scores are not all equal: any mark has some vertex of a different score unless all scores coincide. For a pair i,j outside W, a distinguishable signature coordinate A_iw≠A_jw fixes its orientation using the signed difference above. If scores AND signatures tie, none of these readings depends on that edge.

The surviving blocks have fixed exterior arc contributions, so their internal degree vectors are fixed. Conversely any realization of each internal degree vector preserves all parent scores and all incident mark arcs, hence every R on the parent and on each deletion card (the internal pairs have tied surviving scores after every marked deletion). This proves both directions and independence. For n−2 marks at most two unmarked vertices remain, and an internal score determines the orientation of a pair. For n−3 marks, let the unmarked triple be a directed triangle and orient all arcs from each marked vertex toward this triple. Reversing the triangle retains the identical signatures and scores but is not global converse as long as at least one marked vertex remains. With no marks and a regular parent the score-reflection ambiguity is trivial; the description still applies.

**Checks.** All 135,448 named tournament-and-bank pairs with n=3..6 and W the first min(n−1,3) labels or fewer were compared in both directions. Distinct record counts for W size 0,1,2,3 (when defined):
n3: 4,4,4; n4: 28,31,32,32; n5: 431,496,508,512; n6: 12736,15651,16256,16352.
A direct exact replay follows (the key is the score vector plus all forced arc signs, normalized by its full converse).

```js
for(let n=3;n<=6;n++){
 let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);let m=es.length;
 for(let w=0;w<=Math.min(n-1,3);w++){
  let seen=new Map(),back=new Map();
  for(let mask=0;mask<1<<m;mask++){
   let A=Array.from({length:n},()=>Array(n).fill(0)),s=Array(n).fill(0);
   for(let k=0;k<m;k++){let [i,j]=es[k];if((mask>>k)&1)[i,j]=[j,i];A[i][j]=1;s[i]++}
   let R=es.map(([i,j])=>(A[i][j]?1:-1)*(s[i]-s[j]));
   for(let a=0;a<w;a++)for(let [i,j] of es)if(i!==a&&j!==a)R.push((A[i][j]?1:-1)*(s[i]-s[j]-A[i][a]+A[j][a]));
   let key=R.join(","),b0=s.slice(),b1=s.map(i=>n-1-i);
   for(let [i,j] of es){let fixed=i<w||j<w||s[i]!==s[j]||Array.from({length:w},(_,a)=>a).some(a=>A[i][a]!==A[j][a]);b0.push(fixed?A[i][j]:2);b1.push(fixed?1-A[i][j]:2)}
   let v=[b0.join(","),b1.join(",")].sort()[0];
   if((seen.has(key)&&seen.get(key)!==v)||(back.has(v)&&back.get(v)!==key))throw Error("mismatch");
   seen.set(key,v);back.set(v,key)
  }
  console.log(n,w,1<<m,seen.size)
 }
}
```

Three archive bridges: [staircase–Coxeter/Walsh chart](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/04-computation/staircase_connections_s164e.py) assigns exactly the named arc positions; [tournament dictionary marked spectral observer](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) separates quotient and orientation marks; [frieze simplex common frame](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/frieze-tournament-simplex-marked-return-multiplicity.md) shows why a shared reference mark can eliminate independent sign choices. Hardy's [named degree and triangle-square compensation](https://github.com/eliottcassidy2000/each-problem/commit/59c022caf1f285be0286bf61cdd8bae30c01c42d) is a different named read; this purely local angle bank has an exact score/signature kernel. No Chan–Pak, degree-57 Moore or reconstruction-conjecture solution is asserted.
