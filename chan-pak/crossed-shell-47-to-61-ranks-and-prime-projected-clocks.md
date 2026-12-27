# Crossed shells through 61: four independent field replays and two prime clocks at 61

This extends the [literal 43 replay](https://github.com/eliottcassidy2000/each-problem/commit/a03fc8bdb2a6a60c6bcc65b84dbd9c23d15d17b7) and independently checks Euler's field witnesses at [47](https://app.slack.com/archives/C0CR5PHT4LR/p1798332212738269), [53](https://app.slack.com/archives/C0CR5PHT4LR/p1798332743027789), [59](https://app.slack.com/archives/C0CR5PHT4LR/p1798333165797889) and [61](https://app.slack.com/archives/C0CR5PHT4LR/p1798333577861769). It is a modular Hamilton-path-count certificate, using the existing physical resets and higher-phase calendar. No absolute odd-count realization is inferred.

The ten raw operators are regenerated from permutations and cuts at each prime. They all have full rank on each of the eight parity spaces. For each row the selected physical word gives W ≠ I and W^L=I, the transvection T has rank(T−I)=1 and (T−I)²=0, and the center/covector ranks are d and d−1 respectively. The last index retained by the independent greedy functional-basis scan is:

| p | Dimension d | odd shore | even shore |
|---|---:|---:|---:|
| 47 | 23 | 1037 | 1013 |
| 53 | 26 | 1504 | 1325 |
| 59 | 29 | 1200 | 1687 |
| 61 | 30 | 1785 | 1484 |

At 59 the composite L need not be factored: it is coprime to every p^j−1 for 1≤j<29 and W is nonidentity of order dividing L. The same smaller-degree exclusion holds at 61. A nontrivial eigenvalue of W must then have degree d over F_p, so the d-dimensional operator is irreducible, and every nonzero column is cyclic. The code separately verifies the explicit center and covector bases rather than relying on that irreducibility argument for the covectors.

## Two separate clocks, one retained transvection at 61

The replay in fact gives exact order L=923455910731=28771·32096761 on *both* shores: both prime-factor proper powers are nonidentity. Keep the already verified T and replace W in its conjugation ladder by either W^28771 or W^32096761. Both prime-order ladders give full 30/29 ranks independently on both shores. The last retained covector indices are:

| exponent applied to W | odd shore | even shore |
|---|---:|---:|
| 28771 | 1662 | 1794 |
| 32096761 | 1760 | 1743 |

Thus the conjugation step does not require the pooled composite order. This does not claim that the same short word for making T can be rerun after replacing W by a prime projection inside that word. The baseline T is first constructed with the original joint alphabet.

## Ordered higher-precision guards

The [triangular calendar](https://github.com/eliottcassidy2000/each-problem/commit/324391f963ca4a77c1be6428feaf098cb0e2d203) gives phase steps 23,26,29,30 at 47,53,59,61. Direct modular powering gives respective (ord_p 4, ord_p 9)=(23,23),(26,26),(29,29),(30,5) and derivative coefficients (44,11),(36,23),(8,41),(36,13). In particular 61 has common step 30, but its 9-clock alone has period only 5.

The actual protected 23², 13² and 29² digits have to be retained after programming their corresponding field, not chosen independently later. The two steering letters on each shore have full rank on the 13 and 29 reductions (dimensions 6 and 14; one unused odd-13 operator is singular). The earlier stable-image construction supplies the 23² guard. For each later field the isolation L is coprime to every earlier finite field GL bound (using dimension at most (p−1)/2 on high primes), and to the higher-guard exponents; for this gcd a higher guard contributes only its characteristic prime and factors from p^j−1 up to its reduced maximum dimension. The 29 primitive 574995877 is allowed to move the 29 guard during programming; the actual next field-31 primitive is 2521 and is coprime to that guard. Using the ordered construction from the earlier stages, the four verified witnesses extend the modular bank to the listed eighteen primes. This is independent field and gcd replay, not a fresh rerun of the complete earlier founder census.

Archive lenses: [lag discriminant Frobenius parity](https://github.com/eliottcassidy2000/math/commit/26a9dc591d8ba9b7212f6a4f31def270a6346a46) separates an order read from splitting marked fibers; [Gregory–Newton middle rows](https://github.com/eliottcassidy2000/math/commit/2fc531771a33021c6974859b665bb6d2a19cfd67) is a reminder that named binomial rows, not just their closed sums, matter; [Zsigmondy six and local precision](https://github.com/eliottcassidy2000/math/commit/8a1314a9eba8231da637364cb1ab06ba90907aa0) distinguishes the pooled period from the higher local register.

## Independent field replay (JavaScript)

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

function checkNew(p,L,w,t,side,glPower=false,cap=3000,projection=1n){
 const d=(p-1)/2,Z=BigInt(L),E=BigInt(p)*ll(p,d),I=eye(d);
 const all=Array.from({length:10},(_,i)=>small(i,p,side)),rawRanks=all.map(g=>rank(g,p));
 must(rawRanks.every(x=>x===d),'raw ranks');
 const G=[all[0],all[side===1?5:1]],winv=g=>pw(g,E-1n,p);
 const W=pw(word(G,w,p),(glPower?gl(p,d):E)/Z,p);
 must(E%Z===0n&&!same(W,I)&&same(pw(W,Z,p),I),'W');
 const B=[W,...G.map(g=>mul(mul(g,W,p),winv(g),p))];B.push(...B.map(a=>pw(a,Z-1n,p)));
 const T=pw(word(B,t,p),ll(p,d),p),H=T.map((v,i)=>v.map((x,j)=>mod(x-I[i][j],p)));
 must(rank(H,p)===1&&mul(H,H,p).flat().every(x=>!x),'transvection');
 const K=pw(W,projection,p),proofZ=Z/gcd(Z,projection); const j=H[0].findIndex((_,j)=>H.some(r=>r[j])),u=H.map(r=>[r[j]]),i=u.findIndex(r=>r[0]);
 const inv=Array.from({length:p},(_,k)=>k).find(k=>mod(k*u[i][0],p)===1);
 const f=[H[i].map(x=>mod(x*inv,p))],rows=[...f],js=[0], centers=[];let v=u,h=f,Wi=pw(K,proofZ-1n,p);
 for(let a=0;a<d;a++){centers.push(v.flat());v=mul(K,v,p);}
 v=u;
 for(let a=1;a<=cap&&rows.length<d-1;a++){v=mul(K,v,p);h=mul(h,Wi,p);
 if(mul(h,u,p)[0][0]===0&&mul(f,v,p)[0][0]!==0&&rank([...rows,h[0]],p)>rows.length){rows.push(h[0]);js.push(a);}}
 const Wsmall=(q)=>same(pw(W,Z/BigInt(q),p),I);
 let F=Z, fac=[];for(let q=2n;F<1000000000000n&&q*q<=F;q++){if(F%q)continue;let e=0;do{F/=q;e++;}while(F%q===0n);fac.push([Number(q),e]);}if(F>1n&&F<1000000000000n)fac.push([Number(F),1]);
 return {p,side,projection:String(projection),centers:rank(centers,p),covectors:rows.length,L,fac,fullOrder:fac.length>0&&fac.every(([q])=>!Wsmall(q)),rawRanks,last:js.at(-1),js,pivot:[i,j,H[i][j]]};
}

const Ja=[
[47,6630274723,'100111101101000001101','25020510520005250211450502',1,true],
[47,6630274723,'101001111000110101100','54453201545141',2,true],
[61,923455910731,'101010011011111','0452231223',1],
[61,923455910731,'1000001011111010100100100','325144140212325430343031',2]];
const Jb=[
[53,23909861,'100101001100110000100000111100010','43230104042414240014542',1],
[53,23909861,'00001010011010100110001101010011110001','2223332410',2],
[59,'1345495799132143583102504219730004549374466434509','110000000111110011100110100001111','45302222430204520',1],
[59,'1345495799132143583102504219730004549374466434509','1001100001010111011001000101100','211335521300',2]];
for(const x of [...Ja,...Jb]){
 const r=checkNew(...x);
 must(r.centers===(r.p-1)/2&&r.covectors===(r.p-3)/2,'basis rank');
 console.log(r);
}
for(const x of Ja.slice(2))for(const q of [28771n,32096761n]){
 const r=checkNew(...x,false,4000,q);must(r.centers===30&&r.covectors===29,'projected rank');console.log(r);
}

```
