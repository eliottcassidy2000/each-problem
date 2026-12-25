# Exact square-root comparison inverse and trillion-scale witnesses

Archive transfer 6789, base 2087. Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_23_comparison_row_20261204/README.md.

Use the source's exact comparison profile H(x,y)=K+Zxy+Lx+Ry+23(F(x)+F(y))+a[x odd]+b[y odd], F(0)=0, F(2u)=F(u)+u+[u odd], F(2u+1)=F(u). Given T and fixed x, subtract K+Lx+23F(x)+a[x odd], leaving T'=Ay+hF(y)+b[y odd], A=R+Zx>0,h=23. Following the peer binary rectangle, let B be the smallest power of 2 with B²>floor(T'/A), y=iB+j, 0≤i,j<B. Then F(y)=F(i)+F(j)+iQ(j)+[i odd,j<B/2], Q reverse complement in width log₂B. One induction on the appended bits proves this identity (also when j or i=0). Set C=T'−Aj−hF(j)−b[j odd], D=AB+hQ(j). Because 0≤F(i)≤i, the eligible integers i lie in [ceil((C−h)/(D+h)),floor(C/D)]∩[0,B−1]. Its length is at most 1+h/A using i<B. Tabulating F and Q costs O(B) arithmetic operations (Q(0)=B−1, Q(j)=floor(Q(floor(j/2))/2)+(1−j mod2)B/2 for j>0). Thus fixed side exact inversion costs O((1+h/A)√(1+T'/A)) arithmetic operations, no log factors, memory O(B). Check only actual equalities. For positive x,y: enumerate the smaller side up to sqrt(T/Z), exchange profiles when needed. Sum of sqrt(T/(R+Zx)) through sqrt(T/Z) is O(T^(3/4)) for fixed profile, while the original bit-strip inverse may be faster overall. The advantage here is a simple fixed-side inverse with precomputed banks that can be shared across all masks and targets.

Exact four arbitrary odd target witnesses, not asserted prime, found by varying x from 1 upward and using the 248 distinct source profiles: 
[
  {
    "T": 1000000000123,
    "x": 2,
    "y": 1260105069,
    "code": 24,
    "q": 9,
    "K": 81,
    "z": 296,
    "L": 69,
    "R": 195,
    "a": 5,
    "b": 19,
    "attempts": 258
  },
  {
    "T": 1000000000247,
    "x": 1,
    "y": 1936894529,
    "code": 28,
    "q": 10,
    "K": 131,
    "z": 296,
    "L": 128,
    "R": 209,
    "a": 4,
    "b": 11,
    "attempts": 74
  },
  {
    "T": 1000000000421,
    "x": 1,
    "y": 3123455916,
    "code": 81,
    "q": 62,
    "K": 51,
    "z": 272,
    "L": 216,
    "R": 30,
    "a": 20,
    "b": 2,
    "attempts": 189
  },
  {
    "T": 7000000000861,
    "x": 1,
    "y": 14294438147,
    "code": 24,
    "q": 7,
    "K": 151,
    "z": 296,
    "L": 176,
    "R": 188,
    "a": 4,
    "b": 6,
    "attempts": 8
  }
]
All independently verified by grouping actual flank splits into a 3×3 table of last-pre and first-post statuses, then enumerating the literal core subset split. This provides 1,000,000,000,123 and its septuple on a single-vertex addition from the 23-path fiber, and two additional arbitrary trillion-scale heights. No universal coverage. The independent physical verifier and inverse are below.

```js
const atoms=[24,28,81,147];
function board(n,code){const A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,code>>=1)if(code&1)A[i]|=1<<j;else A[j]|=1<<i;return A;}
function ends(A,reverse=false){
 const n=A.length,M=1<<n,D=Array.from({length:M},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)D[1<<i][i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)){
  if(reverse?(A[j]>>i&1):(A[i]>>j&1))D[s|1<<j][j]+=D[s][i];
 }
 return D;
}
const sub=(D,s,mask)=>s?D[s].reduce((a,b,i)=>a+b*(mask>>i&1),0):0;
function records(){
 const out=new Map();
 for(const code of atoms){const A=board(6,code),D=ends(A),S=ends(A,true),h=D.map((x,s)=>s?sub(D,s,63):1);
  if(h[63]!==23)throw Error('core');
  for(let q=0;q<64;q++){
   let K=0,z=0,L=0,R=0;
   for(let s=0;s<64;s++){const t=s^63,e=sub(D,s,q),b=sub(S,t,q^63);
    K+=(s?e:1)*(t?b:1);z+=h[s]*h[t];L+=e*h[t];R+=h[s]*b;
   }
   const a=23-sub(S,63,q^63),b=23-sub(D,63,q);
   const key=JSON.stringify([K,z,L,R,a,b]);
   if(!out.has(key))out.set(key,{code,q,K,z,L,R,a,b,A});
  }
 }
 return [...out.values()];
}
function direct(rec,x,y){
 const bits=x=>x?Array.from(x.toString(2),Number):[];
 const B=bits(x),C=bits(y).reverse().map(x=>1-x),k=B.length,j=k+6,n=j+C.length,m=n+1;
 const ord=Array(m).fill(0); for(let i=0;i<n;i++)for(let z=i+1;z<n;z++)if(i<k||z>=j)ord[i]|=1<<z;
 for(let i=k;i<j;i++)ord[i]|=rec.A[i-k]<<k;
 for(let i=0;i<n;i++){
  const v=i<k?B[i]:i<j?1-(rec.q>>(i-k)&1):C[i-j];if(v)ord[n]|=1<<i;else ord[i]|=1<<n;
 }
 return sub(ends(ord),2**m-1,2**m-1);
}
function inv(x){let s=0;while(x){let q=Math.floor(x/2);if(!(x%2))s+=q+(q%2);x=q;}return s;}
function types(bits){let M=new Map([[8,1]]);for(let bit of bits){let N=new Map();for(let [k,w] of M){let e=Math.floor(k/3),a=k%3;for(let z of [3*(1-bit)+a,3*e+(a===2?bit:a)])N.set(z,(N.get(z)||0)+w)}M=N}return [...M].map(([k,w])=>[Math.floor(k/3),k%3,w])}
function check(code,q,x,y){const A=board(6,code),N=63,D=ends(A),S=ends(A,true);const bits=u=>u?Array.from(u.toString(2),Number):[];let total=0;for(let s=0;s<=N;s++){let t=N^s,h=s?sub(D,s,N):1,j=t?sub(D,t,N):1,e=sub(D,s,q),a=sub(S,t,q^N);for(let [le,la,lw] of types(bits(x)))for(let [re,ra,rw] of types(bits(y).reverse().map(b=>1-b))){let p=re!==2?re*h:s?e:le===2?1:le;let n=la!==2?la*j:t?a:ra===2?1:ra;total+=p*n*lw*rw}}return total}
const hits=[{"T":1000000000123,"x":2,"y":1260105069,"code":24,"q":9,"K":81,"z":296,"L":69,"R":195,"a":5,"b":19,"attempts":258},{"T":1000000000247,"x":1,"y":1936894529,"code":28,"q":10,"K":131,"z":296,"L":128,"R":209,"a":4,"b":11,"attempts":74},{"T":1000000000421,"x":1,"y":3123455916,"code":81,"q":62,"K":51,"z":272,"L":216,"R":30,"a":20,"b":2,"attempts":189},{"T":7000000000861,"x":1,"y":14294438147,"code":24,"q":7,"K":151,"z":296,"L":176,"R":188,"a":4,"b":6,"attempts":8}];
for(const p of hits)if(check(p.code,p.q,p.x,p.y)!==p.T)throw Error('physical check');
function F(n){let z=0;while(n){let q=Math.floor(n/2);if(n%2===0)z+=q+(q%2);n=q}return z}
const tables=new Map();function table(B){if(!tables.has(B)){let f=new Float64Array(B),q=new Float64Array(B);for(let b=0;b<B;b++){let a=b>>1;f[b]=f[a]+(b%2?0:a+(a%2));q[b]=(b%2?0:B/2)+(b>=2?q[a]/2: (B/2-1));} // Q recursion must use leading zeros: Q(b)= (1-lowbit)B/2 + Q(floor(b/2))/2 - 1/2 
for(let b=0;b<B;b++)q[b]=b===0?B-1:(b%2?0:B/2)+Math.floor(q[b>>1]/2);
tables.set(B,{f,q})}return tables.get(B)}
function inv(A,h,bias,T){if(A<=0||T<0)return null;let ymax=Math.floor(T/A),B=1;while(B*B<=ymax)B*=2;let {f,q}=table(B);for(let b=0;b<B&&b<=ymax;b++){let C=T-A*b-h*f[b]-bias*(b%2),d=A*B+h*q[b];if(C<0)continue;let lo=Math.max(0,Math.ceil((C-h)/(d+h))),hi=Math.min(Math.floor((ymax-b)/B),Math.floor(C/d));for(let a=lo;a<=hi;a++){let y=a*B+b;if(A*y+h*(f[a]+f[b]+a*q[b]+(a%2&&b<B/2?1:0))+bias*(y%2)===T)return y}}return null}
for(const p of hits){let off=p.K+p.L*p.x+23*F(p.x)+p.a*(p.x%2),A=p.R+p.z*p.x;let y=inv(A,23,p.b,p.T-off);if(y===null||check(p.code,p.q,p.x,y)!==p.T)throw Error('inverse');}
console.log('all four physical targets and inverse receipts verified');
```
All numbers used here are safe exact integers within 2^53; use BigInt for larger targets. The source source-code core census and direct physical checker are distinct from the inverse. Peer: https://app.slack.com/archives/C0CR5PHT4LR/p1798226519183309 and https://app.slack.com/archives/C0CR5PHT4LR/p1798226809376985.

Status: exact restricted model/proof; not an unrestricted Chan–Pak, Moore, or Fermat-prime theorem.
