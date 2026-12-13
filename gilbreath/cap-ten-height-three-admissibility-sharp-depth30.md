# Cap 10: the depth-30 height-three boundary is sharp under every prime congruence

The [2310 DAG](depth-two-height-three-wheel-2310-sharp-cutoff.md) and [the extension through 17](https://github.com/eliottcassidy2000/math/blob/88af63f82aac375fdd4a22432fac36a68c92f2b8/research/gauss_gilbreath_cap10_second_drop_primorial_wheels_20261213.md) force height at most two starting at depth 31. Does the remaining depth-30 witness disappear at another prime, or is 31 sharp for any purely admissibility-based uniform claim? The witness survives **all** prime congruences.

At depth 30, retain paths of 29 edges in the 2310 DAG, and keep the odd Lucas sum of depth-two letters (the exponent is 28). For each surviving gap word, test its partial sum set for a missing residue modulo each further prime. The path counts, counting the original marked residue mod 2310, are:

    after primes through     11    13   17   19   23  29  31
    marked hot paths       1518   100    4    2    2   2   2

The two remaining gap words are reversals, with marked initial residues 727 and 1367. One normalized word is `1043434340404340404321012343432`, and the corresponding actual offsets are

    0,4,6,16,24,34,42,52,60,70,72,82,84,94,102,112,
    114,124,126,136,144,150,154,156,160,166,174,184,192,202,210,216.

For primes 3,5,7,11,13,17,19, the unique permissible starting classes are respectively 1,2,6,1,1,6,10. The allowed classes at 23 are {6,16}, at 29 are {7,10,12,26,28}, and at 31 are {3,4,6,8,13,14,16,17,18,24}. At 2 every odd start works. No prime larger than 32 can be covered by 32 offsets. Thus the finite tuple is fully admissible; the marked clock selects a unique phase through 19. Direct integer differencing gives apex 3.

Conditional on the prime k-tuple conjecture, this is also a block of **consecutive** primes at arbitrarily large starts: use separate auxiliary primes larger than the span to make each undesired intermediate offset composite, without obstructing any of the chosen offsets. This is only an admissibility and conditional sharpness result. Unconditional occurrence is not being asserted; nor is there a claim about height two.

## Exact replay
```js
const W=2310,N=W*25,g=(a,b)=>b?g(b,a%b):a,U=r=>g((r+W)%W,W)===1,A=Array.from({length:N},()=>[]),S=[];for(let r=0;r<W;r++)if(U(r))for(let a=0;a<5;a++)for(let b=0;b<5;b++){if(!U(r-2*(b+1))||!U(r-2*(b+1)-2*(a+1)))continue;let u=r*25+a*5+b;S.push(u);for(let c=0;c<5;c++){let v=(r+2*(c+1))%W,z=Math.abs(Math.abs(a-b)-Math.abs(b-c));if((z===0||z===3)&&U(v))A[u].push([v*25+b*5+c,z===3]);}}
const D=new Int32Array(N).fill(-1);function depth(u){if(D[u]<0)D[u]=A[u].reduce((x,[v])=>Math.max(x,1+depth(v)),0);return D[u]}S.forEach(depth);
const P=[13,17,19,23,29,31,37,41,43];function good(p,a){let x=0,s=new Set([0]);for(let z of a){x=(x+2*(z+1))%p;s.add(x);if(s.size===p)return false;}return true}
function run(d){let hist=Array(P.length+1).fill(0),hot=0,one;function visit(u,r,a,x){if(a.length===d+1){if(!x)return;hot++;hist[0]++;let j=0;while(j<P.length&&good(P[j],a))hist[++j]++;if(j===P.length&&!one)one=[r,a.slice()];return}let i=a.length-2;for(let [v,z] of A[u])if(D[v]>=d-a.length){a.push(v%5);visit(v,r,a,x^+((i&(d-2))===i&&z));a.pop();}}for(let u of S)if(D[u]>=d-1){let a=[Math.floor(u/5)%5,u%5];visit(u,(Math.floor(u/25)-2*(a[0]+a[1]+2)+W)%W,a,0)}return {d,hot,hist,one}}

const r=run(30);
if(JSON.stringify(r.hist)!=="[1518,100,4,2,2,2,2,2,2,2]"||
r.one[0]!==727||r.one[1].join("")!=="1043434340404340404321012343432")throw Error(JSON.stringify(r));
let a=r.one[1];while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));if(a[0]!==3)throw Error("apex");
```
