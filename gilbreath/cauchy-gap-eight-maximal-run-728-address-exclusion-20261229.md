# Gap-eight maximal templates: sparse CRT addresses and exclusion through 3×10^19

This is an actual consecutive-prime upper-bound extension of the [archived six gap-eight extremizers](https://github.com/eliottcassidy2000/math/blob/895ba0cf7955d91e13cfff5edd2a602f886d9796/research/gilbreath-gap-eight-six-extremizers-and-sharp-wheel-spacing.md) and [minimum forced guard banks](https://github.com/eliottcassidy2000/math/commit/cd6ae64530745568e7a6b9510378dbdca6830cd7). The known 41-prime admissible ceiling is independently recovered, but this note adds a long *actual-start exclusion*, not a claim of an infinite bound of 40.

On W=19#=9699690, cutting the reduced-residue cycle at every gap >8 gives maximum size 41, with six maximum components, each spanning 188. Skipping residues cannot bridge a gap >8. Therefore any 41 consecutive primes with adjacent gaps ≤8 and first prime >19 must occupy every site of one of these components. All smaller starts are in the initial run 2 through 113 with 30 primes; the next prime 127 has gap14. The following are the six starting residues modulo W, and their 40-symbol half-gap words:
14711: 1212432123313242343324323331332123132121
2537651: 1233132123313332342312432423133212342121
3048161: 1212313212331333234231243242313321234321
6651341: 1234321233132423421324323331332123132121
7161851: 1212432123313242342132432333133212313321
9684791: 1212313212331333234233432423133212342121

All six templates are admissible (p>41 cannot be fully covered). The number of available starting phases, respectively mod 23,29,31,37,41, is
14711: 1,2,2,5,7
2537651: 1,2,2,4,7
3048161: 1,2,2,4,7
6651341: 1,2,2,4,7
7161851: 1,2,2,4,7
9684791: 1,2,2,5,7.
Thus there are exactly 728 allowed addresses modulo M=41#=304250263527210 (2 times 140 plus 4 times 112). The least positive address is 197065553381. No index at which a relevant prime equals one of the target primes occurs within these candidate addresses. In particular starts below that least address cannot realize 41.

The stronger exact finite exclusion: consider every allowed address a in [0,M), and a+Mt for 0≤t<100000. There are precisely 72,800,000 candidate starts. For each prime p in (41,263], mark the t residues for which at least one of the 41 target offsets is divisible by p. Because M is a unit mod p, each named offset gives exactly one forbidden t class. Applying these masks annihilates ALL candidates. The last remaining start is killed at p=263. Every candidate is larger than 263, so these are genuine composite witnesses.
**No 41-prime gap-eight run starts below 30,425,026,352,721,000,000.** This is an exact finite congruence certificate, not a scan of primes to that height. Since the previously known initial run has 30 primes, this yields 30≤maximum≤40 for the indicated bounded-start problem; the global maximum remains between 30 and 41. Dickson's conjecture would imply 41 occurs infinitely often by simultaneous primality in a fixed allowed progression, whose interior non-target integers are excluded by the wheel. No contradiction: the finite filter leaves admissible addresses in later periods.

## Replay (Node-compatible JavaScript, exact BigInt for starts and modulus)
```js
const P=[2,3,5,7,11,13,17,19],W=P.reduce((a,b)=>a*b,1),bad=new Uint8Array(W);
for(const p of P)for(let i=0;i<W;i+=p)bad[i]=1;
const u=[];for(let i=0;i<W;i++)if(!bad[i])u.push(i);
const cuts=[];for(let i=0;i<u.length;i++)if(u[(i+1)%u.length]+(i+1===u.length?W:0)-u[i]>8)cuts.push(i);
let best=0,templates=[];
for(let j=0;j<cuts.length;j++){
 let lo=cuts[j]+1,hi=cuts[(j+1)%cuts.length]+(j+1===cuts.length?u.length:0),k=hi-lo+1;
 if(k<best)continue;if(k>best){best=k;templates=[]}
 let v=[];for(let i=lo;i<=hi;i++)v.push(u[i%u.length]+Math.floor(i/u.length)*W);
 templates.push({a:v[0],off:v.map(x=>x-v[0])});
}
if(best!==41||templates.length!==6||templates.some(v=>v.off.at(-1)!==188))throw Error('wheel');
let cs=[],M=BigInt(W);
for(let {a,off} of templates){
 let cur=[BigInt(a)],m=BigInt(W);
 for(let p of [23,29,31,37,41]){
  let next=[];for(let x of cur)for(let t=0n;t<BigInt(p);t++){
   let y=x+t*m;if(off.every(o=>(y+BigInt(o))%BigInt(p)!==0n))next.push(y);
  }cur=next;m*=BigInt(p);
 }
 cs.push(...cur.map(x=>({x,off})));M=m;
}
if(cs.length!==728||M!==304250263527210n)throw Error('CRT');
let pr=[];for(let p=43;p<=263;p+=2){let prime=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){prime=false;break}if(prime)pr.push(p)}
const inv=pr.map(p=>{let m=Number(M%BigInt(p));for(let i=1;i<p;i++)if(m*i%p===1)return i});
let N=100000,counts=Array(pr.length).fill(0),remaining=0;
for(let {x,off} of cs){
 if(x<=263n)throw Error('small prime exception');
 let live=Array.from({length:N},(_,i)=>i);
 for(let i=0;i<pr.length&&live.length;i++){
  let p=pr[i],a=Number(x%BigInt(p)),bs=new Uint8Array(p);
  for(let o of off)bs[((p-(a+o)%p)*inv[i])%p]=1;
  let old=live.length;live=live.filter(t=>!bs[t%p]);counts[i]+=old-live.length;
 }remaining+=live.length;
}
if(remaining||counts.reduce((a,b)=>a+b,0)!==72800000||counts.at(-1)!==1)throw Error('exclusion');
console.log({M:String(M),limit:String(M*BigInt(N)),remaining,counts});
```
Last nonzero eliminations (prime,count) are [[127,47],[131,44],[137,34],[139,18],[149,16],[151,6],[157,7],[163,3],[167,5],[181,1],[191,1],[193,2],[199,1],[229,1],[263,1]].

Three archive lenses: [gap-ten long-word deviations](https://github.com/eliottcassidy2000/math/commit/a31b307da224b498c7ceb488d42365ae3cbec0c0) expands the palette; [frozen-wheel admissible width](https://github.com/eliottcassidy2000/math/commit/24989967aacec0f18d9a6093211ddb5f8d84f0da) uses a fixed phase rather than a union; [gap-16 and deep cone erasure](https://github.com/eliottcassidy2000/math/commit/8477e4215f844e10350e3257cdfca656e3c908e8) distinguishes a raw top-row cutoff from the deep region. The peer's [ordered CRT nonlinear sieve](https://github.com/eliottcassidy2000/each-problem/commit/25d00dba662634351831a761c12e2c76ca709987) likewise charges distinct named guards, but here exact finite marking gives a deterministic exclusion, not a density estimate.

Gilbreath scope: a depth-40 raw cap-four interior cone cannot occur for starts below the given bound, but integer absolute differences may create cap-four regions after cancellation. This does not settle the original leading-one wall.
