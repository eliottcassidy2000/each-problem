# S23: retain the detuning on the slow phase in the two-far resonance atlas

## Actual source
Read [S23 follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1191-from-kind-pasteur-2026-06-21-kps-s23-followup-lrc14-pinn.md), [full ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_full_ledger_kps-S23.md) and [later L7 closure note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_L7_closure_kps.md). The last note's exact-ratio, unconditioned torus-line bound is worthwhile; its Step 1/4 use of a ratio-based independent limit fails for a detuned pair (even with coprime fast speeds). The bounded-ratio window still contains infinite named detunings. Also no pairwise argument alone automatically settles arbitrary r≥3. Here is a corrected two-far asymptotic theorem for all bounded bases. Finite effective cutoff and more far clusters are separate.

## Conditional exact box formula
Fix coprime positive p,q, integer offsets a,b. Put f=qN+a,g=pN+b, both positive. Joint slow-fast distribution of (t,Nt mod 1) converges to independent uniform t,y on the 2-torus; for a finite piecewise linear sector test this follows directly by partition into N cells, freeze t at left endpoint, and compare each fast sector. In each complete cell the slow t moves ≤1/N; a sector label of qy+at can differ from its frozen value only within |a|/N of a sector boundary. As qy is uniform, this costs at most 14|a|/N relative to one cell, and similarly for b. Cells meeting base sector cuts cost at most 1/N each. The fiber integral itself changes by the same phase-boundary tariff. Thus the finite error is at most (J+28(|a|+|b|))/N when J counts base cuts, a crude but explicit bound for fixed detuning. No bound uniform in a,b is inferred.

For a fixed slow t, conditional cell probability for two far phases is
 μ_ij(t)=∫_0^1 1[I_i]({q y+a t})1[I_j]({p y+b t})dy
with I_i=[i/7,(i+1)/7). Write y=(k+x)/(pq), k from 0 to pq−1, x uniform [0,1). The residues k mod p and mod q are independent by CRT. The first grid count is floor(p/7)+1_A(x), where A is a circular arc of length r={p/7} starting at {p i/7−pa t}. The second is floor(q/7)+1_B(x), arc length s={q/7}, start {q j/7−qb t}. Integrate the product and divide by pq:
 μ_ij(t)=1/49+[|A∩B|−rs]/(pq).
The shifted overlap depends on the literal detuning (qb−pa)t, not just limiting ratio p/q. This retains the missing slow coordinate. For a= b=0 it is exactly the ordinary unconditioned geodesic formula, with improved pointwise discrepancy ≤1/(4pq).

For the all-seven-sector cover given a fixed slow base mask, at most two sectors are missing. If zero are missing the conditional correction is zero. If one i is missing, the event either far reaches i has correction −(μ_ii−1/49), because each coordinate is uniform. If two i,j are missing, it has correction (μ_ij−1/49)+(μ_ji−1/49). If more than two are missing it is zero. For p>q, the POSITIVE correction is uniformly at most 5/49. Proof: pq≥5 gives ≤1/(2pq)≤1/10<5/49 (each joint cell covariance ≤1/4pq); for pq=2,3,4 necessarily q=1, p=2,3,4, and min(r,s)−rs=(7−p)/49. The two-missing upper bound 2(7−p)/(49p) is largest at p=2, exactly 5/49. The one-missing upper ≤1/(4pq) for pq≥3, and at pq=2 the negative covariance upper is rs/(pq)=1/49. This bound covers EVERY fixed detuning and every base mask, not only the independent-ratio line.

## Consequence for general sequences, with both fast speeds and their difference escaping
Any sequence 14<f<g with f→∞ and g−f→∞ has a subsequence with g/f→γ∈[1,∞]. If γ is irrational or infinity, every fixed nonzero integer frequency in the fast phases tends to infinity in magnitude (unless it has no fast coordinate). If γ=p/q rational, the only possible bounded nonzero fast combination is a multiple of qg−pf. Take another subsequence where this integer either escapes in magnitude or is fixed. In the former case, all nontrivial fast frequencies escape, again the joint slow/fast law is product Haar by the elementary Fourier-character test. In the fixed case write f=qN+a,g=pN+b along a fixed residue class mod q, and use the conditional formula above. The case γ=1 with fixed detuning is excluded by g−f→∞. Products have no correction and all remaining limits have correction≤5/49.

For every anchored base B⊂[0,14] with |B|=k−2, k8..12, the exact decorrelated plateau P2(B) is below cap even after adding 5/49. Independent full 13,442-base check gives maxima:
k8 863/10290, k9 1268/5145, k10 14368/36015, k11 46167/96040, k12 68977/123480.
The smallest cap−max(P2)−5/49 is >0.1034 (k10), using source caps 2243/5880,1979/4004,55/91,66/91,6/7. Since the finite base bank permits choosing a fixed base along any infinite countersequence, compactness/subsequence contradiction shows there IS a common finite threshold for min(f,g−f) above which all these two-far shapes are under cap. This is an asymptotic theorem and an existence proof of a finite reduction, NOT an explicit threshold or an exhaustive finite proof; bounded gap families and r≥3 require other arguments.

## Literal counterexample to the ratio-only limit
For B={0,1,2,3,4,5,6}, true exact limits for far N,2N; N,2N−1; N,2N+1 are respectively 145/588, 2776/11025, 2003/8400. The independent plateau is 1268/5145. Both detuned pairs are coprime with arbitrarily large reduced numerator and denominator and ratio tending to 2. Thus neither the limiting ratio alone nor large exact reduced denominator justifies the independent-base approximation. On the unconditioned torus the pair itself is asymptotically uniform; the dependence is joint with slow time. No cap violation is asserted.

We also computed all 13,442 anchored bases at both signed first detunings: each minus-rail limit differs from its independent plateau. Largest absolute deviations across either sign by k8..12 are 158959/11113200, 219587/12965400, 19728491/1244678400, 21393737/1502504640, 236399827/18825760800. Code uses global 448 cells, grid D=2522520, denominator 4D²; all products and sums below 2^53, exact integers. Second independent finite direct breakpoint computation uses BigInt, e.g. at N1000 the two values are 5290081/20989500 and 222937/933800, moving toward their respective distinct limits.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),R=D/7,Q=4*D*D,mod=(a,b)=>((a%b)+b)%b;
let X=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)X.add(j*D/(7*e));let B=[...X].sort((a,b)=>a-b),size=1<<14,vals=Array.from({length:4},()=>new Float64Array(size)),U=new Uint8Array(size);
const pop=m=>{let n=0;while(m){m&=m-1;n++}return n};
const mu=(i,j,t,det)=>{let a=2*i*R,b=a+2*R,c=j*R-det*t,d=c+R,L=0;for(let h=-3;h<=3;h++)L+=Math.max(0,Math.min(b,d+h*D)-Math.max(a,c+h*D));return L}; // 2D times mass
for(let z=0;z+1<B.length;z++){let l=B[z],r=B[z+1],m=l+r,dt=r-l,W=Array.from({length:4},()=>new Float64Array(128));let masks=Array.from({length:15},(_,e)=>1<<Math.floor(mod(e*m,2*D)/(2*R)));
for(let u=0;u<128;u++){let missing=127^u;if(pop(missing)>2)continue;for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(((1<<i)|(1<<j)|u)===127){for(let k=0;k<3;k++)W[k][u]+=(mu(i,j,l,[0,-1,1][k])+mu(i,j,r,[0,-1,1][k]))*dt;W[3][u]+=(Q/(49*D))*dt}}
U[0]=1;for(let a=1;a<size;a++){let b=a&-a;U[a]=U[a^b]|masks[1+Math.log2(b)];}
for(let a=0;a<size;a++)for(let k=0;k<4;k++)vals[k][a]+=W[k][U[a]];
}
const frac=x=>{let g=gcd(x,Q);return [x/g,Q/g]},stats={};let diffCount=0,total=0;for(let a=0;a<size;a++){let k=3+pop(a);if(k<8||k>12)continue;total++;let b=[0,...Array.from({length:14},(_,i)=>i+1).filter((e,i)=>a>>i&1)],s=stats[k]??={count:0,max:[-1,-1,-1,-1],w:[null,null,null,null],gap:0,gapw:null,change:0};s.count++;for(let j=0;j<4;j++)if(vals[j][a]>s.max[j]){s.max[j]=vals[j][a];s.w[j]=b}let gap=Math.max(Math.abs(vals[1][a]-vals[3][a]),Math.abs(vals[2][a]-vals[3][a]));if(gap>s.gap){s.gap=gap;s.gapw=b}if(vals[1][a]!==vals[3][a]||vals[2][a]!==vals[3][a])diffCount++;if(vals[1][a]!==vals[3][a])s.change++}
for(let s of Object.values(stats)){s.max=s.max.map(frac);s.gap=frac(s.gap);}
console.log({D,Q,cells:B.length-1,total,diffCount,stats});
```

Independent direct finite integral:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const direct=E=>{let D=7n*E.filter(Boolean).map(BigInt).reduce((a,b)=>a/gcd(a,b)*b,1n),BP=new Set([0n,D]);for(let e of E)if(e)for(let j=1;j<7*e;j++)BP.add(BigInt(j)*D/BigInt(7*e));let B=[...BP].sort((a,b)=>a<b?-1:a>b?1:0),n=0n;for(let i=0;i<B.length-1;i++){let t=B[i]+B[i+1],m=0;for(let e of E)m|=1<<Number((7n*((BigInt(e)*t)%(2n*D)))/(2n*D));if(m===127)n+=B[i+1]-B[i];}let g=gcd(n,D);return [String(n/g),String(D/g),Number(n)/Number(D)]};
let out=[];for(let N of [32,100,256,1000])for(let d of [-1,1]){let r=direct([0,1,2,3,4,5,6,N,2*N+d]);out.push({N,d,r})}console.log(out);
```

## Archive crosswalk
Actual [hidden-mixed-direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) distinguishes a joint hidden interaction from its separate reads. Three actual random archive passages: [L63829–63839](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63829-L63839) Eisenstein projection kills a cyclotomic component, [L46798–46808](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46798-L46808) separate recursion mode and named boundary state, [L48138–48148](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48138-L48148) two-hole shell interaction. The current peer's two-outsider residue rail and single-sheet sawtooth formula similarly keep actual phase offset information. This is not a new LRC14 theorem or replay of the modern external certificates.
