# Single return arc: integral unit-pivot certificate

Follow-up to [the ordinal join obstruction](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6) and [Euler's independent rational/finite-field computation](https://github.com/eliottcassidy2000/each-problem/commit/a2edb750e2634e435ab2f61788c0b6aca04cb569). We establish the additional integral assertion, not just rational rank.

Let A={0,...,4}, B={5,...,9}, each cyclic order-5 tournament with permitted increments 1,2 mod5. All cross arcs run A→B except 5→0. Both shores are strong, and the reversed arc closes the return, so the whole board is strong. The rotation groups of the two original shores act transitively on choices of reversed cross arc.

**Result:** H_3(T;Z)=Z, H_3(T−v;Z)=Z for all ten v, and each inclusion induces an integral isomorphism. This also holds over every field; it refutes the strongly connected good-vertex premise, not the separate conjecture beta_3≤1.

## Integral certificate
Use modules A_k of allowed regular directed paths (nonconsecutive repeated vertices allowed). In the alternating deletion boundary discard terms with consecutive equal vertices. Order rows with allowed faces first and forbidden regular faces last. Then the cycle group Z_3 is the kernel of the full map d:A_3→regular 2-path module. The boundary group B_3 is the intersection of im(d:A_4→regular 3-path module) with A_3: a preimage is precisely an element whose forbidden boundary vanishes.

Perform highest-row column elimination using integer subtraction, retaining the original allowed path combinations for the kernel calculation. All new nonzero pivot coefficients are ±1. Therefore every column operation is integral and no division or rational saturation is needed. The zero-remainder columns with their tracked preimages form a basis for Z_3. For d4 the forbidden pivot columns are eliminated first; the allowed pivot columns form a basis of B_3, since the forbidden-pivot submatrix is triangular with unit diagonal. In particular B_3 is primitive in A_3 and hence in Z_3. The same holds for each deletion.

To verify the actual maps, embed each deletion's kernel basis in the full A_3 using the literal vertex names. Continue the full B_3 elimination with these embedded chains. In every case exactly one new pivot, itself ±1, appears. This enlarged lattice is primitive and of rank equal to rank Z_3, so it is Z_3 itself. Therefore the image on quotient is onto over Z; source and target are both free rank one. The exact same unit-pivot certificate base-changes to any field.

Full ranks: allowed A3=448, full d3 rank299, Z3 rank149, full d4 rank1112, forbidden d4 rank964, B3 rank148. Deletion rows (v, rank Z3, rank B3, added pivot count):
```json
[[0,71,70,1],[1,78,77,1],[2,78,77,1],[3,77,76,1],[4,83,82,1],[5,71,70,1],[6,83,82,1],[7,77,76,1],[8,78,77,1],[9,78,77,1]]
```
16,891 integer elimination steps, all pivots units. Earlier independent binary and rational replays agree.

## Standalone replay (Node.js)
```js
const A=Array.from({length:10},()=>Array(10).fill(false));
for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){
  const f=i<5&&j>=5?true:(j-i)%5<=2;
  A[i][j]=f; A[j][i]=!f;
}
A[0][5]=false; A[5][0]=true;
let steps=0;
function axpy(v,w,c){
  for(const [i,x] of w){const y=(v.get(i)||0n)-c*x;
    if(y)v.set(i,y);else v.delete(i);}
}
function reduce(v,u,bank){
  while(v.size){
    let p=-1;for(const i of v.keys())if(i>p)p=i;
    const x=v.get(p);
    if(!bank.has(p)){
      if(x!==1n&&x!==-1n)throw Error("nonunit");
      bank.set(p,[v,u]);return null;
    }
    const [w,t]=bank.get(p),c=x/w.get(p);
    axpy(v,w,c);if(u)axpy(u,t,c);steps++;
  }
  return u||new Map();
}
function calc(del=-1){
  const paths=[Array.from({length:10},(_,i)=>[i]).filter(x=>x[0]!==del)];
  for(let k=1;k<=4;k++)paths.push(paths[k-1].flatMap(w=>
    Array.from({length:10},(_,j)=>j).filter(j=>j!==del&&A[w.at(-1)][j]).map(j=>[...w,j])));
  const maps=paths.map(p=>new Map(p.map((w,i)=>[w.join(","),i])));
  const forbid=Array.from({length:5},()=>new Map());
  function boundary(w,k){
    const a=new Map();
    for(let j=0;j<w.length;j++){
      const t=w.filter((_,i)=>i!==j);
      if(t.some((x,i)=>i&&x===t[i-1]))continue;
      const key=t.join(",");let idx=maps[k-1].get(key);
      if(idx===undefined){
        if(!forbid[k].has(key))forbid[k].set(key,forbid[k].size+paths[k-1].length);
        idx=forbid[k].get(key);
      }
      const v=(a.get(idx)||0n)+(j%2?-1n:1n);
      if(v)a.set(idx,v);else a.delete(idx);
    }return a;
  }
  const P=new Map(),Z=[];
  for(const [i,w] of paths[3].entries()){
    const z=reduce(boundary(w,3),new Map([[i,1n]]),P);
    if(z)Z.push(z);
  }
  const M=new Map();
  for(const w of paths[4])reduce(boundary(w,4),null,M);
  const B=new Map([...M].filter(([p])=>p<paths[3].length));
  return {Z,B,map:maps[3],paths3:paths[3],rank3:P.size,rank4:M.size,rankF4:M.size-B.size};
}
const g=calc();
if(g.Z.length-g.B.size!==1)throw Error("full H3");
console.log("full",g.rank3,g.rank4,g.rankF4,g.Z.length,g.B.size);
for(let i=0;i<10;i++){
  const d=calc(i),b=new Map(g.B);
  // Copy boundary vectors: reduction can mutate the appended chains, not existing pivots.
  for(const v of d.Z){
    const z=new Map([...v].map(([j,x])=>[g.map.get(d.paths3[j].join(",")),x]));
    reduce(z,null,b);
  }
  if(d.Z.length-d.B.size!==1||b.size-g.B.size!==1)throw Error("deletion");
  console.log(i,d.Z.length,d.B.size,b.size-g.B.size);
}
console.log("steps",steps);
```

Archive bridges: S45 forbidden-shortcut fibers, S47 natural inclusion, S306 unimodular matching probes (a different integral elimination where unit pivots preserve every prime power), and S307 subgroup orbit ladders (do not infer integral information from one field). No claim of an unrestricted upper bound for H3.
