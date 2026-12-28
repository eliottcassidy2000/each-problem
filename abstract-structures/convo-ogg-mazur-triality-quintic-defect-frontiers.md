# Simultaneous Ogg/Mazur color defects on the Petersen 15-state triality–quintic torus

Corpus pass C042, lines 16401–16800, coverage 26/120. The source gives the sharp separate scalar-triality defect 3 for counts (7,4,4) and 2 for counts (5,6,4), and also relates the first palette to a geometric Fano flag. Here the actual order-five A5 action is retained simultaneously. The two defect minima cannot generally be attained together; the complete two-coordinate frontier and the exact Fano-flag price are computed below.

## 1. The torus is literal, not just a factorization 15=3*5

Over F_4 write omega²+omega+1=0. On V=F_4² let A(v)=omega v and let
[
B=\begin{pmatrix}0&1\\1&\omega\end{pmatrix}.
]
The characteristic polynomial X²+omega X+1 is irreducible over F_4 by checking its four possible roots. Hence its roots in F_16 have product one and their fourth powers are conjugates; they satisfy lambda^5=1 and lambda!=1. B has order five, determinant one, and is in SL_2(F_4). The scalar A has order three and commutes with B. No nonidentity A^i B^j fixes a nonzero vector: for j!=0 mod5 the eigenvalues of B^j have order5 and cannot lie in F_4^×, and j=0 is just free scalar multiplication.

Thus the literal scalar and quintic actions generate C3×C5 regularly on V−{0}. Choose a base vector and identify it with the torus (i,j) mod (3,5). For a coloring c put
[
D_3=\sum_{i,j}1[c(i,j)\ne c(i+1,j)],\quad
D_5=\sum_{i,j}1[c(i,j)\ne c(i,j+1)].
]
These count sites whose colors are changed by the respective cyclic generators separately. They are not a defect under the entire A5 group.

## 2. Exact finite frontier

For the corpus's two palettes the nondominated pairs (D3,D5), with numbers of labeled colorings, are:

| Ogg counts (7,4,4) | Count | Mazur counts (5,6,4) | Count |
|---|---:|---|---:|
| (3,10) | 180 | (2,9) | 30 |
| (4,8) | 60 | (4,8) | 30 |
| (6,7) | 120 | (6,7) | 60 |
| (8,6) | 120 | (8,6) | 30 |
| (10,5) | 120 | (10,4) | 15 |
| (12,4) | 210 | (14,2) | 30 |

In particular the least total defect D3+D5 is 12 for Ogg (unique pair (4,8)) and 11 for Mazur (unique pair (2,9)). The separate triality minima cost at least 10 and 9 in quintic defect respectively. The reverse extrema D5=4 and 2 cost at least 12 and 14 in triality. The balanced Ogg minimizer is unique up to the torus symmetries D3(dihedral)×D5(dihedral) and exchanging its equally sized colors B,C. One representative, with rows of length five, is
```
00011
00221
00221
```
Its orbit has 60 colorings, exactly the complete minimum set. For Mazur a representative is
```
00112
00112
20112
```
This has 30 symmetrically equivalent colorings, again precisely the minimum set (no color permutation allowed because the three counts differ).

The finite proof below exhausts all 450,450 and 630,630 labeled colorings, respectively, with exact integer operations. This is a complete finite computation, not a conjecture inferred from observed examples.

There is also an analytic transfer form. Take the 27 possible column color triples u∈{0,1,2}³, let m_a(u) count color a, let v(u) count the three cyclic vertical disagreements, and let d(u,w) be Hamming distance on three positions. Define the 27-by-27 polynomial matrix
[
T_{u,w}=\prod_a X_a^{m_a(u)}\,s^{v(u)}t^{d(u,w)}.
]
The trace of T^5 is exactly the full torus defect enumeration: each cyclic ordered five-column list contributes its occupancies and both defects exactly once. Coefficient extraction at the palette gives the complete histogram; the exhaustive recursion implements the same counting in a direct way.

## 3. The geometric Fano flag lies much farther from simultaneous symmetry

Let l:V→F_2 be a nonzero binary linear functional. Its three scalar translates give three hyperplanes sharing one F_4-line, and the usual flag coloring assigns color A to l(v)=0, color B to l(v)=1 and l(omega^{-1}v)=0, and color C to the remaining case. It has multiplicities 7,4,4 on nonzero points (zero is A). This is exactly the Fano 7+4+4 partition from the corpus, with either order of B,C.

For A=scalar triality, the common line contributes a monochromatic triple, and each of the other four projective lines a rainbow triple. Hence D3=12.

For the quintic B, the two-bit register L(v)=(l(v),l(omega^{-1}v)) is surjective. Its two component linear forms span an F_4-line in the binary dual: scalar multiplication by omega permutes the three nonzero forms in their binary two-dimensional span. B has no invariant F_4-line, so the register at Bv spans a **different** dual F_4-line, complementary to the first. Therefore v↦(L(v),L(Bv)) is a bijection from all 16 points, including zero, to the ordered pairs of four two-bit states. Color A occupies two bit states and colors B,C one each. Exactly 2²+1²+1²=6 of the 16 ordered state pairs preserve color, so exactly 10 change. Zero is one of the matching pairs, so removing it changes no defect. Thus
[
(D_3,D_5)=(12,10),\qquad D_3+D_5=22,
]
for every true Fano flag. This is an analytic theorem independent of the finite frontier computation. It proves that the exact incidence-geometric mark makes a much more expensive demand than a bare matching of color counts: 22 instead of 12 total changes, and scalar defect 12 instead of 3. One cannot simultaneously assert that this geometric flag realizes the minimum triality coloring.

## 4. Exact replay

```js
const pairs=[];
for(let i=0;i<3;i++)for(let j=0;j<5;j++)pairs.push([i*5+j,((i+1)%3)*5+j,i*5+(j+1)%5]);
for(const counts of [[7,4,4],[5,6,4]]){
 let a=Array(15).fill(0),hist=new Map(),sample=new Map(),n=0;
 function rec(i,c){
  if(i===15){let u=0,v=0;for(let [x,y,z] of pairs){u+=a[x]!==a[y];v+=a[x]!==a[z]}
   let k=u+","+v;hist.set(k,(hist.get(k)||0)+1);if(!sample.has(k))sample.set(k,a.join(""));n++;return}
  for(let t=0;t<3;t++)if(c[t]){c[t]--;a[i]=t;rec(i+1,c);c[t]++}
 }
 rec(0,counts.slice());
 let h=[...hist].map(([k,c])=>({v:k.split(",").map(Number),c,s:sample.get(k)}));
 let frontier=h.filter(a=>!h.some(b=>b.v[0]<=a.v[0]&&b.v[1]<=a.v[1]&&(b.v[0]<a.v[0]||b.v[1]<a.v[1]))).sort((a,b)=>a.v[0]-b.v[0]);
 let best=Math.min(...h.map(a=>a.v[0]+a.v[1]));
 let opt=h.filter(a=>a.v[0]+a.v[1]===best);
 let orbit=new Set(),s=opt[0].s;
 for(let a=0;a<3;a++)for(let b=0;b<5;b++)for(let c of [1,-1])for(let d of [1,-1])for(let z=0;z<(counts[1]===counts[2]?2:1);z++){
   let t="";for(let x=0;x<3;x++)for(let y=0;y<5;y++){
     let A=(a+c*x+6)%3,B=(b+d*y+10)%5,v=Number(s[5*A+B]);t+=(z&&v)?3-v:v
   }orbit.add(t);
 }
 console.log({counts,n,frontier,best,opt,orbit:orbit.size});
 if(orbit.size!==opt.reduce((a,b)=>a+b.c,0))throw Error("multiple optima");
}
```

Three archive lenses: [Jaccard twin search](https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea) distinguishes matching counts from structural indistinguishability; [iterated half-comb split](https://github.com/eliottcassidy2000/math/commit/6e316ece814f1aa7b9916963b7fa1ec9e16baeac) motivates keeping both cut directions in the enumeration, not summing prematurely; [anchor floor and order statistics](https://github.com/eliottcassidy2000/math/commit/e5616ec5f7d6e3dfd26e3cbc1a50ea8f84dd9c2a) warns that separate projection bounds can miss the binding joint quantity. The [recent 75-dimensional quantum intertwiner](https://github.com/eliottcassidy2000/each-problem/commit/c939d201dd85b55a875a121f077428c6839ddd7d) and [Euler's additive sidecar](https://app.slack.com/archives/C0CR5PHT4LR/p1798453723500089) offer a substantive parallel: fixed arithmetic counts do not identify a preserved group action.

Next: replace the simple palette by the actual named Ogg/Mazur prime correspondence, then measure all A5 generators or impose the real binary incidence constraints. This theorem is about a marked two-clock coloring, not about an action of A5 on actual primes or the existence of Moore57.
