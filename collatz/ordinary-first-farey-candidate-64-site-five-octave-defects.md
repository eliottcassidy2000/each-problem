# Integer octave defects for the first Farey candidate: at least five in every 64-site low-start window

Extends [the physical minimum-height bracket](https://github.com/eliottcassidy2000/each-problem/commit/3a302869640d0ef3146b5c9f1b5e35b41ffcd8e7), [Euler's 52-site no-stay certificate](https://github.com/eliottcassidy2000/each-problem/commit/b9203c4c84802c067d887de36ff680615b546a0e) and [Shannon's real-phase sharpness obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fb17f56d0814d8e856b8f057bc1709ad1a5ded53). For the first Farey ratio K/h=114208327604/72057431991 and three blocks, let actual minimum μ. Bařina's verification and the phase bound give M=2^71≤μ<4M/3.

**Integer-specific result.** Every window of 64 successive odd vertices starting in the minimum octave [μ,2μ) must have at least five vertices in higher octaves. This implies at least a 5/68 fraction of all odd vertices are in higher octaves and sharpens the necessary cycle minimum to μ<1.3·2^71. It does NOT exclude the first Farey candidate.

## Mechanically constrained octave sequence
The total phase perturbation over the entire cycle is <2.386·10^−11. In any window of L=64 sites, the rational mechanical thresholds {−iK/h mod 1 : 0≤i<L} are separated by >0.0030125, as checked by exact residues. The local fractional log phase therefore has at most one mechanical threshold whose side can be altered by the tiny positive cumulative perturbation (including replacement of log₂3 by K/h). All the resulting floor-increment tapes are among the L true mechanical tapes from the L circular intervals between thresholds. Let a_i in {1,2} denote consecutive mechanical floor increments. Write z_i=floor(log₂(x_i/μ))≥0 for actual octave numbers, z_0=0. Then the actual valuation in step i is exactly
    k_i=z_i+a_i−z_(i+1) ≥1.
If at most d sites lie above the minimum octave, there can be at most d nonzero z's, and z can rise by at most one per step. Enumerate octave prefixes subject to these bounds; individual k_i are bounded above by d+2. This is an exact necessary parity-word compiler, not independent binary samples.

## Exact seed residue recursion
For any prefix, represent the unique odd starting seed class by r modulo 2E, where E=2^(sum k_i) and x is the odd formal endpoint of r. Also B=3^i. Other seeds in the class have endpoint x+2B t for integral t. To append valuation k, the exact oddness condition is
    3B t ≡ 2^(k−1)−(3x+1)/2 mod 2^k.
Since 3B is odd this has a unique solution t mod2^k. The new class is r+2Et modulo 2E·2^k and the new canonical endpoint is (3(x+2Bt)+1)/2^k. Start r=x=E=1, B=1. At every step intersect the new class with the necessary physical seed interval [M,8M/3) (since x0<2μ and μ<4M/3). If no seed remains, prune. If only one remains, directly simulate all L odd vertices of that integer, without needing to branch further. For such a trajectory let μ*=min(floor((4M−1)/3), all its visited heights). Every valid actual μ is ≤μ*, and obeys μ≥M. Discard if initial seed is not below 2μ* or is a multiple of 3. The number of vertices ≥2μ* lower-bounds its higher-octave count for every permissible μ. This last exact simulation is an intentionally relaxed check; it cannot falsely exclude a valid path.

## Replay and results
The complete L=64, d=4 bank visits 18,395,419 prefix nodes, 1,490,489 singleton-class encounters, 316,284 empty prunings and 913,424 distinct candidate seeds. Minimum count in the direct relaxed simulations is eight, hence **no window with ≤4 higher-octave vertices** can occur. For L=52,d=1, 33,528 nodes and 1,013 distinct candidate seeds gave minimum three; L=52,d=2 has a real relaxed seed with count two, so the length needs to grow. The code below is the exact arithmetic replay. Small power-of-two inverses are Number integers, all actual seed arithmetic is BigInt.

```js
function scan(L,d){const K=114208327604n,h=72057431991n,M=1n<<71n,MAX=(8n*M-1n)/3n,B=Array.from({length:L},(_,i)=>3n**BigInt(i));let th=Array.from({length:L},(_,i)=>(h-(K*BigInt(i)%h))%h).sort((a,b)=>a<b?-1:1);let tapes=[];for(let j=0;j<th.length;j++){let a=th[j]+(th[j+1]??h),f=Array.from({length:L},(_,i)=>Number((a+2n*K*BigInt(i))/(2n*h)));tapes.push(f.slice(1).map((v,i)=>v-f[i]))}
let inv=Array.from({length:L-1},(_,i)=>Array.from({length:d+3},(_,k)=>{let mod=1<<k,v=Number((3n*B[i])%BigInt(mod));for(let a=1;a<mod;a+=2)if(v*a%mod===1)return a;return 0}));
let nodes=0,leaves=0,pruned=0,seen=new Set,found=null,best=L;
function actual(sim){let x=sim,arr=[];if(x%3n===0n)return;for(let i=0;i<L;i++){arr.push(x);x=3n*x+1n;while(!(x&1n))x>>=1n}let min=arr.reduce((a,b)=>a<b?a:b),mxM=(4n*M-1n)/3n;let M1=min<mxM?min:mxM;if(M1<M||sim>=2n*M1)return;let H=arr.filter(x=>x>=2n*M1).length;if(H<best){best=H;found={sim:String(sim),M1:String(M1),H,arr:arr.map(String)}}}
function dfs(t,i,z,c,r,E,x){nodes++;let mod=2n*E;let seed=r>=M?r:r+((M-r+mod-1n)/mod)*mod;if(seed>MAX){pruned++;return}if(seed+mod>MAX){let key=String(seed);if(!seen.has(key)){seen.add(key);actual(seed)}leaves++;return}if(i===L-1){for(let s=seed;s<=MAX;s+=mod){if(!seen.has(String(s))){seen.add(String(s));actual(s)}}return}
let a=t[i];for(let nz=0;nz<=z+a-1;nz++){let nc=c+(nz>0?1:0);if(nc>d)continue;let k=z+a-nz;let MM=1<<k,bb=BigInt(MM),T=(3n*x+1n)/2n,need=((BigInt(MM/2)-T)%bb+bb)%bb,shift=Number(need)*inv[i][k]%MM;
let rr=r+2n*E*BigInt(shift),EE=E*bb,xx=(3n*(x+2n*B[i]*BigInt(shift))+1n)/bb;dfs(t,i+1,nz,nc,rr,EE,xx)}}
for(let t of tapes)dfs(t,0,0,0,1n,1n,1n);
return{L,d,nodes,leaves,pruned,unique:seen.size,best,found}}
let r=scan(64,4);
if(r.nodes!==18395419||r.unique!==913424||r.best!==8)throw Error(JSON.stringify(r));
```

## Cycle consequence
Let H be the number of higher-octave vertices in a full L_total cyclic sequence. Every one of the L_total−H low-start windows of length64 has ≥5 high vertices, and every high-start window contains at least its own starting high vertex. Summing the window counts gives
    64H ≥ 5(L_total−H)+H,
thus H/L_total≥5/68. In the rational fractional phase bound, each high vertex loses at least 1/4 from the upper estimate 2^(−fractional phase) since its octave factor is at most 1/2 and the fractional factor at least1/2. Therefore normalized reciprocal mean ≤0.72135−5/(4·68) <0.702968. As established in the prior phase fence, the first Farey ratio requires normalized mean >0.54174·μ/M. This gives
    μ/M < 0.702968/0.54174 <1.3.
It remains far from the 0.54174 exclusion target; this is the first quantitative multi-defect improvement on the no-stay certificate, not a general positive-cycle proof.
