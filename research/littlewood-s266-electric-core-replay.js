// Run node research/littlewood-s266-electric-core-replay.js
// Reconstruct signatures and check exact arithmetic / rank certificate.
"use strict";
const fs=require("fs"),path=require("path");
const D=JSON.parse(fs.readFileSync(path.join(__dirname,"littlewood-s266-electric-core-inventory.json"),"utf8"));
function bits(n){return n.toString(2).replace(/0/g,"").length;}
function perms(A){return A.length?A.flatMap((x,i)=>perms(A.slice(0,i).concat(A.slice(i+1))).map(y=>[x,...y])):[[]];}
function canon(a,aut=false){let g=new Map;for(let i=0;i<a.length;i++){let d=bits(a[i]);if(!g.has(d))g.set(d,[]);g.get(d).push(i);}let G=[...g.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);let best=Infinity,mult=0;function rec(i,p){if(i===G.length){let m=0,q=0;for(let x=0;x<p.length;x++)for(let y=x+1;y<p.length;y++){if(a[p[x]]>>p[y]&1)m|=1<<q;q++;}if(m<best){best=m;mult=1;}else if(m===best)mult++;return;}for(let v of perms(G[i]))rec(i+1,[...p,...v]);}rec(0,[]);return aut?[best,mult]:best;}
function mat(n,m){let a=Array(n).fill(0),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>q++&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
function strong(a){let n=a.length;for(let i=0;i<n;i++){let r=1<<i;while(true){let s=r;for(let j=0;j<n;j++)if(r>>j&1)s|=a[j];if(s===r)break;r=s;}if(r!==(1<<n)-1)return false;}return true;}
function Hcount(a){let n=a.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let b=m^(1<<i);if(!b)dp[m][i]=1;else for(let j=0;j<n;j++)if(a[j]>>i&1)dp[m][i]+=dp[b][j];}return dp.at(-1).reduce((a,b)=>a+b,0);}
function det(A){let n=A.length;if(!n)return 1n;A=A.map(r=>r.slice());let s=1n,prev=1n;for(let k=0;k<n-1;k++){if(!A[k][k]){let h=k+1;while(h<n&&!A[h][k])h++;if(h===n)return 0n;[A[h],A[k]]=[A[k],A[h]];s=-s;}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/prev;for(let i=k+1;i<n;i++)A[i][k]=0n;prev=p;}return s*A[n-1][n-1];}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function frac(a,b){let g=gcd(a,b);return String(a/g)+"/"+String(b/g);}
function sig(a,h0){
 let n=a.length,H=BigInt(h0),s=Array(n).fill(0n),e=Array(n).fill(0n),W=Array.from({length:n},()=>Array(n).fill(0n));let hh=0n;
 function walk(p,used){if(p.length===n){hh++;s[p[0]]++;e[p.at(-1)]++;for(let i=1;i<n;i++){W[p[i]][p[i-1]]++;W[p[i-1]][p[i]]++;}return;}for(let i=0;i<n;i++)if(!(used>>i&1)&&(!p.length||(a[p.at(-1)]>>i&1)))walk([...p,i],used|1<<i);}
 walk([],0);if(H!==hh)throw Error("H");
 let L=W.map((r,i)=>r.map((x,j)=>i===j?H*r.reduce((x,y)=>x+y,0n):-H*x));
 for(let v of [s,e])for(let i=0;i<n;i++)for(let j=0;j<n;j++)L[i][j]+=(i===j?H*v[i]:0n)-v[i]*v[j];
 let A=L.slice(1).map(r=>r.slice(1)),Dt=det(A),v=s.slice(1).map((x,j)=>x-e[j+1]);let C=A.map((r,i)=>[...r,v[i]]);C.push([...v,0n]);let R=-det(C);
 return {tau:frac(Dt,H**BigInt(2*(n-1))),delta:frac(BigInt(n-1)*Dt-R,Dt),balance:s.every((x,i)=>x===e[i])};
}
let rep=[0],rows=[],ct=[];
for(let n=2;n<=8;n++){
 const set=new Set();for(let m of rep){let a=mat(n-1,m);for(let b=0;b<1<<(n-1);b++){let c=a.slice();c.push(0);for(let i=0;i<n-1;i++)if(b>>i&1)c[n-1]|=1<<i;else c[i]|=1<<(n-1);set.add(canon(c));}}
 rep=[...set];let count=0;
 for(let mask of rep){let a=mat(n,mask);if(!strong(a))continue;let H=Hcount(a);if(H>73)continue;let [_,aut]=canon(a,true),converse=canon(a.map((x,i)=>(((1<<n)-1)^(1<<i))^x))===mask;rows.push({n,mask,H,aut,converse,...sig(a,H)});count++;}
 ct.push([n,rep.length,count]);
}
rows.sort((a,b)=>a.H-b.H||a.n-b.n||a.mask-b.mask);
if(JSON.stringify(rows)!==JSON.stringify(D.rows)||JSON.stringify(ct)!==JSON.stringify(D.ct))throw Error("inventory mismatch");
const C=D.certificate,bs=C.gcd_free_basis.map(BigInt),M=C.valuations,P=C.prime;
for(let d=2;d*d<=P;d++)if(P%d===0)throw Error("prime");
for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++)if(gcd(bs[i],bs[j])!==1n)throw Error("not gcd-free");
for(let r=0;r<M.length;r++){let [a,b]=C.tau_rows[r].split("/").map(BigInt),x=1n,y=1n;for(let j=0;j<bs.length;j++){let v=M[r][j];if(v>0)x*=bs[j]**BigInt(v);else if(v<0)y*=bs[j]**BigInt(-v);}if(x*b!==y*a)throw Error("factor row");}
if(new Set(rows.map(x=>x.tau)).size!==124||M.length!==124||bs.length!==157)throw Error("dimensions");
function pow(a,e){let b=1;while(e){if(e%2)b=b*a%P;a=a*a%P;e=Math.floor(e/2);}return b;}const mod=x=>(x%P+P)%P;
let e=M.map(r=>r.map(mod)),rank=0,piv=[];
for(let j=0;j<bs.length&&rank<e.length;j++){
 let i=e.findIndex((r,i)=>i>=rank&&r[j]);if(i<0)continue;[e[i],e[rank]]=[e[rank],e[i]];let u=pow(e[rank][j],P-2);for(let k=j;k<bs.length;k++)e[rank][k]=e[rank][k]*u%P;
 for(let i=rank+1;i<e.length;i++)if(e[i][j]){let t=e[i][j];for(let k=j;k<bs.length;k++)e[i][k]=mod(e[i][k]-t*e[rank][k]);}
 piv.push(j);rank++;
}
if(rank!==124||JSON.stringify(piv)!==JSON.stringify(C.pivot_columns))throw Error("rank");
console.log(JSON.stringify({ct,strongTypes:rows.length,selfConverse:rows.filter(r=>r.converse).length,distinctTau:new Set(rows.map(r=>r.tau)).size,gcdFreeBases:bs.length,rank},null,2));
