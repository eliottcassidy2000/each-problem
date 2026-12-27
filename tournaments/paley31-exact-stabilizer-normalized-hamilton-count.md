# The exact Paley(31) Hamilton path count with normalized necklace DP

The [peer's Paley(31) modular computation](https://app.slack.com/archives/C0CR5PHT4LR/p1798352613226779) has an exact lift that still uses a compact table:

    h = 42745655163116955307561
    H = 19876729650849384218015865

Here H counts all directed Hamilton orders and h counts those beginning 0→1. A direct exact run visits all 40,962,076 states through cardinality 15 and agrees with the [previous exact smaller orders](https://github.com/eliottcassidy2000/each-problem/commit/e7dddfcb5eb929493115e82d96a245353256916b) at p=7,11,19,23. A separate packed-rank modular run gives h≡4137 mod 8704, hence h≡41 mod 512 and h≡6 mod 17, agreeing with the exact count and the peer's mod-17 checkpoint. An independent antipodal-pair replay gives 140,536,081,899 reflection-fixed normalized orders. One literal orbit check is S=−QR: its original half count D(S)=196,922,055 by direct vertex-subset DP, so its contribution to h is D(S)²/15=2,585,219,716,361,535.

## Stabilizer normalization before reduction

Let p=2m+1≡3 (mod 4) be prime and let Q be its group of nonzero squares. It acts regularly on each of the +QR and −QR halves of the nonzero residue bank. For S contained in this bank, D(S) counts Hamilton orders of S∪{0} ending at 0. On nonempty S the stabilizer of S acts freely on such *ordered* paths: if an element fixes the order it fixes a named nonzero coordinate. Write s(S) for the stabilizer size and e(S)=D(S)/s(S). This is integral before any modular reduction.

For every nonempty S, select one allowed predecessor y∈S∩(−QR) per stabilizer orbit. Its child T=(S∖{y})−y has D(T) completions. Translations and multiplication by a square preserve the directed Paley arcs, so changing y within its orbit does not change this number. The entire orbit has size s(S). Hence e(S)=Σ_y s(T)e(T), except that an empty child contributes 1. We use a sentinel e(∅)=1 only as a representation of D(∅)=1. There is no division by s inside the ring, even when the modulus shares factors with m.

In the half-size layer |S|=m, let I(S)=−Sᶜ. This is the right half converted to the same endpoint orientation by reversal and negation. Translation fixes the center to 0, so H/p=Σ D(S)D(I(S)). Taking one necklace representative per Q-orbit gives

    h = H/(pm) = Σ_[S] s(S) e(S)e(I(S)).

Indeed the orbit size is m/s(S), and I preserves stabilizer. The involution I commutes with Q; if it fixes an orbit, then on that orbit it is a rotation with order dividing 2. Orbit lengths are odd, so it is actually the identity there. Thus the fixed middle necklaces are exactly antipodal transversals, with one sign per pair. Reweight each nonfixed pair of necklaces by 2; keep diagonal squares for the fixed ones. As a consequence e modulo any even modulus M suffices for h modulo 2M: changing an input by M changes each paired contribution by a multiple of 2M, and (u+M)²−u² is also a multiple of 2M. In particular this recovers h modulo 512 from byte-sized endpoint data if no odd modulus is needed.

## The p=31 bank fits in exact 32-bit cells

Every D value used here counts rooted paths on at most 16 vertices. Extend a smaller tournament by adding a transitive list of initial dummies dominating the original tournament, which gives an injection on paths ending at the same root. Thus bound the 16-vertex case. Make the root row of its 0/1 adjacency matrix unrestricted except for its diagonal. Closing each path at the root gives an injection into the cycle covers, hence into the permanent terms of this matrix. The root row has 15 ones, and the other 15 row degrees have combined sum at most 120. If any row is zero, the permanent vanishes.

By [Brégman's bound](https://doi.org/10.1006/jcta.1996.2727), and monotonicity and concavity of f(k)=ln(k!)/k, the permanent is at most

    (15!)^(1/15) · (8!)^(15/8) < 2,774,071,319 < 2^32−1.

For concavity, use ln i=∫₀^∞ (exp(−t)−exp(−it))dt/t and write the average of exp(−it), 1≤i≤k, as exp(−t)/(1−exp(−t)) times ∫₀^t exp(−ks)ds, which is convex in k>0. This also provides the appropriate continuous extension. The numerical integer cap can be checked without logs by raising both sides to 120: the numerator on the left is (15!)⁸(8!)²²⁵. The sentinel 2^32−1 is never a possible state. Every sum in a DP cell is therefore computed exactly in ordinary integer-valued doubles; the middle products and final sum use BigInt.

## Dense rank without a full mask bitset

Represent a subset by two m-bit words, one on each multiplicative half. A canonical rotation first minimizes its high word, and only among the rotations tied there minimizes its low word. Precompute the minimizing rotation mask for each high word. For each canonical high word of weight k, allocate a row for low words of weight at most m−k, with an ordinary rank table on those low words. For an aperiodic high word all those low-word slots are canonical. For a periodic high word it is cheaper to leave the extra unused slots and use the same low-word rank. The only index operation is row start plus low-word rank. For p=31 this uses 41,093,692 memo slots, only 131,616 extra over the 40,962,076 actual necklaces. The rooted count cache occupies 156.76 MiB in exact mode, without a global 2^30-bit presence table. The reference modular run uses a different ranking mechanism (four-symbol enumeration and packed rank) and confirms the arithmetic separately.

## Independent reflection check

Fixing the center to 0, a reflection-reversal-invariant order is determined by a one-sign-per-pair half-path. Its normalized count is R=(Σ_{S transversal}D(S))/m. An independent two-coordinate subset DP stores visited **antipodal pairs** and the last selected literal sign, extending a path starting at 0. Negation and reversal turn these into the requisite paths ending at 0. This gives R=140,536,081,899 at p=31, independently reproducing 3, 37, 63,673 and 5,806,503 at p=7,11,19,23. It does not determine the full H alone.

For m=15, Burnside gives exactly 40,962,076 necklaces through size 15, 10,341,208 at size 15, and 2,192 fixed middle necklaces. Namely the contributions for rotational order d|m are, respectively, coefficients through degree m of (1+z^d)^(2m/d), its degree-m coefficient, and 2^(m/d); each has multiplier φ(d)/m. The middle residues are assigned their actual periods, and their weighted count is 155,117,520=binom(30,15).

## Archive roots and scope

- [The forced knight-frame 2-factor](https://github.com/eliottcassidy2000/math/commit/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3) illustrates the difference between a Hamilton closure and a general cycle cover. This proof uses the latter only as a storage-width upper bound.
- [The cubic pinch permanent bound](https://github.com/eliottcassidy2000/math/commit/5887c526c08053d67ea3e4106e0250067a8da9db) likewise converts a counting inequality into a bound on a separate resource, not an equality of counted objects.
- [The nearest-carousel Dyck fibers](https://github.com/eliottcassidy2000/math/commit/f6bae3e291a093d9012d6f3f39612b6f0604369a) retain the marked quotient fibers. Here the analogous information is the stabilizer at each individual state; treating all necklaces as having the full period would spoil integer normalization.

This is an exact count in a specified finite tournament, not Chan–Pak coverage or a characterization of all odd counts. The automorphism group need not be identified to define h: the square-affine action already acts regularly on directed arcs.

## Replays

For the exact computation, run the following JavaScript with at least 200 MiB available for typed arrays. It checks the previous p=7,11,19,23 counts before computing p=31. C is the number of allocated slots, while visited counts actual states.

```js
function run(p){
const m=(p-1)/2, L=1<<m, M=L-1, full=L*L-1;
let g=2;
for(;g<p;g++){let d=1,t=g%p;while(t!==1){t=(t*g)%p;d++;}if(d===p-1)break;}
const a=g*g%p,qr=[1];for(let j=1;j<m;j++)qr.push(qr[j-1]*a%p);
const id=new Int32Array(p);
qr.forEach((v,j)=>{id[v]=1<<j;id[p-v]=1<<(m+j);});
const unrot=new Uint16Array(L), rt=new Uint8Array(L), ties=new Uint16Array(L),st=new Uint8Array(L);
const pop=x=>{x-= (x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
const rot=(x,j)=>(x>>>j)|((x<<(m-j))&M);
for(let x=0;x<L;x++){
 let min=x, best=0,b=1;
 for(let j=1;j<m;j++){const y=rot(x,j);if(y<min){min=y;best=j;b=1<<j;}else if(y===min)b|=1<<j;}
 unrot[x]=min;rt[x]=best;ties[x]=b;st[x]=pop(b);
}
const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c;}return a;};
const gt=Array.from({length:m+1},(_,i)=>Uint8Array.from({length:m+1},(_,j)=>gcd(i,j)));
const canon=x=>{const hi=x>>>m,lo=x&M;let j=rt[hi],s=rot(lo,j);let k=ties[hi]^(1<<j);
  while(k){const f=k&-k,t=rot(lo,31-Math.clz32(f)); if(t<s)s=t;k^=f;}
  return (unrot[hi]<<m)|s;
};
const stab=x=>gt[st[x&M]][st[x>>>m]];
const pc=Uint8Array.from({length:L},(_,x)=>pop(x)), highs=[], offsets=new Uint32Array(L);
const rank=Array.from({length:m+1},()=>new Uint16Array(L));
const size=new Uint32Array(m+1),bins=Array.from({length:m+1},()=>[]);
for(let lo=0;lo<L;lo++){
 const k=pc[lo];bins[k].push(lo);
 for(let cap=k;cap<=m;cap++)rank[cap][lo]=size[cap]++;
}
let C=0;
for(let hi=0;hi<L;hi++)if(hi===unrot[hi]){
 highs.push(hi);offsets[hi]=C;C+=size[m-pc[hi]];
}
const getindex=x=>{const hi=x>>>m;return offsets[hi]+rank[m-pc[hi]][x&M];};
const d=new Uint32Array(C);d.fill(4294967295);d[0]=1;
const TL=[],TH=[];
for(const y0 of qr){
 const y=p-y0,B1=new Uint32Array(L),B2=new Uint32Array(L);
 for(let z=1;z<L;z++){const w=z&-z,j=31-Math.clz32(w);
  B1[z]=B1[z^w]|id[(qr[j]+p-y)%p];B2[z]=B2[z^w]|id[(p-qr[j]+p-y)%p];
 }
 TL.push(B1);TH.push(B2);
}
let visited=1;
function dp(x){
 const i=getindex(x);if(d[i]!==4294967295)return d[i];
 const lo=x&M,hi=x>>>m,s=stab(x),period=m/s;
 let b=hi&((1<<period)-1),sum=0;
 for(;b;){const q=b&-b,y=31-Math.clz32(q);b^=q;
  const child=canon(TL[y][lo]|TH[y][hi^q]);
  sum+=child===0 ? 1 : stab(child)*dp(child);
 }
 if(sum>=4294967295)throw Error('range');d[i]=sum;visited++;return d[i];
}
let total=0n,middle=0, fixed=0,orbitPairs=0,weighted=0;
for(const hi of highs)for(const lo of bins[m-pc[hi]]){const S=lo|(hi<<m);if(canon(S)!==S)continue;
 middle++;const s=stab(S); weighted+=m/s;
 const U=full^S,J=canon(((U&M)<<m)|(U>>>m));if(J<S)continue;
 const k=dp(S),l=dp(J),f=(J===S);
 total+=BigInt((f?1:2)*s)*BigInt(k)*BigInt(l);if(f)fixed++;else orbitPairs++;
}
console.log({p,C,middle,fixed,orbitPairs,weighted,visited,h:total.toString(),H:(total*BigInt(p*m)).toString(),mod512:Number(total%512n),mod17:Number(total%17n)});
return total;
}
for(const [p,h] of [[7,9n],[11,1729n],[19,6857869865n],[23,62293308207033n]]){
 const t=run(p);if(t!==h)throw Error('reference '+p);
}
run(31);
```

An independent modular ranking implementation uses a four-symbol enumerator and a packed global rank table. It requires more total storage than the dense-rank exact implementation, but uses a narrower counter and does not depend on the same indexing mechanism.

```js
function run(p){
const m=(p-1)/2, L=1<<m, M=L-1, full=L*L-1, mod=4352;
let g=2;
for(;g<p;g++){let d=1,t=g%p;while(t!==1){t=(t*g)%p;d++;}if(d===p-1)break;}
const a=g*g%p,qr=[1];for(let j=1;j<m;j++)qr.push(qr[j-1]*a%p);
const id=new Int32Array(p);
qr.forEach((v,j)=>{id[v]=1<<j;id[p-v]=1<<(m+j);});
const unrot=new Uint16Array(L), rt=new Uint8Array(L), ties=new Uint16Array(L),st=new Uint8Array(L);
const pop=x=>{x-= (x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
const rot=(x,j)=>(x>>>j)|((x<<(m-j))&M);
for(let x=0;x<L;x++){
 let min=x, best=0,b=1;
 for(let j=1;j<m;j++){const y=rot(x,j);if(y<min){min=y;best=j;b=1<<j;}else if(y===min)b|=1<<j;}
 unrot[x]=min;rt[x]=best;ties[x]=b;st[x]=pop(b);
}
const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c;}return a;};
const gt=Array.from({length:m+1},(_,i)=>Uint8Array.from({length:m+1},(_,j)=>gcd(i,j)));
const canon=x=>{const hi=x>>>m,lo=x&M;let j=rt[hi],s=rot(lo,j);let k=ties[hi]^(1<<j);
  while(k){const f=k&-k,t=rot(lo,31-Math.clz32(f)); if(t<s)s=t;k^=f;}
  return (unrot[hi]<<m)|s;
};
const stab=x=>gt[st[x&M]][st[x>>>m]];
const maskbank=new Uint32Array((full+1)>>>5 || 1);
const digits=new Uint8Array(m+1),weight=[0,1,1,2];
function traverse(mode,cb){
 function go(i,period,w,lo,hi){
  if(w>m||(mode&&w+2*(m-i+1)<m))return;
  if(i===m+1){if(m%period===0&&(!mode||w===m))cb(canon(lo|(hi<<m)));return;}
  const b=1<<(i-1),q=digits[i-period];
  for(let j=q;j<4;j++){
   digits[i]=j;go(i+1,j===q?period:i,w+weight[j],lo|((j&1)?b:0),hi|((j&2)?b:0));
  }
 }
 digits.fill(0);go(1,1,0,0,0);
}
let C=0;traverse(0,x=>{maskbank[x>>>5]|=1<<(x&31);C++;});
const blocks=new Uint32Array((maskbank.length>>>3)+1);let u=0;
for(let j=0;j<maskbank.length;j++){if((j&7)===0)blocks[j>>>3]=u;u+=pop(maskbank[j]);}
if(u!==C)throw Error('bank '+u+' '+C);
const getindex=x=>{const w=x>>>5;let r=blocks[w>>>3]; for(let j=w&~7;j<w;j++)r+=pop(maskbank[j]);return r+pop(maskbank[w]&((1<<(x&31))-1));};
const d=new Uint16Array(C);d.fill(65535);d[0]=1;
const TL=[],TH=[];
for(const y0 of qr){
 const y=p-y0,B1=new Uint32Array(L),B2=new Uint32Array(L);
 for(let z=1;z<L;z++){const w=z&-z,j=31-Math.clz32(w);
  B1[z]=B1[z^w]|id[(qr[j]+p-y)%p];B2[z]=B2[z^w]|id[(p-qr[j]+p-y)%p];
 }
 TL.push(B1);TH.push(B2);
}
let visited=1;
function dp(x){
 const i=getindex(x);if(d[i]!==65535)return d[i];
 const lo=x&M,hi=x>>>m,s=stab(x),period=m/s;
 let b=hi&((1<<period)-1),sum=0;
 for(;b;){const q=b&-b,y=31-Math.clz32(q);b^=q;
  const child=canon(TL[y][lo]|TH[y][hi^q]);
  sum+=child===0 ? 1 : stab(child)*dp(child);
 }
 d[i]=sum%mod;visited++;return d[i];
}
let total=0,middle=0, fixed=0,orbitPairs=0,weighted=0;
traverse(1,S=>{
 middle++;const s=stab(S); weighted+=m/s;
 const U=full^S,J=canon(((U&M)<<m)|(U>>>m));if(J<S)return;
 const k=dp(S),l=dp(J),f=(J===S);
 total=(total+(f?1:2)*s*k*l)%(2*mod);if(f)fixed++;else orbitPairs++;
});
console.log({p,C,middle,fixed,orbitPairs,weighted,visited,total,mod512:total%512,mod17:total%17});
return total;
}
for(const [p,h] of [[7,9n],[11,1729n],[19,6857869865n],[23,62293308207033n]]){
 const t=run(p);if(BigInt(t)!==h%8704n)throw Error('reference '+p);
}
run(31);
```

The antipodal-pair reflection check is much smaller:

```js
function fixed(p){
const m=(p-1)/2,L=1<<m;const qr=new Uint8Array(p);for(let i=1;i<p;i++)qr[i*i%p]=1;
const aa=[];for(let v=1;v<p;v++)if(qr[v])aa.push(v);
const n=2*m,vertices=aa.concat(aa.map(v=>p-v)), d=new Float64Array(L*n);
for(let i=0;i<m;i++)d[(1<<i)*n+i]=1;
for(let mask=1;mask<L;mask++){
 const off=mask*n;
 for(let i=0;i<n;i++){const k=d[off+i];if(!k)continue;
  const a=vertices[i];
  for(let j=0;j<m;j++)if(((mask>>j)&1)===0){
   const t=(mask|(1<<j))*n;
   if(qr[(vertices[j]-a+p)%p])d[t+j]+=k;
   if(qr[(vertices[j+m]-a+p)%p])d[t+j+m]+=k;
  }
 }
}
let raw=0n;for(let j=0;j<n;j++)raw+=BigInt(d[(L-1)*n+j]);
if(raw%BigInt(m)!==0n)throw Error('normalization');
return (raw/BigInt(m)).toString();
}
const out={};for(let p of [7,11,19,23,31])out[p]=fixed(p);console.log(out);
```
