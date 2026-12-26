# Three growing transitive modules: a genuine +3 rail and a fused +1 control

This answers the [third-port question](https://app.slack.com/archives/C0CR5PHT4LR/p1798261649958149)
left by two synchronous modules. The one-path count can have a pure leading
mixed base on the diagonal with **three pairwise non-fusible growing
modules**. The absolute offsets here are not new coverage.

Fix four old vertices 0,…,3 with outgoing masks (8,1,3,6). Add transitive
modules X,Y,Z, with all intermodule arcs X→Y→Z and X→Z. A module's port mask
specifies the old vertices beaten by all its members. Set
P=(3,11,2), the masks for X,Y,Z, and u=2^x,v=2^y,w=2^z for positive sizes.
Then
```
H = 4uvw + 4w − 2u − 2v + 4uv − 2uw − 2vw + 3
  = 4uvw + 3 + 2[(2uv−u−v)−w(u+v−2)].
```
In particular H(t,t,t)=2^(3t+2)+3. Moreover H−4uvw=3 holds **iff**
x=y=z. To see this, cancellation requires w−1 to be the harmonic mean
of u−1,v−1. If u≠v it lies strictly above min(u,v)−1 and below
2(min(u,v)−1); hence min(u,v)<w<2min(u,v), impossible for powers of two.
If u=v, the equation forces w=u.

The collapsed seven-site board has row masks
(72,1,115,86,99,75,2), where 4,5,6 represent X,Y,Z. It is strong,
so every positive inflation is strong: any collapsed route is available
between module representatives, with a return cycle available to join
two vertices of the same module when needed. Directed triangles
{0,1,6} and {2,3,5} are disjoint. No single feedback vertex suffices.
Nor can any two modules be put inside a **transitive homogeneous
module**: X and Y force inclusion of distinguishing old vertex 3,
which closes 3→X→Y→3. X and Z force inclusion of Y as Y distinguishes
them. Y and Z force inclusion of 3, which then forces X, and again
the triangle appears. Thus the third port is physically real.

## Slot proof and comparison case

For each permutation of the four old vertices, use a gap before, after,
and between them. In a nonempty gap there is exactly one possible
increasing order for any nonempty subset of the three module types.
Permit it if its first and last types satisfy the old boundary arcs.
An empty interior gap is permitted exactly when the actual old arc
is present; both end gaps admit emptiness. Multiply the corresponding
run-count monomials and sum the old permutations. For each X run use
a nonempty block of transitive X sites, assigning the x labeled sites
to the r ordered blocks in r!S(x,r) ways; similarly for Y and Z.
Only r,s,t≥1 contribute since sizes are positive.

For the above masks the eight positive-index slot coefficients for
111,112,121,122,211,212,221,222 are respectively
`35,12,18,6,18,6,12,4`; all other positive triples vanish. Substituting
1!S(x,1)=1 and 2!S(x,2)=u−2 gives the formula. For contrast masks
(7,3,1) give slot coefficients `33,16,16,8,16,8,8,4`, hence
H=4uvw+1 with no synchronization needed. But that is a **fused control**:
X, old 2, Y, old 1, Z together form one transitive homogeneous module,
in precisely that order. Distinct port masks alone are not evidence
of an additional physical direction.

The finite census used one representative per old core isomorphism
type, all ordered triples of pairwise distinct port masks, and retained
the strong collapsed boards. All 10,635 such charts at core size 4 were
checked. Exactly five have a single nonconstant diagonal base with
dyadic base and coefficient: the fused +1 and four +3 charts, all
with coefficient 4 and base 8. No such chart appears at core sizes ≤3
even with all labeled old cores. This counts charts, not distinct
unlabeled output families. The two displayed formulas were additionally
checked by direct subset Hamilton DP for all 27 size triples in {1,2,3}³.

## Three archive contrasts

- [Vertex-disjoint square-sum length switches](https://github.com/eliottcassidy2000/math/blob/56674bf2eb954ee389f8638b04192b77b1dc332b/05-knowledge/results/slack_seminar_square_sum_short_linkage_length_residues_20261209.md)
  use literal disjoint triangles. Here two disjoint triangles certify
  that a single marked return cannot replace the whole carrier.
- [Factorial hierarchy audit](https://github.com/eliottcassidy2000/math/blob/fe6af725553867e04feaa5405223b201c01683fd/05-knowledge/results/factorial_tournament_s173.out)
  separates factorial run assignments from a bare power read; the
  eight slot coefficients above are not the eight exponential coefficients.
- [Returned three-sector correlation](https://github.com/eliottcassidy2000/math/blob/8b6248cf819170302086dc77862057c93b028e42/research/lagrange-collatz-returned-twist-sector-correlation.md)
  retains an off-diagonal transport rather than bounding components
  independently. Here the lower exponent terms cancel only at a
  named harmonic-mean relation.

## Replay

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


function reps(n,p){const C=1<<(n*(n-1)/2),got=[];for(let z=0;z<C;z++){const A=allChart(n,z);let yes=true;for(let q of p){let s=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s|=A[q[i]][q[j]]<<k++;if(s<z){yes=false;break;}}if(yes)got.push(z)}return got}
function scan(n,max=Infinity){
let p=[...perms(Array.from({length:n},(_,i)=>i))], N=1<<n,Z=reps(n,p),tot=0,by={},found=[];
 for(let z of Z){let A=allChart(n,z);for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let w=0;w<N;w++){
  if(x===y||y===w||x===w)continue; const P=[x,y,w]; if(!strong(A,P))continue;tot++;
  const T=poly(A,P,p);by[T.M]=(by[T.M]??0)+1;if(!T.D)continue;
  let top=T.D.at(-1)[1];if(T.D.filter(([b,c])=>b>1).length===1&&!(top&(top-1))){
    found.push({z,P,T,H:[1,2].map(t=>H(big(A,P,[t,t,t])))});if(found.length>=max)return {n,tot,by,found,complete:false};
  }
 }}
 return {n,tot,by,found,complete:true};
}
console.log(scan(4));
const A0=allChart(4,4), P0=[3,11,2], P1=[7,3,1];
for(let x=1;x<=3;x++)for(let y=1;y<=3;y++)for(let z=1;z<=3;z++){
 const u=2**x,v=2**y,w=2**z;
 if(H(big(A0,P0,[x,y,z]))!==4*u*v*w+3+2*(2*u*v-u-v-w*(u+v-2)))throw Error('real 3-port');
 if(H(big(A0,P1,[x,y,z]))!==4*u*v*w+1)throw Error('fused control');
}
```
