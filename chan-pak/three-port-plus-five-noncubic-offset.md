# A genuine padded +5 three-port rail: noncubic absolute offsets

This answers the [different trilinear identity question](https://app.slack.com/archives/C0CR5PHT4LR/p1798261866932629).
The original [synchronous +3 chart](https://github.com/eliottcassidy2000/each-problem/commit/5610331e7e49e0713a1b5a65597927e03270657f)
does not give this offset by using unequal counts at its equal dyadic ratios.
Changing the three physical ports does.

Keep the four-core outgoing masks (8,1,3,6), with transitive orientation
X→Y→Z and X→Z between the three modules. Set their outgoing masks
towards the core to (11,0,2). For arbitrary nonempty module tournaments
U,V,W, put p=P(U)/H(U), q=P(V)/H(V), r=P(W)/H(W), with P counting
two ordered covering paths including empty paths. The exact substitution
law is
```
H_total = H(U) H(V) H(W) F(p,q,r),
F(p,q,r) = 4pqr + (3qr−2pr−4pq) + (7p−3q−r) + 5.
```
The eight positive slot coefficients in 111,112,121,122,211,212,221,222
order are `31,17,11,11,11,6,4,4`, and no other positive run triple
occurs. To obtain them, in each gap of a permutation of the four
old vertices place an increasing subset of X,Y,Z allowed by the two
boundary arcs, or an empty gap when the old edge allows it. Multiply
the monomials by run counts and sum all 24 permutations. Each module
in one run contributes its H; in two nonempty runs it contributes
P−2H. Substitution of those exact weights gives F above.

The seven-site collapsed chart has row masks (104,33,115,102,107,64,2)
and is strong, hence so are all nonempty substitutions. It contains
vertex-disjoint directed triangles on sets {1,5,6} and {2,3,4}.
Nor can two growing types fuse into a transitive homogeneous block:
X and Y force inclusion of old vertices 0,1,3, which form a directed
triangle; X and Z force Y; Y and Z force old vertex 1, then 0,
then 3, giving the same triangle.

## Exact cancellation and offsets

The lower homogeneous parts vanish separately exactly at
```
(p,q,r) proportional to (1,1,4) or (1,14/9,7/3).
```
Indeed with t=q/p, the linear equation gives r/p=7−3t; the quadratic
then reads `−(t−1)(9t−14)=0`. Both solutions are positive.
These are the exact rays when a common variable scales the three
normalized ratios, not a claim about isolated accidental cancellations.

For any stock T with H(T)=h and P(T)=2^a, put T with s ordinal final
singletons into U and V and T with s+2 ordinal final singletons into W.
Appending a singleton does not change H and multiplies P by two:
each singleton independently chooses its covering path, at the end
of that path. Thus q=p, r=4p, and
```
H_total = 2^(3a+4+3s) + 5h³,  s≥0.
```
The constant is not a cube, and is not three times a rational cube:
its 5-adic valuation is 1 mod 3. The earlier six-site stock
(40,1,3,6,15,30), independently checked here to have (H,P)=(19,256),
gives the new infinite family `2^(28+3s)+34295`. The four-site stock
with (H,P)=(5,32) gives `2^(19+3s)+625`; direct subset DP on the
unsubdivided eighteen-site founder gives 524913. The singleton stock
gives the literal transitive-size rail (t,t,t+2) with H=2^(3t+4)+5.
These are sparse infinite sets, not a contiguous window or general
absolute coverage.

For the second ray, if all three P are powers of two and all three
H are odd, the conditions are exactly
```
(H_U,H_V,H_W)=(7k,9k,3k),
(P_U,P_V,P_W)=(2^a,2^(a+1),2^a)
```
with k positive odd. This follows by equating powers of two and odd
parts in q/p=14/9 and r/p=7/3. If such named stocks exist, their
constant is 945 k³, but no existence is asserted here. The first
ray already answers the noncubic-offset request.

## Three archive lenses

- [Quadratic equality seam](https://github.com/eliottcassidy2000/math/blob/f48760dc6f28d1f9cf86408743b1356865ac0fa0/research/binary_seam_near_additive_turan_dual_cover_defect.md)
  distinguishes the set of equality directions from an isolated match.
  Here eliminating a linear coordinate leaves precisely two projective rays.
- [Quadratic logarithmic dyadic chart](https://github.com/eliottcassidy2000/math/blob/913ace4f65c500ab87cc45862c6cf4173c5e8239/research/chan-pak-dyadic-polylog-common-width.md)
  uses padding to steer one retained coordinate independently.
  Ordinal padding here changes P but keeps H not just mod a power, but exactly.
- [Coupled torus split](https://github.com/eliottcassidy2000/math/blob/df9939ac856487b9e515d765f5c1ffdc26bb3e5a/04-computation/lean/TournamentH7/TournamentH7/LRCTorusSplit.lean)
  distinguishes coupled phases from a Cartesian product model.
  Here the three P/H ratios must satisfy two actual shared equations.

## Independent subset DP and stock checks

```js

function* perms(a,k=0){if(k===a.length){yield a.slice();return}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];yield*perms(a,k+1);[a[k],a[i]]=[a[i],a[k]]}}
function allChart(n,seed){
 let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=seed&1;A[j][i]=1-(seed&1);seed>>=1;}
 return A;
}
function big(A,P,T){
 let n=A.length,N=n+T.reduce((a,b)=>a+b,0),B=Array.from({length:N},()=>Array(N).fill(0)),g=[];
 for(let a=0;a<T.length;a++)for(let j=0;j<T[a];j++)g.push(a);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
  let x=j<n?A[i][j]:i<n?Number(!(P[g[j-n]]>>i&1)):1;
  B[i][j]=x;B[j][i]=1-x;
 }return B
}
function strong(A,P){
 const B=big(A,P,P.map(()=>1)),N=B.length;
 for(const inv of [false,true]){let s=1,t=0;while(s!==t){t=s;for(let i=0;i<N;i++)if((s>>i)&1)for(let j=0;j<N;j++)if(inv?B[j][i]:B[i][j])s|=1<<j;}
 if(s!==(1<<N)-1)return false;
 }return true;
}
function poly(A,P,Pi){
 const n=A.length,D=n+2,W=[1,D,D*D],K=D**3,ZZ=Array(K).fill(0);
 const masks=Array.from({length:8},(_,m)=>{let S=[0,1,2].filter(i=>m>>i&1);return {S,offset:S.reduce((a,b)=>a+W[b],0)}});
 let U=new Int32Array(K),V=new Int32Array(K);
 for(const p of Pi){
  U.fill(0);U[0]=1;
  for(let g=0;g<=n;g++){
   let i=g?p[g-1]:-1,j=g<n?p[g]:-1,L=[];
   for(const {S,offset} of masks){
    if(!S.length){if(i<0||j<0||A[i][j])L.push(0);continue}
    if((i<0||!(P[S[0]]>>i&1))&&(j<0||(P[S.at(-1)]>>j&1)))L.push(offset);
   }
   V.fill(0);for(let s=0;s<K;s++)if(U[s])for(const v of L)V[s+v]+=U[s];[U,V]=[V,U];
  }
  for(let s=0;s<K;s++)ZZ[s]+=U[s];
 }
 let M=0,rows=[];
 for(let i=1;i<D;i++)for(let j=1;j<D;j++)for(let k=1;k<D;k++){
  let z=ZZ[i+D*j+D*D*k];if(z){M=Math.max(M,i*j*k);rows.push([i,j,k,z]);}}
 if(!M||M&(M-1))return {M};
 function c(n,k){let z=1;for(let i=1;i<=k;i++)z=z*(n+1-i)/i;return z}
 let out=new Map,full=new Map;
 for(const [i,j,k,z] of rows)for(let a=1;a<=i;a++)for(let b=1;b<=j;b++)for(let d=1;d<=k;d++){
  let u=z*c(i,a)*c(j,b)*c(k,d)*((i+j+k-a-b-d)%2?-1:1),B=a*b*d,key=[a,b,d].join(',');
  out.set(B,(out.get(B)??0)+u);full.set(key,(full.get(key)??0)+u);
 }
 return {M,D:[...out].filter(([a,b])=>b!==0).sort((x,y)=>x[0]-y[0]),F:[...full].filter(([a,b])=>b!==0)};
}
function H(A){let n=A.length,N=1<<n,D=new Float64Array(N*n),sum=0;for(let M=1;M<N;M++)for(let i=0;i<n;i++)if(M>>i&1){
 let V=M^(1<<i),z=V?0:1;for(let j=0;j<n;j++)if((V>>j&1)&&A[i][j])z+=D[V*n+j];D[M*n+i]=z;if(M===N-1)sum+=z;
}return sum}


function fromMasks(M){return M.map(x=>M.map((_,j)=>(x>>j)&1))}
function cover(A){let n=A.length,N=1<<n,F=Array(N).fill(0),S=new Float64Array(N*n);F[0]=1;
for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let V=m^(1<<i),z=V?0:1;for(let j=0;j<n;j++)if((V>>j&1)&&A[i][j])z+=S[V*n+j];S[m*n+i]=z;F[m]+=z;}
let p=0;for(let m=0;m<N;m++)p+=F[m]*F[N-1-m];return [F[N-1],p];}
function inflate(A,P,Q){
 let n=A.length, N=n+Q.reduce((s,q)=>s+q.length,0),B=Array.from({length:N},()=>Array(N).fill(0)),labels=[];
 for(let g=0;g<Q.length;g++)for(let j=0;j<Q[g].length;j++)labels.push([g,j]);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let a=labels[i-n],b=labels[j-n];let x=j<n?A[i][j]:i<n?Number(!(P[b[0]]>>i&1)):a[0]===b[0]?Q[a[0]][a[1]][b[1]]:1;
  B[i][j]=x;B[j][i]=1-x;}
 return B
}
function pad(A,n){const m=A.length,N=m+n;return Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i<m&&j<m?A[i][j]:Number(i<j)))}

const A0=allChart(4,4), P0=[11,0,2], W0=fromMasks([40,1,3,6,15,30]);
if(String(cover(A0))!=='5,32'||String(cover(W0))!=='19,256')throw Error('stock');
if(H(inflate(A0,P0,[A0,A0,pad(A0,2)]))!==524913)throw Error('founder');
for(let t=1;t<=3;t++)if(H(big(A0,P0,[t,t,t+2]))!==2**(3*t+4)+5)throw Error('pad');
```
