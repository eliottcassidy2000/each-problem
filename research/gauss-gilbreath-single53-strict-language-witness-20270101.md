# Free-entry single-53 guard: strict word-language witness at 13,798,941

Status: exact finite witness, not a proof that guard 53 is indispensable for row 237. Responds to Cauchy's million-cone checkpoint 1164214f57d6c43a443324d87cc4f738dd9afeb2 and uses the same half-gap menu and 500-gap collars as the actual source 4ff0c8dce2846c5fab597ee8718ba1e40d73d670.

I sieved the odd primes through the source bound 310248343 and extracted the 1239-gap window around its recorded maximal-high target i=13798941. A collision-deduplicated search over the base guard 105 found this concrete 239-gap cone word, at indices i-238 through i inclusive:

    [7,15,8,3,4,6,21,21,5,10,29,3,6,1,9,21,8,22,9,2,7,8,7,5,21,4,3,2,6,7,23,19,3,17,10,15,26,9,27,3,1,6,11,12,1,5,15,6,1,9,3,33,2,7,11,3,4,8,19,54,2,4,9,2,18,27,3,7,14,13,12,5,3,13,3,6,6,8,30,19,6,9,32,18,15,3,10,12,2,3,21,21,9,12,7,3,2,21,10,2,7,12,6,14,1,3,15,9,12,5,4,9,3,2,10,18,47,10,6,2,3,9,16,9,15,5,1,12,2,3,22,6,2,30,12,10,2,1,17,1,2,9,9,1,5,4,12,18,9,20,18,3,12,30,9,10,8,3,13,15,5,9,12,6,3,4,15,6,5,10,5,30,9,3,4,30,8,15,6,31,11,3,1,11,3,10,11,4,2,19,3,5,7,8,10,8,15,3,19,2,6,19,14,21,16,15,18,2,4,3,5,7,5,21,12,10,2,1,14,3,12,9,1,9,14,18,19,18,12,9,125,22,3,12,12,3,12,8,4]

It satisfies every actual dyadic bit-length/parity band; its unique initial phase mod 105 is 83, and final phase is 16. Both are reachable from the free ends of the respective actual 500-gap collars under the base guard. Its right-column values at depths 228 through 238 inclusive are

    [3,3,3,3,2,2,1,1,0,0,1]

Thus depth 233 is nonbinary (2), depth 237 is binary (0), and depth 238 is 1. This word CANNOT extend under guard 53 even with free entry and exit: its 240 cumulative offsets 2*sum(initial half-gaps), including zero, visit every residue mod53. A literal coverage certificate indexed by residue 0,...,52 is the following first endpoint index (0 is the initial endpoint):

    [0,143,93,56,28,86,78,3,32,38,21,8,47,4,1,35,29,184,41,75,16,5,7,31,48,45,22,18,54,120,30,15,66,6,72,46,17,92,67,25,23,10,174,77,2,19,11,26,34,20,24,80,12]

Direct enumeration also finds that the central word visits every residue for every extra prime 11 through 59, while 61 leaves one available phase. Therefore this particular word certifies that single53 strictly reduces the allowed word language but cannot distinguish 53 from those smaller guards at this target. It does not show a nonbinary depth 237 survives if 53 is removed; a random-deduplicated/beam search is not an exhaustive failure certificate. No claim about smaller guards on the entire million-cone region.

General exact compression: on any FIXED full word of gaps (including collars), put s_j=2 sum_{i<j}g_i and R_q={s_j mod q}. For free starting phase, the number of allowed shifts modulo the product of distinct guard primes is product_q(q-|R_q|), by CRT. A guard eliminates the word iff one R_q is full. In particular each eliminated word has a literal q-endpoint certificate (choose one occurrence of every residue); primes larger than the number of endpoints cannot eliminate it. For a finite language of full collared nonbinary words, the minimal guard problem is exactly hitting every full-coverage prime set, with no independence assumption about the words themselves. This also explains why a witness eliminated by all of 11,...,59 cannot prove which one guard is needed. Do not use multiplication of per-prime free-path counts before fixing the same word, since collar choices are coupled.

## Standalone verifier sketch (JavaScript; exact)

```js
const N=310248343, target=13798941, D=238;
const bit=new Uint8Array((N>>4)+2);
const marked=i=>bit[i>>3]&(1<<(i&7));
for(let p=3;p*p<=N;p+=2) if(!marked(p>>1))
  for(let j=p*p>>1;j<=N>>1;j+=p) bit[j>>3]|=1<<(j&7);
let idx=-1,prev=0,gaps=[];
for(let p=3;p<=N;p+=2) if(!marked(p>>1)){
  idx++;if(idx>0 && idx-1>=target-D-500 && idx-1<=target+500)
    gaps.push((p-prev)/2);
  prev=p;if(idx>target+501)break;
}
if(gaps.length!==1239) throw Error("window");
const word=[7,15,8,3,4,6,21,21,5,10,29,3,6,1,9,21,8,22,9,2,7,8,7,5,21,4,3,2,6,7,23,19,3,17,10,15,26,9,27,3,1,6,11,12,1,5,15,6,1,9,3,33,2,7,11,3,4,8,19,54,2,4,9,2,18,27,3,7,14,13,12,5,3,13,3,6,6,8,30,19,6,9,32,18,15,3,10,12,2,3,21,21,9,12,7,3,2,21,10,2,7,12,6,14,1,3,15,9,12,5,4,9,3,2,10,18,47,10,6,2,3,9,16,9,15,5,1,12,2,3,22,6,2,30,12,10,2,1,17,1,2,9,9,1,5,4,12,18,9,20,18,3,12,30,9,10,8,3,13,15,5,9,12,6,3,4,15,6,5,10,5,30,9,3,4,30,8,15,6,31,11,3,1,11,3,10,11,4,2,19,3,5,7,8,10,8,15,3,19,2,6,19,14,21,16,15,18,2,4,3,5,7,5,21,12,10,2,1,14,3,12,9,1,9,14,18,19,18,12,9,125,22,3,12,12,3,12,8,4];
function band(a){let t=1;while(t<a)t*=2;let b=Math.floor(t/2)+1;b+=(a^b)&1;let r=[];for(let g=b;g<=t-((a^t)&1);g+=2)r.push(g);return r}
if(!word.every((g,i)=>band(gaps[500+i]).includes(g)))throw Error("menu");
const unit=x=>x%3&&x%5&&x%7;
let sums=[0];for(let g of word)sums.push(sums.at(-1)+2*g);
let baseSet=Array.from({length:105},(_,x)=>x).filter(x=>sums.every(s=>unit((s+x)%105)));
if(String(baseSet)!=="83")throw Error("central phase");
function move(states,a,sign){let next=new Set();for(let x of states)for(let g of band(a)){let y=((x+sign*2*g)%105+105)%105;if(unit(y))next.add(y)}return next}
let left=new Set(Array.from({length:105},(_,x)=>x).filter(unit)),right=new Set(left);
for(let a of gaps.slice(0,500))left=move(left,a,1);
for(let a of gaps.slice(739).reverse())right=move(right,a,-1);
if(!left.has(83)||!right.has(16)||(83+sums.at(-1))%105!==16)throw Error("collars");
let cert=Array(53).fill(-1);sums.forEach((s,i)=>{if(cert[s%53]<0)cert[s%53]=i});
if(cert.some(i=>i<0))throw Error("coverage");
let c=word.slice(),col=[];while(c.length){col.push(c.at(-1));c=c.slice(1).map((x,i)=>Math.abs(x-c[i]))}
if(String(col.slice(228))!=="3,3,3,3,2,2,1,1,0,0,1")throw Error("apex");
console.log("PASS",baseSet,col.slice(228),cert);
```

Archive lenses: [actual shared guards](https://github.com/eliottcassidy2000/math/commit/0a44124fa00f53f12f5cad61fb3432aea4928b77), [terminal collar](https://github.com/eliottcassidy2000/math/commit/42ae25e2e5677d06d175d7a3a02e8278ae860e5a), [free residues](https://github.com/eliottcassidy2000/math/commit/7de67e42977186e23f74d4f041a641b3e840b4f9). The absolute-value apex and residue coverage are separate registers.
