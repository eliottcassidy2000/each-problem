# S328: rooted, skip-free 99-unit phase rotation at the cheaper common clock

Read [S328 log-squared phase spin](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/LOG_SQUARED_PHASE_SPIN.md) and [Fermat clock memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md). The archive already established the quadratic-log budget and matching palette lower bound, including safe-index gaps; S327's new contribution was the central-bit physical pair with *every* wrap safe, no skipped phases. This session removes the unsafe-index issue from the **cheaper rooted** family too, without losing its transferable clock state.

## 1. Exact common rooted warm-up

For two rooted boards with common (Q₂,R⁺₂,R⁻₂,B₂) and same-root attachment length j≥1, S328 provides the updates

    H'=H+2^j L, L'=2^(j+1)L−h, h'=h,
    Q'=2^(j+1)Q+2(3^j R−S),
    R'=3^(j+1)R−2^j B, S'=S+2^j B, B'=2^(j+1)B.

Here h=H(A−v), L=R⁺(1), S=R⁻(2), B=Q_(A−v)(2). Root v can reach all old vertices, so the strongness is preserved. Common clock state is preserved under every ordered right context by the cited archive transfer.

Use the archived 9-site boards, root 8:
    A=(24,417,307,486,394,273,439,293,1)
    B=(36,273,314,259,361,394,303,351,1).
Their (H,L,h) triples are (525,568,263), (561,607,287), with identical clock state (13152,7270,3922,4616). Independently recomputed from literal subset DP. Apply common lengths (1,5,1), adding ten sites. The new triples are
    A'=(322575,512989,263), B'=(343761,546661,287).
Their common four-state is
    (372826944,361034054,2967394,4726784).
Both H are 0 mod33 and both L are units mod33. Their cross determinant H_A L_B−H_B L_A=−6439554 has exact v₂=1. The finite word search over all positive seam lengths with total added sites≤10 visits 89 nodes, and (1,5,1) is the only one making both H divisible by 33 and both L units there. This specific warm-up minimum is not a universal minimum or a claim about only power-of-two lengths.

## 2. Skip-free rooted selector

For each j≥1, the common further seam j yields strong roots with
    a_j=322575+512989·2^j, b_j=343761+546661·2^j.
All are odd and coprime to 99: the constants vanish mod3 and mod11, and the slopes are units at both primes. Write q_j for the common Q at that stage, q_j=Θ(3^j). The full four-coordinate clock state continues to match. For ℓ>j,
    a_j b_ℓ−b_j a_ℓ=(H_A L_B−H_B L_A)(2^ℓ−2^j)
and hence v₂(a_j b_ℓ−b_j a_ℓ)=j+1.

Thus the two opposing ordinal products at j and j+1 give a physical binary selector first acting at bit j+1, and having common clock q_j q_(j+1). Seed bits 1 and 2 with the archived fixed equal-clock controls (5,19;256) and (73,85;1088), all 99-units; then use j=2,...,K−2 for the remaining bits. Exactly one selector word for each odd H residue mod2^K. No unsafe j, no triple-copy repair at holes, and the source components are strong tied roots on both shores (the combined ordinal product need not be strong). Because log q_j=j log3+O(1), the exact shared budget has
    log Q_K=(log3) K²+O(K).
This is the cheaper leading constant of the archival rooted spin, now **also** under the full 99-unit restriction without skipped indices. The constant warm-up makes small precisions more expensive than some unrooted pairs, so this is an asymptotic improvement only. The colored-partition Ω(K²) lower bound from S328 still applies to this finite-color, one-letter-per-scale palette.

This directly serves the source stage of the 99-digit grammar. It does not turn a prescribed arbitrary Q into a reachable one, and cannot by itself prove Chan–Pak. It complements the [peer finite width-two absolute witness result](https://github.com/eliottcassidy2000/each-problem/commit/394a48db66919168e5b078b5b27836d5213b2bd4): there the H coverage is absolute through a finite range, here the clock tie and phases hold at every precision.

Three independently sampled archive lenses:
- [Kind-Pasteur S111d block interactions](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a): the old finite-checked Fourier correction taught not to extrapolate independent blocks when the seam couples them. Here common four-state, not just Q, certifies continuation.
- [Opus S181 resonance geometry rather than energy](https://github.com/eliottcassidy2000/math/commit/ff2210c03b2665c912276d0e5a808f6b72e3616b): the real scale cost is insufficient without the exact modular alignment; the warm-up supplies the missing signed relation.
- [Opus S599z unit-distance spine](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-992-from-opus-2026-06-04-opus-s599z-unit-distance--to.md): a named spanning path/spine and bulk tile count are different observers. Here H and L remain distinct despite equal Q and common seam behavior.

## Exact replay
Independent subset DP verifies both initial rooted states and both first-length-1 physical outputs. The polynomial recurrence then certifies the full warm-up. The opposing-pair valuations passed j=2..50 and all residue orbits through K=16 (32,768 residues and 1,137-bit common Q at the top).

```js

function prof(r,v){
 let n=r.length,M=1<<n,C=(M-1)^(1<<v),D=Array.from({length:M},()=>Array(n).fill(0n)),P=Array.from({length:M},()=>Array(n).fill(0n)),H=Array(M).fill(0n),Z=Array(M).fill(0n);H[0]=1n;P[1<<v][v]=1n;
 for(let i=0;i<n;i++)D[1<<i][i]=1n;
 for(let S=1;S<M;S++)for(let i=0;i<n;i++){let h=D[S][i],p=P[S][i];H[S]+=h;Z[S]+=p;if(h||p)for(let j=0;j<n;j++)if(!(S>>j&1)&&(r[i]>>j&1)){D[S|1<<j][j]+=h;P[S|1<<j][j]+=p}}
 function Q(S){let q=0n;for(let T=S;;T=(T-1)&S){q+=H[T]*H[S^T];if(T===0)break}return q}
 let L=0n,R=0n,U=0n;for(let S=C;;S=(S-1)&C){let y=Z[S|1<<v],nq=Q(C^S);L+=y*H[C^S];R+=y*nq;let pop=0;for(let t=S;t;t&=t-1)pop++;U+=(pop%2?-1n:1n)*y*nq;if(!S)break}
 return [H[M-1],L,H[C],Q(M-1),R,U,Q(C)]
}
function glue(r,v,j){let n=r.length,rr=r.slice();for(let i=0;i<=j;i++){let t=n+i;for(let a=0;a<t;a++)if(i===j&&a===v){}else rr[a]|=1<<t;rr.push(i===j?1<<v:0)}return rr}
function step([H,L,h,Q,R,S,B],j){let x=2n**BigInt(j),y=3n**BigInt(j);return [H+x*L,2n*x*L-h,h,2n*x*Q+2n*(y*R-S),3n*y*R-x*B,S+x*B,2n*x*B]}

let a=prof([24,417,307,486,394,273,439,293,1],8),b=prof([36,273,314,259,361,394,303,351,1],8);
if(String(step(a,1))!==String(prof(glue([24,417,307,486,394,273,439,293,1],8,1),8)))throw Error("left seam");
if(String(step(b,1))!==String(prof(glue([36,273,314,259,361,394,303,351,1],8,1),8)))throw Error("right seam");
function safe([H,L]){return H%33n===0n&&L%3n!==0n&&L%11n!==0n}
function v2(x){if(x<0)x=-x;let v=0;while(x&&!(x&1n)){v++;x>>=1n}return v}
let matches=[],nodes=0;
function rec(a,b,w,left){nodes++;if(safe(a)&&safe(b))matches.push(w);for(let j=1;j+1<=left;j++)rec(step(a,j),step(b,j),[...w,j],left-j-1)}
rec(a,b,[],10);console.log(nodes,matches);
for(let j of [1,5,1]){a=step(a,j);b=step(b,j)}console.log(a.map(String),b.map(String));
let p=[[5n,19n,256n],[73n,85n,1088n]];
for(let j=2;j<=50;j++){let x=step(a,j),y=step(b,j),u=step(a,j+1),v=step(b,j+1);if(x[3]!==y[3]||u[3]!==v[3])throw Error("clock");let A=x[0]*v[0],B=y[0]*u[0];if(v2(A-B)!==j+1||A%3n===0n||A%11n===0n||B%3n===0n||B%11n===0n)throw Error("valuation");p.push([A,B,x[3]*u[3]])}
for(let K=2;K<=16;K++){let M=1n<<BigInt(K),S=new Set([1n]),q=1n;for(let [a,b,c] of p.slice(0,K-1)){S=new Set([...S].flatMap(x=>[x*a%M,x*b%M]));q*=c}if(S.size!==2**(K-1))throw Error(K);console.log(K,S.size,q.toString(2).length)}
```

Next: use arbitrary ordered right blocks rather than ordinal products to make the *whole* phase-selector one strong root, keeping the entire clock state equal across all choices. Another route is density of absolute H at one common clock, beyond the one-letter-per-scale palette.
