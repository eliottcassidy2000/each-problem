# Factorial divisibility forces new prime support, with complete 24-multiplier census

Corpus pass 74, chunk 106, lines 40457–40808. The prior discussion asks for a reasonable factorial-triangular cutoff. Extend the [reviewed two-price height deduction](https://github.com/eliottcassidy2000/each-problem/commit/12437d419115ea9a9346349e5e37e4219b4b6127), relying on the published [Hotta theorem](https://hexagonmath.org/pdf/2612.02559v1#page=9) and pinned [OpenAI Lean global cyclic theorem](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean). This is not a new elementary proof or independent build of that external theorem.

## Exact support bound

Suppose n≥3, u positive, P=u(u+1), and n! divides P. The earlier local estimates only require consecutive coprime B=u,C=u+1, 2,3|P and alpha beta=±1, so every local/height hypothesis still holds: P=2n! was used only in the final support estimate. Keep all primes of P instead. The previous averaged global inequality is

    (41/600) log P < Σ_(p|P) e_p log p +15,

where e_p=0.735 if v_p(P)=1 and 0.470 otherwise. Here both orientations are averaged after their complete global inequalities, not selected per prime. Write X=prod_(p|P,p>n) p. Every p≤n/2 occurs in P at least twice; every p≤n occurs at least once. Hence

    (41/600) log P < 0.735 θ(n)−0.265 θ(n/2)+0.735 log X+15.

Since n!X divides P, subtract the mandatory log X contribution on the left:

    log X > (3/2)[(41/600)log(n!)−0.735θ(n)+0.265θ(n/2)−15].     (1)

In particular, with the earlier Rosser–Schoenfeld theta estimates, log X≥(41/400)n log n−O(n). For any fixed C>1, if all prime factors of P are ≤n^C, then at least (41/(400C)−o(1))n distinct new primes are necessary. This does not imply a prime above n^C. For a triangular multiplier c with c n!=u(u+1)/2, X divides c, so the same lower bound holds for log c. An n-smooth multiplier cannot repair the factorial obstruction by raising old exponents.

## Exact finite cutoff

Multiply the bracket in (1) by 600 to get
    D(n)=41log(n!)−441θ(n)+159θ(floor(n/2))−9000.
The rational interval replay below verifies D(n)>0 for all 17522≤n≤32768, 15,247 cases. At n=17521, D(n) is negative (not a candidate claim, only the boundary of this estimate). The earlier analytic tail excludes every n≥32768. Thus **no n-smooth consecutive product is divisible by n! for n≥17522**, from the cited theorem.

The calculations use scale 10^12, reducing log n=h log2+2 atanh((n−2^h)/(n+2^h)). Each atanh argument is ≤1/3. Truncating after 20 terms loses <1 scaled unit by the geometric tail; each of the 20 term floors loses <1. Width 21 per evaluation is rigorous. Minimum positive lower bound on D in the finite tail is 726144346765860 scaled units.

```js
const S=10n**12n,N=32768;
function atanhL(a,b){a=BigInt(a);b=BigInt(b);let A=a,B=b,ans=0n;for(let j=0;j<20;j++){ans+=2n*S*A/(BigInt(2*j+1)*B);A*=a*a;B*=b*b}return ans}
const L2=atanhL(1,3);
function logI(n){let b=1,h=0;while(2*b<=n){b*=2;h++}let L=BigInt(h)*L2+atanhL(n-b,n+b);return [L,L+21n*BigInt(h+1)]}
let thL=Array(N+1).fill(0n),thU=thL.slice(),comp=new Uint8Array(N+1),fl=0n,fu=0n,minimum=null,last=0,count=0;
for(let n=2;n<=N;n++){let [l,u]=logI(n);fl+=l;fu+=u;let p=!comp[n];thL[n]=thL[n-1]+(p?l:0n);thU[n]=thU[n-1]+(p?u:0n);if(p)for(let j=n*n;j<=N;j+=n)comp[j]=1;
let lo=41n*fl-441n*thU[n]+159n*thL[Math.floor(n/2)]-9000n*S,hi=41n*fu-441n*thL[n]+159n*thU[Math.floor(n/2)]-9000n*S;
if(hi<0n)last=n;
if(n>=17522){if(lo<=0n)throw Error("gap "+n);count++;if(minimum===null||lo<minimum)minimum=lo}}
console.log({last,count,minimum:String(minimum)})
```

## Small multipliers

For 1≤c≤24 and n≥32768, 2cn! is n-smooth, so impossible as u(u+1). Test 8cn!+1 modulo 28 primes above 32768, then exact square roots. Starting with 24×32769 pairs leaves exactly 25 solutions, all n≤7:

| n | (c,u) |
|---|---|
| 0,1 | (1,1),(3,2),(6,3),(10,4),(15,5),(21,6) |
| 2 | (3,3),(5,4),(14,7),(18,8) |
| 3 | (1,3),(6,8),(11,11),(13,12),(20,15) |
| 4 | (5,15),(22,32) |
| 5 | (1,15) |
| 7 | (5,224) |

The last is 5·7!=25200=T_224. Hexagonal factorials are exactly 1,6,120 because hexagonal numbers are T_(2m−1), and those three triangular factorial indices 1,3,15 are all odd. Positive pentagonal numbers P_m=m(3m−1)/2 have 24n!+1=(6m−1)^2, the c=3 column with u=3m−1≡2 mod3. Only n=0,1 qualifies, so 1 alone is a positive pentagonal factorial. These are deductions from the external height theorem; no general polygonal conjecture is resolved.

```js
const N=32768,M=24,prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
let candidates=Array.from({length:M},()=>Array.from({length:N+1},(_,i)=>i)),p=N,counts=[];
for(let t=0;t<28;t++){do p++;while(!prime(p));const sq=new Uint8Array(p),f=new Uint32Array(N+1);f[0]=1;for(let j=1;j<=N;j++)f[j]=f[j-1]*j%p;for(let j=0;j<=(p-1)/2;j++)sq[j*j%p]=1;candidates=candidates.map((c,i)=>c.filter(n=>sq[(8*(i+1)*f[n]+1)%p]));counts.push([p,candidates.reduce((s,a)=>s+a.length,0)])}
function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)/2n;if(z>=y)return y;y=z}}
let max=Math.max(...candidates.flat());let f=1n,vals=[];for(let n=0;n<=max;n++){if(n)f*=BigInt(n);for(let c=1;c<=M;c++)if(candidates[c-1].includes(n)){let z=8n*BigInt(c)*f+1n,s=isqrt(z);if(s*s===z)vals.push([c,n,String((s-1n)/2n)])}}console.log({counts,max,vals})
```

All modular products are below 2^53; final square tests are BigInt. No independent Lean dependency build/axiom audit of the cited height theorem has been run.

## Archive connections

- [Tournaplex factorial versus triangular exponent hierarchy](https://github.com/eliottcassidy2000/math/commit/9bf3844ee6284c85688c9ee119dbdd09e8c3b79c): factorial permutations are distinct from triangular binary arc exponents.
- [Single-factorial module tariff](https://github.com/eliottcassidy2000/math/commit/6ee34d3426f0acd199e9f7b2c6d9aae85fab3c30): a free permutation action gives a mandatory divisor; (1) shows why a consecutive product cannot realize that divisor on its original support at large n.
- [Simultaneous Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836) from [atlas A07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md): keep the baseline and the named valuation excess separate. Here additional exponents cannot replace genuinely new prime support.
- [Peer full typed packing lattice](https://github.com/eliottcassidy2000/each-problem/commit/bf2885e7a0abe04eed97306583096e4a53b13586) recovers types by retaining deletion-size marks; similarly the present inequality retains the named prime support and not only total product height.

Next: charge actual multiplicities of new and old primes to improve the minimum multiplier bound. Keep this deduction tied to the cited theorem, not an unconditional elementary proof or an abc proof.
