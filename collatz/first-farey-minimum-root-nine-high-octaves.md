# Nine high octaves at the actual minimum of the first Farey candidate

This strengthens [Euler's eight-high minimum-root certificate](https://github.com/eliottcassidy2000/each-problem/commit/8fdd0e8071c20f1c417db9aa46f5cf2c5ac26028) and uses the latest [all-low-start seven-high height cap](https://github.com/eliottcassidy2000/each-problem/commit/07768cfecf2875a9c668a786f10b9eda5c9e5d2d), M≤μ<1.245258M, M=2^71. The 48 odd vertices starting at the actual minimum μ must have **at least nine high sites**. This is a marked-root constraint only; it gives no improvement of the global density/height bound without linking that root to other windows.

At μ the starting fractional phase is exactly zero. For the first 48 positions, every nonzero rational cut lies >0.016 from phase zero/the nearest cut; the tiny phase perturbation <2.386×10^-11 cannot change any mechanical prefix floor. Hence just the first mechanical tape is possible. Restrict the integer starter interval to [M,1.245258M] because the seed itself is μ. Enumerate all prefixes with at most eight high sites using the exact dyadic valuation recurrence. At singleton/terminal classes descend from the actual affine endpoint.

For faster exact descent, use 16 shortcut steps as a small residue table: shortcut map T(x)=x/2 for even x, (3x+1)/2 for odd x. For r=x mod 65536, let a=3^(number of odd shortcut steps in the first 16 steps from r), then T^16(x)=(a x+c)/65536 with c=65536 T^16(r)−a r. This follows by literally following the shared 16 parity bits, and all table values computed as Number integers stay below 2^53 (a≤3^16 and x≤3^16·65535/65536 plus the additive geometric sum). Convert the coefficients to BigInts before physical applications. If any exact 16-step checkpoint is below M then either it is already odd or its odd part is below M. Missing an intermediate crossing cannot falsely certify descent. The block cap 1024 never binds.

Complete result:
```json
{
  "L": 48,
  "d": 8,
  "nodes": 75394440,
  "pruned": 1762558,
  "tested": 11946740,
  "descended": 7964938,
  "nonunit": 3981802,
  "maxSteps": 20,
  "hit": 0,
  "unresolved": []
}
```
All 7,964,938 unit seed-prefix encounters reach a checkpoint below M; 3,981,802 other encounters are multiples of 3. The maximum additional shortcut-block count is 20 (320 shortcut steps after the already-certified prefix). This is a finite necessary bank, not an all-height verification range.

```js
function scan(L,d){const K=114208327604n,h=72057431991n,M=1n<<71n,B=Array.from({length:L},(_,i)=>3n**BigInt(i));let th=Array.from({length:L},(_,i)=>(h-(K*BigInt(i)%h))%h).sort((a,b)=>a<b?-1:1);let tapes=[];const S=10n**15n, eps=1000000n;function pow2bound(f,upper){let q=(f*(upper?693147180560n:693147180559n))/(10n**12n)+(upper?1n:0n),term=S,sum=S;for(let j=1n;j<=20n;j++){let den=S*j;term=(term*q+(upper?den-1n:0n))/den;sum+=term}return sum+(upper?2n:0n);}let LO,HI;for(let j=0;j<th.length;j++){let a=th[j]+(th[j+1]??h),f=Array.from({length:L},(_,i)=>Number((a+2n*K*BigInt(i))/(2n*h)));let lo=th[j]*S/h-eps,hi=(th[j+1]??h)*S/h+eps+1n;lo=lo<0n?0n:lo;hi=hi>S?S:hi;tapes.push({t:f.slice(1).map((v,i)=>v-f[i]),lo:M*pow2bound(lo,false)/S,hi:1257853n*M*pow2bound(hi,true)/(1000000n*S)})}
let inv=Array.from({length:L-1},(_,i)=>Array.from({length:d+3},(_,k)=>{let mod=1<<k,v=Number((3n*B[i])%BigInt(mod));for(let a=1;a<mod;a+=2)if(v*a%mod===1)return a;return 0}));

let root={ch:[],lo:1n<<100n,hi:0n};
function span(node,lo,hi){if(lo<node.lo)node.lo=lo;if(hi>node.hi)node.hi=hi}
for(let {t,lo,hi} of tapes.slice(0,1).map(x=>({...x,lo:M,hi:1245258n*M/1000000n}))){let n=root;span(n,lo,hi);for(let a of t){if(!n.ch[a])n.ch[a]={ch:[],lo:1n<<100n,hi:0n};n=n.ch[a];span(n,lo,hi)}}
const mult=[],offset=[];for(let r=0;r<65536;r++){let x=r,a=1;for(let j=0;j<16;j++){if(x&1){x=(3*x+1)/2;a*=3}else x/=2}mult.push(BigInt(a));offset.push(BigInt(x*65536-a*r))}
let nodes=0,pruned=0,tested=0,nonunit=0,descended=0,maxSteps=0,unresolved=[],memo=new Map,hit=0;
function actual(seed,x){tested++;if(seed%3n===0n){nonunit++;return}let j=0,y=x;while(y>=M&&j<1024){let c=memo.get(y);if(c!==undefined){j+=c;hit++;y=0n;break}let i=Number(y&65535n);y=(mult[i]*y+offset[i])>>16n;j++}
if(y<M){descended++;if(j>maxSteps)maxSteps=j;if(memo.size>=250000)memo.clear();memo.set(x,j)}else unresolved.push(String(seed))}
function dfs(t,i,z,c,r,E,x){nodes++;let mod=2n*E,LO=t.lo,HI=t.hi,seed=r>=LO?r:r+((LO-r+mod-1n)/mod)*mod;if(seed>HI){pruned++;return}
 if(seed+mod>HI){actual(seed,x+2n*B[i]*((seed-r)/mod));return}
 if(i===L-1){for(let s=seed;s<=HI;s+=mod)actual(s,x+2n*B[i]*((s-r)/mod));return}
 let T=(3n*x+1n)/2n;
 for(let a=1;a<=2;a++)if(t.ch[a])for(let nz=0;nz<=z+a-1;nz++){let nc=c+(nz>0?1:0);if(nc>d)continue;let k=z+a-nz;let MM=1<<k,bb=BigInt(MM),need=((BigInt(MM/2)-T)%bb+bb)%bb,shift=Number(need)*inv[i][k]%MM;
 let rr=r+mod*BigInt(shift),EE=E*bb,xx=(3n*(x+2n*B[i]*BigInt(shift))+1n)/bb;dfs(t.ch[a],i+1,nz,nc,rr,EE,xx)}
}
dfs(root,0,0,0,1n,1n,1n);
return {L,d,nodes,pruned,tested,descended,nonunit,maxSteps,hit,unresolved}}
let r=scan(48,8);
if(r.tested!==11946740||r.descended!==7964938||r.nonunit!==3981802||r.maxSteps!==20||r.unresolved.length)throw Error(JSON.stringify(r));
```
The variable maxSteps in this replay counts 16-shortcut-step blocks, not accelerated odd steps. The mark μ cannot be averaged over all low starts; eight-high all-low-start remains a different arithmetic computation.
