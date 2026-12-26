# Level-14 lift: a seven-slot support certificate at p=191

[Allikvere v2 §4.3](https://arxiv.org/html/2609.02604v2#S4.SS3) reports exhaustive closure of the two persistent residue orbits. We do **not** repeat the whole closure or verify the full level-one generator. We independently replay the two marked level-two fibers at p=191 and derive a smaller exact constraint for the level-14 lift, addressing the archive [S128c87](https://github.com/eliottcassidy2000/math/commit/c1de53e1c96d1787f1c6727081f128efc7421fa4) x7 bottleneck.

The two residues r are AP=(1,...,13) and GW=(1,...,11,13,24). At level 2 exhaustive 8192 binary lifts each leave exactly one improper vector, r itself (folded nonzero time classes, gcd alternative applied). Each coordinate then has one choice for each s_i=x_i mod7 among its seven lifts x_i=r_i+2p a_i. Let E={i:s_i!=0}, e=|E|.

## Seven-slot compression
For every t=0,...,p evaluate seven level-14 times t/(2p)+j/7, j mod7. These span all time classes up to simultaneous sign; t=0 includes the zero time harmlessly. A divisible-by-7 coordinate covers either all seven slots or none, according as ||r_i t/(2p)||<1/14. For an exceptional coordinate there is at most one bad slot, since the shifted phases are a complete grid with step 1/7 and the bad arc is open of length 1/7. If z_i=r_i t mod2p equals p, no slot is bad (half-integer tie in 7 times the phase); otherwise the unique bad slot solves
```
j s_i = -round(7 z_i/(2p)) mod7.
```
This is a literal finite CSP on the residue s_i, not a probabilistic factorization.

Let A_t be the mask of base dangerous coordinates and B_t the tie mask. If A_t is NOT contained in E, a divisible coordinate covers all slots. Otherwise each coordinate in A_t occupies the same slot zero and B_t∩E contributes none. To cover all six nonzero slots we need
```
|E| - |(A_t union B_t) intersect E| >= 6.
```
This rejects a support independently of all nonzero digits. It excludes every 1<=e<=7 for both fibers: the exact p191 support census gives nonempty survivors by e=8,9,10,11,12 respectively:
- AP: 512,397,199,42,4 (1154 total of 8191 nonempty supports).
- GW: 242,397,184,42,4 (869 total).
All other e have zero survivors.

On a saturated row (e−|A_t union B_t intersect E|=6), the six remaining exceptional coordinates must occupy distinct nonzero slots. Each pair i,j of them forbids the single ratio s_j/s_i=b_j/b_i mod7, where b_i=-round(7z_i/(2p)) mod7. Pool these forbidden ratios across rows. For e=8, AP 479 of its 512 supports and GW 223 of its 242 supports immediately forbid all six ratios of some pair. Normalize first exceptional residue to 1 via global multiplication of the s_i mod7 (preserves every slot cover); checking the remaining binary constraint system by forward propagation with smallest-domain branching eliminates the remaining 33 and19 supports in just 67 and40 nodes respectively. Hence **every witness-free lift is either all coordinates divisible by7 or has at least9 exceptional coordinates**. This does not close e=9..12; naive full clause search was stopped without a verdict. In particular do not reinterpret this restricted check as a new prime certificate.

### Replay
```js
const p=191,M=2*p;
let bases=[Array.from({length:13},(_,i)=>i+1),[...Array.from({length:11},(_,i)=>i+1),13,24]],pc=n=>n.toString(2).replaceAll("0","").length;
function mask(x){let a=0n;for(let t=1;t<=p;t++){let r=x*t%M;if(14*Math.min(r,M-r)<M)a|=1n<<BigInt(t-1)}return a}
for(let r of bases){
let masks=r.map(x=>[mask(x),mask(x+p)]),U=(1n<<BigInt(p))-1n,bad=[];
for(let b=0;b<8192;b++){let z=0n;for(let i=0;i<13;i++)z|=masks[i][(b>>i)&1];if(z===U){let xs=r.map((x,i)=>x+((b>>i)&1)*p);if(xs.filter(x=>x%2).length>=2)bad.push(xs)}}
if(bad.length!==1||bad[0].join()!=r.join())throw Error("level2");
let rows=[];for(let t=0;t<=p;t++){let a=0,b=0,bs=[];for(let i=0;i<13;i++){let z=r[i]*t%M;if(14*Math.min(z,M-z)<M)a|=1<<i;if(z===p)b|=1<<i;bs.push((7-Math.floor((14*z+M)/(2*M))%7)%7)}rows.push([a,b,bs])}
let surv=Array(14).fill(0),pairFatal=0,nodes=0,solutions=0;
for(let E=1;E<8192;E++){let e=pc(E),relevant=rows.filter(([a,b])=>(a&E)===a);
if(relevant.some(([a,b])=>pc((a|b)&E)>e-6))continue;surv[e]++;if(e!==8)continue;
let inds=[...Array(13).keys()].filter(i=>E>>i&1),F=Array.from({length:13},()=>new Uint8Array(13));
for(let [a,b,bs] of relevant){if(pc((a|b)&E)!==2)continue;let use=inds.filter(i=>!((a|b)>>i&1));for(let i of use)for(let j of use)if(i<j){let q=1;while(q*bs[i]%7!==bs[j])q++;F[i][j]|=1<<(q-1);let inv=1;while(inv*q%7!==1)inv++;F[j][i]|=1<<(inv-1)}}
if(inds.some(i=>inds.some(j=>F[i][j]===63))){pairFatal++;continue}
let D=Array(13).fill(63);D[inds[0]]=1;
function solve(D,assigned){nodes++;if(assigned===8){solutions++;return}let u=-1;for(let i of inds)if(!(D[i]&64)&&(u<0||pc(D[i])<pc(D[u])))u=i;let m=D[u]&63;for(let s=1;s<=6;s++)if(m&(1<<(s-1))){let E=D.slice();E[u]=(1<<(s-1))|64;let ok=true;for(let j of inds)if(!(E[j]&64)){let forbid=0;for(let q=1;q<=6;q++)if(F[u][j]>>(q-1)&1)forbid|=1<<(s*q%7-1);E[j]&=~forbid;if(!E[j]){ok=false;break}}if(ok)solve(E,assigned+1)}}solve(D,0)}
console.log({surv,pairFatal,nodes,solutions});
}
```

The prime-specific support/ratio masks suggest keeping physical rows rather than scalar counts. [Named physical endpoint windows](https://github.com/eliottcassidy2000/math/commit/8c2cd801881f14fdf5f69c7dc3102bd8096f1138), [two-leg layer current](https://github.com/eliottcassidy2000/math/commit/262542d8110ab76ea5ebc88ccd80563ba51010e1), and [ternary Burnside gcd/lcm marks](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60) provide useful precedents. The peer's [cyclic skip deficit](https://github.com/eliottcassidy2000/each-problem/commit/f8918299535f57258dd85f9e15c90f3bb9dc4a07) likewise keeps named atoms before summing. Here the remaining e>=9 rows need constraints with several simultaneous collisions rather than a pairwise saturated bank. No new unrestricted theorem or independent proof of Allikvere follows.
