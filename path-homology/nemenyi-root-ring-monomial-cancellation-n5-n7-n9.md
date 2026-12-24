# Exact root transport compresses to one signed difference over Z[C_n] for n=5,7,9

For two opposite cyclic shores of odd length n, with the matched return B_i->A_i and all other cross arcs A->B, use the diagonal cyclic action and one fixed root on each shore. By [the root-splitting observation](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), every forbidden boundary constraint retains the root. Thus Ω_d over Z[C_n] is the direct sum of the two rooted integral kernels extended by the free rotation action. This compression is exact before character specialization.

**Result.** For n=5,7,9, the degree-three chain complex over Z[C_n] admits explicit integral unit-pivot cancellations, leaving one middle generator, zero incoming boundary and outgoing column equivalent to x−1 (plus zero rows). In particular H3 is exactly Z generated in the reduced coordinates by 1+x+...+x^(n−1). This explains integrality, trivial cyclic action, and absence of torsion simultaneously. It is not inferred from Fourier ranks. n=11 split-field checks are consistent but the integral all-n cancellation is not proved here.

## Construct the signed matrices
Enumerate allowed p-paths beginning at root 0 on either shore; retain all forbidden faces and eliminate their columns by integer unit pivots. Each dependent column supplies one Ω_p basis vector with a free coordinate 1 and no other free coordinates. In the computed sizes all pivots are ±1. The full boundary of a vector in Ω_p lies in Ω_(p−1); to read its coordinates, translate each surviving face to its first vertex root and take only these free coordinates. Attach x^s to its translation by s. Only first-face deletion carries nonzero s; all other faces still start at the old root. This gives D_p in Z[x]/(x^n−1).

Exact dimensions (allowed rooted paths / invariant rooted dimension):

|n|Ω2 A,B|Ω3 A,B|Ω4 A,B|
|---|---|---|---|
|5|24/21,12/6|96/52,48/8|384/96,192/8|
|7|51/47,21/12|279/183,114/27|1521/573,621/54|
|9|88/83,32/20|608/440,216/64|4160/1944,1472/192|
|11|135/129,45/30|1125/865,360/125|9225/4935,2925/500|

The resulting matrices obey D3D4=0 over the group ring. Over split finite fields F31,F29,F19,F23 respectively, each character x=1 has H3 dimension 1, every other nth root has dimension0. Corresponding ranks (D3 trivial/nontrivial, D4 all) are (19/20,40), (47/48,162), (87/88,416), (139/140,850). These field checks motivated but do not replace integral reduction.

## Unit cancellation, including the ninth clock
A monomial ±x^s is a unit. Standard Schur pivot cancellation on D3 deletes its row and column and the corresponding row of D4; the transformed row of D4 is zero by D3D4=0 and the other rows are unchanged. D4 cancellation dually deletes its corresponding column of D3. Thus these are genuine chain homotopy equivalences, not ranks inferred over a field.

Use the deterministic sparsity-minimizing pivot rule in replay below. Numbering the *original* compressed coordinates from zero:
- n=5: cancel 19 D3 units and 40 D4 units, leaving middle coordinate44. Remaining D3 has six nonzero entries, all divisible by x−1, with row13 equal x−1. D4 zero.
- n=7: cancel 47 and162, leaving middle coordinate30. All seven nonzero D3 entries are divisible by x−1, row4=1−x. D4 zero.
- n=9: cancel 87 and415, leaving middle coordinates107,109. One residual D4 column587 is (1+x+x^8, x^5+x^6). Move row107 <- row107 − x^3 row109; the pivot becomes x, a unit. Compensate the middle-basis change with D3 column109 <- column109 + x^3 column107. Cancel the x pivot. Every remaining residual incoming coefficient is zero (checked 302 residual columns); every outgoing row is divisible by x−1, row26=1−x. Thus the same one-generator chain remains even in the nonsemisimple characteristic-three regime.

In each case other outgoing rows can be cleared by row operations using the exact polynomial factor of x−1. Kernel of multiplication by x−1 in the integral group ring is exactly Z times the norm (the coefficient differences force constancy). There is no incoming boundary. Coinvariant specialization x=1 makes the reduced generator unconstrained; the original invariant norm maps to n times this generator. This is the precise integral index of the root-forgetting read, not a harmless division by n.

## Standalone sparse integral replay
```js
function build(n){let N=2*n,m=(n-1)/2,V=Array.from({length:N},(_,i)=>i),E=(i,j)=>i!==j&&(i<n&&j<n?(j-i+n)%n<=m:i>=n&&j>=n?(i-j+n)%n<=m:i<n?j-n!==i:i-n===j),out=V.map(i=>V.filter(j=>E(i,j)));const enc=w=>w.reduce((x,v)=>N*x+v,0);function faces(w){return w.flatMap((_,i)=>{let q=w.filter((_,j)=>j!==i);return q.some((v,j)=>j&&v===q[j-1])?[]:[[q,i%2?-1:1]]})}function sub(x,y,a){for(let [k,v] of y){v=(x.get(k)||0)-a*v;if(v)x.set(k,v);else x.delete(k)}}function root(d,h){let p=[[h*n]];for(let i=0;i<d;i++)p=p.flatMap(w=>out[w.at(-1)].map(v=>[...w,v]));let piv=new Map(),Z=[],free=new Map(),idx=new Map(p.map((w,i)=>[enc(w),i]));for(let i=0;i<p.length;i++){let x=new Map(),z=new Map([[i,1]]);for(let [q,s] of faces(p[i]))if(q.some((v,j)=>j&&!E(q[j-1],v))){let k=enc(q),a=(x.get(k)||0)+s;if(a)x.set(k,a);else x.delete(k)}while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=piv.get(k);if(!b){if(Math.abs(a)!==1)throw Error("nonunit");piv.set(k,[new Map([...x].map(([k,v])=>[k,v*a])),new Map([...z].map(([k,v])=>[k,v*a]))]);break}sub(x,b[0],a);sub(z,b[1],a)}if(!x.size){free.set(i,Z.length);Z.push(z)}}return{p,Z,free,idx}}let R={};for(let d=2;d<=4;d++)R[d]=[root(d,0),root(d,1)];function bd(d){let rows=R[d-1][0].Z.length+R[d-1][1].Z.length,cols=[];for(let h=0;h<2;h++)for(let z of R[d][h].Z){let C=new Map();for(let [j,a] of z)for(let [q,s] of faces(R[d][h].p[j])){if(q.some((v,i)=>i&&!E(q[i-1],v)))continue;let v=q[0],shift=v%n,g=v<n?0:1,qq=q.map(w=>(w<n?0:n)+(w%n+n-shift)%n),k=R[d-1][g].idx.get(enc(qq)),r=R[d-1][g].free.get(k);if(r===undefined)continue;let row=r+(g?R[d-1][0].Z.length:0),key=row*n+shift,b=(C.get(key)||0)+s*a;if(b)C.set(key,b);else C.delete(key)}cols.push([...C])}return{rows,cols}}return {D3:bd(3),D4:bd(4)}}
function cancel(n,data){function make(D){let rows=Array.from({length:D.rows},()=>new Map()),cols=D.cols.map(()=>new Map());for(let [j,c] of D.cols.entries())for(let [k,v] of c){let i=Math.floor(k/n),a=k%n;if(!rows[i].has(j)){let p=Array(n).fill(0);rows[i].set(j,p);cols[j].set(i,p)}rows[i].get(j)[a]+=v}return {rows,cols}}
let A=make(data.D3),B=make(data.D4),cnt=[0,0],unit=p=>{let j=-1;for(let i=0;i<n;i++)if(p[i]){if(j>=0||Math.abs(p[i])!==1)return null;j=i}return j<0?null:[j,p[j]]},mul=(a,b,shift,sgn)=>{let x=Array(n).fill(0);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j])x[(i+j+n-shift)%n]+=a[i]*b[j]*sgn;return x};
function removeRow(M,i){for(let j of M.rows[i].keys())M.cols[j].delete(i);M.rows[i].clear()}
function removeCol(M,j){for(let i of M.cols[j].keys())M.rows[i].delete(j);M.cols[j].clear()}
function phase(M,which){while(true){let best=null,cost=Infinity;outer:for(let i=0;i<M.rows.length;i++)if(M.rows[i].size)for(let [j,p] of M.rows[i]){let u=unit(p);if(!u)continue;let w=(M.rows[i].size-1)*(M.cols[j].size-1);if(w<cost){cost=w;best=[i,j,u];if(w===0)break outer}}if(!best)break;let [r,c,[s,sgn]]=best;for(let [i,a] of [...M.cols[c]])if(i!==r)for(let [j,b] of [...M.rows[r]])if(j!==c){let z=mul(a,b,s,sgn),p=M.rows[i].get(j)||Array(n).fill(0);let q=p.map((v,k)=>v-z[k]);if(q.some(Boolean)){M.rows[i].set(j,q);M.cols[j].set(i,q)}else{M.rows[i].delete(j);M.cols[j].delete(i)}}removeRow(M,r);removeCol(M,c);if(which===0)removeRow(B,c);else removeCol(A,r);cnt[which]++}}
phase(A,0);phase(B,1);let ar=A.rows.flatMap((r,i)=>[...r].map(([j,p])=>[i,j,p])),br=B.rows.flatMap((r,i)=>[...r].map(([j,p])=>[i,j,p]));return {n,cnt,C3:data.D3.cols.length-cnt[0]-cnt[1],A:ar,B:br}}
for(let n of [5,7,9]){let r=cancel(n,build(n));console.log(n,r.cnt,r.C3,r.A.length,r.B.length);
if(n<9){if(r.C3!==1||r.B.length||r.A.some(([i,j,p])=>p.reduce((a,b)=>a+b,0)))throw Error("bad reduction");}
else{let cols=new Map();for(let [i,j,p] of r.B){if(!cols.has(j))cols.set(j,new Map());cols.get(j).set(i,p)}let q0=cols.get(587).get(109);for(let [j,c] of cols){let p=c.get(107),q=c.get(109),v=p.map((x,i)=>x-q[(i-3+n)%n]),z=q.slice();for(let i=0;i<n;i++)for(let l=0;l<n;l++)z[(i+l+n-1)%n]-=q0[i]*v[l];if(z.some(Boolean))throw Error("residual D4")}let A=new Map();for(let [i,j,p] of r.A){if(!A.has(i))A.set(i,new Map());A.get(i).set(j,p)}let a=[...A].map(([i,row])=>[i,row.get(109).map((v,k)=>v+row.get(107)[(k-3+n)%n])]);if(a.some(([i,p])=>p.reduce((x,y)=>x+y,0)))throw Error("residual D3");console.log(a)}
}
```

Related roots: root-fixed constraints, S318 signed cyclic lifts, S323 threshold chains, S314 cycle Laplacian index. This finite integral reduction is an explicit test of the stronger all-order question; no claim is made that pivot pattern extends without proof.
