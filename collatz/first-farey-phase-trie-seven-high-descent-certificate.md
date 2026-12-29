# Phase-trie physical descent certificate: seven high sites per 48-window

The [earlier six-high certificate](https://github.com/eliottcassidy2000/each-problem/commit/ea346ffef8bb51b6f018eea7c7801442728ec253) and [legal valuation forced-pair penalty](https://github.com/eliottcassidy2000/each-problem/commit/37d8e438573c20a1636019239ede74323b24d2c4) give necessary μ<1.257853 M, where M=2^71, h=72057431991, K=114208327604 for the first 012 equal-clock candidate. A larger arithmetic bank, consolidated by mechanical prefix trie, now forces **seven high sites in every 48-site low-start window**, so the cyclic gap lemma yields high fraction at least 7/48. The weighted forced-pair bound gives **μ<1.245258 M**. This does not exclude the first candidate or certify all seeds in the unverified physical interval.

## Prefix trie and endpoint memoization
Use the same rational phase subdivision, small perturbation margin 10^-9, and outward-rounded exponential bounds as in the previously verified six-high bank. Restrict the starter interval per cell to [M·2^(lo),1.257853 M·2^(hi)]. Each completed mechanical tape has its interval. Build a binary prefix trie of the tapes (letters are 1,2); store at each node the hull of all compatible descendant seed intervals. Using the hull rather than union is a safe relaxation. This combines all common mechanical prefixes rather than re-running them from scratch independently. Enumerate all legal integer octave paths starting z0=0 that have at most six later positive z_i. Each path fixes its valuation k_i=a_i+z_i−z_(i+1)≥1 and unique dyadic seed class r mod 2E.

At a singleton prefix or completed tape, directly descend the actual odd starter. It is not necessary to re-simulate the prefix, because its actual odd endpoint is x+2·3^i (seed−r)/(2E). The exact dyadic lift recurrence certifies that endpoint. Memoize only actual endpoints whose tail has already reached below M, storing a finite certified step bound; evicting entries changes performance, not acceptance. A cache hit reuses the certified tail of that very integer. No residue or phase alone is used as a tail certificate. Multiples of 3 cannot occur on an accelerated positive cycle and are discarded. The finite safety cap is 4096 odd iterations; no candidate reaches it.

## Complete exact run
```json
{
  "L": 48,
  "d": 6,
  "nodes": 233000157,
  "pruned": 7876771,
  "tested": 28458886,
  "descended": 18974862,
  "nonunit": 9484024,
  "maxSteps": 207,
  "hit": 2806901,
  "unresolved": []
}
```
The 28,458,886 tested leaves are seed-prefix encounters, not claimed globally distinct. All 18,974,862 unit encounters physically descend below M, and 9,484,024 are nonunits. Longest certified tail from the actual endpoint was 207 odd steps, so including the prefix ≤254 odd steps. The 2,806,901 cache hits were checked by actual integer endpoint identity. Thus no low-start 48-window of a counterexample can use ≤6 high sites.

```js
function scan(L,d){const K=114208327604n,h=72057431991n,M=1n<<71n,B=Array.from({length:L},(_,i)=>3n**BigInt(i));let th=Array.from({length:L},(_,i)=>(h-(K*BigInt(i)%h))%h).sort((a,b)=>a<b?-1:1);let tapes=[];const S=10n**15n, eps=1000000n;function pow2bound(f,upper){let q=(f*(upper?693147180560n:693147180559n))/(10n**12n)+(upper?1n:0n),term=S,sum=S;for(let j=1n;j<=20n;j++){let den=S*j;term=(term*q+(upper?den-1n:0n))/den;sum+=term}return sum+(upper?2n:0n);}let LO,HI;for(let j=0;j<th.length;j++){let a=th[j]+(th[j+1]??h),f=Array.from({length:L},(_,i)=>Number((a+2n*K*BigInt(i))/(2n*h)));let lo=th[j]*S/h-eps,hi=(th[j+1]??h)*S/h+eps+1n;lo=lo<0n?0n:lo;hi=hi>S?S:hi;tapes.push({t:f.slice(1).map((v,i)=>v-f[i]),lo:M*pow2bound(lo,false)/S,hi:1257853n*M*pow2bound(hi,true)/(1000000n*S)})}
let inv=Array.from({length:L-1},(_,i)=>Array.from({length:d+3},(_,k)=>{let mod=1<<k,v=Number((3n*B[i])%BigInt(mod));for(let a=1;a<mod;a+=2)if(v*a%mod===1)return a;return 0}));

let root={ch:[],lo:1n<<100n,hi:0n};
function span(node,lo,hi){if(lo<node.lo)node.lo=lo;if(hi>node.hi)node.hi=hi}
for(let {t,lo,hi} of tapes){let n=root;span(n,lo,hi);for(let a of t){if(!n.ch[a])n.ch[a]={ch:[],lo:1n<<100n,hi:0n};n=n.ch[a];span(n,lo,hi)}}
let nodes=0,pruned=0,tested=0,nonunit=0,descended=0,maxSteps=0,unresolved=[],memo=new Map,hit=0;
function actual(seed,x){tested++;if(seed%3n===0n){nonunit++;return}let j=0,y=x;while(y>=M&&j<4096){let c=memo.get(y);if(c!==undefined){j+=c;hit++;y=0n;break}y=3n*y+1n;while(!(y&1n))y>>=1n;j++}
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
const r=scan(48,6);
if(r.nodes!==233000157||r.tested!==28458886||r.descended!==18974862||r.nonunit!==9484024||r.maxSteps!==207||r.unresolved.length)throw Error(JSON.stringify(r));
```

The cyclic gap lemma from the prior bank upgrades the low-start condition to every 48-window having at least seven highs, hence H/(3h)≥7/48. Apply the same forced predecessor pairs: the lower loss at paired fraction p is
   s max(0,7/48−2p)+(5/8)(2^p−1)/ln2−10^-8,
where s=(1/3)2^(−10^-9). On p≤7/96 the derivative is negative because (5/8)2^(7/96)<2s; above 7/96 the pair term increases. Therefore loss ≥(5/8)(2^(7/96)−1)/ln2−10^-8 >0.0467442296. Combine unpenalized mean ≤0.72135 and required normalized reciprocal mean >0.54174 μ/M to obtain μ/M<1.245258.

The symbolic obstruction still cannot exclude this candidate by itself. In the exact mechanical tape the ones never occur consecutively. Partition the cyclic word into blocks of size 5 or 6 (3h is divisible by 3; use ceil(3h/6) blocks and one length-5 adjustment if required, or distribute the deficit across blocks). Choose one high site among the first two positions of each block where the preceding mechanical increment is 2. Then k_i≥1 everywhere and the sum of any seven high-to-high gaps is ≤7·6+1=43, because the ±1 placement offsets telescope. All 48-windows contain at least seven highs; high fraction ≤1/6+1/(3h). This gives a legal symbolic octave pattern with penalty <0.084, still below the required exclusion loss. It is not an actual integer cyclic orbit. A larger physical residue constraint, or a different global identity, remains necessary.
