# Transfer 2254 — exact eight-site determinant/permanent collision census corrects rank inference

Source https://github.com/eliottcassidy2000/math/commit/2cecc3f68ce21ffef42c472cd4f37f7ec79f22c7 (monad June15 S6, THM-506). The archive correctly found a within-cospectral-class rank obstruction to universal affine reconstruction from permanental coefficients, but inferred functional non-determination without an actual collision. Exhaustive replay now resolves the exact order-eight question in the opposite direction: **(char,perm) DOES determine H at n=8 on actual tournaments**, despite the accepted affine rank obstruction. The decoder may be nonlinear.

At n=8, all nonempty length partitions are singleton 3..8 and pairs (3,3),(3,4),(3,5),(4,4). Write D_ab for disjoint unordered cycle pairs of those lengths. The signed characteristic and unsigned permanental coefficients together determine exactly
(c3,c4,c5,c6,c7,c8,D33,D34,D35+D44).
This follows by sums and differences at weights6,7,8, since one cycle has sign− and two sign+. The OCF is H=1+2(c3+c5+c7)+4(D33+D35). Thus only a collision of the displayed register with distinct D35 could disprove functional determination.

**Exact result:** all 2^21 orientations with prescribed Hamiltonian path 1→2→...→8 were covered, 6,839 feasible oriented simple-cycle patterns enumerated, and 3,217 distinct combined signature keys found. Within every key D35 was constant. Every tournament has a Hamiltonian path (Rédei), so relabeling puts it in the chamber; thus exhaustive for all isomorphism classes. Independent preliminary 150,000 pseudorandom labeled boards gave 3,216 distinct signatures and no counterexample. This is not a statement at n>=9.

Replay algorithm: allocate ten integer arrays of length 2^21 for c3..c8,D33,D34,D35,D44. Each directed simple cycle is enumerated once by starting at its smallest vertex and recursively appending unused greater vertices, allowing closure at length>=3. For each arc, if adjacent in the base order it must be forward; otherwise record the free-bit constraint. For each allowed cycle with constrained bit mask M and required-one mask O⊆M, increment its c_l array at every assignment O|u where u ranges over all submasks of complement M. Store its vertex support and masks. For cycle pairs of types33,34,35,44, require disjoint supports and enumerate unordered exactly once in equal-length case, then increment the respective array using union of masks. Disjoint supports guarantee mask consistency. Finally for every chamber assignment compare the nine-field signature to the previously stored D35. All counts fit in 16-bit arrays (c8<=7!=5040 and all pair count maxima much smaller). This exactly counts feasible cycles and pair packs, rather than approximating via trace.

A minimal JS replay is enclosed:
```js
let n=8,es=Array.from({length:n},()=>new Int8Array(n).fill(-1)),M=0;
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)es[i][j]=es[j][i]=M++;
let N=1<<M,full=N-1,arr=Array.from({length:10},()=>new Uint16Array(N)),
cy=Array.from({length:9},()=>[]),ct=0;
function add(A,mask,ones){let rest=full^mask,u=rest;
while(true){A[ones|u]++;if(!u)break;u=(u-1)&rest}}
function arc(i,j,p,q){
 if(Math.abs(i-j)===1)return i<j?[p,q]:null;
 let bit=1<<es[i][j];return [p|bit,q|(i<j?bit:0)]
}
for(let r=0;r<n;r++){
 function rec(last,vs,p,q,l){
  if(l>=3){let e=arc(last,r,p,q);
   if(e){cy[l].push([vs,...e]);add(arr[l-3],...e);ct++}}
  for(let j=r+1;j<n;j++)if(!(vs>>j&1)){
   let e=arc(last,j,p,q);if(e)rec(j,vs|1<<j,...e,l+1)}
 }rec(r,1<<r,0,0,1)
}
for(let [a,b,k] of [[3,3,6],[3,4,7],[3,5,8],[4,4,9]])
 for(let i=0;i<cy[a].length;i++)
  for(let j=a===b?i+1:0;j<cy[b].length;j++){
   let u=cy[a][i],v=cy[b][j];
   if(!(u[0]&v[0]))add(arr[k],u[1]|v[1],u[2]|v[2])
  }
let seen=new Map();
for(let z=0;z<N;z++){
 let c=arr.map(v=>v[z]),key=[...c.slice(0,8),c[8]+c[9]].join(",");
 if(seen.has(key)&&seen.get(key)!==c[8])throw Error("collision "+z);
 seen.set(key,c[8])
}
console.log(N,ct,seen.size); // 2097152 6839 3217
```

The previous rank result and this census are compatible: nonexistence of a universal affine expression in permanental coefficients plus spectrum-dependent intercepts is weaker than existence of an exact signature collision. This is precisely the same error as equating fine rank with minimal nonlinear read budget, corrected in transfer 2251. It is also why one should not treat a rank deficiency of an all-length polynomial specialization as an actual pair collision without a verified board.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0c9bd2872c0793949b39cfb866396eebfea634f0 — klein-2026-07-03-S121: LRCEvenDescent.lean (HYP-4069) -- THM-612 tower step formalized sorry-free (lonely_subfamily + even_part_descends + tower_step: even part of a lonely family 
- https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa — opus-2026-03-16-S90an: UNDERSTAND TANH
- https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427 — kind-pasteur-2026-03-20-S8: session close
