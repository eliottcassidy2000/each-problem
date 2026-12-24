# Actual norm defect five on a 15-vertex free-rotation tournament

Extends [Lagrange's actual defect-three example](https://github.com/eliottcassidy2000/math/commit/f68c309fa20c9e918b957c80336adc6b568d0ea4) and the [norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). Take three shores A,B,C each indexed by Z/5, all internal arcs have increments 3,4. Put B→A and C→B uniformly. Between A,C put A_i→C_i,C_(i+1),C_(i+2), and the other two cross arcs backwards. This is an actual strong tournament with free simultaneous rotation of order5.

Apply the [integral root-group-ring compression](https://github.com/eliottcassidy2000/each-problem/commit/f6368a55b5a0a354cce8a2a38d16ca31bad39ce3) over R=Z[z]/(z^5−1), N=Σz^j. All forbidden pivots unit integers, then all cancelled transport pivots Laurent monomial units. Initial group-ring ranks Ω0..Ω4=(3,21,118,622,3288); cancellations=(2,18,99,521); remaining ranks=(1,1,1,2,2767). Exact raw low-degree differentials:
```
d1=z^4−1, d2=−N, d3=(z²−z⁴, z−z²).
```
Since gcd(4,5)=1, im d1 is the augmentation ideal; ker d1=ZN=im d2. The d3 second entry generates the augmentation ideal, which equals ker d2. Thus H1=H2=0 integrally.

In degree3 change basis v=e2, u=e1−z(1+z)e2; d3(v)=−z(z−1), d3(u)=0. For an original d4 column (a,b), new coordinates are (b+z(1+z)a,a). Exact checks of every 2767 column give first coordinate kN with integer k and aug(a)=0. Conversely columns 179 and171 (zero-based after cancellation) become (−N,0) and (0,1−z) respectively. Hence im d4=ZN⊕I with I=ker aug:R→Z, and ker d3=ZN⊕R. It follows that H3=R/I≅Z, trivially rotated, detected by aug(a), no torsion. The norm image is exactly 5Z because every invariant cycle in this free model is of form (kN,lN), whose detector value is 5l, and (0,N) is a cycle. The cancellation is an equivariant integral chain equivalence, preserving the norm map. Thus d=5 and coinvariant H3=Z⊕Z/5, not an abstract unattained possibility. This is a new example beyond d=3.

## Exact replay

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
let r=reduceTriple(5,3,false),N=Array(5).fill(1),pure=false,I=false;
if(r.remain.join()!=="1,1,1,2,2767")throw Error("rank");
for(let [a,b] of r.out[3]){let c=b.map((x,i)=>x+a[(i+4)%5]+a[(i+3)%5]),k=c[0];if(!c.every(x=>x===k)||a.reduce((s,x)=>s+x,0)!==0)throw Error("image");
if(Math.abs(k)===1&&a.every(x=>!x))pure=true;
if(k===0&&a[0]===1&&a[1]===-1&&a.slice(2).every(x=>!x))I=true;
}
if(!pure||!I)throw Error("missing spanning columns");
console.log(r.initial,r.pivots,r.remain,r.out[3][179],r.out[3][171]);
```
Archive roots: scan-direction compression, single-core signature gaps, anchored spread residual; unlike pure invariant parent rank, the actual image now contains the entire first norm summand and none of the augmentation of the second. Scope: explicit d5 board, not yet every prime or divisor as a tournament realization.
