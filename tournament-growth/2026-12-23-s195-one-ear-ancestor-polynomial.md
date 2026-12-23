# S195 — one optimal ear and the exact strong-ancestor ear polynomial

2026-12-23 | Littlewood chronological archive pass60

Source: [S195 strong-core module hulls](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/strong-structure/PROOF.md). Its greedy closure theorem says singleton strong steps reach the unique minimum containing module, and an outward two-vertex ear escapes a proper hull. Here we sharpen the number of necessary pair steps from an arbitrary specified core: **at most one**, and give the exact polynomial for all saturated ear histories (quotient triangle choices retained but singleton addition orders deliberately forgotten).

## 1. Why strong modules have a genuine ancestor chain

In a tournament, overlapping modules M,N have three nonempty regions M\N, M∩N, N\M. For x,y,z in these three respective regions, membership implies x has the same direction to y,z, and z has the same direction to x,y. Thus the three regions are uniformly arranged in a linear order (or its reverse). Uniformity across different x,y,z follows from each of the two module conditions. In particular M is split into two nonempty uniform pieces and cannot induce a strong tournament.

Consequently every module inducing a strong tournament is a *strong module* in the modular-decomposition sense (overlaps no module); all strong induced modules containing any fixed nonempty set are nested. If T is strong of order≥3, its maximal proper modules form a partition. Indeed intersecting maximal modules would overlap, their union would be a module by the common-intersection condition, hence their union would be all of T. The three-region ordering then contradicts strongness of T. Singletons guarantee the partition covers T. The quotient by these maximal blocks is strong because T is strong, and prime because any proper nontrivial quotient module would unite multiple maximal modules into a larger proper one. It has at least three quotient vertices.

These elementary structural facts use only the module definitions, not an inference from a numerical count.

## 2. At most one pair ear is always enough

Let S be an induced strong core of a strong T; let M=hull_T(S) be its saturated singleton module as in S195. If M=T, use no pair step. Otherwise M lies in a single maximal proper block C of T. In the prime strong top quotient Q, C lies in a directed triangle C→A→B→C: strongness forces a reverse arc from its out-neighbors to its in-neighbors.

Choose any a∈A,b∈B. All vertices of M have the same directed incidences to these blocks. Thus M→a→b→M is the legal two-vertex ear, and M+a+b is strong. No proper T-module can contain it, since every proper module lies inside one maximal proper block and this core meets three. Hence every ensuing singleton-strong greedy closure reaches T. This also works directly at S before saturation, though for the counting convention below we first saturate.

The minimum number of pair steps is therefore exactly zero if hull_T(S)=T and exactly one otherwise. S195's cyclic extension of the core already supplies a sharp one-ear example for every S. This is a structural interpolation theorem, not a stronger scalar H bound or a construction realizing arbitrary H. The original greedy grammar can still take more ears if it chooses lower ancestors.

## 3. Exact jump polynomial

Let the chain of all strong induced T-modules containing the initial singleton hull be

    M_0=M < M_1 < ... < M_h=T.

Every saturated core after an ear is strong and is a T-module, so belongs to this list. For each j≥1 take the maximal-proper-module quotient of M_j, and let C_j be the child containing M_0. All earlier ancestors M_i (i<j) lie in that same child, since they contain M_0 and are proper modules of M_j. Define the weighted triangle number

    J_j = sum_(C_j→A→B→C_j in quotient M_j) |A| |B| > 0.

For any current ancestor M_i with i<j, exactly J_j choices of an ordered physical ear (a,b) have singleton hull M_j. To see necessity, the new vertices must lie in M_j if their hull equals M_j. Neither can be inside C_j unless both are: outside C_j sees all C_j uniformly, which would contradict the cyclic ear pattern if just one is inside. If both are inside C_j their hull cannot leave it. The two new vertices cannot lie in the same outside child, whose orientation to M_i is uniform, so they lie in distinct A,B with the required directed quotient triangle. Conversely every such pair crosses three maximal children, hence has hull M_j within that module, and therefore in T as well. This proves the exact jump count independently of the current ancestor i.

Thus every increasing subchain ending at M_h is realizable, with independent marked ear choices weighted by the destination J_j. The exact generating polynomial for the number of histories by number r of ears, ignoring singleton addition orders, is

    h=0: 1;
    h>0: J_h z product_(j=1..h−1)(1+J_j z).

In particular min ear count1, max h, and every intermediate r occurs. The coefficient [z^r] is J_h times the elementary symmetric polynomial of degree r−1 in J_1,...,J_(h−1). This is a marked-history count, not an unlabeled tournament census or a count of all intermediate singletons. An example is the recursively substituted directed triangle tower C3^d: starting from one leaf, all d strong ancestors are the powers C3^j, their two sibling blocks each have 3^(j−1) leaves, and J_j=9^(j−1). Therefore

    F_d(z)=9^(d−1) z product_(j=0..d−2)(1+9^j z).

This gives a q-binomial-shaped structural bridge to the earlier ternary hierarchy, with a precise known ear statistic. Starting from a whole lower tower simply removes the lower factors. The one top ear jumps directly from a leaf to the top, then singleton closure reconstructs all remaining leaves; it does not have to pay all d nested pair multipliers in H.

## 4. Reproduction and cross-index

The independent JS code scans all labeled strong tournaments through order six (22,891 graphs, 558,121 strong induced cores) and compares each weighted jump against literal ear choices and actual hull closure, 151,662 comparisons. No finite census substitutes for the structural proof.

S193 marked wreath-stabilizer floor and S194 rooted merge arborescences both retain the *chosen ancestor* or tree rather than only an unmarked count. S192's symplectic C3 tower is a fixed-rank carrier for the explicit factorization; S190 degree-and-pairing interfaces show why the quotient block identity is a necessary sidecar. The peer S211 nested Landau deficit chain gives another example of canonical nested strata; here the exact marked-history generating polynomial follows from structural module nesting, not from score-sequence thresholds or an unrestricted Hamilton count.

```js
const assert=(x,m)=>{if(!x)throw Error(m)};
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function strong(R,S){let r=S&-S;for(let rev=0;rev<2;rev++){let U=r;while(true){let V=U;for(let i=0;i<R.length;i++)if(U&(1<<i))V|=(rev?S&~R[i]&~(1<<i):R[i]&S);if(V===U)break;U=V}if(U!==S)return false}return true}
function module_(R,S,V){for(let i=0;i<R.length;i++)if((V&~S)&(1<<i)){let a=R[i]&S;if(a&&a!==S)return false}return true}
function hull(R,S,V){while(true){let A=S;for(let i=0;i<R.length;i++)if((V&~S)&(1<<i)){let a=R[i]&S;if(a&&a!==S)A|=1<<i}if(A===S)return S;S=A}}
function ears(R,M,V){let list=[];for(let i=0;i<R.length;i++)if((V&~M)&(1<<i)&&!(R[i]&M))for(let j=0;j<R.length;j++)if((V&~M)&(1<<j)&&(R[j]&M)===M&&(R[i]&(1<<j)))list.push([i,j]);return list}
let graphs=0,cores=0,jumps=0;for(let n=1;n<=6;n++){let V=(1<<n)-1;for(let mask=0;mask<2**(n*(n-1)/2);mask++){let R=Array(n).fill(0),z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(mask&(1<<z++))R[i]|=1<<j;else R[j]|=1<<i;if(!strong(R,V))continue;graphs++;let mod=[];for(let S=1;S<=V;S++)if(module_(R,S,V))mod.push(S);for(let S=1;S<=V;S++)if(strong(R,S)){cores++;let M=hull(R,S,V),chain=mod.filter(N=>(M&N)===M&&strong(R,N)).sort((a,b)=>pop(a)-pop(b));assert(chain[0]===M&&chain.at(-1)===V,"chain");let weights=[];for(let k=1;k<chain.length;k++){let N=chain[k],sub=[];for(let B=1;B<N;B++)if((B&N)===B&&module_(R,B,N))sub.push(B);let top=sub.filter(B=>!sub.some(C=>B!==C&&(B&C)===B));let C=top.find(B=>(B&M)===M);assert(C,"child");let J=ears(R,C,N).length;assert(J>0,"ear");weights.push(J);for(let h=0;h<k;h++){let ct=ears(R,chain[h],N).filter(([a,b])=>hull(R,chain[h]|(1<<a)|(1<<b),V)===N).length;assert(ct===J,"weight");jumps++}}}}}console.log({graphs,cores,jumps})
```
