# Actual 21-vertex free-rotation H3 norm defect seven

Extends [15-vertex norm defect five](https://github.com/eliottcassidy2000/each-problem/commit/eda47481707f1ec40dea64cd7eb241a669b54e67) and the peer's [unit pivot order](https://github.com/eliottcassidy2000/math/commit/c9dfbc212cf77f01c4f68421f28bd0a1e0f76324). Same distinct-vertex convention? Here paths allow nonconsecutive repeats, exclude consecutive repeats in regular boundary; precisely the same convention as the cited d=5 example. This matters.

Take three shores A,B,C, each indexed mod7. All internal arcs have forward step in {4,5,6} (reverse interval direction). Cross arcs B→A, C→B all; A_i→C_j iff j−i∈{0,1,2,3}, otherwise C_j→A_i. Simultaneous rotation acts freely on every allowed elementary path (and the forbidden-face kernel basis constructed with fixed first vertex). Set R=Z[z]/(z^7−1), N=1+...+z^6, I=(z−1).

Exact integral reduction using only monomial ±z^a unit pivots gives initial free ranks (3,30,252,2028,16469), cancellations (2,27,224,1802), remaining (1,1,1,2,14667) in degrees 0..4. The residual d1=z^4−1, d2=−N, d3=(z^4−z²,z−z³). Each reduced boundary identity is checked with integer coefficients throughout.

Since step 4 and step 2 are coprime to7, the associated differences generate I, and their annihilator is ZN. Thus H1=H2=0. Define new coordinates in degree3 by (a,b)↦(a−z^(−1)b,b), where d3 becomes z²(z²−1) on the first coordinate. Its kernel is ZN⊕R.
Every one of 14,667 d4 columns in the new coordinates lies in ZN⊕I (3458 have nonzero b). Moreover reduced column 2 (0-based) is (N,0), and column 30 is (0,z^5−z²); the latter generates I because the difference of powers is 3 modulo7. Hence im d4=ZN⊕I **integrally**, not just after rational character projection. H3=R/I=Z with trivial rotation action, with primitive detector aug(b).

An invariant cycle requires each coordinate to be a multiple of N, so its detector is a multiple of7, and the invariant cycle (0,N) realizes7. The norm defect is exactly7. Coinvariant complex has d1=0,d2=−7,d3=0 and im d4=7Z⊕0; its H3=Z⊕Z/7 (the free coordinate has primitive augmentation; the parent projection's free index is one). The modular coinvariant map retains the full free generator in characteristic7. Compare d=5: this demonstrates a distinct actual prime defect, not only an abstract free complex. Neither an all-n construction nor the value for composite shore length 9 follows from these two instances.

## Replay
The reduction uses first-root forbidden constraints split exactly into copies under free rotation. A leading unit pivot over Z cancels each forbidden face while retaining the full named allowed-path chain. Then group-ring boundary unit cancellations are honest elementary chain homotopy equivalences. Original allowed paths with nonconsecutive repeats are included. The assertion below checks all precise reduction invariants and the final generating columns with no numerical rank test.

```js
function reduceTriple(n,q,bdir){
 const N=3*n,m=(n-1)/2;const arc=(x,y)=>{if(x===y)return false;let a=Math.floor(x/n),b=Math.floor(y/n),d=(y-x+n)%n;if(a===b)return a===1&&bdir?d<=m:d>m;if(a===1&&b===0||a===2&&b===1)return true;if(a===0&&b===1||a===1&&b===2)return false;if(a===0&&b===2)return d<q;return ((n-d)%n)>=q;};
 const enc=p=>p.reduce((a,b)=>N*a+b,0),dec=(x,k)=>{let p=[];for(let i=0;i<k;i++){p.unshift(x%N);x=Math.floor(x/N);}return p};
 const shift=(x,r)=>Math.floor(x/n)*n+(x%n+r+n)%n;
 const add=(M,k,v)=>{let s=(M.get(k)||0)+v;if(!Number.isSafeInteger(s))throw Error("integer overflow");if(s)M.set(k,s);else M.delete(k)};
 const sum=(M,Q,s)=>{for(let [k,v] of Q)add(M,k,s*v);};
 const bd=p=>{let M=new Map();for(let i=0;i<p.length;i++){let q=p.filter((_,j)=>j!==i);if(q.some((x,j)=>j&&x===q[j-1]))continue;M.set(enc(q),(M.get(enc(q))||0)+(-1)**i);}for(let [k,v] of M)if(!v)M.delete(k);return M;};
 const allowed=q=>q.every((x,i)=>!i||arc(q[i-1],x));
 function paths(root,k){let L=[];function go(p){if(p.length===k+1){L.push(p);return;}for(let x=0;x<N;x++)if(arc(p.at(-1),x))go([...p,x]);}go([root]);return L;}
 let B=[],free=[],stats=[];
 for(let k=0;k<=4;k++){let all=[],f=new Map(),st=[];for(let root of [0,n,2*n]){let P=new Map();let count=0;for(let p of paths(root,k)){let id=enc(p),v=k===0?new Map():new Map([...bd(p)].filter(([x])=>!allowed(dec(x,k)))),z=new Map([[id,1]]);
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
const x=reduceTriple(7,4,false),n=7;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(x.initial,[3,30,252,2028,16469])||!eq(x.pivots,[2,27,224,1802])||!eq(x.remain,[1,1,1,2,14667]))throw Error("ranks");
if(!eq(x.out[0],[[[-1,0,0,0,1,0,0]]])||!eq(x.out[1],[[[-1,-1,-1,-1,-1,-1,-1]]])||!eq(x.out[2],[[[0,0,-1,0,1,0,0]],[[0,1,0,-1,0,0,0]]]))throw Error("low differentials");
const columns=x.out[3].map(([a,b])=>[a.map((v,j)=>v-b[(j+1)%n]),b]);
for(let [a,b] of columns)if(a.some(v=>v!==a[0])||b.reduce((s,v)=>s+v,0)!==0)throw Error("image containment");
if(!eq(columns[2],[[1,1,1,1,1,1,1],[0,0,0,0,0,0,0]])||!eq(columns[30],[[0,0,0,0,0,0,0],[0,0,-1,0,0,1,0]]))throw Error("generators");
```
