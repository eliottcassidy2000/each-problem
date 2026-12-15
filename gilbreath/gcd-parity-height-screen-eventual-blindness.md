# The local gcd–parity–maximum screen eventually becomes silent

The [neighboring gcd screens](https://github.com/eliottcassidy2000/math/blob/41b24b0f2d67cd4eb1764fccce0ffc4cfe1a27ff/research/gilbreath_pool_local_gcd_pascal_reads_valued_subset_transform.md) can be pooled exactly. Here is a limitation on their information, not their evaluation cost. **Fix any two adjacent starts in the actual consecutive odd-prime tape. For all sufficiently long aligned parent blocks from those starts, the particular gcd/parity/maximum screen gives neither exclusion nor forced legality.** There is no uniform claimed length across moving starts.

## Proof on actual tails

Let g_i=(p_(i+1)−p_i)/2 be the odd-prime half-gaps and z_i=|g_(i+1)−g_i| the first folded row. Every fixed infinite tail of z has gcd 1. If a prime q divided all its entries, then the g_i on the corresponding tail would have a common residue mod q. [Shiu's congruent-prime strings theorem](https://academic.oup.com/jlms/article/61/2/359/870705) gives arbitrarily late consecutive equal-residue primes mod 2q, forcing that half-gap residue to be 0. But then all prime labels in the tail would lie in one residue class mod 2q, contradicted by Shiu applied to another reduced class. The argument covers q=2, where alternating prime residues alone would not be a contradiction. A nonzero initial z exists, and the running gcd stabilizes, so a finite prefix of each tail already gives gcd 1.

By [Pintz's consecutive-gap ratio theorem](https://arxiv.org/abs/1406.2658), z has entries at least 3 arbitrarily far out: odd-prime gaps are at least 2, and arbitrarily large adjacent ratios force arbitrarily large absolute differences. Thus every sufficiently long aligned block has gcd 1 and maximum at least 3. The [original screen](https://github.com/eliottcassidy2000/math/blob/64afcf6de6e1a911e3587974b8648ec77745e35b/research/gilbreath_penultimate_rail_gcd_pascal_prime_half_gap_screen.md) gives each parent a lower bound 0 or 1 and an upper bound of at least 2. Hence neither U_B=0 nor U_A<L_B can hold (no exclusion); neither can L_A≥U_B (no forced legality). This does not say that a deeper arithmetic screen or a separately computed height cannot settle the gate.

## Exact finite boundary in the first 262,144 half-gaps

The sample ends at prime 3,681,151. The longest first-fold run sharing any prime divisor has length 20, all even (its source begins at 2,569,529). Every window of length at least 21 therefore has gcd 1 and maximum at least 2. No gate with both parent blocks in that range can be excluded by the screen. Every window of length at least 28 also has maximum at least 3, guaranteeing neither verdict. The exact direct check is stronger: rejection already stops at parent width 12, and both verdicts stop at width 24; at width 23 there are still three forced orientations. Parent width here counts entries in the first folded row, so the final gate is at half-gap depth width+1. No claim is made about the prime-2 wall.

These finite certificates use divisibility runs, not dense absolute-difference triangles. In any finite nonzero row, a subblock has gcd different from 1 exactly when it lies in a run divisible by a prime at most the overall row maximum (all-zero subblocks count as divisible). The extra threshold comes from the longest run below the desired cap. The replay then applies the exact existing parity-rounded bounds at all smaller widths.

```js
const M=4100000,N=262144,S=new Uint8Array(M+1),P=[];
for(let p=2;p<=M;p++)if(!S[p]){P.push(p);for(let j=p*p;j<=M;j+=p)S[j]=1;}
const Z=Int16Array.from({length:N-1},(_,i)=>Math.abs((P[i+3]-2*P[i+2]+P[i+1])/2));
const max=Z.reduce((a,b)=>Math.max(a,b),0),Q=P.filter(p=>p<=max);
function run(pred){
 let s=0,best=0,start=0;
 for(let i=0;i<Z.length;i++){s=pred(Z[i])?s+1:0;if(s>best){best=s;start=i+1-s;}}
 return [best,start];
}
const bad=Q.map(p=>[p,...run(z=>z%p===0)]).sort((a,b)=>b[1]-a[1]);
const l=run(x=>x<=1),h=run(x=>x<=2);
const f=Math.max(bad[0][1],l[0])+1,b=Math.max(bad[0][1],h[0])+1;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const gate=[];
for(let w=1;w<b;w++){
 const low=new Uint8Array(Z.length-w+1),hi=low.slice();
 const d=w-1,T=[];let m=d;for(;;){T.push(m);if(m===0)break;m=(m-1)&d;}
 for(let i=0;i<low.length;i++){
  let g=0,H=0;for(let j=0;j<w;j++){const q=Z[i+j];if(g!==1)g=gcd(g,q);if(q>H)H=q;}
  if(!g)continue;
  let par=0;for(const j of T)par^=(Z[i+j]/g)&1;
  low[i]=g*par;hi[i]=H-g*((H/g-par)&1);
 }
 let no=0,yes=0;
 for(let i=0;i+1<low.length;i++){
  if(hi[i+1]===0||hi[i]<low[i+1])no++;
  else if(low[i]>=hi[i+1]&&low[i+1]>0)yes++;
 }
 gate.push([w,no,yes]);
}
console.log(gate);
console.log({last:P[N+1],max,bad:bad.slice(0,6),small:l,medium:h,f,b});
```

Archive parallels: [the Golay residue check that keeps an integral shell mark](https://github.com/eliottcassidy2000/math/blob/f74dea9e0faee5895ae8db9e752c132b052c762d/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/audit/check_leech_independent.py), [the square-sum degree law forcing the two endpoints](https://github.com/eliottcassidy2000/math/blob/cdd1d59640afc802a0ba9ae0ab3351b04564ea4f/01-canon/theorems/THM-4505-small-graphs-encoding-arithmetic-square-sum-zigzag-fences-collatz-alphabet.md), and [the Beatty address beneath a different visible Pell token](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md). In each analogy the data retained by the observer, rather than the speed of computing it, limits its conclusions.
