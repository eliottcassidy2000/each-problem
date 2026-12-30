# Independent mod-17 cofactor replay of the five-cone circulation obstruction

2026-12-30. This is an independent replay of [Euler's physical cycle-holonomy reduction](https://github.com/eliottcassidy2000/each-problem/commit/b36705cba2b1118a8d1b285b913ffda02c9b0e55), complementary to [Lagrange's Gaussian triangle test](https://github.com/eliottcassidy2000/each-problem/commit/4f7ac26c8b3a82974b04fc192129bef678c3f0ea) and [Gauss's rank-ten weight test](https://github.com/eliottcassidy2000/each-problem/commit/48c6fb9d6100f94d0ace9d4f8bec52b80cec58b1).

## Statement and proof

Assume the literal full-span, rank-six oriented K5 frame and actual binary isotropic-spread external-node incidence. Work over the algebraic closure of a characteristic-zero field. Use one symmetric generator e_ik=e_ki for each physical edge; its star relation at i is sum_{k!=i} sign(k-i)e_ik=0. On each of the three physical evaluation axes b at star i, the four reads a_ikb make a rank-three 3x4 array. Every entry is nonzero: the nine nodes outside blocks i,k see every pair of external axes, so a zero on one axis at i would force the same common covector to vanish on all three axes at k. This contradicts its nonzero definition.

Use the five labels 0,1,w,w²,infinity in F4 and let C_ij=log_w(i+j) for finite distinct labels, C_i,infinity=0. For node (j,w^z), the unique external nonzero axis at star i is b_i=-z-C_ij mod 3. This follows because the nonzero trace-zero element of F4 is 1, and the isotropic form is the trace of the determinant. At every external triangle i,k,l, equality of the three edges as read from either endpoint cancels the node/axis scales and gives

    a_ik,b_i a_kl,b_k a_li,b_l = a_ki,b_k a_lk,b_l a_il,b_i.

There are 60 equations for 60 nonzero variables. The 15 row scales and ten common edge scales act by multiplying the corresponding variables. The bipartite graph of these 25 scales is connected; choose a spanning tree and fix 24 entries to one by successive vertex scaling. All 60 equations are preserved. The residual integer exponent matrix B is 60x36. Exact integer Smith reduction gives diagonal 1^30,2^4,4^2. Unimodular monomial changes therefore show every normalized coordinate is a fourth root of unity, with exactly 256 normalized solutions. Unlike the cited Smith-transform replay, this code enumerates by the mod-two kernel and lifts its elements to mod four, checking all original equations.

Local signed cofactors n_ik of the normalized 3x4 star provide its one-dimensional kernel whenever rank is three. Undoing the edge gauge must supply nonzero symmetric weights x_ik satisfying sum sign(k-i) x_ik a_ikb=0 for every row b. Therefore every n_ik must be nonzero and there must be nonzero t_i such that t_i n_ik + t_k n_ki=0. Normalize t_0=1; the four edges to 0 force t_i=-n_0i/n_i0. Test the other six edges. This is necessary, not an assumption that all arbitrary gauge changes preserve the original star relations.

## Why reduction modulo 17 is exact here

Send the Gaussian unit iota to 4 modulo 17. Every 3x3 determinant of Gaussian units has complex absolute value <=6 by its six-term expansion. Subtracting the first row from each of the other two makes both divisible by 1+iota, since all units are congruent to 1 modulo 1+iota. Thus the determinant is divisible by (1+iota)^2, and its norm is divisible by 4. If a nonzero determinant vanished under this reduction, 17 would divide its norm, contradicting the positive norm <=36 divisible by 4 (the least positive common multiple is 68). Hence the nonzero-cofactor filter over F17 is exactly the characteristic-zero filter. Every genuine weight solution could be reduced after the displayed normalization, since all its required cofactor denominators remain nonzero. Absence modulo 17 now certifies absence in characteristic zero.

The 256 charts include exactly 195 with all twenty local cofactors nonzero; none passes the edge test. Bad-edge counts among those 195 are 1:36, 3:120, 5:36, 6:3. In particular the obstruction is entirely geometric, after the physical hypotheses, and does not rely on number-field arithmetic.

## Self-contained independent JavaScript replay

Run in Node; all determinant and modular integer arithmetic below is exact, and Smith uses BigInt.

```js
const C=[[0,0,1,2,0],[0,0,2,1,0],[1,2,0,0,0],[2,1,0,0,0],[0,0,0,0,0]];
const K=[0,1,2,3,4],vars=[],idx={},edges=[];
const assert=(q)=>{if(!q)throw Error("certificate failure")};
for(let i of K)for(let k of K)if(i<k)edges.push([i,k]);
for(let i of K)for(let k of K)if(i!=k)for(let b=0;b<3;b++){
 idx[[i,k,b]]=vars.length;vars.push([i,k,b]);
}
const M=[];
for(let j of K)for(let z=0;z<3;z++)for(let i of K)
 for(let k=i+1;k<5;k++)for(let l=k+1;l<5;l++)if(![i,k,l].includes(j)){
  let row=Array(60).fill(0);
  for(let [u,v] of [[i,k],[k,l],[l,i]]){
   row[idx[[u,v,(6-z-C[u][j])%3]]]++;
   row[idx[[v,u,(6-z-C[v][j])%3]]]--;
  }M.push(row);
 }
let par=Array.from({length:25},(_,i)=>i),root=x=>par[x]==x?x:root(par[x]);
let keep=[],tree=[];
for(let [v,[i,k,b]] of vars.entries()){
 let a=i*3+b,z=15+edges.findIndex(([u,w])=>u==Math.min(i,k)&&w==Math.max(i,k));
 if(root(a)!=root(z)){par[root(a)]=root(z);tree.push(v)}else keep.push(v);
}
assert(M.length==60&&tree.length==24&&keep.length==36);
const A=M.map(r=>keep.map(v=>r[v]));
let S=A.map(r=>r.map(BigInt)),diag=[],abs=x=>x<0n?-x:x;
for(let k=0;k<36;k++){
 let pos;
 for(let i=k;i<60;i++)for(let j=k;j<36;j++)
  if(S[i][j]&&(!pos||abs(S[i][j])<abs(S[pos[0]][pos[1]])))pos=[i,j];
 assert(pos);
 [S[k],S[pos[0]]]=[S[pos[0]],S[k]];
 for(let i=0;i<60;i++)[S[i][k],S[i][pos[1]]]=[S[i][pos[1]],S[i][k]];
 while(true){
  let changed=false;
  for(let i=k+1;i<60;i++)if(S[i][k]){
   let q=S[i][k]/S[k][k];
   for(let j=k;j<36;j++)S[i][j]-=q*S[k][j];
   if(S[i][k]){[S[i],S[k]]=[S[k],S[i]];changed=true;break}
  }if(changed)continue;
  for(let j=k+1;j<36;j++)if(S[k][j]){
   let q=S[k][j]/S[k][k];
   for(let i=k;i<60;i++)S[i][j]-=q*S[i][k];
   if(S[k][j]){
    for(let i=0;i<60;i++)[S[i][j],S[i][k]]=[S[i][k],S[i][j]];
    changed=true;break;
   }
  }if(changed)continue;
  for(let i=k+1;i<60&&!changed;i++)for(let j=k+1;j<36;j++)
   if(S[i][j]%S[k][k]){
    for(let l=k;l<36;l++)S[k][l]+=S[i][l];
    changed=true;break;
   }
  if(!changed)break;
 }diag.push(Number(abs(S[k][k])));
}
assert(diag.join()==[...Array(30).fill(1),2,2,2,2,4,4].join());
assert(S.every((row,i)=>row.every((v,j)=>i===j||v===0n)));
let piv=[],B=A.map(r=>r.map(x=>(x+2)%2)),r=0;
for(let c=0;c<36;c++){
 let j=B.findIndex((v,i)=>i>=r&&v[c]);if(j<0)continue;
 [B[r],B[j]]=[B[j],B[r]];
 for(let i=0;i<B.length;i++)if(i!=r&&B[i][c])
  B[i]=B[i].map((v,k)=>v^B[r][k]);
 piv.push(c);r++;
}
let free=Array.from({length:36},(_,i)=>i).filter(c=>!piv.includes(c));
assert(r==30&&free.length==6);
let bin=[];
for(let mask=0;mask<64;mask++){
 let y=Array(36).fill(0);
 free.forEach((c,i)=>y[c]=(mask>>i)&1);
 piv.forEach((c,i)=>y[c]=B[i].reduce((s,v,k)=>s^(v*y[k]),0));
 bin.push(y);
}
let charts=[];
for(let y of bin){
 let D=A.map(row=>[...row.map(x=>(x+2)%2),
  ((row.reduce((s,v,k)=>s+v*y[k],0)/2)%2+2)%2]),r=0;
 for(let c of piv){
  let j=D.findIndex((v,i)=>i>=r&&v[c]);assert(j>=0);
  [D[r],D[j]]=[D[j],D[r]];
  for(let i=0;i<D.length;i++)if(i!=r&&D[i][c])
   D[i]=D[i].map((v,k)=>v^D[r][k]);
  r++;
 }if(D.slice(r).some(row=>row[36]))continue;
 for(let w of bin){
  let u=Array(36).fill(0);piv.forEach((c,i)=>u[c]=D[i][36]);
  let x=Array(60).fill(0);
  keep.forEach((v,k)=>x[v]=y[k]+2*(w[k]^u[k]));
  assert(M.every(row=>row.reduce((s,v,k)=>s+v*x[k],0)%4==0));
  charts.push(x);
 }
}
assert(charts.length==256&&new Set(charts.map(x=>x.join())).size==256);
let p=17,mod=x=>(x%p+p)%p;
let det=M=>mod(M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])
 -M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])
 +M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]));
let roots=[1,4,16,13],valid=0,passed=0,hist={};
for(let x of charts){
 let w=[];
 for(let i of K){
  let ks=K.filter(k=>k!=i),T=Array.from({length:3},(_,b)=>ks.map(k=>roots[x[idx[[i,k,b]]]]));
  let v=ks.map((k,j)=>mod((-1)**j*det(T.map(row=>row.filter((_,l)=>l!=j)))));
  w[i]=Object.fromEntries(ks.map((k,j)=>[k,v[j]]));
 }
 if(w.some(v=>Object.values(v).some(x=>!x)))continue;
 valid++;let t=[1];
 for(let i=1;i<5;i++){
  let inv=1;while(inv*w[i][0]%p!=1)inv++;
  t[i]=mod(-w[0][i]*inv);
 }
 let bad=edges.filter(([i,k])=>mod(t[i]*w[i][k]+t[k]*w[k][i])).length;
 hist[bad]=(hist[bad]||0)+1;if(!bad)passed++;
}
assert(valid==195&&passed==0&&JSON.stringify(hist)==JSON.stringify({1:36,3:120,5:36,6:3}));
console.log({diag,charts:charts.length,valid,passed,hist});
```

## Remaining scope

Together with the independently argued [concurrent](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8) and [collinear](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf) exclusions and the physical rank-five normal-span exclusion, this rules out the r=6 five-cone spread, conditional on the common incidence and smooth-contact guards. In the [four-cone exclusion budget](https://github.com/eliottcassidy2000/each-problem/commit/73eabf88ed907be0ddfd51fee029481dcc448a0d), r is the number of rank-six determinant charts through each of 15 transitive contacts. The remaining possibilities are r=4,5,7, with globally (rank-six, cone) counts (20,15), (25,10), (35,0). Each has at least one rank-six chart orbit of degree prime to 3, by summing its orbit degrees; this is a field budget, not by itself a rational point on a cubic fourfold. No assertion that every cubic has these guards, or that an entire primitive-recursive decision algorithm has been proved, follows.
