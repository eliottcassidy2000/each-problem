# S168 archive audit: Hamilton-neutral flips can change Kemeny optimum

25 Dec 2026; named chronological source [opus S168, 24224de](https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355). Read actual pairwise_ranker.py (477 lines, in commit diff plus last lines) and its output. The archive's _count_hp and _kemeny_ranking are distinct computations, but its public description conflates Hamiltonian paths with total orders obeying every recorded comparison. For instance the archive's five-item demo contains a directed three-cycle: H=3, but the number of orders obeying all comparisons is zero. On a partial graph with no recorded edges, H=0 for n≥2 whereas every ordering obeys the observations. The quality proxy based on a rounded average H is not a theoretical maximum. Below is the exact mathematical correction and an all-flip energy algorithm, not a modification to the old library.

## 1. Separate the observers
For a tournament T, define e(π)=# backward arcs in the permutation π and Z_T(q)=Σ_π q^e(π). True full consistency is [q^0]Z. The Kemeny distance is the least exponent of Z, and its number of optimal permutations is that coefficient. Every Kemeny optimum is a directed Hamilton path: if a pair of consecutive vertices is backward, swap their order; only their mutual comparison changes, lowering e by one. A directed Hamilton path need not be a Kemeny optimum or even pairwise consistent. For an incomplete majority graph the sensible Kemeny cost counts only observed backward edges (source counts absent pairs as one unavoidable error per missing pair, shifting every energy by the same constant). For arbitrary tied or missing pairs, replace e by a specified nonnegative integer cost per ordered pair; the same DP works.

## 2. All-edge Kemeny sensitivity from one subset bank
Let Z(S;q) be the energy polynomial on the induced set S, Z(empty)=1. If b(S,v) counts arcs from v to a vertex of S, the last-vertex recurrence is
    Z(U)=Σ_(v∈U) q^b(U−v,v) Z(U−v).
For a fixed v and preceding set S⊆V−v, let R=V−(S∪{v}). Each ordering with exactly S before v has unique decomposition into orders of S and R. Define
    Q(v,S)=q^(e(S→v)+e(S→R)+e(v→R)) Z(S)Z(R),
where e(A→B) counts arcs from B to A. This includes every cross-edge energy exactly once. For u≠v define
    Z_(u<v)=Σ_(S contains u) Q(v,S).
Each permutation belongs to exactly one such S; the complementary polynomial Z_(v<u)=Z(V)−Z_(u<v) can be computed without subtracting via the sums with u absent. This determines every ordered pair precedence spectrum in O(n² 2^n) polynomial operations, given pair-cut weights precomputed in O(n² 2^n). It also works with min-plus values and optimal-count tie addition (compute the two nonnegative sums separately), obtaining all constrained minima and their multiplicities in the same bound using scalar operations. This replaces the archive's n! Kemeny search and a separate optimization per flip.

For a physical arc u→v, let A=Z_(u<v), B=Z_(v<u). Reversing the arc gives exactly
    Z_new=q A+q^(-1) B.
The factor q^-1 is safe because all terms of B have a backward u→v edge. Thus the entire energy distribution is unchanged iff B=qA, equivalently at every positive fugacity the odds of the reversed order are exactly q. For constrained minima a,b and m=min(a,b), the one-flip change is −1 iff b=m, 0 iff a=m and b=m+1, +1 iff a=m and b≥m+2. At q=0 the new optimizer count is the appropriate unchanged, swapped, or tie-added constrained counts. This is a true Kemeny sensitivity, not the archive's |ΔH| proxy.

## 3. First sharp separation
Encode an n-vertex tournament by a bitmask in lexicographic pair order (i,j), i<j, bit1 meaning j→i. At n=5 take masks 8 and 10, differing only on edge (0,2). Both H=9, but their exact Kemeny energy coefficient vectors (ascending exponent 0..10) are:
    (0,1,4,13,26,32,26,13,4,1,0)
    (0,0,5,15,25,30,25,15,5,0,0).
Hence the Hamilton-neutral flip raises the optimum from 1 to 2, and increases optimizer count 1→5. The converse distinction also occurs: masks 2 and 6 have H=3 and H=5 but both optimum distance1. This invalidates using H alone to rank the Kemeny impact of a comparison.

Complete labeled arc-flip census, counting each hypercube edge once:
|n|energy-spectrum neutral|H-neutral|both|non-twin spectrum-neutral|
|---:|---:|---:|---:|---:|
|2|1|1|1|0|
|3|6|6|6|0|
|4|72|72|72|24|
|5|880|1120|880|240|
|6|25440|35520|25440|10080|

Thus order five is the first H-neutral yet Kemeny-energy-sensitive flip. Full energy-spectrum neutrality implies H-neutrality in this finite range only; the general implication is not asserted. The other 240 and 10,080 at n=5,6 are spectrum-neutral with endpoints not twins, so the free-edge test is more subtle than endpoint exchange.

## 4. Infinite extension with fixed direction cut
Append a transitive r-block after the old tournament, orient every cross-arc old→new. Hamiltonian paths use all old vertices first, so H unchanged. For Kemeny spectra, separately order each block and interleave their ordered strings; every reversed interleaving cross produces one additional backward edge. Thus Z_new=Z_old · Z_(transitive r) · GaussianBinomial(n+r,n;q). Both extra factors have constant coefficient1. The neutral H and distinct minimum/optimizer count therefore persist for every order ≥5. These padded examples are not strongly connected; a strong padding that maintains both observations is an open extension.

## 5. Exact replay
```js
for(let n=2;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let perms=[];function rec(a,mask){if(a.length===n){let pos=Array(n);a.forEach((v,i)=>pos[v]=i);let m=0,pm=0,pv=0;E.forEach(([i,j],k)=>{if(pos[i]>pos[j])m|=1<<k;if(Math.abs(pos[i]-pos[j])===1){pm|=1<<k;if(pos[i]>pos[j])pv|=1<<k}});perms.push([m,pm,pv]);return;}for(let i=0;i<n;i++)if((mask>>i&1)===0)rec([...a,i],mask|1<<i)}rec([],0);
 let N=1<<E.length,pc=new Uint8Array(N);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
 let z=[],hp=new Uint16Array(N);for(let m=0;m<N;m++){let Z=new Uint16Array(E.length+1),H=0;for(let [p,pm,pv] of perms){Z[pc[m^p]]++;if(((m^pv)&pm)===0)H++}z.push(Z.join(","));hp[m]=H}
 let spec=0,hneu=0,both=0,nt=0;let idx=Array.from({length:n},()=>Array(n).fill(-1));E.forEach(([i,j],e)=>idx[i][j]=idx[j][i]=e);
 let arc=(m,i,j)=> i<j?!(m>>idx[i][j]&1):!!(m>>idx[i][j]&1);
 for(let m=0;m<N;m++)for(let e=0;e<E.length;e++){let mm=m^(1<<e);if(mm<m)continue;let a=z[m]===z[mm],b=hp[m]===hp[mm];if(a)spec++;if(b)hneu++;if(a&&b)both++;if(a){let [i,j]=E[e];if(Array.from({length:n},(_,k)=>k).some(k=>k!==i&&k!==j&&arc(m,i,k)!==arc(m,j,k)))nt++}}
 let exp=[[1,1,1,0],[6,6,6,0],[72,72,72,24],[880,1120,880,240],[25440,35520,25440,10080]][n-2];
 if([spec,hneu,both,nt].join()!=exp.join())throw Error("census");
 if(n===5&&(hp[8]!==9||hp[10]!==9||z[8]!=="0,1,4,13,26,32,26,13,4,1,0"||z[10]!=="0,0,5,15,25,30,25,15,5,0,0"))throw Error("witness");
}
```

The [graded local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) motivate distinguishing cheapest configurations from ordinary counts; [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) is a structural analogy for keeping the actual finite flip distinct from a scalar derivative; [component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md) is the related strong-component distinction. The prior S167 neutral Hamilton arc census has a different observer. This correction supplements the precise archival computation, not a claim of global ranking quality or a conjecture solution.
