# S7100: exact eight-core terminal census and narrow-chain turn tariff

Actual pinned archive package [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_six_rails_zagier_wedge_20261208/README.md) and [replay.cjs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_six_rails_zagier_wedge_20261208/replay.cjs) both read. They give six exact rays p_k-2,p_k,p_k+2,7p_k-2,7p_k,7p_k+2 for p_k=1+18*2^k and k>=1, plus the Zagier fixed-diagonal wedge correction. Source's replay lists an eight-core p chart but does not use it in its five-row terminal loop.

## 1. A complete small-core terminal-chart census

Use exactly the source's terminal model: arbitrary core C on m vertices, s>=1 transitive spacer vertices after it, terminal z beating precisely core marks M. All other interblock arcs go forward. The source's path split gives H=A+B*2^s, A=H(C)-sum_(i,j in M) D_ij, B=sum_(j in M)R_j. For any subset U, let st(U,i), en(U,i) count Hamilton paths starting/ending at i. Then R_i=sum_U st(U,i)H(C\U) and D_{ji}=sum_U st(U,i)en(C\U,j). The complement partitions retain named contact information; no independent-port assumption.

For indefinitely many k on a fixed target ray A0+2^(k+1) b0, equality of such growing affine sequences with s=k+constant forces A=A0 and odd part of B=b0. Conversely B=b0*2^v gives s=k+1-v, hence realizes the ray for all k>=v. Here (A0,b0)=(-1,9),(1,9),(3,9),(5,63),(7,63),(9,63).

The following table gives the COMPLETE maximum possible v for each core order and rail (dash = no chart with these intercept and odd slope part). Enumerate one unrooted tournament representative, then EVERY nonempty literal mark set; there is no constraint on its size. This is a finite census of the stated model, not a proof that these numbers are impossible by other methods.

|m|p-2|p|p+2|7p-2|7p|7p+2|
|--:|--:|--:|--:|--:|--:|--:|
|1,2,3|—|—|—|—|—|—|
|4|0|—|—|—|—|—|
|5|1|—|2|—|—|—|
|6|3|—|3|—|—|—|
|7|4|—|4|2|0|2|
|8|8|7|7|3|3|3|

In particular no terminal chart of at most seven core sites realizes the CENTER p_k ray all-height, and at eight the ONLY positive slope is 1152 (two literal marked subsets among chosen unrooted representatives, both of size 3). Also A=9,B=63 is absent through ALL eight core sizes, so the upper sevenfold flank cannot share the exact B=63 spacer shift of the other two within this model. A proof ruling it out just by four neighboring flips would miss that more general statement. At m=8 the counts of qualifying mark subsets, respectively, are 19,2,69,5,3,23; these counts are relative to the chosen unrooted representatives, not rooted isomorphism counts.

For k>=8 the optimal total order m+s+1=k+m+2-v among all charts with m<=8 is k+(2,3,3,7,7,7), and these bounds are attained by the following rows (bit j means i beats j):

|rail|rows|mark bitmask|H(C)|sum D|B|
|---|---|---:|---:|---:|---:|
|p-2|130,100,49,7,11,153,61,94|134|477|478|2304|
|p|4,5,104,195,15,27,51,119|28|193|192|1152|
|p+2|2,208,19,7,169,15,61,109|129|263|260|1152|
|7p-2|0,9,3,149,71,31,47,119|130|49|44|504|
|7p|2,48,19,7,201,29,47,111|9|153|146|504|
|7p+2|128,33,3,7,15,29,63,126|129|177|168|504|

Three common B=504 sevenfold rays (s=k-2, k>=3) now keep all spacers synchronized. They do NOT use one common core or a scalar append operation. For the upper p ray the smaller five-core [28,1,18,6,10], marks {0,1}, A=3,B=36 gives k+5 vertices already for k>=2; the source four-plus-five chart's large-k overhead is improved further by the eight-core. Direct independent final-endpoint subset DP at s=1,2,3 for all six eight-core witnesses returns respectively first terms 4607,2305,2307,1013,1015,1017 at order 10 and matches all 18 evaluations. These are scoped improvements in physical size, not global minimal tournament orders nor full Chan–Pak count coverage.

### Replay (JavaScript; integers are exact in these ranges)

Generate canonical representatives recursively by adding a new vertex in all 2^(m-1) contact orientations. Canonicalize by sorting score and taking the minimum encoding over all permutations within equal-score groups. This is complete because any m-tournament has an (m-1)-deletion, and all orientations for its added vertex are enumerated. A score-preserving permutation is necessary for isomorphism. The resulting census 1,1,2,4,12,56,456,6880 agrees with the actual generated sets; 1,816,290 literal representative/mark tests.

```js
function canonical(rows) {
  let n=rows.length, deg=rows.map(x=>x.toString(2).replace(/0/g,"").length),
      order=[...Array(n).keys()].sort((a,b)=>deg[a]-deg[b]),best=Infinity;
  function perm(i) {
    if(i===n) {
      let v=0,k=0;
      for(let a=0;a<n;a++)for(let b=a+1;b<n;b++,k++)
        if(rows[order[a]]>>order[b]&1)v+=2**k;
      best=Math.min(best,v);return;
    }
    for(let j=i;j<n&&deg[order[j]]===deg[order[i]];j++){
      [order[i],order[j]]=[order[j],order[i]];perm(i+1);
      [order[i],order[j]]=[order[j],order[i]];
    }
  } perm(0);return best;
}
function rowsOf(key,n){
  let r=Array(n).fill(0),k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)
    if(key>>k&1)r[i]|=1<<j;else r[j]|=1<<i;
  return r;
}
let boards=[[0]], targets=[[-1,9],[1,9],[3,9],[5,63],[7,63],[9,63]];
for(let n=1;n<=8;n++){
  let bank=targets.map(()=>({count:0,slopes:{}}));
  for(let rows of boards){
    let N=1<<n,F=N-1,st=new Int32Array(N*n),en=new Int32Array(N*n),H=new Int32Array(N);
    H[0]=1;
    for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){
      let T=S^(1<<i);
      if(!T)st[S*n+i]=en[S*n+i]=1;
      else for(let j=0;j<n;j++)if(T>>j&1){
        if(rows[i]>>j&1)st[S*n+i]+=st[T*n+j];else en[S*n+i]+=en[T*n+j];
      }
      H[S]+=en[S*n+i];
    }
    let R=Array(n).fill(0),Q=Array.from({length:n},()=>Array(n).fill(0));
    for(let S=1;S<N;S++){let T=F^S;for(let i=0;i<n;i++){
      R[i]+=st[S*n+i]*H[T];
      for(let j=0;j<n;j++)Q[i][j]+=st[S*n+i]*en[T*n+j];
    }}
    for(let M=1;M<N;M++){
      let b=0,c=0;
      for(let i=0;i<n;i++)if(M>>i&1){b+=R[i];for(let j=0;j<n;j++)if(M>>j&1)c+=Q[i][j]}
      let A=H[F]-c,B=b;while(b&&!(b&1))b>>=1;
      targets.forEach(([a,z],t)=>{if(A===a&&b===z){
        bank[t].count++;bank[t].slopes[B]=(bank[t].slopes[B]||0)+1;
      }});
    }
  }
  console.log(n,boards.length,bank);
  if(n===8)break;
  let keys=new Set;
  for(let rows of boards)for(let mask=0;mask<(1<<n);mask++){
    let r=[...rows,mask];for(let i=0;i<n;i++)if(!(mask>>i&1))r[i]|=1<<n;
    keys.add(canonical(r));
  }
  boards=[...keys].map(k=>rowsOf(k,n+1));
}
```

## 2. HN personal §28 Knots, source to EOF

Actual pinned [knots.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/knots.tex). Its chain rules imply the following independent signed-turn bookkeeping. Each knot is a crown with one of its marked narrow arcs, short angle 0<theta_i<pi/3 with distinct start and end. A positive N tie connects opposite endpoint types, a negative one connects equal types. Travel around any finite chain; the sign of the signed external turn at each knot remains the same across a positive tie and flips across a negative tie. Reason: incoming ray from the center points toward its preceding knot, so the incoming displacement is its negative; traversing the chosen narrow arc in its positive sense gives turn theta_i-pi, and reversing the sense gives pi-theta_i. No degeneracy since theta_i>0. Consequently every finite chain has an EVEN number of negative ties, and if all ties positive, its total absolute signed turning is strictly between (2pi/3)m and pi*m, with winding integer satisfying m/3<|w|<m/2. In particular no all-positive chains of lengths 3,4,6, and no finite all-positive chain whose physical polygon is simple (its turning would be exactly 2pi, yet m>=3). The latter is conditional on the polygon being simple; double crowns can supply repeated physical positions and the graph alone does not exclude crossings. More generally in an oriented simple physical polygon with p positive turns and q negative turns, oriented so winding +1, the necessary inequalities are 2p-3q<6<3p-2q. This is an exact parity/turning constraint from the source's local rules, not an independent run of the computational HN pipeline.

## 3. Three fresh archive lenses

* [Saturated Witt additive slope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/frobenius-witt-saturated-two-triples-sharp-additive-slope.md): distinct triple collisions share an integral frame; local gains cannot simply multiply. The terminal chart likewise prices the intercept cross term explicitly.
* [Rule 30 bounded right-boundary burst density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/rule30_right_boundary_phase_marks_bounded_burst_density.md): a finite phase-mark bank has a real upper rate, not arbitrary dense production, analogous to fixed-core available slope levels.
* [Nonprimitive rank-two Hopf lattice bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hopf_rank_two_full_nonprimitive_polygon_classification_20261210.md): retaining multiples on each line gives the exact exceptional triangular filter; the ray census similarly keeps the full 2-adic scale of B beyond its odd part.

Gauss and Parmenides's recent two-apex 17-register and sink-reserve obstruction distinguish rich state from scalar count. The present exact upper-ray size table preserves a different marked state (terminal partitions), not a transfer to their universal suffix question. No general Chan–Pak, Collatz or HN proof is claimed.
