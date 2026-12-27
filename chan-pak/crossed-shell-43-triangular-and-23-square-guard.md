# Fourteen-prime crossed shells: 43 replay and ranks of the next 23-power guard

Both literal 43 kernels independently replay. This completes the triangular extension of the [41 paired-shell compiler](https://github.com/eliottcassidy2000/each-problem/commit/9c2e3df87e9917fd5014f4a74c59e356afd80388) to arbitrary mixed prime powers through 43. It does not prove exact Hamilton-count attainment or include a 47 kernel.

## 43 replay and ordering

On either F43 parity chart, all ten literal maps have rank 21. The primitive order 84110461 has valuation one in GL21(43) and is absent from all previous GL bounds. The specified words, replayed independently below, yield the order element, rank-one transvection, and 20 annihilator covectors with 21 cyclic centers. The previous primitive order 211 is genuinely present at 43. Program the old profiles first, letting 43 change without becoming zero, then use the 43 kernel that fixes every older register. The already fixed mod-3 and mod-7 phase charts suffice for step 21, with derivative 25B4^s+2C9^s. The same founder bank and guard sizes can therefore be used. A [simple-quotient separation lemma](https://github.com/eliottcassidy2000/each-problem/commit/2b2594a4700d76b639d832fa3252b313af75fc4c) also explains why this relative order overlap cannot force an actual coupling of the verified marginal SL actions. Triangular powering is explicit and does not require constructing the whole finite observer group.

## A check and a rank formula for the next guard

A later phase at 47 reads the actual mod-23² profile after programming mod 23, so extending 43 alone does not finish that guard. Here is an independent check of the stable-image part and a rank calculation on its thickening.

Keep all slots indexed modulo p^a for p=23. The reflected coefficients satisfy c_d(r)=c_(−d)(−r), verified as rational polynomial identities of degree at most four by five exact values per coefficient, so raw maps commute with reflection J. On mod-p values they commute with shift τ:r↦r+p since the coefficients depend only on r mod p. This mod-p module is free rank p over the local ring F_p[ε]/ε^L with ε=τ−1 and L=p^(a−1). The quotient ε=0 is the base field profile (sum along each shift orbit), and a stable idempotent on the full module has free image over that ring. On the ε=0 quotient the r=0 slot is killed by the first A. On both parities independently the exact field replay of the odd recipe A,S3 gives (odd rank 9, even rank 11); the even recipe A,B,A gives (11,10). Both sandwich generators are invertible on the full reduced stable image in each case. Nakayama therefore keeps them invertible on the thickened mod-p image and then on the actual stable summand modulo p^a, provided the shared integer reset powers are taken as stable idempotent powers.

There is a useful exact parity-rank refinement. On ε^j/ε^(j+1), reflection acts as (−1)^j times the base induced reflection, because JτJ=τ⁻¹. Thus if d_± are the base even/odd ranks under J, the thickened ranks are
```
rank(E)_± = ((L+1)/2)d_± + ((L−1)/2)d_∓ .
```
Reflection has order two prime to p, so the parity summands are direct and their graded dimensions add. The same ranks apply to the lifted direct summands over Z/p^a by reduction. At 23² the odd recipe gives odd/even ranks **229/231**, and the even recipe gives **242/241**. These are not the dimensions in the non-23 part of the group bound: that group sees only the reduced parity blocks, of dimension at most 11. The 47 marginal kernel and the full mixed-power composition are still separate tests.

Archive connections: [prime-power jet splitting](https://github.com/eliottcassidy2000/math/commit/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63) distinguishes the reduced observer from its thickening; [weighted relay exponents](https://github.com/eliottcassidy2000/math/commit/7f57d89e8666de7f7c62e6b1e29cb3ee6cf4ce97) keeps the annihilating power distinct from group cardinality; [primitive spectral order](https://github.com/eliottcassidy2000/math/commit/deb54f8ff94c72c1a91a047614f9fa2359eebd30) retains the order-bearing coordinate rather than identifying similar residues.

## Standalone exact replay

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
function mul(A,B,p){const R=Array.from({length:A.length},()=>Array(B[0].length).fill(0));for(let i=0;i<A.length;i++){const x=A[i],r=R[i];for(let k=0;k<B.length;k++){const w=x[k];if(w)for(let j=0;j<r.length;j++)r[j]+=w*B[k][j];}for(let j=0;j<r.length;j++)r[j]%=p;}return R;}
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
 return {p,q,side,js,ranks:All.map(x=>rank(x,p))};
};

const results=[
check(43,84110461,'110100010110011001001011101','500114125403540413050122113',1),
check(43,84110461,'11011110000101101100000011001000010','034523',2)
];
const p=43,E=[[2,22],[3,22],[5,22],[7,22],[11,22],[13,6],[17,8],[19,9],[23,10],[29,14],[31,15],[37,18],[41,20]];
const Q=gl(p,21),L=[84110461n,2199253519n];
const exponents=[4n,9n].map(b=>Number((b**21n-1n)/43n%43n));
const old=[157,41761,523,7792003,211,574995877,2521,613,12892843,103826101].filter(q=>Q%BigInt(q)===0n);
const dim=[6,8,9,9,14,15,17,20,21], ps=[13,17,19,23,29,31,37,41,43];
function orders(side){const ds=[...dim];if(side===2){ds[3]=10;ds[6]=18;}
const ord=ps.map((p,i)=>gl(p,ds[i])/(BigInt(p-1)*gcd(BigInt(p-1),BigInt(ds[i]))));
return ord.every((a,i)=>i===0||a>ord[i-1]);}
must(same(old,[211])&&same(exponents,[25,2])&&orders(1)&&orders(2),'phase or old overlap');
must(L.every(q=>Q%q===0n&&Q%(q*q)!==0n&&E.every(([r,d])=>gl(r,d)%q!==0n)),'primitive overlap');
must(results.every(r=>r.ranks.every(k=>k===21)),'raw rank');

{
const p=23,Q=gl(p,11),I=eye(11);
function polynomialTerms(o,r){
 const B=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;};
 const z=Array(7).fill(0);
 if(o===0)z[3]=r*r;
 else if(o===1){z[2]=-r;z[3]=r*r;z[4]=r;}
 else for(const[k,d,x]of raw[o-2])z[d+3]+=x*B(r,k);
 return z;
}
for(let o=0;o<10;o++)for(let r=0;r<=4;r++)must(same(polynomialTerms(o,r),polynomialTerms(o,-r).reverse()),'reflection');
const out=[];
for(const recipe of [[0,5],[0,1,0]]){
 const line=[];
 for(const side of [1,2]){
  let E=I;
  for(const o of recipe)E=pw(mul(mul(E,small(o,p,side),p),E,p),Q,p);
  const r=rank(E,p);
  must(same(mul(E,E,p),E)&&[...new Set(recipe)].every(o=>rank(mul(mul(E,small(o,p,side),p),E,p),p)===r),'unstable recipe');
  line.push(r);
 }
 out.push(line);
}
console.log(JSON.stringify(out));
}
console.log(JSON.stringify(results));
```
