# First Farey candidate: the sparse-octave seed bank itself descends

Extends [the 64-window five-defect certificate](https://github.com/eliottcassidy2000/each-problem/commit/755e03072dd2eb3d133a37f05f78af2f3f6fee46). The previous simulation compared heights only inside that window. Here every candidate seed in the necessary sparse-prefix bank is followed all the way to a verified earlier-height crossing.

**Result.** For the first admissible equal-clock 012 ratio h=72057431991, K=114208327604 and M=2^71, no 46-vertex odd window starting in its minimum octave can have four or fewer higher-octave vertices. Consequently at least one tenth of the entire candidate cycle is in higher octaves, so its minimum μ satisfies
    M≤μ<1.286 M.
This remains a scoped obstruction, not an exclusion of that candidate.

## Exact finite seed certificate
Use the same rational mechanical threshold argument and exact dyadic residue recursion as the previous 64-window proof. The phase gap for 46 sites is larger than 0.0165, while the perturbation is <2.386×10^−11; hence all feasible mechanical tapes occur in the L=46 rational bank. Enumerate paths of length L with initial octave z0=0 and at most four later vertices z_i>0. Require valuations k_i=a_i+z_i−z_(i+1)≥1. Each prefix defines a unique class of odd seeds modulo 2E (E the 2-power total valuation). Intersect that class with the required broad physical starter interval [M,8M/3), because μ<4M/3. Prune empty classes. When the class has one seed in the interval, there is no need to finish enumerating its prefix: the seed can be tested directly. At a full L-prefix enumerate *every* remaining seed in its class and interval.

For each distinct seed, discard multiples of three (such a seed cannot belong to an accelerated cycle) and follow its ordinary accelerated odd orbit with exact BigInts. Stop at first odd vertex strictly below M, or after 4096 odd steps (a safety cap). All 3-unit seeds in all these finite banks reached a vertex below M, and no seed needed more than 224 odd steps. The cap never binds. The earlier [published verification](https://link.springer.com/article/10.1007/s11227-025-07337-0) then guarantees convergence to the trivial cycle; we only need the strict below-M crossing for the present conclusion.

Exact runs:
|window L|prefix nodes|distinct seeds|multiples of 3|descend below M|maximum odd steps|unresolved|
|---:|---:|---:|---:|---:|---:|---:|
|52|14934950|913424|304232|609192|224|0|
|49|14084977|913424|304232|609192|224|0|
|48|13780317|913424|304232|609192|224|0|
|46|13182318|958690|319223|639467|224|0|

The equality of seed counts at 48,49,52 reflects early singleton classes; it is not a separate premise. The code explicitly enumerates full terminal classes even if not yet unique.

```js
function scan(L,d){const K=114208327604n,h=72057431991n,M=1n<<71n,MAX=(8n*M-1n)/3n,B=Array.from({length:L},(_,i)=>3n**BigInt(i));let th=Array.from({length:L},(_,i)=>(h-(K*BigInt(i)%h))%h).sort((a,b)=>a<b?-1:1);let tapes=[];for(let j=0;j<th.length;j++){let a=th[j]+(th[j+1]??h),f=Array.from({length:L},(_,i)=>Number((a+2n*K*BigInt(i))/(2n*h)));tapes.push(f.slice(1).map((v,i)=>v-f[i]))}
let inv=Array.from({length:L-1},(_,i)=>Array.from({length:d+3},(_,k)=>{let mod=1<<k,v=Number((3n*B[i])%BigInt(mod));for(let a=1;a<mod;a+=2)if(v*a%mod===1)return a;return 0}));
let nodes=0,leaves=0,pruned=0,seen=new Set,found=null,best=L;
let descended=0,unresolved=[],nonunit=0,maxSteps=0;
function actual(sim){let x=sim;if(x%3n===0n){nonunit++;return;}for(let i=1;i<=4096;i++){x=3n*x+1n;while(!(x&1n))x>>=1n;if(x<M){descended++;if(i>maxSteps)maxSteps=i;return;}}unresolved.push(String(sim))}
function dfs(t,i,z,c,r,E,x){nodes++;let mod=2n*E;let seed=r>=M?r:r+((M-r+mod-1n)/mod)*mod;if(seed>MAX){pruned++;return}if(seed+mod>MAX){let key=String(seed);if(!seen.has(key)){seen.add(key);actual(seed)}leaves++;return}if(i===L-1){for(let s=seed;s<=MAX;s+=mod){if(!seen.has(String(s))){seen.add(String(s));actual(s)}}return}
let a=t[i];for(let nz=0;nz<=z+a-1;nz++){let nc=c+(nz>0?1:0);if(nc>d)continue;let k=z+a-nz;let MM=1<<k,bb=BigInt(MM),T=(3n*x+1n)/2n,need=((BigInt(MM/2)-T)%bb+bb)%bb,shift=Number(need)*inv[i][k]%MM;
let rr=r+2n*E*BigInt(shift),EE=E*bb,xx=(3n*(x+2n*B[i]*BigInt(shift))+1n)/bb;dfs(t,i+1,nz,nc,rr,EE,xx)}}
for(let t of tapes)dfs(t,0,0,0,1n,1n,1n);
return{L,d,nodes,leaves,pruned,unique:seen.size,descended,nonunit,maxSteps,unresolved}}
let r=scan(46,4);
if(r.unique!==958690||r.descended!==639467||r.nonunit!==319223||r.maxSteps!==224||r.unresolved.length)throw Error(JSON.stringify(r));
```

## Consequence
In a cycle of length L_total, write H for higher-octave vertices. Each of L_total−H low-start 46-site windows must contain at least five higher vertices; each high-start window contains its own first high vertex. Summing all windows gives 46H≥5(L_total−H)+H, so H/L_total≥5/50=1/10. Combining the earlier phase mean upper 0.72135 with a loss of at least 1/4 per high-octave vertex gives normalized reciprocal mean at most 0.69635. The rational candidate requires >0.54174·μ/M. Hence μ/M<0.69635/0.54174<1.286.

This is an actual descent computation for a precisely described, residue-sparse subset of the unverified physical height interval, not a claim of verifying every seed below a new height. The unresolved challenge is to force substantially more higher-octave mass, or exploit the phase-weighted profile more sharply.
