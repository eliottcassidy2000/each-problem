# F6 base-sixteen: three missing high coefficients at index 320

2026-12-25; chronological transfer 301. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md) improves the preceding 256-family by losing two top subgroup coefficients. This session produces an explicit *third* vanished coefficient at the same first eligible index, lowering the degree bound by another L=210251316596.

Let q=67280421310721, N=320, L=(q-1)/320, g=18961425296881 (order 320 in F_q). The source has actual binary base-16 cube common-lift palette {0,a,b}, with b=-4206121374209 and a=-255b mod q; physical masks anchor 40663, rare 31092, common 162. Normalize the rare orbit label to 1, put t=g^220=-256. The following zero set of orbit exponents has size 64:

1, 4, 6, 16, 23, 25, 29, 38, 47, 49, 50, 51, 54, 63, 65, 72, 85, 91, 96, 102, 111, 118, 119, 121, 127, 129, 130, 135, 147, 152, 153, 158, 164, 166, 176, 183, 185, 189, 193, 198, 207, 209, 210, 211, 214, 220, 223, 232, 245, 251, 256, 257, 262, 271, 278, 279, 281, 287, 290, 295, 307, 312, 313, 318.

For x nonzero put f(x)=a when x^L=1, f(x)=0 when x^L=g^j for j in this set, and f(x)=b otherwise. Set f(0)=0. There is one rare and 255 common orbit values, hence the mean is zero. The first three power sums of zero labels are exactly

S1=67280421310465 = -256 mod q,
S2=67280421310465 = -256 mod q,
S3=67280404533505 = -16777216 mod q, not -256.

For j=1,2,3 the orbit-weighted moment is b(-256-S_j), by the full root-sum identity. Thus moments j=0,1,2 vanish and j=3 is nonzero. Subgroup invariance makes only powers divisible by L occur: reduce the unique interpolating polynomial mod X^q-X, then invariance by the kernel of X^L forces those exponents. For k<q-1 the coefficient of X^(q-1-k) is -sum_(x in F_q) x^k f(x); for k=jL this is -L times the root moment, with L nonzero in F_q. Consequently the degree is exactly

**317L = 66,649,667,360,932**,

strictly below the archived 318L=66,859,918,677,528. This is a concrete upper bound on the degree of a physical polynomial phase, not a lower bound for all functions, not a new Fermat primality theorem, and not a global degree minimum even at N=320.

## Mechanism and exact verification

Keep exponent 220, the singleton t, and the full 5-coset {1,65,129,193,257}; the latter contributes zero to powers 1,2,3 (it has primitive order 5). Add 29 distinct antipodal pairs with first exponents

4, 6, 16, 23, 25, 29, 38, 47, 49, 50, 51, 54, 63, 72, 85, 91, 96, 102, 111, 118, 119, 121, 127, 130, 135, 147, 152, 153, 158.

Each pair contributes zero to odd moments and twice its squared label to S2. We need sum of the 29 squared labels equal to (t-t²)/2 = -32896 in F_q. Partition the 153 allowed antipodal labels (exclude 0,220 and the five-coset labels mod160) into four banks of sizes 38,38,38,39. Independently sample 65536 distinct subsets of sizes 7,7,7,8, then match exact pair sums mod q across banks. In bank A+B retain sums in [0,floor(q/32768)), and search complementary sums in C+D. There were 130625 distinct retained sums; the displayed 29 labels are a successful match. All Number operations in the modular search are exact integers below 2^53; final verification uses BigInt. No probabilistic existence assumption is used: the explicit witness suffices.

Third odd moment of every construction in this exact singleton+5-coset+antipodal-pair family is t^3, so no fourth missing coefficient is possible here. Going beyond requires a different odd-moment compensation, not merely a larger bank of antipodal pairs. This is parallel to the odd-run law from [Littlewood's weighted Jacobsthal](https://github.com/eliottcassidy2000/each-problem/commit/2856cb940a0118b52e9d6ef0f3a6ac9521f44723): the blocked channel is an actual parity register.

Minimal replay:
```js
const q=67280421310721n,g=18961425296881n,L=(q-1n)/320n;
let R=[1n];for(let i=1;i<320;i++)R.push(R.at(-1)*g%q);
if(R.at(-1)*g%q!==1n||new Set(R.map(String)).size!==320)throw Error("order");
let pairs=[4,6,16,23,25,29,38,47,49,50,51,54,63,72,85,91,96,102,111,118,119,121,127,130,135,147,152,153,158];
let Z=[1,65,129,193,220,257,...pairs,...pairs.map(i=>i+160)];
if(new Set(Z).size!==64||Z.includes(0))throw Error("support");
let S=[1n,2n,3n].map(j=>Z.reduce((s,i)=>(s+R[i]**j)%q,0n));
if(S[0]!==q-256n||S[1]!==q-256n||S[2]!==q-16777216n)throw Error("moments");
console.log(S.map(String),String(317n*L));
```

Search replay:
```js
console.log((()=>{
const q=67280421310721n,g=18961425296881n,Q=Number(q),L=(q-1n)/320n;
let R=[1n];for(let i=1;i<320;i++)R.push(R.at(-1)*g%q);
let base=[1,65,129,193,220,257];
let banned=new Set([0,...base.map(i=>i%160)]);
let eligible=Array.from({length:160},(_,i)=>i).filter(i=>!banned.has(i));
let weights=eligible.map(i=>Number(R[i]*R[i]%q)), groups=[eligible.slice(0,38),eligible.slice(38,76),eligible.slice(76,114),eligible.slice(114)];
let w=groups.map(l=>l.map(i=>Number(R[i]*R[i]%q)));
let target=Q-32896; // target sum of squares from 29 pairs
let seed=183649871;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function list(t,k,N){let out=[],seen=new Set(),n=w[t].length;
while(out.length<N){let m=0n,sum=0,j=[];while(j.length<k){let i=rand()%n;let b=1n<<BigInt(i);if(m&b)continue;m|=b;j.push(i);sum+=w[t][i]}if(seen.has(m))continue;seen.add(m);out.push({s:sum%Q,m})}
return out.sort((a,b)=>a.s-b.s)}
function lower(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m].s<x)l=m+1;else r=m}return l}
function pairs(A,B,lo,hi,fn){ // enumerate (a+b) mod Q in half-open [lo,hi)
for(let a of A)for(let k=0;k<=1;k++){let l=lo+k*Q-a.s,h=hi+k*Q-a.s;if(h<=0||l>=Q)continue;for(let j=lower(B,Math.max(0,l));j<B.length&&B[j].s<h;j++){let b=B[j];let r=(a.s+b.s)%Q;if(fn(r,a,b))return true}}return false}
let W=Math.floor(Q/32768),N=65536,AA=list(0,7,N),BB=list(1,7,N),CC=list(2,7,N),DD=list(3,8,N),map=new Map();
pairs(AA,BB,0,W,(r,a,b)=>{map.set(r,[a.m,b.m]);return false});
let found=null;pairs(CC,DD,target-W+1,target+1,(r,c,d)=>{let a=map.get(target-r);if(!a)return false;found=[...a,c.m,d.m];return true});
if(!found)return {found:false,size:map.size,groups:groups.map(x=>x.length)};
let selected=[];for(let t=0;t<4;t++)for(let i=0;i<groups[t].length;i++)if(found[t]>>BigInt(i)&1n)selected.push(groups[t][i]);
let Z=[...base,...selected,...selected.map(i=>i+160)].sort((a,b)=>a-b);
let sums=Array.from({length:8},(_,j)=>Z.reduce((s,i)=>(s+R[i]**BigInt(j+1))%q,0n).toString());
return {found:true,size:map.size,selected,Z,sums,deg:String(317n*L),groups:groups.map(x=>x.length)};
})());
```

Three independently sampled archive lenses:
- [March S51l essential H1=0 assumption](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea): a nominal low rank is not universal. Here the real zero moment rank is exactly three in the displayed structured subclass, not a global dimension cap.
- [June S70 solvable biquadratic resolvent](https://github.com/eliottcassidy2000/math/commit/d7a9b3f53d112734c2dca2e5dc777a00faea47d0): odd/even folding preserves a quadratic channel while blocking higher odd moments.
- [July Codex S6 owner-to-metagraph fiber bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2257-from-boxeph-2026-07-14-codex-s6-interim-thm-773-exac.md): moments encode static sheet multiset, but literal continuation still needs named labels. The explicit set here realizes the field result rather than assuming that moments alone create an actual palette.
