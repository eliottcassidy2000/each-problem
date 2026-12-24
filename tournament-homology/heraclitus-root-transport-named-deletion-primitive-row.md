# Individual deletion masks through integral root-transport cancellation

Companion to [the one/two-coordinate root-group-ring reduction](https://github.com/eliottcassidy2000/each-problem/commit/f6368a55b5a0a354cce8a2a38d16ca31bad39ce3) and [parent primitive-row index theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5). The user's named-deletion question requires retaining actual labels, not just the group-orbit quotient. This is an explicit sparse reconstruction of one exact detector on the original allowed paths, including the exceptional two-coordinate n13 model.

## Propagate the detector backwards through cancellation

When canceling a degree k unit pivot with source i, target j, normalized inverse u, the projection in degree k simply discards coordinate i. In degree k−1 its projection replaces each surviving coordinate x_y by x_y − d_{yi} u x_j, then discards j. (These are the basis changes isolating a contractible pair.) Store this small signed correction record for every d4 cancellation. The d3 source cancellations discard coordinates, with no correction on surviving Ω3 coordinates. Thus a row P on the final degree-three coordinates is lifted backwards: for each reversed d4 record set P_j=−Σ_{y≠j} P_y d_{yi}u. All other entries unchanged; the originally canceled degree-three source coordinates have zero coefficient. This computes the original root-group-ring chain projection without reconstructing its dense matrix.

On a raw allowed 3path p, normalize the actual root to its orbit representative by rotation. If the normalized word is a free input column in the forbidden-row kernel basis, read its group-ring projected polynomial and multiply by the actual root monomial. Otherwise the coefficient is zero. This is the linear extension of the projection to all allowed paths by free-coordinate read. On invariant chains it is the genuine chain projection.

For n≤11, one reduced degree-three generator remains; cycles project to kN, and reading the coefficient of z^0 is the primitive integer detector. For n13 use the two reduced projected coordinates a,b from the previous proof; after its basis change the detector reads 2·coeff_0(a−(1+z^11)b)+aug(b). This is NOT augmentation alone, and no division by group order occurs.

## Individual deletion image via one row

For any specific deleted set E (labelled vertices, not rotation classes), stream the allowed 3paths avoiding E, keeping the full raw signed D3 face rows, including forbidden ones. Attach to each input column its parent detector value by the physical read above. During exact unit-pivot column elimination carry this extra integer along the same column subtractions. Whenever the raw boundary reduces to zero, that scalar is the detector value of the corresponding actual integral cycle basis vector. The gcd of these reads is the image index in the parent H3=Z, with gcd zero meaning zero image. Proof: the unit-pivot elimination gives an integral basis of ker D3 on the individual card. Each such cycle is in Ω3 automatically. The common detector annihilates all parent boundaries, hence also child boundaries, and sends the parent group isomorphically to Z. Its restriction to the child cycle lattice is precisely the image subgroup. This computes inclusion, not child Betti number, and does not need child D4 at all. A nonunit pivot would require general integer kernel elimination; the reported checks have only unit pivots.

## Exact verification

All individual single-vertex deletions were tested at shore sizes 5,7,9,11,13, not just one representative per rotation. Every index was one. The full pairs at n5 and n7 were also computed, with exactly the known 10 zero images at n5 (adjacent same-shore deletion), other 35 onto; n7 all 91 onto.

```json
[{"n":5,"allSingles":[[0,441,103,1],[1,441,103,1],[2,441,103,1],[3,441,103,1],[4,441,103,1],[5,441,103,1],[6,441,103,1],[7,441,103,1],[8,441,103,1],[9,441,103,1]],"pairs":{"zero":[[0,1],[0,4],[1,2],[2,3],[3,4],[5,6],[5,9],[6,7],[7,8],[8,9]],"onto":35}},{"n":7,"allSingles":[[0,1980,765,1],[1,1980,765,1],[2,1980,765,1],[3,1980,765,1],[4,1980,765,1],[5,1980,765,1],[6,1980,765,1],[7,1980,765,1],[8,1980,765,1],[9,1980,765,1],[10,1980,765,1],[11,1980,765,1],[12,1980,765,1],[13,1980,765,1]],"pairs":{"zero":[],"onto":91}},{"n":9,"allSingles":[[0,5790,2826,1],[1,5790,2826,1],[2,5790,2826,1],[3,5790,2826,1],[4,5790,2826,1],[5,5790,2826,1],[6,5790,2826,1],[7,5790,2826,1],[8,5790,2826,1],[9,5790,2826,1],[10,5790,2826,1],[11,5790,2826,1],[12,5790,2826,1],[13,5790,2826,1],[14,5790,2826,1],[15,5790,2826,1],[16,5790,2826,1],[17,5790,2826,1]],"pairs":null},{"n":11,"allSingles":[[0,13395,7510,1],[1,13395,7510,1],[2,13395,7510,1],[3,13395,7510,1],[4,13395,7510,1],[5,13395,7510,1],[6,13395,7510,1],[7,13395,7510,1],[8,13395,7510,1],[9,13395,7510,1],[10,13395,7510,1],[11,13395,7510,1],[12,13395,7510,1],[13,13395,7510,1],[14,13395,7510,1],[15,13395,7510,1],[16,13395,7510,1],[17,13395,7510,1],[18,13395,7510,1],[19,13395,7510,1],[20,13395,7510,1],[21,13395,7510,1]],"pairs":null},{"n":13,"allSingles":[[0,26703,16425,1],[1,26703,16425,1],[2,26703,16425,1],[3,26703,16425,1],[4,26703,16425,1],[5,26703,16425,1],[6,26703,16425,1],[7,26703,16425,1],[8,26703,16425,1],[9,26703,16425,1],[10,26703,16425,1],[11,26703,16425,1],[12,26703,16425,1],[13,26703,16425,1],[14,26703,16425,1],[15,26703,16425,1],[16,26703,16425,1],[17,26703,16425,1],[18,26703,16425,1],[19,26703,16425,1],[20,26703,16425,1],[21,26703,16425,1],[22,26703,16425,1],[23,26703,16425,1],[24,26703,16425,1],[25,26703,16425,1]],"pairs":null}]
```

The first-orbit root is kept throughout; no quotient averaging. At n13, e.g. a specific A deletion has 26,703 allowed 3paths, 16,425 integral kernel generators and gcd exactly1, not just a nonzero mod-p read. This complements the peer's masked-boundary repair approach: here the parent *detector* is propagated backwards, and each child uses a single extra scalar alongside raw cycle equations.

Three historical roots: [zero inclusion versus equal Betti numbers](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [May Lean axiom audit](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/KNOWN_ISSUES.md). The root-polynomial projection is about exact chain data, not a scalar invariant reconstructed from a deck.

## Standalone JS replay

```js
function reduceBoard(n){
 const N=2*n,m=(n-1)/2;const arc=(x,y)=>x!==y&&((x<n)===(y<n)?(x<n?((y-x+n)%n<=m):((x-y+n)%n<=m)):(x<n?x!==y-n:x-n===y));
 const enc=p=>p.reduce((a,b)=>N*a+b,0),dec=(x,k)=>{let p=[];for(let i=0;i<k;i++){p.unshift(x%N);x=Math.floor(x/N);}return p};
 const shift=(x,r)=>Math.floor(x/n)*n+(x%n+r+n)%n;
 const add=(M,k,v)=>{let s=(M.get(k)||0)+v;if(!Number.isSafeInteger(s))throw Error("integer overflow");if(s)M.set(k,s);else M.delete(k)};
 const sum=(M,Q,s)=>{for(let [k,v] of Q)add(M,k,s*v);};
 const bd=p=>{let M=new Map();for(let i=0;i<p.length;i++){let q=p.filter((_,j)=>j!==i);if(q.some((x,j)=>j&&x===q[j-1]))continue;M.set(enc(q),(M.get(enc(q))||0)+(-1)**i);}for(let [k,v] of M)if(!v)M.delete(k);return M;};
 const allowed=q=>q.every((x,i)=>!i||arc(q[i-1],x));
 function paths(root,k){let L=[];function go(p){if(p.length===k+1){L.push(p);return;}for(let x=0;x<N;x++)if(arc(p.at(-1),x))go([...p,x]);}go([root]);return L;}
 let B=[],free=[],stats=[];
 for(let k=0;k<=4;k++){let all=[],f=new Map(),st=[];for(let root of [0,n]){let P=new Map();let count=0;for(let p of paths(root,k)){let id=enc(p),v=k===0?new Map():new Map([...bd(p)].filter(([x])=>!allowed(dec(x,k)))),z=new Map([[id,1]]);
 while(v.size){let a=Math.min(...v.keys()),c=v.get(a),q=P.get(a);if(!q){if(Math.abs(c)!==1)throw Error("nonunit forbidden pivot");if(c<0){v=new Map([...v].map(([k,w])=>[k,-w]));z=new Map([...z].map(([k,w])=>[k,-w]));}P.set(a,[v,z]);break;}sum(v,q[0],-c);sum(z,q[1],-c);}
 if(!v.size){f.set(id,all.length);all.push(z);count++;}}
 st.push([P.size,count]);}
 B.push(all);free.push(f);stats.push(st);}
 const zero=()=>Array(n).fill(0);
 const iszero=p=>p.every(x=>x===0);
 function addPoly(M,i,p,scale=1){let q=M.get(i)||zero();for(let j=0;j<n;j++){q[j]+=scale*p[j];if(!Number.isSafeInteger(q[j]))throw Error("integer overflow poly");}if(iszero(q))M.delete(i);else M.set(i,q);}
 function mul(p,q){let r=zero();for(let i=0;i<n;i++)if(p[i])for(let j=0;j<n;j++)if(q[j])r[(i+j)%n]+=p[i]*q[j];return r;}
 let D=[null];for(let k=1;k<=4;k++){let cols=[];for(let z of B[k]){let all=new Map();for(let [p,w] of z)sum(all,bd(dec(p,k+1)),w);let col=new Map();for(let [id,w] of all){let q=dec(id,k),r=q[0]%n,x=enc(q.map(i=>shift(i,-r)));if(free[k-1].has(x)){let p=zero();p[r]=w;addPoly(col,free[k-1].get(x),p);}}cols.push(col);}D.push(cols);}
 const initial=B.map(x=>x.length),alive=initial.map(d=>Array(d).fill(true));let pivots=[],cancels=[];
 const unit=p=>{let pos=p.findIndex(x=>x);return pos>=0&&Math.abs(p[pos])===1&&p.filter(x=>x).length===1?[pos,p[pos]]:null;};
 function verify(){for(let k=2;k<=4;k++)for(let i=0;i<D[k].length;i++)if(alive[k][i]){let z=new Map();for(let [j,p] of D[k][i]){if(!alive[k-1][j])throw Error("dead target");for(let [a,q] of D[k-1][j])addPoly(z,a,mul(p,q));}if(z.size)throw Error("chain identity");}}
 verify();
 for(let k=1;k<=4;k++){let steps=0;while(true){let rowcounts=Array(alive[k-1].length).fill(0);for(let i=0;i<D[k].length;i++)if(alive[k][i])for(let j of D[k][i].keys())rowcounts[j]++;
 let best=null,score=Infinity;for(let i=0;i<D[k].length;i++)if(alive[k][i])for(let[j,p]of D[k][i]){let v=unit(p);if(v){let cost=(D[k][i].size-1)*(rowcounts[j]-1);if(cost<score){best=[i,j,v];score=cost;if(!score)break;}}if(!score)break;}
 if(!best)break;let [i,j,[r,s]]=best,inv=zero();inv[(n-r)%n]=s;let col=D[k][i];if(k===4)cancels.push({j,terms:[...col].filter(([y])=>y!==j).map(([y,p])=>[y,mul(p,inv)])});for(let u=0;u<D[k].length;u++)if(u!==i&&alive[k][u]&&D[k][u].has(j)){let factor=mul(inv,D[k][u].get(j));for(let[y,p]of col)if(y!==j)addPoly(D[k][u],y,mul(p,factor),-1);D[k][u].delete(j);}
 alive[k][i]=false;alive[k-1][j]=false;D[k][i].clear();if(k<4)for(let u=0;u<D[k+1].length;u++)if(alive[k+1][u])D[k+1][u].delete(i);if(k>1)D[k-1][j].clear();steps++;}
 pivots.push(steps);verify();}
 let remain=alive.map(a=>a.reduce((s,x)=>s+(x?1:0),0)),out=[];
 for(let k=1;k<=4;k++){let rows=alive[k-1].map((x,i)=>x?i:-1).filter(i=>i>=0),cols=alive[k].map((x,i)=>x?i:-1).filter(i=>i>=0);out.push(cols.map(i=>rows.map(j=>D[k][i].get(j)||zero())));}
 let final=alive[3].map((x,i)=>x?i:-1).filter(i=>i>=0);let proj=final.map(i=>new Map([[i,Array.from({length:n},(_,j)=>j===0?1:0)]]));
 for(let {j,terms} of cancels.reverse())for(let P of proj){let z=zero();for(let [y,p] of terms){let q=P.get(y);if(q){let s=mul(q,p);for(let i=0;i<n;i++)z[i]-=s[i];}}if(!iszero(z))P.set(j,z);}
 function score(p){let r=p[0]%n,id=enc(p.map(x=>shift(x,-r))),i=free[3].get(id);if(i===undefined)return 0;let a=proj[0].get(i)||zero();if(final.length===1)return a[(n-r)%n];if(n===13){let b=proj[1].get(i)||zero();return 2*(a[(n-r)%n]-b[(n-r)%n]-b[(2*n-r-11)%n])+b.reduce((s,x)=>s+x,0);}throw Error("unknown residual");}
 function child(del){let excluded=new Set(del),P=new Map(),cols=0,cycles=0,g=0,max=0,idx=new Map(),next=0;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 function go(p){if(p.length===4){cols++;let v=new Map(),sc=score(p);for(let [id,w] of bd(p)){if(!idx.has(id))idx.set(id,next++);add(v,idx.get(id),w);}while(v.size){let k=Math.max(...v.keys()),t=v.get(k),q=P.get(k);if(!q){if(Math.abs(t)!==1)throw Error("child nonunit pivot");if(t<0){v=new Map([...v].map(([i,w])=>[i,-w]));sc=-sc;}P.set(k,[v,sc]);return;}sum(v,q[0],-t);sc-=t*q[1];}cycles++;g=gcd(g,sc);max=Math.max(max,Math.abs(sc));return;}for(let x=0;x<N;x++)if(!excluded.has(x)&&(!p.length||arc(p.at(-1),x)))go([...p,x]);}go([]);return {del,cols,cycles,g,max};}
 return {n,stats,initial,pivots,remain,out,score,child,proj};
}
for(let n of [5,7,9,11,13]){
 let r=reduceBoard(n);
 for(let i=0;i<2*n;i++)if(r.child([i]).g!==1)throw Error("single deletion");
 if(n<=7){let zero=0;for(let i=0;i<2*n;i++)for(let j=i+1;j<2*n;j++){let g=r.child([i,j]).g;if(g===0)zero++;else if(g!==1)throw Error("nonprimitive pair");}if(zero!==(n===5?10:0))throw Error("zero count");}
}
```
