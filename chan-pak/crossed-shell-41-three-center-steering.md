# Thirteen-prime crossed shells: 41 kernel and three-center steering

This independently replays the extension of the [37 stable-image compiler](https://github.com/eliottcassidy2000/each-problem/commit/b737381ca4575f5667ad98646598603d6ec459a7) to 41. The old bank and common phase are unchanged. This is mixed-power residue coverage, not exact Hamilton-count realization.

## Exact local checks

The literal shell table gives rank 20 for all ten matrices on each parity rail. The two specified binomial-basis word products produce the order-103826101 element and rank-one transvection, independently verified below. The old register bounds are coprime to that prime order, including the 37 bound in ambient dimension 18. All nine earlier primitive orders miss GL20(41). Thus the standard exponent correction produces the chosen new primitive element while fixing the older registers, and the enlarged reset keeps its old projection. First-three reads are free; the step-20 derivative is 23B4^s+21C9^s. The base guards mod 256 and 25 lock the mod-4 and mod-5 phases, so nothing new is needed in the existing base bank. Setting f(2)=1,f(3)=0 and resolving f(1) gives the target and a unit derivative for lifting, with the usual separate CRT periods.

## Only three center changes are needed for the named reads

Let T=I+uf be the checked transvection and W the primitive element. The checked conjugacy relations give d−1 independent functionals annihilating u via rank-one commutators, with d=20. Thus the isolated kernel supplies every shear I+u g with g(u)=0. Conjugation provides every such shear along each basis center u_i=W^i u. In this basis a center shear changes only coordinate i.

The first-three-read matrix in that center basis has rank 3 **after deleting any single column**, on both shores (20 checks each in the replay). From any nonzero incoming vector keep one nonzero coordinate j unaltered. Choose three independent read columns outside j and solve the 3-by-3 system for the changes to those three coordinates. Implement each change by one center shear, reading the fixed nonzero coordinate j. So three center updates suffice; there is no need to steer the other 17 reads to arbitrary specified values. Each update uses at most 19 powers of the already isolated, named rank-one shears in that center's basis. With exponents 0…40 this is at most 2280 copies of fixed kernel shear words, plus center conjugations. The count is **after** constructing those fixed physical blocks; it does not make the original kernel block length or the eventual CRT clock small. No older register changes under these shears.

Archive links: [named pivot height](https://github.com/eliottcassidy2000/math/commit/175fefa320f341aabea3cb2f05a94f069123f1be) keeps a designated nonzero read; [cost-one transvection lift obstruction](https://github.com/eliottcassidy2000/math/commit/9dcdf8ca0eed67f74c6ef6e4e1ebb60f48f7c4ba) separates a field update from its physical implementation cost; [gap-monotone compression](https://github.com/eliottcassidy2000/math/commit/eb5ca50cc12c2b18b10720d5f0c269a1cd18775a) isolates the coordinates that need a genuine search. Here a spare pivot can be kept without consuming any of the three target reads.

## Reproduce

```js
const masks=[0,1,2,3,8,9,10,11];
const perm = a => a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(q=>[x,...q]));
const choose=(n,k)=>{let z=1;if(n<k)return 0;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;};
function table(mask){
 const A=Array.from({length:4},()=>Array(4).fill(0));
 [[0,3],[1,2],[0,1],[0,2]].forEach(([i,j],k)=>{if(!(mask>>k&1))[i,j]=[j,i];A[i][j]=A[3-j][3-i]=1;});
 const Q=new Map();
 for(const p of perm([0,1,2,3]))for(let cuts=0;cuts<8;cuts++){
  const w=[[p[0]]];for(let j=0;j<3;j++){if(cuts>>j&1)w.push([]);w.at(-1).push(p[j+1]);}
  let g=0,b=0,ok=true;
  for(const part of w)for(let j=0;j<=part.length;j++){
   const u=part[j-1],v=part[j],gap=(u===undefined||u<2)&&(v===undefined||v>=2),arc=u===undefined||v===undefined||A[u][v];
   if(gap){g++;b+=!arc;}else if(!arc)ok=false;
  }
  if(ok)for(let j=0;j<=b;j++){const d=g-w.length-j,k=w.length;const key=k+','+d;Q.set(key,(Q.get(key)??0)+(-1)**j*choose(b,j));}
 }
 return [...Q].map(([key,x])=>[...key.split(',').map(Number),x]).filter(q=>q[2]);
}
const raw=masks.map(table);
const mod=(a,p)=>((a%p)+p)%p;
function small(o,p,side){
 const n=(p-1)/2;return Array.from({length:n},(_,i)=>{
  const r=i+1,v=Array(n).fill(0),terms=o===0?[[0,r*r]]:o===1?[[-1,-r],[0,r*r],[1,r]]:raw[o-2].map(([k,d,x])=>[d,choose(r,k)*x]);
  for(let [d,x] of terms){let j=mod(r+d,p);if(j>n){j=p-j;x*=(-1)**side;}if(j)v[j-1]=mod(v[j-1]+x,p);}
  return v;
 });
}
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function mul(A,B,p){
 return A.map(row=>B[0].map((_,j)=>mod(row.reduce((s,x,i)=>s+x*B[i][j],0),p)));
}
function pw(A,e,p){let B=eye(A.length);for(;e;e>>=1n){if(e&1n)B=mul(B,A,p);A=mul(A,A,p);}return B;}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function rank(A,p){
 A=A.map(r=>[...r]);let d=0;
 for(let j=0;j<A[0].length&&d<A.length;j++){
  const i=A.findIndex((r,i)=>i>=d&&r[j]);if(i<0)continue;
  [A[i],A[d]]=[A[d],A[i]];const z=A[d][j],inv=Array.from({length:p},(_,k)=>k).find(x=>mod(x*z,p)===1);
  for(let i=d+1;i<A.length;i++){const u=A[i][j]*inv;A[i]=A[i].map((x,k)=>mod(x-u*A[d][k],p));}d++;
 }
 return d;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const gl=(p,d)=>{p=BigInt(p);let r=1n;for(let j=0;j<d;j++)r*=p**BigInt(d)-p**BigInt(j);return r;};
const ll=(p,d)=>{p=BigInt(p);let r=1n;for(let j=1;j<=d;j++){const x=p**BigInt(j)-1n;r=r/gcd(r,x)*x;}return r;};
const must=(x,s)=>{if(!x)throw new Error(s);};
const word=(A,s,p)=>[...s].reduce((x,j)=>mul(A[+j],x,p),eye(A[0].length));
const prime=q=>{for(let j=2;j*j<=q;j++)if(q%j===0)return false;return true;};
const check=(p,q,w,t,side)=>{
 const d=(p-1)/2,Q=gl(p,d),Z=BigInt(q);
 must(prime(q)&&Q%Z===0n&&Q%(Z*Z)!==0n,'prime multiplicity');
 for(let j=1;j<d;j++)must(BigInt(p)**BigInt(j)%Z!==1n,'primitive failed');
 const I=eye(d),All=Array.from({length:10},(_,i)=>small(i,p,side)),G=[All[0],All[side===1?5:1]];
 must(G.every(g=>rank(g,p)===d),'singular steering letter');
 const W=pw(word(G,w,p),Q/Z,p);
 must(!same(W,I)&&same(pw(W,Z,p),I),'bad order');
 const B=[W,...G.map(g=>mul(mul(g,W,p),pw(g,Q-1n,p),p))];
 B.push(...B.map(a=>pw(a,Z-1n,p)));
 const T=pw(word(B,t,p),ll(p,d),p),H=T.map((v,i)=>v.map((x,j)=>mod(x-I[i][j],p)));
 must(rank(H,p)===1&&mul(H,H,p).flat().every(x=>!x),'not transvection');
 const j=H[0].findIndex((_,j)=>H.some(r=>r[j])),u=H.map(r=>[r[j]]),i=u.findIndex(r=>r[0]);
 const inv=Array.from({length:p},(_,k)=>k).find(k=>mod(k*u[i][0],p)===1);
 const f=[H[i].map(x=>mod(x*inv,p))], rows=[...f], js=[0];
 let v=u,h=f,Wi=pw(W,Z-1n,p);
 for(let a=1;a<q&&rows.length<d-1;a++){
  v=mul(W,v,p);h=mul(h,Wi,p);
  if(mul(h,u,p)[0][0]===0&&mul(f,v,p)[0][0]!==0&&rank([...rows,h[0]],p)>rows.length){rows.push(h[0]);js.push(a);}
 }
 const centers=Array.from({length:d},(_,i)=>mul(pw(W,BigInt(i),p),u,p).flat());
 must(rank(rows,p)===d-1&&rank(centers,p)===d,'rank loss');
 const strip=centers[0].slice(0,3).map((_,i)=>centers.map(c=>c[i])); const drop=Array.from({length:d},(_,j)=>rank(strip.map(r=>r.filter((_,i)=>i!==j)),p)); return {p,q,side,js,ranks:All.map(x=>rank(x,p)),drop};
};
const out=[check(41,103826101,'1001001011101101','405051110341230445125244',1),check(41,103826101,'101001101','0330512102454',2)];
const q=103826101n, Q=gl(41,20);
for(const [p,d] of [[2,22],[3,22],[5,22],[7,22],[11,22],[13,6],[17,8],[19,9],[23,10],[29,14],[31,15],[37,18]])must(gl(p,d)%q!==0n,'old prime group: '+p);
for(const prime of [157,41761,523,7792003,211,574995877,2521,613,12892843])must(Q%BigInt(prime)!==0n,'new group overlap: '+prime);
must((4n**20n-1n)/41n%41n===23n&&(9n**20n-1n)/41n%41n===21n,'phase derivative');
must(out.every(x=>x.ranks.every(r=>r===20)&&x.drop.every(r=>r===3)),'rank chart');
console.log(JSON.stringify(out));
```
