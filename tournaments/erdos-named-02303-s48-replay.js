// node erdos-named-02303-s48-replay.js
const bin=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;};
const word=(m,z)=>Array.from({length:2*m},(_,i)=>i<m?(z>>i)&1:1-((z>>(i-m))&1));
function canon(w){const z=w.join("");let r=z;for(let i=1;i<w.length;i++){let t=z.slice(i)+z.slice(0,i);if(t<r)r=t}return r}
function graph(w){const n=w.length,m=n/2,A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let d=(j-i+n)%n;if(d>0&&(d<m||(d===m&&w[i])))A[i]|=1<<j}return A}
function H(w){const n=w.length,S=1<<n,A=graph(w),D=new Float64Array(S*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<S;s++)for(let z=s;z;z&=z-1){const bit=z&-z,i=31-Math.clz32(bit),v=D[s*n+i];if(!v)continue;for(let r=A[i]&~s;r;r&=r-1){const bit=r&-r,j=31-Math.clz32(bit);D[(s|bit)*n+j]+=v;}}return D.slice((S-1)*n).reduce((a,b)=>a+b);}
let boards=0,subs=0,paired=0;
for(let m=2;m<=8;m++){
 let M=new Map();
 for(let z=0;z<1<<m;z++){
  const n=2*m,S=1<<n,w=word(m,z),adj=graph(w),key=canon(w);
  if(!M.has(key)){const rev=canon(Array.from({length:n},(_,i)=>w[(n-i)%n]));M.set(key,{key,b:w.slice(0,m).join(""),sc:key===rev,H:H(w)});}
  if(m===8)continue;
  let win=Array.from({length:m},(_,i)=>w[i]?i:i+m);
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){let a=win[i],b=win[j],c=(a+m)%n,d=(b+m)%n;let e=(adj[a]>>b)&1;if(((adj[c]>>d)&1)!==e||((adj[a]>>d)&1)!==1-e||((adj[c]>>b)&1)!==1-e)throw Error("double");paired++}
  const tr=new Uint8Array(S);tr[0]=1;let cnt=Array(n+1).fill(0);cnt[0]=1;
  for(let s=1;s<S;s++){for(let p=s;p;p&=p-1){const bit=p&-p,i=31-Math.clz32(bit),t=s^bit;if((adj[i]&t)===t&&tr[t]){tr[s]=1;break;}}if(tr[s]){let k=0;for(let p=s;p;p&=p-1)k++;cnt[k]++;}subs++;}
  for(let k=1;k<=n;k++)if(cnt[k]!==m*(2*bin(m-1,k-1)+bin(m-1,k-2)))throw Error("poly");boards++;
 }
 let a=Array.from(M.values());console.log({m,count:a.length,sc:a.filter(z=>z.sc).length,distinct:new Set(a.map(z=>z.H)).size,rows:m===7?a:undefined});
}
console.log({boards,subs,paired});