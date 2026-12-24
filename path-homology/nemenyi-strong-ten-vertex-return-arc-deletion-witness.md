# Strong ten-vertex counterexample to the good-vertex H3 deletion step

Take two regular cyclic 5-tournaments A=0..4 and B=5..9, each with arcs i->i+1,i+2 mod 5 within its own block. Point all cross arcs A->B EXCEPT reverse 0->5 to 5->0. The tournament is strongly connected (each block is strong and cross arcs go both ways). Independent rotations of the two blocks show all possible single return arcs are equivalent.

**Theorem.** Every vertex deletion has a nonzero map H3(T-v;Z)->H3(T;Z) in regular directed path homology. In fact mod 2 H3(T) has dimension one and every deletion map surjects.

The table gives integral cycles. For each v, x and y name directed triangles in the two blocks; form the nine-term integral 3-chain joining their two oriented 1-cycles, z=Σ_(i,j mod3) (x_i,x_(i+1),y_j,y_(j+1)). Each pair avoids v and either 0 or 5, so every cross arc required by these chains exists. Its ordinary alternating boundary cancels by the zero boundaries of both triangle 1-cycles: ∂(c*d)=∂c*d+(-1)^(dim c+1)c*∂d. Hence it is in Z3 over Z, not just a mod2 cycle. The replay checks each mod2 reduction is outside B3(T;F2). If its integral class were zero its reduction would be a boundary, contradiction. This proves nonzero integral deletion maps without needing a full torsion computation.

| deleted v | x | y |
|---|---|---|
| 0 | 1,2,4 | 5,6,8 |
| 1 | 0,2,3 | 6,7,9 |
| 2 | 0,1,3 | 6,7,9 |
| 3 | 0,2,4 | 6,7,9 |
| 4 | 0,1,3 | 6,7,9 |
| 5 | 0,1,3 | 6,7,9 |
| 6 | 1,2,4 | 5,7,8 |
| 7 | 0,1,3 | 6,8,9 |
| 8 | 0,1,3 | 6,7,9 |
| 9 | 1,2,4 | 5,6,8 |

## Exact replay (standalone JavaScript)
Regular path convention: consecutive equal vertices are zero; nonconsecutive repeats allowed. For allowed length-4 paths compute full regular ∂; eliminate forbidden 3-faces while retaining allowed coordinates. The resulting allowed columns generate B3=∂Ω4. Reduce each explicit cycle by the entire echelon basis, not just the leading pivot. There are 448 allowed 3-paths and 1324 allowed 4-paths; rank B3=148 and dim Z3=149 (the last follows from independent rank of full ∂3). All ten cycles have the identical nonzero normal form 4480000000000000000000000000000112000000000000000000001120000 in hexadecimal coordinate encoding.

```js
const n=10;
let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&(Math.floor(i/5)===Math.floor(j/5)?[1,2].includes((j-i+5)%5):i<j)));
A[0][5]=false; A[5][0]=true;
function paths(k){let out=[];function rec(p){if(p.length===k+1){out.push(p);return}for(let v=0;v<n;v++)if(!p.length||A[p.at(-1)][v])rec([...p,v])}rec([]);return out}
function bd(p){let out=[];for(let j=0;j<p.length;j++){let q=p.filter((_,i)=>i!==j);if(q.some((v,i)=>i&&v===q[i-1]))continue;out.push(q.join(","))}return out}
function reducer(){let b=new Map();return {b,reduce(x){for(let [k,v] of [...b].sort((a,b)=>b[0]-a[0]))if(x>>BigInt(k)&1n)x^=v;return x},add(x){x=this.reduce(x);if(!x)return false;b.set(x.toString(2).length-1,x);return true}}}
let p3=paths(3),p4=paths(4),idx=new Map(p3.map((p,i)=>[p.join(","),i])),fidx=new Map(),b3=reducer(),piv=new Map();
for(let p of p4){let a=0n,b=0n;for(let s of bd(p)){if(idx.has(s))a^=1n<<BigInt(idx.get(s));else{if(!fidx.has(s))fidx.set(s,fidx.size);b^=1n<<BigInt(fidx.get(s))}}while(b){let k=b.toString(2).length-1;if(!piv.has(k)){piv.set(k,[b,a]);break}let [q,r]=piv.get(k);b^=q;a^=r}if(!b)b3.add(a)}
let row=new Map(),r3=reducer();for(let p of p3){let x=0n;for(let s of bd(p)){if(!row.has(s))row.set(s,row.size);x^=1n<<BigInt(row.get(s))}r3.add(x)}
console.log(p3.length,p4.length,b3.b.size,p3.length-r3.b.size);
for(let [v,x,y] of [[0,[1,2,4],[5,6,8]],[1,[0,2,3],[6,7,9]],[2,[0,1,3],[6,7,9]],[3,[0,2,4],[6,7,9]],[4,[0,1,3],[6,7,9]],[5,[0,1,3],[6,7,9]],[6,[1,2,4],[5,7,8]],[7,[0,1,3],[6,8,9]],[8,[0,1,3],[6,7,9]],[9,[1,2,4],[5,6,8]]]){
 if(x.includes(v)||y.includes(v)||x.includes(0)&&y.includes(5))throw Error("invalid support");
 let z=0n;for(let i=0;i<3;i++)for(let j=0;j<3;j++){let a=idx.get([x[i],x[(i+1)%3],y[j],y[(j+1)%3]].join(","));if(a===undefined)throw Error("missing path");z^=1n<<BigInt(a)}
 if(!b3.reduce(z))throw Error("boundary");
 console.log(v,b3.reduce(z).toString(16));
}
```

Historical roots: the S45 seesaw forbidden face fibers, S46 beta3 good-vertex rule, S47 hereditary inclusion. The result is a strong counterexample to the proposed good-vertex vanishing condition, not a full path-homology classification. The mod2 certificate does not assert H3(T;Z) is torsion-free.
