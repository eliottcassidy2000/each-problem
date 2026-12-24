# Minimal universal matched-prefix repair and its complementary collision
Source [record 6092 four-register transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_reusable_prefix_four_register_transfer_20261210/README.md). It gives a five-site prefix with equal packet (d,B,X,Y,F,Z) and Q=8 versus10, plus one unselected sink to make it safe for all incoming cores.

**Exact finite classification.** Across all labelled tournaments P with 1≤|P|≤5 and all switched subsets, group by (d,B,X,Y,Z), allowing prefix sizes to differ and not even requiring equality of F. There are precisely two groups with multiple Q. Both have d=15 and B=120, and arise on the regular five-tournament. Their packets are
- (15,120,42,42,6) with Q=8 or10, F=6;
- (15,120,63,63,9) with Q=26 or28, F=9.
Each Q category has exactly 120 labelled (P,S) entries, all on that regular tournament class. There is no Q collision at smaller order, even between different prefix sizes. This proves that the smallest universally safe (F=0) pair of matching formal transfer coefficients with nonzero Q difference requires maximum prefix size at least six. The source's sentinel construction attains six. The result concerns identical coefficients, not accidental equality at a particular input core.

## Complement and repeated correction
Let S^c be the complementary switched subset before appending the sink. Restrict two-path covers to both paths nonempty; their total is B−2d. In that set the two marked counts are Y−F and X−Z, respectively. Inclusion-exclusion gives
Q(S^c)=B−2d−(Y−F)−(X−Z)+Q(S).
Similarly X(S^c)=B−d−X(S), Y(S^c)=B−d−Y(S), Z(S^c)=d−Z(S), F(S^c)=d−F(S). For the regular five-board collision the complement adds exactly 18 to Q, yielding the other collision. The two subsets of size two are the two orbits of pairs (cyclic distances 1 and2), and their complements give the size-three choices.

Using the same universally safe six-site matched pair r times does NOT give 2^r distinct heights. Its update is b' =15b, the two branches share X,Y,Z,B,d, and height shifts differ by exactly2b. Starting with b=b0, each switch contributes 2·15^(r−1)b0 to the final H, because later steps multiply the preceding H difference by15 and the continuation does not change. Thus exactly r+1 heights occur with common continuation, spaced 2·15^(r−1)b0. More generally, at step j with multiplier d_j and matched correction δ_j b, the final independent contribution is δ_j b_final/d_j; proportional corrections δ_j/d_j are indistinguishable regardless of their temporal position. A genuinely varied relative correction is essential for an exponential selector. This is the marked analogue of the independent-binomial versus actual carry warning.

## Replay (33,866 switch words)
The following enumerates the exact ordered path-cover count on each tournament using two endpoint dynamic programs; no isomorphism assumptions. All packet groups are retained across prefix orders.
```js
let G=new Map(),words=0;
for(let n=1;n<=5;n++){
 let N=1<<n,E=n*(n-1)/2;
 for(let board=0;board<1<<E;board++){
  let adj=Array(n).fill(0),pos=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
   if(board>>pos++&1)adj[i]|=1<<j;else adj[j]|=1<<i;
  let D=Array.from({length:N},()=>Array(n).fill(0));
  let R=Array.from({length:N},()=>Array(n).fill(0));
  for(let i=0;i<n;i++){D[1<<i][i]=1;R[1<<i][i]=1}
  for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1)
   for(let j=0;j<n;j++)if(!(m>>j&1)){
    if(adj[i]>>j&1)D[m|1<<j][j]+=D[m][i];
    if(adj[j]>>i&1)R[m|1<<j][j]+=R[m][i];
   }
  let h=D.map((v,i)=>i?v.reduce((a,b)=>a+b):1);
  let d=h[N-1],B=0;
  for(let m=0;m<N;m++)B+=h[m]*h[N-1^m];
  for(let S=0;S<N;S++){
   let X=0,Y=0,Q=0,Z=0,F=0;
   for(let i=0;i<n;i++)if(S>>i&1){Z+=R[N-1][i];F+=D[N-1][i]}
   for(let m=0;m<N;m++){
    let X0=0,Y0=0;
    for(let i=0;i<n;i++)if(S>>i&1){X0+=R[N-1^m][i];Y0+=D[m][i]}
    X+=h[m]*X0;Y+=Y0*h[N-1^m];Q+=X0*Y0;
   }
   let key=[d,B,X,Y,Z].join(",");
   if(!G.has(key))G.set(key,new Map);
   let v=G.get(key);if(!v.has(Q))v.set(Q,{count:0,fs:new Set(),ns:new Set()});
   let z=v.get(Q);z.count++;z.fs.add(F);z.ns.add(n);words++;
  }
 }
}
let bad=[];
for(let [key,v] of G)if(v.size>1){
 bad.push([key,[...v].map(([q,v])=>[q,v.count,[...v.fs],[...v.ns]])])
}
console.log(words,bad);
```
The 33,866 cases establish a finite sharp minimum of six sites for the formal universal repair. They do not bound all arbitrary-prefix selectors or prove Chan–Pak. The relevant next question is whether larger prefix classes can change δ/d while keeping a two-count match.
