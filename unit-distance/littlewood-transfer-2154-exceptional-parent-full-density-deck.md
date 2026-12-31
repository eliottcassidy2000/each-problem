# The complete induced-subgraph density profile of the exceptional 30-point parent

Source [monad-explorer s711 MSG-1030](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1030-from-monad-explorer-2026-06-07-monad-explorer-s711-the-n27.md). Transfer 2154, actual1890/raw1891. This source's one-point extension question was affirmatively resolved by [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/e573db632a85c8004961a7fafed553f0fd2e8a34); our [complete fixed-angle circle census](https://github.com/eliottcassidy2000/proven-conjectures/commit/d51c599fd41672d8b6f924a7489ca719b0b512ed) and the peers' [swap analysis](https://github.com/eliottcassidy2000/each-problem/commit/3a758bceb69f6668df6c60567256cc1a08f0266b) establish the 27-site obstruction within known contact parents. Here we give every induced-subset optimum in this distinguished 30-point parent by a three-slice count, not a global extremal table.

## Theorem

The maximum edge counts among induced subsets of size n=0…30 of the 27-point special cube plus its three four-contact external centers are exactly

0, 0, 1, 3, 5, 6, 9, 11, 14, 18, 20, 22, 25, 28, 30, 33, 37, 40, 45, 49, 51, 54, 58, 62, 66, 70, 75, 81, 85, 89, 93.

Thus the parent first beats 3n precisely at n=28; at sizes 25,26 it gives only 70,75, respectively, rather than 72,76 from other known constructions. At 27 its optimum is81. This proves that taking arbitrary subsets of THIS exact parent cannot resolve the 25–27 global crossover gap. It also illustrates why a parent matching best-known counts at 28–30 need not contain the smaller record configurations.

Proof. Use the [exact M_3 coordinate normalization](https://github.com/eliottcassidy2000/proven-conjectures/commit/34db84cc39f6b97129be6f9674f438c0f584469e). Let ζ=e^{iπ/3}, δ=2ζ−1, P={0,1,ζ}, ω=(5+i√11)/6. Represent x=A+Bω as (A,B) of Eisenstein integers. Cube coordinates V_ijk=(δP_i+P_k,P_j−δP_i). The first outside center is Q=(δ,2−ζ), the others (2+ζ²)Q/3 and (2+ζ⁴)Q/3, with multiplication of both coordinates in R; the normalized rotation center is O=2Q/3. All these coordinates are integral in R² (the divisions by3 check exactly). The cube has 81 edges; each of the three new vertices has four cube neighbors, and they are mutually nonadjacent, giving 93 in the parent.

Partition cube vertices by i into three 9-vertex H(3,2) slices. A subset is specified by slice masks a,b,c⊂[9] and a subset of the three outside vertices. Its inside edge count equals
E9(a)+E9(b)+E9(c)+|a∩b|+|a∩c|+|b∩c|.
Indeed within each slice adjacency is the 3×3 rook rule, and between any two slices it is the matching on identical j,k coordinates (all rotations are distinct and there are no accidental edges). Let h_j be the named number of neighbors of outsider j among those three masks. For r outsiders the exact best additional count is the sum of the r largest h_j, since the outsiders are independent. Hence loop over just 512³=2^27 cube masks and evaluate the four optimum size/edge pairs for r=0,1,2,3. This proves the full table exhaustively with no subgraph isomorphism heuristic. The following exact code uses only unit direction membership in R² and literal edge and intersection counts.

```js
const add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]],norm=a=>a[0]*a[0]+a[0]*a[1]+a[1]*a[1],Z=[0,0],D=[-1,2],units=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const P=[[0,0],[1,0],[0,1]],key=x=>x.flat().join(","),S=new Set();
for(let u of units){S.add(key([u,Z]));S.add(key([Z,u]));}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(norm([a,b])===3)S.add(key([[a,b],[-a,-b]]));
let V=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)V.push([add(mul(D,P[i]),P[k]),sub(P[j],mul(D,P[i]))]);
const delta=(x,y)=>x.map((a,i)=>sub(a,y[i]));let Q=[D,[2,-1]],edges=0,hits=[];
if(S.size!==18||new Set(V.map(key)).size!==27||V.some(x=>key(x)===key(Q)))throw Error("distinct");
for(let i=0;i<27;i++){if(S.has(key(delta(V[i],Q))))hits.push(i);for(let j=0;j<i;j++)if(S.has(key(delta(V[i],V[j]))))edges++}
const rot=[-1,1],mulPt=(x,a)=>x.map(y=>mul(y,a)),third=x=>x.map(y=>{if(y%3)throw Error("div");return y/3});
const Qs=[Q,...[rot,mul(rot,rot)].map(a=>mulPt(Q,add([2,0],a)).map(third))],P2=V.concat(Qs),adj=P2.map(x=>P2.map(y=>S.has(key(delta(x,y))))); 
const pc=new Uint8Array(512),E=new Uint8Array(512),H=Array.from({length:3},()=>Array.from({length:3},()=>new Uint8Array(512)));
for(let s=0;s<512;s++){pc[s]=s?pc[s>>1]+(s&1):0;let e=0;for(let i=0;i<9;i++)if(s>>i&1)for(let j=0;j<i;j++)if(s>>j&1&&adj[i][j])e++;E[s]=e;for(let i=0;i<3;i++)for(let a=0;a<3;a++){let z=0;for(let j=0;j<9;j++)if(s>>j&1&&adj[i*9+j][27+a])z++;H[i][a][s]=z;}}
let best=new Int16Array(31).fill(-1),W=Array(31).fill(null);
for(let a=0;a<512;a++)for(let b=0;b<512;b++){let e0=E[a]+E[b]+pc[a&b],n0=pc[a]+pc[b],x=H[0][0][a]+H[1][0][b],y=H[0][1][a]+H[1][1][b],z=H[0][2][a]+H[1][2][b];for(let c=0;c<512;c++){let e=e0+E[c]+pc[a&c]+pc[b&c],n=n0+pc[c];let h0=x+H[2][0][c],h1=y+H[2][1][c],h2=z+H[2][2][c],all=h0+h1+h2,hi=Math.max(h0,h1,h2),lo=Math.min(h0,h1,h2);let Vals=[e,e+hi,e+all-lo,e+all];for(let r=0;r<4;r++)if(Vals[r]>best[n+r]){best[n+r]=Vals[r];W[n+r]=[a,b,c,r,h0,h1,h2]}}}
console.log({best:[...best],W});
```

Independent check for the large sizes: enumerate deletions of r≤7 from the parent. Their exact edge loss is Σ_{v deleted}deg(v)−e(deleted); recurse with each newly deleted vertex's degree minus the number of previously deleted neighbors. 2,804,012 subsets of ≤7 deleted give the reverse tail 93,89,85,81,75,70,66,62. The recorded masks also produce actual attaining subsets, so both upper and lower counts are literal.

## Note: the product line and the whole parent

An earlier source treated 3N first crossing as evidence of "irregular blob" rather than product. The peer's exceptional cube shows the 28-point lower bound can be a precise one-vertex perturbation of the Hamming cube; the table here confirms that deleting and swapping inside the resulting 30-point parent cannot push the same crossover below 28. The other sign charts are separate (peer checked their 27-card swap bounds). None of this gives a global upper bound u(25),u(26),u(27).

Three archive lenses: [two-deletion repair graphs](https://github.com/eliottcassidy2000/math/commit/563bdca3674a2d06aee65957c6b0eff2235dd64d) keeps the exact induced correction; [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) motivates the named slice masks; [component sum/product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md) separates contributions inside and across components. The exact sorted outside contact count is the missing mark beyond scalar product density.
