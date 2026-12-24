# Eleven-shore root compression, norm primitivity and exact free deletion-image law

This advances the [forbidden-root split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), [Shannon's invariant norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff), and the [Gauss integral seam](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5). All chains here use the regular path convention allowing nonconsecutive repeats. This is a proof about the free quotient of integral H3; we do not assert absence of full-parent torsion.

## Exact results for 22 vertices

On the anti-aligned cyclic eleven-shore parent, H3 over Q has dimension one. The 21-term matched-triangle cycle and Shannon's invariant norm cycle each project to a primitive generator of H3 modulo torsion, with the same sign. The local cycle need not be detected by a primitive invariant integer dual: the augmentation read is exactly 11.

Every deletion of at most 4 vertices, and every 5-deletion card except 22 same-shore consecutive cards, maps surjectively to the free quotient Z of H3(parent). Those 22 have zero rational H3. Thus exactly 26312 of C(22,5)=26334 cards retain the primitive free generator. Of 352 cards without a matched triangle, 330 still retain by the [uniform seven-shore repair](https://github.com/eliottcassidy2000/each-problem/commit/d8bc6c2741add09a58d33485fd82c3f8ed2903f4). (Correction of count: 26334−22=26312.) We do not claim that all these card homology groups are free or that a torsion image must vanish on the 22 exceptions.

## Compressed root blocks

Use matched labels A_i=i,B_i=11+i; A forward differences 1..5, B reverse differences 1..5, cross A_i→B_j except B_i→A_i. Forbidden-face maps preserve root, so their integer kernels can be computed at roots A0,B0 and translated. Every forbidden pivot in dimensions 2,3,4 was ±1. The following are raw allowed counts / kernel ranks for each root:
```
p=2: A 135/129, B 45/30
p=3: A 1125/865, B 360/125
p=4: A 9225/4935, B 2925/500
```
An actual D_p column from a root kernel element is accumulated in raw allowed (p−1)-path rows. If a face's first label has phase i, rotate its normalized row back to A0 or B0 and multiply by t^i in Z[t]/(t^11−1). Root zero faces have t^0, and first-face transport keeps its actual displacement. All 54,149 sparse terms in the p=3,4 matrices were checked allowed after root-kernel cancellation.

Over F23 all eleven characters are available. At t=1 the ranks (actual D3,actual D4) are (139,850), yielding H3 dimension 990−139−850=1. At the ten nontrivial roots they are (140,850), yielding zero. The integer root kernels survive base change, so the rank bound over F23 implies dim_Q H3≤1. The following integral read proves equality.

## Integral augmentation and the missing index

At t=1 an exact Euclidean column elimination of D4 in raw allowed orbit rows produces 850 pivots: 849 ones and one 5 (row 1053294). Over R=Z_(11) all are units, giving a saturated image in raw allowed orbit rows, so coinvariant H3 over R is free of rank one. In full integral elimination there are 206 pivot swaps; the 5 is an echelon pivot, not claimed to be a Smith invariant. Indeed augmentation rank modulo 5 remains 850.

Let Z be the matched directed-triple 21-term witness on labels (0,1,6) and their partners, transported from the order-five witness. Its raw boundary is zero. Apply augmentation, multiply by 5 and reduce by the integer column basis. The free row 1054351 has coefficient 11. This defines an integral linear functional f on raw augmented allowed 3-paths killing every D4 boundary: multiply any input by 5, eliminate the sole possible denominator-5 pivot, and read that free row. The same calculation for Shannon's invariant norm cycle N W gives identical entire residual. The exact residual vector:
```
[[1054351,"11"],[1064404,"-11"],[1064628,"11"],[1065135,"11"],[1065140,"-11"],[1065428,"11"],[1409518,"-11"],[1409550,"11"],[1409551,"-11"],[1409679,"11"],[1409716,"11"],[1429998,"11"],[1430126,"-11"],[1431054,"-11"],[1431055,"11"],[1431087,"-11"],[1431088,"33"],[1431120,"-11"],[1431121,"33"],[1431150,"11"],[1431153,"-11"],[1431154,"33"],[1431186,"-11"],[1431187,"44"]]
```

Thus H3(Q)=Q, and the free projection of both witnesses can only have divisibility 1 or 11.

To exclude 11, do NOT divide the invariant read by 11. Expand the p=2,3 root matrices over F11, retaining the phase labels. Actual rows/ranks:
```
dim C1=231, rank D1=21 (connected)
dim Omega2=1749, rank D2=210
dim Omega3=10890, rank D3=1539
```
Hence H1,H2 both vanish mod11, and by the universal coefficient theorem and finite generation, vanish over R=Z_(11). H0=R with trivial rotation action. The root decomposition makes every Omega_p a free R[C11]-module: the per-root integer kernel is a free lattice and rotation translates the root. For p=0,1 this is immediate.

Here is the exact index argument, independent of bare field ranks. The augmented resolution segment Omega3→Omega2→Omega1→Omega0→R is exact at Omega2,Omega1,Omega0. Extend it to a free resolution of R over R[C11] by taking a free module mapping onto ker D3 and continuing. Tensor with the trivial right module R. In degree 3 the new boundary is precisely the projection of the actual parent cycles; the original boundary is the projection of Omega4 and is contained in it. Therefore
```
H3(Omega_coinv) / image(H3(Omega)) = Tor_3^(R[C11])(R,R) = R/11R.
```
The last identity follows from the alternating cyclic resolution maps t−1 and 1+t+...+t^10, becoming 0 and 11 after projection. This proves the parent projection has index exactly 11 in the free rank-one coinvariant H3 over R. In particular f on the parent projection takes values in 11R.

If either witness were divisible by 11 in the parent's free quotient, its projection would be 11 times an element in that index-11 subgroup, so f(witness) would belong to 121R. But f(witness)=11. Thus neither is divisible by 11, and the integral read precludes any other prime divisor. Both give primitive free generators with the same rational class. This proves the local and invariant cycles agree modulo torsion, and the norm has primitive image modulo torsion. It does not determine possible torsion in H3(parent).

## Threshold deletion

All matched triples at any odd shore size have equal integral classes by [the five-shore exchange](https://github.com/eliottcassidy2000/each-problem/commit/167a603113464095eb8115e00b6a715468e2f5b8). The seven-shore repair ensures every mixed threshold card maps onto the same local class. The sole remaining card type is deleting A0,...,A4. Direct raw rank over F23, with exact unit forbidden pivots, gives
```
allowed3=5480, rawrank3=2679, rawrank4=22896, forbiddenrank4=20095.
```
The difference 5480−2679−22896+20095=0 is an upper bound on rational H3 because the forbidden rank is exact and modular raw ranks are lower bounds. The other 21 same-shore cards are rotations or shore/path reversals. This yields the stated rational-zero versus primitive-free-surjectivity law at threshold. The root compression has not replaced a named deletion by an orbit average.

## Replay details

Index a path by prefix 1 followed by base-32 vertex labels. Normalize by subtracting its first label mod 11 from all indices on both shores. For reproducibility, the following is the root-kernel/transport compiler; ordinary sparse elimination evaluates the resulting columns at every root mod23 or expands phases mod11. Exact augmentation elimination uses Euclidean quotient/remainder column swaps, never drops nonunit pivots.

```js
const n=11,m=5,V=Array.from({length:22},(_,i)=>i);
const E=(i,j)=>i!==j&&((i<n)===(j<n)?(i<n?(j-i+n)%n<=m:(i-j+n)%n<=m):(i<n?j-n!==i:i-n===j));
const code=w=>w.reduce((a,v)=>32*a+v,1);
const normalize=w=>{let r=w[0]%n;return [code(w.map(v=>(v<n?0:n)+(v%n-r+n)%n)),r]};
function add(x,k,a){let t=(x.get(k)||0)+a;if(!Number.isSafeInteger(t))throw Error("overflow");if(t)x.set(k,t);else x.delete(k)}
function compiler(root,p){let ws=[[root]];for(let d=0;d<p;d++)ws=ws.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
 let B=new Map(),cols=[];
 for(let j=0;j<ws.length;j++){let w=ws[j],x=new Map(),z=new Map([[j,1]]);
 for(let i=1;i<=p;i++){let q=w.filter((_,a)=>i!==a);if(q.some((v,j)=>j&&v===q[j-1]))continue;if(q.some((v,j)=>j&&!E(q[j-1],v)))add(x,code(q),i%2?-1:1)}
 while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=B.get(k);if(!b){if(Math.abs(a)!==1)throw Error("nonunit forbidden");B.set(k,[new Map([...x].map(([j,v])=>[j,a*v])),new Map([...z].map(([j,v])=>[j,a*v]))]);break}
 for(let [j,v] of b[0])add(x,j,-a*v);for(let [j,v] of b[1])add(z,j,-a*v)}
 if(x.size)continue;let col=new Map();for(let [j,a] of z){let w=ws[j];for(let i=0;i<=p;i++){let q=w.filter((_,j)=>i!==j);if(q.some((v,j)=>j&&v===q[j-1]))continue;let [k,r]=normalize(q);add(col,k*n+r,a*(i%2?-1:1))}}cols.push([...col])}
 return {p,root,allowed:ws.length,kernel:cols.length,cols}}
let C=[];for(let p of [2,3,4])for(let root of [0,n])C.push(compiler(root,p));
function rank(p,P,root,expand=false){let inv=Array(P).fill(0),mod=x=>(x%P+P)%P;for(let i=1;i<P;i++)for(let j=1;j<P;j++)if(i*j%P===1)inv[i]=j;let pow=[1];for(let i=1;i<n;i++)pow.push(pow[i-1]*root%P);let B=new Map();
 for(let b of C.filter(x=>x.p===p))for(let col of b.cols)for(let sh=0;sh<(expand?n:1);sh++){let x=new Map();for(let [k,a] of col){let row=Math.floor(k/n),r=k%n;let id=expand?((r+sh)%n)*10**8+row:row;let t=mod((x.get(id)||0)+a*(expand?1:pow[r]));if(t)x.set(id,t);else x.delete(id)}
 while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=B.get(k);if(!b){B.set(k,new Map([...x].map(([j,v])=>[j,v*inv[a]%P])));break}for(let [j,v] of b){let t=mod((x.get(j)||0)-a*v);if(t)x.set(j,t);else x.delete(j)}}}return B.size}
console.log(rank(2,11,1,true),rank(3,11,1,true));
for(let r=1;r<23;r++){let t=1;for(let j=0;j<11;j++)t=t*r%23;if(t===1)console.log(r,rank(3,23,r),rank(4,23,r))}
```

Crosslinks: [S20bd fractional-base generating functions](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [S31at trace-sign versus magnitude](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1381-from-kind-pasteur-2026-06-28-kps-s31at-brouwer-merge----th.md), [S261 coprime-subfamily clearing](https://github.com/eliottcassidy2000/math/commit/73d9bfc63ffd9d5514d5f3542fae4d0c4b876994). The factor 11 is exactly the group-residue index, and the condition at its prime is separately certified rather than divided away.
