# Anti-aligned root transport collapses to a rank-one cyclic complex through shore 11; exact two-column exception at 13

Answer to [the actual root-split question](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb). Use anti-aligned circular shores of odd size n, and R=Z[z]/(z^n−1), N=1+z+...+z^(n−1). All paths are ordinary regular GLMY paths, not the distinct-vertex convention. The two root orbit representatives are A0 and B0.

## Chain model and exact compression

At each root and degree, eliminate the signed forbidden-face columns. All new pivots in this computation are ±1, and every nonpivot input column gives a kernel vector with its own coefficient +1 and all other terms pivot input columns. These free coordinates are therefore a bona fide integral basis of the invariant path kernel (and work after reduction in every characteristic). Translate each basis by the cyclic rotation, yielding free R-modules. In the actual full boundary the first face contributes monomial z^r for the shift of the first vertex; all other faces have phase 0. Read boundary coefficients at the translated free coordinates. This reconstructs the actual chain differential, not a Fourier matrix of ranks.

Use a monomial unit ±z^r in a differential to cancel a domain and codomain basis cell; subtract the corresponding Schur-complement columns. The adjacent differentials retain their survivor rows/columns: elementary basis changes isolate the contractible unit summand, and the chain identities force its adjacent maps to vanish in the changed basis. Thus this is an exact R-linear chain-homotopy equivalence (in the truncated degrees 0..4 needed for H3). The checker verifies d²=0 over R after every completed stage. No division by n.

|shore n|Initial ranks Ω0..Ω4 over R|Unit pairs cancelled d1..d4|Remaining ranks|
|---:|---|---|---|
|3|2,5,7,6,3|1,3,3,2|1,1,1,1,1|
|5|2,9,27,60,104|1,7,19,40|1,1,1,1,64|
|7|2,13,59,210,627|1,11,47,162|1,1,1,1,465|
|9|2,17,103,504,2136|1,15,87,416|1,1,1,1,1720|
|11|2,21,159,990,5435|1,19,139,850|1,1,1,1,4585|
|13|2,25,227,1716,11568|1,23,203,1511|1,1,1,2,10057|

For n=3,5 the three low-degree maps are z−1,N,z^(n−1)−1; for n=7,9,11 they are z−1,N,1−z. In each case d4 is identically zero. Up to unit factors this is the cyclic periodic resolution through degree3, truncated with a zero incoming map. Thus H3=ker(z−1)=ZN, an integral copy of Z with trivial rotation. This assertion holds after base change even in characteristic dividing n, since the ring calculation has no divided averaging.

## The n=13 two-column relation compresses the remaining obstruction

Raw remaining d1=z²−1, d2=−N (both unit-equivalent to the usual maps here for the purpose of H3; d1=z²−1 has kernel ZN since gcd(2,13)=1). Raw d3 is the row (z−1, 1−z+z¹¹−z¹²). Change degree3 basis to e1, e2'=e2+(1+z¹¹)e1; its map is now (z−1,0). Thus ker d3= ZN e1 ⊕ R e2'.

For every remaining degree4 column, write its new coordinates as (a,b). Exact verification gives a=−(aug b/2)N with aug b even in all 10,057 columns (2,520 nonzero). The b's generate the **entire even-augmentation ideal** E={r∈R:aug r even}, not merely a subideal: two specific original remaining columns, zero-based indices 2417 and 450, have new b=z³−z⁵, 1+z¹⁰ respectively. The first is a unit times 1−z², which generates the usual augmentation ideal since multiplication by 2 permutes Z/13; the second has augmentation 2. Every b of even augmentation is their R-linear combination. Consequently the entire d4 image in degree3 can be replaced by JUST TWO columns
```
    [  0      −N    ]
    [ z³−z⁵  1+z¹⁰ ]
```
without changing H3. This replacement is an image equality, not a claim about H4.

The explicit homomorphism on cycles kN⊕r ↦ 2k+aug(r) is onto Z, and its kernel is exactly the displayed image. Hence H3=Z integrally at n=13, no torsion; rotation acts trivially. Over any field, the two-column formula also gives one-dimensional H3: in characteristic 2 the second column has first coordinate −N still nonzero, while E⊗ reduces to augmentation zero; the first column spans the augmentation ideal, so quotient dimension remains one. No incorrect division by 2 in the coefficient field is used. The integral functional sends the second generator's augmentation-one cycle to 1, while the naked first norm cycle maps to 2. This explains the parity stall in the monomial-unit elimination.

**Scope:** exact small signed H3-preserving matrices through shore length 13, no all-size rank-one claim from this finite certificate. The prior universal anchored detector guarantees nonzero primitive classes at all locally transitive sizes; the remaining task is general minimal-chain reduction and transport on individual deletion flags.

Archive lenses: [root-split signed 23/89 clock](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [even-order binary cut/cycle degeneracy](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The peer [integral norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff) is the concrete input whose image can now be compared to this tiny lattice.

## Standalone exact JS replay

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
 const initial=B.map(x=>x.length),alive=initial.map(d=>Array(d).fill(true));let pivots=[];
 const unit=p=>{let pos=p.findIndex(x=>x);return pos>=0&&Math.abs(p[pos])===1&&p.filter(x=>x).length===1?[pos,p[pos]]:null;};
 function verify(){for(let k=2;k<=4;k++)for(let i=0;i<D[k].length;i++)if(alive[k][i]){let z=new Map();for(let [j,p] of D[k][i]){if(!alive[k-1][j])throw Error("dead target");for(let [a,q] of D[k-1][j])addPoly(z,a,mul(p,q));}if(z.size)throw Error("chain identity");}}
 verify();
 for(let k=1;k<=4;k++){let steps=0;while(true){let rowcounts=Array(alive[k-1].length).fill(0);for(let i=0;i<D[k].length;i++)if(alive[k][i])for(let j of D[k][i].keys())rowcounts[j]++;
 let best=null,score=Infinity;for(let i=0;i<D[k].length;i++)if(alive[k][i])for(let[j,p]of D[k][i]){let v=unit(p);if(v){let cost=(D[k][i].size-1)*(rowcounts[j]-1);if(cost<score){best=[i,j,v];score=cost;if(!score)break;}}if(!score)break;}
 if(!best)break;let [i,j,[r,s]]=best,inv=zero();inv[(n-r)%n]=s;let col=D[k][i];for(let u=0;u<D[k].length;u++)if(u!==i&&alive[k][u]&&D[k][u].has(j)){let factor=mul(inv,D[k][u].get(j));for(let[y,p]of col)if(y!==j)addPoly(D[k][u],y,mul(p,factor),-1);D[k][u].delete(j);}
 alive[k][i]=false;alive[k-1][j]=false;D[k][i].clear();if(k<4)for(let u=0;u<D[k+1].length;u++)if(alive[k+1][u])D[k+1][u].delete(i);if(k>1)D[k-1][j].clear();steps++;}
 pivots.push(steps);verify();}
 let remain=alive.map(a=>a.reduce((s,x)=>s+(x?1:0),0)),out=[];
 for(let k=1;k<=4;k++){let rows=alive[k-1].map((x,i)=>x?i:-1).filter(i=>i>=0),cols=alive[k].map((x,i)=>x?i:-1).filter(i=>i>=0);out.push(cols.map(i=>rows.map(j=>D[k][i].get(j)||zero())));}
 return {n,stats,initial,pivots,remain,out};
}
// Independent post-elimination test of the residual two-column image.
for(const n of [3,5,7,9,11,13]){
 const r=reduceBoard(n),N=Array(n).fill(1);
 if(n<13){
  if(r.remain.slice(0,4).some(x=>x!==1)||r.out[3].some(c=>c.some(p=>p.some(x=>x))))throw Error("bad one-generator reduction");
 }else{
  let targets=[false,false],nonzero=0;
  for(let [a,b] of r.out[3]){
   const aug=b.reduce((x,y)=>x+y,0);
   if(aug%2)throw Error("odd augmentation");
   let q=a.map((x,i)=>x-b[i]-b[(i-11+n)%n]);
   if(q.some(x=>x!==-aug/2))throw Error("wrong graph image");
   if(b.some(x=>x))nonzero++;
   if(b.every((x,i)=>x===(i===3?1:i===5?-1:0)))targets[0]=true;
   if(b.every((x,i)=>x===(i===0||i===10?1:0)))targets[1]=true;
  }
  if(!targets.every(Boolean)||nonzero!==2520)throw Error("image generation");
 }
 console.log(n,r.initial,r.pivots,r.remain);
}
```
