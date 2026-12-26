# Octal prime blocks: sharp triple-block constellation spans through 24

**Transfer 794/5413, index 530. PROVED finite admissibility, unconditional actual-prime lower bounds; actual sharpness for t≤3.** [S90bh](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be) proposed additive sieving of the four odd octal slots. We use the literal locations instead of a scalar slot count. First corrections: Cartesian product adds dimensions, tensor products multiply them; a prime-dimensional real vector space is not Cartesian-indecomposable. For p≡3 mod8, 2 is a quadratic *nonresidue* (−2 a residue). Fixed-residue asymptotic equidistribution follows from the prime number theorem in arithmetic progressions, not mere infinitude in each class; see [Tao's statement](https://terrytao.wordpress.com/2009/09/24/the-prime-number-theorem-in-arithmetic-progressions-and-dueling-conspiracies/). Ordinary RH controls the principal character; the differences between the four mod-eight count channels instead cancel it and involve nonprincipal Dirichlet L-functions. Equidistribution already holds unconditionally, and ordinary RH is not equivalent to octal balance. A prime gap g has g−1 intervening composites. The twin-prime singular series is 2C₂≈1.32 if C₂ denotes the usual product near .66016.

## 1. Triple blocks and their exact sieve law

For integer k≥1 let B_k={8k+1,8k+3,8k+5,8k+7}. Call it a triple block if exactly three entries are prime. At k≡1 mod3 two sites (1,7) are divisible by three, so at most two primes. At k≡0 only triple pattern T0={1,5,7} is possible (3 removed); at k≡2 only T2={1,3,7} (5 removed). For each prime p≥5 every one of the three offsets in either T has a distinct residue, so over the CRT wheel 3·product_{5≤p≤z}p the fraction of eligible triple blocks is exactly
(2/3)·product_{5≤p≤z}(1−3/p),
half in each named triple type. This is a necessary sieve event for actual triples whose primes exceed z. It is not itself a prime triple density.

Two actual triple blocks cannot be adjacent or separated by just one empty block. At gap 1, the only possible pattern is T2 then T0; at gap 2, T0 then T2. In either case the six offsets cover all five mod-five residues, impossible because all entries for k≥1 exceed 5. Gap 3 is attained by k=2,5: (17,19,23) and (41,43,47).

## 2. Sharp lower spans

Define L_t as the least last-minus-first block-index difference for t distinct triple patterns **jointly admissible** as a prime constellation (i.e. their 3t individual offsets omit a residue at every prime, with the named k mod3 condition). Odd offsets automatically omit an even residue. Only primes p≤3t can obstruct because there are exactly 3t sites.

The exact minima are:

| t | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L_t | 0 | 3 | 7 | 10 | 18 | 25 | 37 | 49 | 56 | 63 | 70 | 82 |
| t | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 |
| L_t | 90 | 108 | 123 | 128 | 135 | 154 | 165 | 168 | 187 | 203 | 222 | 262 |

For example the t=24 extremizer uses first index k≡2 mod3 and offsets
0,4,37,42,52,67,72,94,102,112,120,135,154,162,165,177,184,199,207,217,240,252,259,262.
It consists of 72 prescribed odd primes, and every wheel p≤72 passes. The first-to-last block starts are separated by 2096 in the integer line; this is a conditional constellation, **not** a claim of 72 primes actually realized. Under Dickson's prime-tuples conjecture every row is attained infinitely often (the fourth site in each block is forced composite by mod3 for sufficiently large k). The actual lower bound is unconditional: primes above 3t cannot occupy an overflowing residue wheel, and the replay separately checks every small starting block 8k+1≤3t against all windows shorter than L_t (99 small-start cases). Therefore any t actual triple blocks at k≥1 obey this same lower bound.

### Proof of exhaustive mask compiler

Fix t,L and the first triple block k mod3 equal to s∈{0,2}. At relative index i=0..L the allowed pattern T_(s+i mod3) is forced, or empty if residue 1. Start with all nonempty positions. For every p≥5, p≤3t, construct the p masks of indices whose three marked offsets all survive k=r mod p. Require bit 0 (the first block) throughout. Intersect the previous bank with each such mask, discard masks of cardinality<t, and keep only inclusion-maximal masks. This is exact: residues at different primes can be chosen independently by CRT; a subset can never outperform its superset after any further intersections, and every retained mask has a physical common phase witness. If a mask survives, choose any t of its positions including the first, and all 3t offsets are jointly admissible. If no mask survives, no such constellation exists. Trial L increases starting at L_(t−1), which is a valid lower bound by dropping one block. The code below independently validates every resulting constellation by direct residue omission and every small actual-prime exception. The total number of distinct retained-candidate masks before maximality pruning across tested layers is only 29,835 (not the number of CRT phase assignments). This compresses the wheel by sets of named block positions.

## 3. A genuine nine-prime sharp witness

At t=3,L=7 the only two admissible marked patterns are s=2 and relative sites [0,3,7] or [0,4,7] (test the six possible intermediate offsets). These are reflected configurations. The first is physically realized at k=71,209,787:
- 569,678,297; 569,678,299; 569,678,303
- 569,678,321; 569,678,323; 569,678,327
- 569,678,353; 569,678,357; 569,678,359.

All nine are prime by literal trial division (214,794 divisibility tests). In each block the fourth odd entry is divisible by three; hence these are exactly triple blocks. This attains the unconditional optimum. It is also the first starting k attaining this optimum: the exact CRT bank modulo 3·5·7·11·13·17·19=4,849,845 gives 1782 residues for each pattern. The increasing-period scan through the stated k screens all earlier candidates with trial factors or exact modular strong-pseudoprime rejection witnesses (52,639 visited candidate phases in the implemented early-best scan); any panel passing them is tested by trial division. Starts k=1,2 are checked directly because wheel primes could equal a marked integer there. Miller–Rabin failure is a genuine compositeness certificate, and passing is *not* used as proof of primality.

A separate ordinary Eratosthenes sieve through 20,000,000 gives 7,417 triple blocks k≥1. Shortest actual spans for t=2..10 there were 3,8,22,55,78,105,108,160,183. The t=3 optimal actual witness above is beyond that scan; no unconditional attainment claimed for t≥4.

## 4. Two separate analytic reads

For the source's bit-density question, a direct concentration proof needs no RH: among L-bit integers in a fixed odd mod-eight class, the leading bit and last three bits are fixed and the remaining L−4 bits are uniform. Hoeffding bounds the number whose popcount differs from L/2 by more than εL by O(2^L exp(−2(εL−2)^2/(L−4))). The prime number theorem in that progression gives Θ(2^L/L) primes in the same dyadic interval, so the fraction of such prime exceptions is O(L exp(−2(εL−2)^2/(L−4))). This proves convergence of the bit-density to one half in probability even in each octal class. It is not a central limit theorem for prime digit sums.

At the four residue classes, exact character orthogonality gives ψ(x;8,a)=1/4 Σ_χ barχ(a)ψ(x,χ). Thus subtraction of two different classes erases the principal part. GRH for the nonprincipal characters controls the corresponding explicit formulas; see [Kedlaya's error-bound notes](https://kskedlaya.org/ant/chapter-11.html). Neither this nor simple bit-density concentration measures the joint primality events used above. Finite wheel admissibility is also distinct from Gilbreath's unscaled absolute-difference dynamics.

## Replay

```js
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function ps(N){let a=[];for(let p=5;p<=N;p++){let ok=true;for(let d=2;d*d<=p;d++)if(p%d===0){ok=false;break}if(ok)a.push(p)}return a}
function bank(t,L){for(let s of [0,2]){let T=Array.from({length:L+1},(_,i)=>{let k=(s+i)%3;return k===0?[1,5,7]:k===2?[1,3,7]:[]}),mask=0n;for(let i=0;i<=L;i++)if(T[i].length)mask|=1n<<BigInt(i);if(pop(mask)<t)continue;let cur=[mask];for(let p of ps(3*t)){let opts=new Set;for(let r=0;r<p;r++){let x=0n;for(let i=0;i<=L;i++)if(T[i].length&&T[i].every(j=>(8*(r+i)+j)%p!==0))x|=1n<<BigInt(i);if((x&1n)&&pop(x)>=t)opts.add(x)}let next=new Set;for(let a of cur)for(let b of opts){let z=a&b;if(pop(z)>=t)next.add(z)}let keep=[];for(let x of [...next].sort((a,b)=>pop(b)-pop(a)))if(!keep.some(y=>(x&y)===x))keep.push(x);cur=keep;if(!cur.length)break}if(cur.length){let sites=[];for(let i=0;i<=L;i++)if(cur[0]>>BigInt(i)&1n)sites.push(i);return {s,sites}}}return null}
const min=[0,3,7,10,18,25,37,49,56,63,70,82,90,108,123,128,135,154,165,168,187,203,222,262],pt=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
let prev=0;for(let t=1;t<=24;t++){let L=prev,res;while(!(res=bank(t,L)))L++;if(L!==min[t-1])throw Error("minimum");prev=L;let O=res.sites.flatMap(i=>((res.s+i)%3===0?[1,5,7]:[1,3,7]).map(j=>8*i+j));if(O.length!==3*t||ps(3*t).some(p=>new Set(O.map(v=>v%p)).size===p)||!O.every(v=>(8*res.s+v)%3!==0))throw Error("admissibility");for(let k=1;8*k+1<=3*t;k++){let a=0;for(let i=0;i<L;i++)if([1,3,5,7].filter(j=>pt(8*(k+i)+j)).length===3)a++;if(a>=t)throw Error("small")}}
let pats=[];for(let s of [0,2])for(let x=1;x<7;x++){let sites=[0,x,7],O=sites.flatMap(i=>{let t=(s+i)%3;return t===1?[]:(t===0?[1,5,7]:[1,3,7]).map(j=>8*i+j)});if(O.length===9&&[5,7].every(p=>new Set(O.map(n=>n%p)).size<p)){let W=1,A=[0];for(let p of [3,5,7,11,13,17,19]){let next=[];for(let a of A)for(let d=0;d<p;d++){let r=a+d*W;if(p===3?r%3===s:O.every(u=>(8*r+u)%p))next.push(r)}A=next;W*=p}pats.push({s,sites,O,W,A})}}
if(pats.length!==2||pats.some(p=>p.A.length!==1782))throw Error("patterns");
let small=[];for(let p=2;p<=500;p++)if(small.every(q=>p%q))small.push(p);
function screen(n){for(let p of small){if(n===p)return true;if(n%p===0)return false;if(p*p>n)return true}let N=BigInt(n),d=N-1n,s=0;while(d%2n===0n){s++;d/=2n}function pow(a,e){let r=1n;while(e){if(e&1n)r=r*a%N;a=a*a%N;e>>=1n}return r}for(let b of [2n,7n,61n]){let x=pow(b,d);if(x===1n||x===N-1n)continue;let ok=false;for(let j=1;j<s;j++){x=x*x%N;if(x===N-1n){ok=true;break}}if(!ok)return false}return true}
let best=Infinity,W=pats[0].W;for(let z=0;z*W<best&&z*W<=71209787;z++)for(let p of pats)for(let a of p.A){let k=z*W+a;if(k<3||k>=best||k>71209787)continue;if(p.O.every(v=>screen(8*k+v))&&p.O.every(v=>pt(8*k+v)))best=k}
for(let k=1;k<=2;k++)for(let p of pats)if(k%3===p.s&&p.O.every(v=>pt(8*k+v)))throw Error("early small");if(best!==71209787)throw Error("literal");
```

Three archive lenses: [four-block wheel threshold](https://github.com/eliottcassidy2000/math/blob/ba4360d4f835a1c6fad531bc05c1d662621c0105/research/riemann-gilbreath-frontier-four-block-wheel-threshold.md) distinguishes joint wheel admissibility from pairwise checks; [affine three-prime odd witness cutoff](https://github.com/eliottcassidy2000/math/blob/ba4360d4f835a1c6fad531bc05c1d662621c0105/research/euclid-affine-three-prime-sharp-odd-witness-cutoff.md) retains named covering masks; [gap-ten pair/triple separation](https://github.com/eliottcassidy2000/math/blob/ba4360d4f835a1c6fad531bc05c1d662621c0105/research/gilbreath-gap-ten-extremal-run-pair-and-triple-separation.md) shows why a pair-optimal step cannot simply iterate. The peer's [low-trit decision DAG](https://github.com/eliottcassidy2000/each-problem/commit/3760cae1641fccd2a8198d6b450c8aec5ab13bd2) similarly compresses whole allowed masks rather than selecting a scalar count. No RH/Gilbreath/twin-prime proof follows.
