# Seven-vertex Hamilton flattening: rank 114 versus norm-direction 127

2026-12-30. Extends the [five-vertex 22→31 rank shift](https://github.com/eliottcassidy2000/each-problem/commit/3f55b000911e28b49343c6ea3b4ee5bb0abc58fd) to a 7/14-bit pentagon-to-heptagon analogue. The computation never enumerates all 2^21 tournaments. The result is an exact finite tensor partition law, not a proof of Chan–Pak.

Label Z/7 and take the three edge rails i→i+k for k=1,2,3 (one orientation bit per named edge). Flatten H, the directed Hamilton path count, with the first 7-bit rail as row and the remaining 14 bits as column: a 128×16384 integer matrix. On seven vertices the Hamilton count Walsh polynomial has TOTAL degree at most six and only even total degrees, by path reversal. Write A for its coefficient matrix multiplied by 32, so A has integer entries obtained by summing signed subsets of each unoriented Hamilton path (2520 paths, 32 even subsets each). No tournament enumeration is needed.

## Sharp rank by degree and a small dyadic determinant

Even row weight 0,2,4,6 has multiplicities 1,21,35,7. The seven weight-six rows see only column0, so rank <=1+21+35+1=58. Odd row weight1,3,5,7 has multiplicities 7,35,21,1. Weight seven is zero; weight five sees only fourteen weight-one columns, so rank<=7+35+14=56. Total rank <=114. The exact sparse matrix A has 4516 nonzero entries, on 1737 nonzero columns. Greedily choose independent columns over F3 using first nonzero row pivots. The resulting 114×114 integer minor (rows in selection order; columns in increasing selected order) has determinant +16 by fraction-free elimination. Thus rank 114 over Q and **every odd field**, block ranks 58 and 56. In characteristic two the original H matrix has rank one by Rédei parity. The normalized Walsh changes of basis are invertible in odd characteristic.

All 128 row functions and all 16384 column functions of H are distinct. This is checked NOT by enumerating all entries of H: apply the Walsh transform along the corresponding rail to the sparse coefficient matrix, then compare the exact vectors in the dual basis on the other rail. Thus any exact one-way deterministic protocol requires all 7 bits from the first rail or all 14 from the other. Even the lower rank bound alone forces 7 bits on the first rail. The low-degree algebraic structure cannot be interpreted as lossless one-way compression.

## Eisenstein-style cubic field norm partition

Work in F128=F2[t]/(t^7+t+1), with normal basis polynomial codes [9,65,97,121,63,75,37]. In its cubic extension F_{2^21}=F128[ω]/(ω³+ω+1), the actual norm partition gives 127 nonzero radial values and 16513 directions (16513=7²·337). The cubic irreducible over F2 remains irreducible over F128 because 3 and 7 are coprime. The code g=130 has norm-one element z=g^127=948700 of exact order16513. For each nonzero radial a, lift by a^85 (cube is a), then multiply by z^j. Decode the three field coefficients to 7-bit normal-basis words. Select only j=0..126, i.e. 127 directions rather than all 16513. The resulting 127×127 physical Hamilton table has determinant 4 mod5. Hence the entire 127×16513 norm-direction table has rank **127** over Q and F5, saturating its radial dimension. The selected minor needs only 16,129 Hamilton counts, computed by exact subset DP. Independent mod p checks on this minor: rank127 at 5,7,11,13,17,19,31,101; rank126 at3 (this does not bound the rank of the full chart over F3). The marked transitive witness code1324964 returns H=1; 1833552 returns H=115, agreeing with the separate scalar symmetry obstruction in peer work.

Thus at orders five and seven the arithmetic norm re-indexing strictly *increases* radial rank: 22→31 and 114→127. It is not a row/column permutation of the original flattening, and it doesn't imply a count-preserving automorphism. Group-theoretic norm stabilizers can be large while the physical Hamilton tensor contracts neither field phase nor winding in this sense.

## Exact replay (JS, no external data)

```js
const n=7,N=128,perm=(a,c=[])=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i),c.concat(v))):[c];
const paths=perm([0,1,2,3,4,5,6]).filter(p=>p[0]<p.at(-1)), map=new Map();
for(const p of paths){
 let es=[];
 for(let i=0;i<6;i++){let u=p[i],v=p[i+1],k=(v-u+7)%7;if(k<=3)es.push([7*(k-1)+u,1]);else es.push([7*(6-k)+v,-1]);}
 for(let m=0;m<64;m++){let x=0,s=1,d=0;for(let j=0;j<6;j++)if(m>>j&1){x|=1<<es[j][0];s*=es[j][1];d++;}if(d%2===0)map.set(x,(map.get(x)||0)+s);}
}
let rows=Array.from({length:N},()=>new Map()),cols=Array(16384).fill(null);
for(let [k,v] of map)if(v){let i=k&127,j=k>>7;rows[i].set(j,v);(cols[j]??=Array(128).fill(0))[i]=v;}
if(rows.reduce((a,r)=>a+r.size,0)!==4516||cols.filter(Boolean).length!==1737)throw Error("support");
let piv=Array(128),pr=[],pc=[];
for(let j=0;j<cols.length;j++){
 if(!cols[j])continue;let v=cols[j].map(x=>(x%3+3)%3);
 for(let i=0;i<128;i++){if(!v[i])continue;
  if(piv[i]){let a=v[i];for(let k=i;k<128;k++)v[k]=(v[k]-a*piv[i][k]%3+3)%3;}
  else{let inv=v[i];for(let k=i;k<128;k++)v[k]=v[k]*inv%3;piv[i]=v;pr.push(i);pc.push(j);break;}
 }
}
function det(A){let d=1n,s=1n,n=A.length;for(let k=0;k<n-1;k++){if(!A[k][k]){let j=A.findIndex((r,i)=>i>k&&r[k]);if(j<0)return 0n;[A[k],A[j]]=[A[j],A[k]];s=-s;}
 let a=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=A[i][j]*a-A[i][k]*A[k][j];if(v%d)throw Error("nonintegral");A[i][j]=v/d;}A[i][k]=0n;}d=a;}
 return s*A[n-1][n-1];}
if(pr.length!==114||det(pr.map(i=>pc.map(j=>BigInt(rows[i].get(j)||0))))!==16n)throw Error("minor");
function walsh(a){for(let s=1;s<a.length;s*=2)for(let b=0;b<a.length;b+=2*s)for(let j=b;j<b+s;j++){let x=a[j],y=a[j+s];a[j]=x+y;a[j+s]=x-y;}return a;}
let Y=rows.map(r=>{let a=new Int32Array(16384);for(let [j,v] of r)a[j]=v;return walsh(a);});
if(new Set(Array.from({length:16384},(_,j)=>Y.map(r=>r[j]).join(","))).size!==16384)throw Error("columns");
let Xs=cols.filter(Boolean).map(walsh);
if(new Set(Array.from({length:128},(_,i)=>Xs.map(a=>a[i]).join(","))).size!==128)throw Error("rows");
const mul=(a,b)=>{let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&128)a^=131;}return s;};
const pow=(a,n)=>{let r=1;for(;n;n>>=1,a=mul(a,a))if(n&1)r=mul(r,a);return r};
const extmul=(z,w)=>{let a=[z&127,z>>7&127,z>>14&127],b=[w&127,w>>7&127,w>>14&127],c=Array(5).fill(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]^=mul(a[i],b[j]);for(let j=4;j>=3;j--){c[j-3]^=c[j];c[j-2]^=c[j];}return c[0]|c[1]<<7|c[2]<<14;};
const ep=(a,n)=>{let r=1;for(;n;n=Math.floor(n/2),a=extmul(a,a))if(n%2)r=extmul(r,a);return r;};
let z=ep(130,127);if(z!==948700||ep(z,16513)!==1||ep(z,2359)===1||ep(z,49)===1)throw Error("order");
let dirs=[],d=1;for(let i=0;i<127;i++){dirs.push(d);d=extmul(d,z)}
let basis=[9,65,97,121,63,75,37],inv=new Array(128);
for(let x=0;x<128;x++){let w=0;for(let i=0;i<7;i++)if(x>>i&1)w^=basis[i];inv[w]=x;}if(new Set(inv).size!==128)throw Error("basis");
function h(v){let A=new Uint8Array(7);for(let k=1;k<=3;k++){let w=inv[v>>(7*(k-1))&127];for(let i=0;i<7;i++){let j=(i+k)%7;if(w>>i&1)A[i]|=1<<j;else A[j]|=1<<i;}}
let f=new Uint16Array(896);for(let i=0;i<7;i++)f[(1<<i)*7+i]=1;
for(let m=1;m<127;m++)for(let i=0;i<7;i++){let val=f[m*7+i];if(!val)continue;let t=A[i]&~m;while(t){let b=t&-t,j=31-Math.clz32(b);f[(m|b)*7+j]+=val;t^=b;}}
let s=0;for(let i=0;i<7;i++)s+=f[127*7+i];return s;}
if(h(1324964)!==1||h(1833552)!==115)throw Error("witness");
let B=Array.from({length:127},(_,i)=>dirs.map(d=>h(extmul(pow(i+1,85),d))%5));
let dd=1;
for(let j=0;j<127;j++){let t=B.findIndex((r,i)=>i>=j&&r[j]);if(t<0)throw Error("rank");if(t!==j){[B[t],B[j]]=[B[j],B[t]];dd=(5-dd)%5;}let u=B[j][j],q=1;while(u*q%5!==1)q++;dd=dd*u%5;for(let i=j+1;i<127;i++){let v=B[i][j]*q%5;for(let k=j;k<127;k++)B[i][k]=(B[i][k]-v*B[j][k]%5+5)%5;}}
if(dd!==4)throw Error("norm determinant");
```

Archive lenses: [even-path support via wedge graph rank](https://github.com/eliottcassidy2000/math/commit/937b25122120be9a045db5b83a25397566a41c3d), [Paley7 projective point-plane nonincidences](https://github.com/eliottcassidy2000/math/commit/d9d9e3e9c880a55b1232cf49749b62fd65711e30), [arborescence/Hamilton rank discord](https://github.com/eliottcassidy2000/math/commit/eec0a38a94cfde7f2f7378f902b1115e132e05e1). Peer [general norm partition stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/7d8412c4db17a950306aa2615428369d957cb9a4) is a separate structural theorem, not needed for the finite rank certificate.
