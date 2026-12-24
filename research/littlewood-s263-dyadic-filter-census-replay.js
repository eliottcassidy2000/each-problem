// Run node research/littlewood-s263-dyadic-filter-census-replay.js
// Exact finite computations; wrap arithmetic <2^47, modular screen products <2^53.
"use strict";
function bits(n){return n.toString(2).replace(/0/g,"").length;}
function perms(A){return A.length?A.flatMap((x,i)=>perms(A.slice(0,i).concat(A.slice(i+1))).map(y=>[x,...y])):[[]];}
function canon(a){let g=new Map;for(let i=0;i<a.length;i++){let d=bits(a[i]);if(!g.has(d))g.set(d,[]);g.get(d).push(i);}const gs=[...g.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);let best=Infinity;
 function rec(i,p){if(i===gs.length){let q=0,m=0;for(let j=0;j<p.length;j++)for(let k=j+1;k<p.length;k++){if(a[p[j]]>>p[k]&1)m|=1<<q;q++;}best=Math.min(best,m);return;}for(let s of perms(gs[i]))rec(i+1,[...p,...s]);}rec(0,[]);return best;}
function mat(n,m){let a=Array(n).fill(0),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>q++&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
function Kof(a){let n=a.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0);H[0]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let b=s^(1<<i);if(!b)dp[s][i]=1;else for(let j=0;j<n;j++)if(a[j]>>i&1)dp[s][i]+=dp[b][j];H[s]+=dp[s][i];}let K=Array(n+1).fill(0);for(let s=0;s<N;s++)K[bits(s)]+=H[s]*H[N-1-s];return K;}
function reduce(K,m){let r=Array(m).fill(0);for(let i=0;i<K.length;i++)r[i%m]+=K[i];return r;}
let rep=[0],counts=[1],filters=[];for(let n=2;n<=8;n++){
 const newset=new Set();for(let old of rep){let a=mat(n-1,old);for(let b=0;b<1<<(n-1);b++){let c=a.slice();c.push(0);for(let i=0;i<n-1;i++)if(b>>i&1)c[n-1]|=1<<i;else c[i]|=1<<(n-1);newset.add(canon(c));}}
 rep=[...newset];counts.push(rep.length);let primitive=0,full=[];
 for(let m of rep){let K=Kof(mat(n,m)),R=reduce(K,8);if(R.slice(0,4).every((x,i)=>x===R[i+4]))primitive++;if(R.every(x=>x===R[0]))full.push({mask:m,K});}
 filters.push({n,primitive,full});
}
if(counts.join()!=="1,1,2,4,12,56,456,6880"||filters.at(-1).full.length!==4||filters.at(-2).primitive!==0)throw Error("census");

// Efficient word-length polynomial for a single triangle wrap of a one-apex word.
function bin(n,k){if(k<0||k>n)return 0;let b=1;for(let i=1;i<=k;i++)b=b*(n-i+1)/i;return b;}
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function term(n,l,x){let p=Array.from({length:n-l+1},(_,i)=>bin(n-l,i)*x**i),f=Array(l+1).fill(0);f[0]=1;f[l]=x;return conv(p,f);}
function block(n,l){let a=l?term(n,l,1):Array.from({length:n+1},(_,i)=>bin(n,i)),b=l?term(n,l,2):Array.from({length:n+1},(_,i)=>bin(n,i)*2**i);let c=conv(a,[1,2,1]);for(let i=0;i<=n;i++){c[i+2]+=b[i];c[n-i]+=b[i];}c[2]-=1;c[n]-=1;return c.map(x=>l?2*x:x);}
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
const wrap=[];
for(let L=12;L<=22;L++){
 let n=L+1,base=reduce(block(n,0),16),mat=[];
 for(let d=1;d<L;d++){let x=Array(16).fill(0);for(let l=3;l<=n;l+=2){let c=bin(d-1,l-3);if(c){let b=reduce(block(n,l),16);for(let j=0;j<16;j++)x[j]+=c*b[j];}}mat.push(x);}
 let first=0,full=0,primitive=0;
 for(let mask=0;mask<1<<L;mask++){
  let counts=[],z=base[0]-base[1],pr=base[0]-base[8];
  for(let d=1;d<L;d++){let c=pop(mask & ~(mask>>>d) & ((1<<(L-d))-1));counts.push(c);z+=c*(mat[d-1][0]-mat[d-1][1]);pr+=c*(mat[d-1][0]-mat[d-1][8]);}
  if(z===0){first++;let ok=true;for(let j=2;j<16;j++){let v=base[0]-base[j];for(let d=1;d<L;d++)v+=counts[d-1]*(mat[d-1][0]-mat[d-1][j]);if(v!==0){ok=false;break;}}if(ok)full++;}
  if(pr===0){let ok=true;for(let j=1;j<8;j++){let v=base[j]-base[j+8];for(let d=1;d<L;d++)v+=counts[d-1]*(mat[d-1][j]-mat[d-1][j+8]);if(v!==0){ok=false;break;}}if(ok)primitive++;}
 }
 wrap.push({L,order:n+2,first,full,primitive});
}
if(wrap.some(x=>x.full||x.primitive))throw Error("new wrap filter");

// Necessary mod-P screen for cyclic transitive triples up to total order50.
const P=1000003,N=50;let F=Array.from({length:N+1},()=>Array(N+1).fill(0)),B=Array.from({length:N+1},()=>Array(N+1).fill(0));F[0][0]=1;B[0][0]=1;
for(let n=1;n<=N;n++){B[n][0]=1;for(let k=1;k<=n;k++){B[n][k]=(B[n-1][k-1]+B[n-1][k])%P;F[n][k]=k*(F[n-1][k-1]+F[n-1][k])%P;}}
let H=Array.from({length:N+1},()=>Array.from({length:N+1},()=>new Float64Array(N+1)));
for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++){
 if(!a||!b||!c){H[a][b][c]=1;continue;}let h=0;
 for(let r=1;r<=c;r++)if(F[c][r]){
  let x=F[a][r]||0,y=F[b][r]||0,p=F[a][r-1]||0,q=F[b][r-1]||0,t=F[a][r+1]||0,u=F[b][r+1]||0;
  let v=((p+x)*(q+y)+(x+t)*(y+u)+x*y)%P;h=(h+v*F[c][r])%P;
 }H[a][b][c]=h;
}
let count=0,prime=[];for(let a=1;a<=N;a++)for(let b=a;b<=N-a;b++)for(let c=b;c<=N-a-b;c++){
 if(a+b+c<8)continue;let R=Array(16).fill(0);
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){let z=B[a][i]*B[b][j]%P;for(let k=0;k<=c;k++){let v=z*B[c][k]%P;v=v*H[i][j][k]%P;v=v*H[a-i][b-j][c-k]%P;let s=(i+j+k)%16;R[s]=(R[s]+v)%P;}}
 if(R.slice(0,8).every((x,i)=>x===R[i+8]))prime.push([a,b,c]);count++;
}
if(count!==3561||prime.length)throw Error("cyclic screen");
console.log(JSON.stringify({counts,filters,wrap,cyclicScreen:{modulus:P,count,primitive:prime}},null,2));
