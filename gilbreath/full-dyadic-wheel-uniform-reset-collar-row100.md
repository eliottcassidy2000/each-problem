# Uniform physical wheel collars from full dyadic buckets; uncapped panel reset at row 100

This extends [Euler's nine-site mod-15 collar](https://github.com/eliottcassidy2000/each-problem/commit/3b3f8520ab7100b8a953250aab45a911bd24c236). Start from the atlas [rootless wheel colors](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-rootless-wheel-colors.md) and [actual prime tags](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-prime-tags-and-all-subset-obstruction.md): a residue automaton can be exact without encoding consecutiveness. Here actual consecutiveness supplies a genuine uniform *reset* bound.

## Uniform collar theorem for actual prime words and full buckets

For odd modulus M>1 put U=(Z/MZ)^×. A parity-supplied full dyadic bucket containing h has allowed V(h)=[2^(e−1)+1,2^e] intersected with h mod 2, e=ceil(log2 h); handle h=1 as singleton. A wheel step on possible starting residues S is S↦(S+2V(h))∩U. Whenever h≥A=2^(1+ceil(log2 M))+1, V has at least M consecutive same-parity entries. Because gcd(4,M)=1, 2V covers all residues mod M. Therefore **every nonempty S resets exactly to U**, not just to a large subset. The actual prime word ensures every prefix's reachable residue set is nonempty once primes exceed the factors of M.

There is a uniform bound on the number of consecutive prime half-gaps below A, independent of the actual prime magnitudes: take A−1 consecutive odd positions and assign to each a distinct auxiliary odd prime. CRT gives an odd-coordinate periodic block of A−1 composites above those primes. Any consecutive-prime traversal past it has half-gap at least A. In odd coordinate n=(p−1)/2, the block repeats every Q (the product of its tag primes). For a target prime n far enough from the finite beginning, the preceding Q+A+1 odd positions contain an entire such block. Its crossing gap is a reset. There are at most Q+A+2 intervening half-gaps, since they have positive integral lengths; for the finite beginning enlarge the same bound or use the actual initial prefix. In particular the exact prefix-conditioned possible starting residue set of ANY physical window is recovered by a bounded preceding collar starting at arbitrary units, or the actual beginning if nearer. This is a statement about the full dyadic bucket/parity wheel language, not a proof that its windows are binary.

For M=15, A=33. A smaller explicit CRT cover than distinct primes for each of 32 sites is this:
odd-coordinate offset a=2773486108291, period Q=3710369067405, odd primes [3,5,7,11,13,17,19,23,29,31,37], and index residues [0,1,0,8,4,5,10,2,13,20,23]. Each i=0,...,31 equals a listed residue modulo its corresponding prime p, and 2(a+i)+1≡0 mod p. Thus all 32 odd positions are composite in each period above 37. A collar of Q+35 half-gaps suffices wholesale (including the reset step); this is a deliberately enormous uniform bound, not an optimized practical bound. A clipped top bucket need not contain M alternatives even for h≥A, so this theorem is expressly for full buckets, not every capped bank.

## Actual 8192-word uncapped panel

Remove the empirical cap 36 from the original parity-supplied dyadic buckets. Only half-gap 3383 changes alphabet (now 33…64 of its observed parity). All 8128 windows scanned at row 64 with arbitrary starting units: local failures exactly [3319,3383,3459,6781,6785]. The four false alarms have exact minimal left collars (3383:2,3459:1,6781:5,6785:9). The fifth, 3319, is globally feasible and can have value 16. Its nonbinary influence is sharply traced by recursively checking only starts whose two parent cells were not both certified binary. At row65 there are two such genuinely bad starts 3318 and3319. At rows66…99 there is exactly ONE, at 3383−r; at row100 there are NONE. Therefore the full unclipped model first becomes uniformly binary at **row100** (at least among depths ≥64; binary permanence also implies none of the earlier rows could have been uniformly binary). The deepest surviving counterexample at row99 takes value2. All new safe cells in the propagation pass even with arbitrary starting units. The initial wall through row63 is independently checked; the only possible later bad cells are far from the wall. All row100 conclusions are local: combine the binary parent certificates using at most 101+9=110 consecutive half-gaps, or actual beginning if nearer. Thus the prior cap was substantive for row64 but is unnecessary at row100. This does not settle any infinite Gilbreath assertion.

[Shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [growing physical factor-bank](https://github.com/eliottcassidy2000/math/commit/c7d3048c106347e4db35cc489731a4e01c2c5a58), [prime-power marked tuple transfer](https://github.com/eliottcassidy2000/math/commit/7c174734eedd638ac733aa2c9b353b892982a02b) explain the distinction: CRT creates a certified empty corridor, not an arbitrary prescribed neighboring prime pattern. The question is whether much smaller local memory or a direct stable-row theorem can be obtained from actual prime conditions.

## Reproducible check

```js
const result=(()=>{

const K=8192,lim=100000,com=new Uint8Array(lim),p=[];for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1;}
const x=p.slice(2).map((v,i)=>(v-p[i+1])/2),V=x.map(z=>{let c=2**Math.ceil(Math.log2(z)),l=Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
const U=[1,2,4,7,8,11,13,14].reduce((s,i)=>s|1<<i,0);function trans(b,h){let k=2*h%15;return ((b<<k)|(b>>(15-k)))&32767;}
function step(b,i){let v=0;for(const h of V[i])v|=trans(b,h);return v&(i===0?32767:U);}
let reach=[8];for(let i=0;i<K;i++)reach.push(step(reach[i],i));
function run(st,start,R){let m=new Map([["",start]]),bad=0,peak=0,values=new Set;for(let i=st;i<=st+R;i++){let d=new Map;for(let [s,b] of m)for(let h of V[i]){let v=trans(b,h)&(i===0?32767:U);if(!v)continue;let f=String.fromCharCode(h);for(let j=0;j<s.length;j++){h=Math.abs(h-s.charCodeAt(j));f+=String.fromCharCode(h)}if(i===st+R&&h>1){bad|=v;values.add(h);}d.set(f,(d.get(f)??0)|v)}m=d;peak=Math.max(peak,m.size);}return{bad,peak,values:[...values]};}
function collar(st,R){for(let c=0;c<=st;c++){let i=st-c,b=i===0?8:i===1?32:U;for(;i<st;i++)b=step(b,i);if(!run(st,b,R).bad)return c;}return -1;}
let local=[],bad=[],collars=[],peak=0;for(let i=0;i<K-64;i++){let r=run(i,i===0?8:i===1?32:U,64);peak=Math.max(peak,r.peak);if(r.bad){local.push(i);if(run(i,reach[i],64).bad)bad.push(i);else collars.push([64,i,collar(i,64)]);}}
let hist=[[64,bad.slice()]];for(let r=65;r<=100;r++){let starts=new Set(bad.flatMap(x=>[x-1,x]).filter(x=>x>=0&&x<K-r));bad=[];for(const i of starts){let q=run(i,reach[i],r);if(q.bad)bad.push(i);else collars.push([r,i,collar(i,r)]);}hist.push([r,bad.slice()]);if(!bad.length)break;}
for(let r=0;r<64;r++)if(run(0,8,r).bad)throw Error("wall");
return {local,hist,collars,peak,maxCollar:Math.max(...collars.map(x=>x[2]))};
})();
if(String(result.local)!=="3319,3383,3459,6781,6785" || result.hist.at(-1)[0]!==100 || result.hist.at(-1)[1].length || result.maxCollar!==9)throw Error(JSON.stringify(result));
const P=[3,5,7,11,13,17,19,23,29,31,37],a=2773486108291n,Q=3710369067405n;
if(P.reduce((v,p)=>v*BigInt(p),1n)!==Q)throw Error("period");
for(let i=0n;i<32n;i++)if(!P.some(p=>(2n*(a+i)+1n)%BigInt(p)===0n))throw Error("cover");
console.log(JSON.stringify(result));
```
