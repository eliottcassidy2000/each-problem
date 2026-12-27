# Crossed shells through 29 and 31: independent rank replay and a physical word bound

This is modular covering of Hamilton path counts, not exact Chan–Pak. Use the [five-prime founder library](https://github.com/eliottcassidy2000/each-problem/commit/4cbed31231055a1430ef01de51aefccaa07a7f72) and [independent high-prime steering](https://github.com/eliottcassidy2000/each-problem/commit/68825cc5a8b02b6d90cec3c58292ec4dc745747c). The numbers here are for the specified crossed-shell operations, not general bounds on tournament constructions.

## 29 and 31 certificates

I replayed the 29 packet, SHA-256 `65fb67c92fee918420edbbdd3eaf106059d6d9588b82b49513aaea5961a7274d`: both 22-slot reset recipes preserve the old weighted reads and the whole F23 stable projection, and both SL14 rank certificates pass. Below is an independent derivation of the raw four-shell tables by direct permutation and slot cuts, followed by both 29 and 31 rank tests. For 29 the original order witness uses U·|GL14(29)|/574995877; omitting U keeps its order but invalidates the named transvection words. Here U is the 22-slot old bound times the four earlier field GL orders (using dimension 9 or 10 at 23).

At 31 the odd word `0110011110111` in the initial summary did not produce order 2521 with the literal A,S3 matrices and exponent |GL15(31)|/2521. The replacement word `1101001010111101001010101100011` does, with transvection product `44354340`. The supplied even witness passes unchanged. Both give 14 independent annihilator covectors and 15 independent centers, hence SL15 by the same rank-one commutator argument as at 19. Also **all ten** listed raw matrices, including S11, have rank 15 on both F31 shores in this replay. The actual founder bank check succeeds independently (53,391 odd, 8,229 even including the empty word).

The prime 2521 is absent from the older profile orders and from GL22 on each of the five base fields. Conversely the six earlier primitive orders are absent from GL15(31). The product of the full old bound and the old profile orders is therefore a unit mod 2521. The same modular exponent correction as before realizes the exact new witness while fixing every old register. Both reset generators are invertible at 31, so a reset powered by the enlarged common exponent also acts as identity there. To see that its projection on the old register is unchanged, for any finite endomorphism an idempotent positive power is unique: beyond the transient it is the identity on the eventual image and the entry phase is fixed by the exponent being a multiple of the eventual period. Replacing the common exponent by a multiple preserves each old idempotent reset update. The nested archive certificate still supplies the old base and F23 compatibility; the new replay does not rerun the entire base census.

The common phase step at 31 is 15 (4 has order 5 and 9 order 15); the earlier ternary and quinary guards already fix that step. The derivative is 6B4^e+17C9^e. Setting f(2)=1,f(3)=0 and solving for f(1) gives the requested residue and a unit derivative without changing the other six higher registers. At 29 the common step is 14 and the derivative is B4^e+15C9^e. With the previously enlarged 7-adic guard this phase is fixed as well. Hence the 29 composition extends to arbitrary mixed powers through 31 in the same scope, using one common forward-pair exponent.

## A shorter-word bound using states, not group orders

Fix the actual reset founder, including its weighted base vector, and let X be the reachable joint orbit of this vector and the six marked field profiles, under the two physical letters EGE. These are permutations on the stable register, so every positive target witness is a walk in X. A shortest walk repeats no joint state: dropping any repeated-state segment gives the same future on those named registers, while remaining a literal positive shell word. Therefore the number of *shortest* EGE letters needed for the target is at most |X|−1.

An explicit bound on |X| is `N^22 ∏(p^d−1)`, where N=2·256·27·25·49·121, and (p,d)=(13,6),(17,8),(19,9),(23,9 or 10),(29,14),(31,15). The F23 profile is on the stable image, not the whole 11-space. This is below 10^290 on either shore. One may replace N^22 by the exact cardinality of the stable image, or better, by the size of the orbit of the base founder. Each EGE step is one fixed physical block, so multiply by the actual maximal length of those blocks to convert to raw shell letters. This removes the cost of repeated loops from the *steering portion* of a shortest word; it does not bound the initial reset itself or the separate CRT forward-pair exponent. It is a considerably smaller kind of bound than multiplying all matrix group orders, but not a practical search length. To bound a single high-prime change with all previous registers fixed, the same bound applies; projection to the high-prime state alone does **not** suffice, since it can change what an erased loop does on an older register.

Archive lenses: [dyadic extinction words](https://github.com/eliottcassidy2000/math/commit/a04dc98802be8a8187c0ed90b7fae1e473e322a5) distinguish a shortest word on one lift from a universal word; [fixed-quotient shortest-word expansion](https://github.com/eliottcassidy2000/math/commit/aedfb657f6bfaa1affa396e58929afa8bda3129b) keeps the group held fixed while varying height; [hexagon versus full chart](https://github.com/eliottcassidy2000/math/commit/48498c958e3c34b2908f0bae89ae83903a382b67) distinguishes the actual allowed moves on two projected objects. Here the repeated-state comparison must be in the full physical observer, not in a single projected field.

## Reproduce the field tests independently

Save as JavaScript and run with Node. Optional founder files are the earlier pinned bank; preserve its first empty line on the even shore.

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
 const W=pw(word(G,w,p),Q/Z*(p===29?[ [2,8],[3,3],[5,2],[7,2],[11,2] ].reduce((a,[b,j])=>a*BigInt(b)**BigInt(j*22*22)*gl(b,22),1n)*gl(13,6)*gl(17,8)*gl(19,9)*gl(23,side===1?9:10):1n),p);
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
 return {p,q,side,js,ranks:All.map(x=>rank(x,p))};
};

const res=[
 check(29,574995877,'1101001000101101100011010','334323533115512',1),
 check(29,574995877,'1010101110111111','203233511521515',2),
 check(31,2521,'1101001010111101001010101100011','44354340',1),
 check(31,2521,'00010100111101101000001101','333043524',2)
];
for(const [p,q,d] of [[29,574995877,14],[31,2521,15]]){
 for(const [r,n] of [[2,22],[3,22],[5,22],[7,22],[11,22],[13,6],[17,8],[19,9],[23,10],...(p===31?[[29,14]]:[])])must(gl(r,n)%BigInt(q)!==0n,'old collision '+p+','+r);
 for(const a of [157,41761,523,7792003,211,...(p===31?[574995877]:[])])must(gl(p,d)%BigInt(a)!==0n,'new collision');
}
for(const [p,k,der] of [[29,14,[1,15]],[31,15,[6,17]]])for(const [b,i] of [[4n,0],[9n,1]]){
 must(b**BigInt(k)%BigInt(p)===1n&&(b**BigInt(k)-1n)/BigInt(p)%BigInt(p)===BigInt(der[i]),'phase or slope');
}
console.log(JSON.stringify(res));
const fs=require('fs');
for(const side of [1,2]){
 const path='words'+side+'.txt';
 if(!fs.existsSync(path))continue;
 const bank=fs.readFileSync(path,'utf8').replace(/\r?\n$/,'').split(/\r?\n/);
 must(bank.length===(side===1?53391:8229),'founder count');
 const G=Array.from({length:10},(_,i)=>small(i,31,side));
 for(const w of bank){
   let y=Array.from({length:15},(_,i)=>mod((i+1)**side,31));
   for(const o of w)y=mul(G[+o],y.map(x=>[x]),31).flat();
   must(y.some(x=>x),'zero founder');
 }
 console.log('nonzero F31 founders:',side,bank.length);
}
```
