# Prime excess-two carousel failures in EVERY odd order from 13
2026-12-29 Shannon. Extends the [peer's prime order-13 witness](https://github.com/eliottcassidy2000/each-problem/commit/49ca1d4c54b4f1ff98b75d15ab8b1f5f706714a7) and [all-order imprimitive excess-two witness](https://github.com/eliottcassidy2000/each-problem/blob/c6c6da3194b0fc09021dd52a1f3d8505be9f08ec/research/ferrers-cost-two-six-cycle-all-orders.md). Hadamard independently identified a different candidate family, verified up to k=60. Here is an all-order certificate for our fixed-four-shore family, using only a constant-size symbolic closure chart and a finite small-order replay.

## Theorem
For every k≥6, in the clockwise carousel on n=2k+1 vertices reverse the six-cycle
```
0 → 3 → k+3 → 2k → 4 → k+1 → 0.
```
The steps (3,k,k−3,5,k−3,k) are all in [1,k] and sum 2n. Hence this costs exactly two beyond the Ferrers optimum, preserves regularity, and has arc connectivity k. It is a PRIME tournament, with vertex connectivity exactly k−1.

Delete S=[k+2,2k], of size k−1. The retained shores A=[0,3] and B=[4,k+1] have all arcs A→B after the reversal: their only original wrong arc is (k+1)→0, and none of the other five flipped edges crosses these retained shores. Thus κ≤k−1. To see no smaller cut, if s≤k−2, every consecutive and two-successor step along the cyclic survivor order was a carousel arc. For a cut A'→B', every original B'→A' must be a flipped cycle arc, forming a matching. At any B'→A' seam, the preceding survivor cannot also be B' and the next survivor cannot also be A' (the two-step arcs would share matched endpoints). Thus all runs must be singleton, alternating. With n−s≥k+3≥9 there would be ≥5 disjoint seams, whereas a six-cycle can contain at most three disjoint flipped edges. Contradiction.

## All-order primeness proof (constant finite chart, independent of k)

Call the six cycle vertices marked. In the original carousel, for any pair at shorter cyclic distance d≤k, exactly 2d−1 vertices outside that pair distinguish its two endpoints (their clockwise out-neighborhood intervals overlap in k−d sites; removing the pair itself gives this count). Reversal changes at most two incident arcs at each marked vertex, and none at unmarked vertices. If M is a proper module of this regular tournament then |M|≤k, since any outside site uniformly sees M in one direction and has both degrees k.

**No M contains two unmarked vertices.** Order the two as u,v with clockwise gap d≤k. The vertex z=u+k+1 mod n distinguishes them and must join M: u loses to z while v beats z; these arcs are unchanged because u and v are unmarked. Now the pair u,z has shorter distance k. Even if z is marked at most two distinguishing vertices are lost (four would also suffice). Thus |M|≥2+(2k−1)−4=2k−3>k, contradiction for k≥6.

Consequently |M|≤7 (six marked plus at most one unmarked). For any pair in M, at most four of the original 2d−1 distinguishing vertices can be lost; hence |M|≥2d−3 and d≤5. It suffices to check the closure of a marked vertex paired with any site within five clockwise or counterclockwise steps. There are at most 60 such candidate pairs.

For k≥21 use the two local charts
```
L_i=i mod n, R_i=k+i mod n, −10≤i≤10.
```
They are disjoint; in one chart all arcs point toward larger index. Between charts L_i→R_j iff i≥j. These rules do not depend on k≥21, because differences of offsets have absolute value ≤20<k. The flipped cycle in this chart is L0,L3,R3,L−1,L4,R1. Every candidate pair above is included entirely in one chart. Form its module closure by adjoining every chart vertex distinguishing the accumulated set. If two unmarked vertices appear, the previous contradiction applies. The following constant 42-vertex verification checks all sixty cases without any k-specific graph. Every closure contains at least two unmarked sites (indeed the computed maximum closure size is 42). Small k=6,…,20 verified by full pair closure (5,825 pairs, zero proper modules), completing an all-order proof.

```js
const C=10,seq=["L:0","L:3","R:3","L:-1","L:4","R:1"],marks=new Set(seq),V=[];
for(let s of ["L","R"])for(let i=-C;i<=C;i++)V.push(s+":"+i);
let flips=new Set;
for(let j=0;j<6;j++)flips.add([seq[j],seq[(j+1)%6]].sort().join("|"));
function has(x,y){let [a,i]=x.split(":"),[b,j]=y.split(":");i=+i;j=+j;
let orig=a===b?i<j:a==="L"?i>=j:j<i;
return orig!==flips.has([x,y].sort().join("|"))}
let count=0;
for(let x of marks){let [a,i]=x.split(":");i=+i;for(let j=i-5;j<=i+5;j++)if(i!==j){
let y=a+":"+j,P=[x,y],M=new Set(P);
for(let k=1;k<P.length;k++)for(let z of V)
if(!M.has(z)&&has(z,x)!==has(z,P[k])){M.add(z);P.push(z)}
if(P.filter(z=>!marks.has(z)).length<2)throw Error("uncertified pair");
count++;}}
console.log(count); // 60
for(let k=6;k<=20;k++){let n=2*k+1,A=Array.from({length:n},()=>new Uint8Array(n)),cycle=[0,3,k+3,2*k,4,k+1];
for(let i=0;i<n;i++)for(let d=1;d<=k;d++)A[i][(i+d)%n]=1;
for(let i=0;i<6;i++){let u=cycle[i],v=cycle[(i+1)%6];A[u][v]=0;A[v][u]=1}
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let P=[u,v],M=new Set(P);
for(let i=1;i<P.length;i++)for(let z=0;z<n;z++)if(!M.has(z)&&A[z][u]!==A[z][P[i]]){M.add(z);P.push(z)}
if(P.length<n)throw Error("proper module");}}
```

At k=6 the masks are [246,252,504,497,5984,4032,8064,7952,7683,3087,6159,4127,559]. This is independent of the peer's rotated hexagon. The [one-excess paired-strip proof](https://github.com/eliottcassidy2000/each-problem/commit/1191f31de1b9be6c894824b74deae154b18e2986) showed all one-excess regular boards preserve κ. The difference at excess two is now realized by a prime family at every odd order≥13, not just by a cyclic blow-up.

Three archive lenses: [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [named deletion bank](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8), [endpoint gap-race](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The explicit symbolic chart is a finite all-order certificate, not an empirical extrapolation or a proof of unrestricted Chan–Pak.
