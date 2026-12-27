# Twenty simultaneous primes for the paired-shell Hamilton register: 67 and 71

This independently replays [Euler's 67 witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798334233076979) and constructs a new paired witness at 71. The [previous four-field replay](https://github.com/eliottcassidy2000/each-problem/commit/9746baccd57c5b1ce6d3ad3b0dc3ad833cb89043) supplies the earlier field and guard data. With the stated inherited physical resets and initial charts this extends simultaneous modular Hamilton-path counts to the twenty listed primes through 71, with the established parity restrictions. It does not control the absolute size of any witness or realize any prescribed absolute odd count.

## Finite witnesses

Use literal binomial shells on the parity spaces of dimension d=(p−1)/2; all ten operators invertible on each of the four new spaces. Let E=p·lcm_{1≤j≤d}(p^j−1), and strip from p^d−1 all prime factors shared with smaller-degree factors or any older field GL bounds. The surviving integers are
```
p=67: 3273155445114143424037597539618597289
p=71: 68939248067424885408922852150554289753091
```
Both L divide E/p and miss the higher 13², 23², 29² register exponent factors (the higher guards only add characteristic prime powers to the tested reduced-degree bounds). No factorization of L is required. W=word^(E/L) is nonidentity and W^L=I. As any nonidentity eigenvalue must have degree d, its cyclic center spans the full field space. Use the chronological two-letter alphabets (A,S3) and (A,B) for odd and even shores, respectively. The six-letter alphabet for the second word is W, its two generator conjugates, and the three corresponding inverses. The second word to power E/p is the transvection.

| Prime / shore | W word | transvection word | center / annihilator ranks | last chosen conjugation index |
|---|---|---|---|---:|
| 67 odd | 1100111010100011000 | 3514053451502433222 | 33 / 32 | 1793 |
| 67 even | 01010100010110011111010 | 4410105431231053410520034 | 33 / 32 | 1822 |
| 71 odd | 11011001101000101011 | 5533122320420122145 | 35 / 34 | 2831 |
| 71 even | 10011111101111010000010011 | 520044113521021421 | 35 / 34 | 2848 |

The 71 search used an irreducibility screen for the first word: check the degree-5 and degree-7 Frobenius gcds and the degree-35 identity. For the second word screen for a single linear factor in gcd(characteristic polynomial, its derivative), then evaluate the power and all stated ranks. The proof uses the displayed words and rank checks, not a probability model for the search.

For 67, (ord 4,ord 9)=(33,11) and the phase derivative at common step 33 has coefficients (10,15). For 71 both orders equal 35 and the step-35 coefficients are (2,32). The prime parts of 35 are 5 and 7, already carried by the smaller physical guards. No additional higher guard or founder cells are needed. In the reset, all raw 67 and 71 maps are invertible so their idempotent resets are identities. Use the previous ordered isolation (all earlier registers held) and one common final forward-pair exponent. The usual first-three profile reads are free because the full shear group is available; use f(2)=1,f(3)=0 for the nonzero derivative and set f(1) to the desired phase residue.

Archive lenses: [mixed Frobenius registration](https://github.com/eliottcassidy2000/math/commit/20743ba2d24e4f2fb1e94b1adf860c4a5e00818a) distinguishes rational from reduced rank, hence the literal rank replay; [two-axis primitive probes](https://github.com/eliottcassidy2000/math/commit/e199f1615120f0c4853825897f23a9c4820eb96b) keeps the primitive directions separate from the collapsed conductor; [projective point at infinity](https://github.com/eliottcassidy2000/math/commit/867fee9a104cb66af96ab89071ff350c37093b92) emphasizes checking all named profile coordinates before removing a chart point.

## Direct replay (JavaScript)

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

function checkNew(p,L,w,t,side,glPower=false,cap=3000){
 const d=(p-1)/2,Z=BigInt(L),E=BigInt(p)*ll(p,d),I=eye(d);
 const all=Array.from({length:10},(_,i)=>small(i,p,side)),rawRanks=all.map(g=>rank(g,p));
 must(rawRanks.every(x=>x===d),'raw ranks');
 const G=[all[0],all[side===1?5:1]],winv=g=>pw(g,E-1n,p);
 const W=pw(word(G,w,p),(glPower?gl(p,d):E)/Z,p);
 must(E%Z===0n&&!same(W,I)&&same(pw(W,Z,p),I),'W');
 const B=[W,...G.map(g=>mul(mul(g,W,p),winv(g),p))];B.push(...B.map(a=>pw(a,Z-1n,p)));
 const T=pw(word(B,t,p),ll(p,d),p),H=T.map((v,i)=>v.map((x,j)=>mod(x-I[i][j],p)));
 must(rank(H,p)===1&&mul(H,H,p).flat().every(x=>!x),'transvection');
 const j=H[0].findIndex((_,j)=>H.some(r=>r[j])),u=H.map(r=>[r[j]]),i=u.findIndex(r=>r[0]);
 const inv=Array.from({length:p},(_,k)=>k).find(k=>mod(k*u[i][0],p)===1);
 const f=[H[i].map(x=>mod(x*inv,p))],rows=[...f],js=[0], centers=[];let v=u,h=f,Wi=pw(W,Z-1n,p);
 for(let a=0;a<d;a++){centers.push(v.flat());v=mul(W,v,p);}
 v=u;
 for(let a=1;a<=cap&&rows.length<d-1;a++){v=mul(W,v,p);h=mul(h,Wi,p);
 if(mul(h,u,p)[0][0]===0&&mul(f,v,p)[0][0]!==0&&rank([...rows,h[0]],p)>rows.length){rows.push(h[0]);js.push(a);}}
 const Wsmall=(q)=>same(pw(W,Z/BigInt(q),p),I);
 let F=Z, fac=[];for(let q=2n;F<1000000000000n&&q*q<=F;q++){if(F%q)continue;let e=0;do{F/=q;e++;}while(F%q===0n);fac.push([Number(q),e]);}if(F>1n&&F<1000000000000n)fac.push([Number(F),1]);
 must(rank(centers,p)===d&&rows.length===d-1,'register rank');return {p,side,L,fac,fullOrder:fac.length>0&&fac.every(([q])=>!Wsmall(q)),rawRanks,last:js.at(-1),js,pivot:[i,j,H[i][j]]};
}


const entries=[
 [67,'3273155445114143424037597539618597289','1100111010100011000','3514053451502433222',1],
 [67,'3273155445114143424037597539618597289','01010100010110011111010','4410105431231053410520034',2],
 [71,'68939248067424885408922852150554289753091','11011001101000101011','5533122320420122145',1],
 [71,'68939248067424885408922852150554289753091','10011111101111010000010011','520044113521021421',2]];
for(const row of entries)console.log(checkNew(...row));
const olds=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67];
function strip(a,b){for(let g=gcd(a,b);g>1n;g=gcd(a,b))a/=g;return a;}
function ord(a,p){let x=a%p,k=1;while(x!==1){x=x*a%p;k++;}return k;}
for(const [p,d,L,dx,dy] of [[67,33,3273155445114143424037597539618597289n,10,15],
 [71,35,68939248067424885408922852150554289753091n,2,32]]){
 let x=BigInt(p)**BigInt(d)-1n;
 for(let j=1;j<d;j++)x=strip(x,BigInt(p)**BigInt(j)-1n);
 for(const q of olds.filter(q=>q<p))x=strip(x,gl(q,q<=11?32:(q-1)/2));
 for(const q of [13,23,29])must(gcd(L,BigInt(q)*ll(q,(q+1)/2))===1n,'higher guard');
 must(x===L&&ll(p,d)%L===0n,'stripped exponent');
 must(same([4n,9n].map(b=>Number((b**BigInt(d)-1n)/BigInt(p)%BigInt(p))),[dx,dy]),'phase derivative');
 console.log(p,ord(4,p),ord(9,p));
}

```
