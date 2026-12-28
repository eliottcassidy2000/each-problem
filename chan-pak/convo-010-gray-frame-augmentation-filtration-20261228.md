# Gray-compatible tetrahedral frames and the exact augmentation-filtration cost of changing shores

Conversation corpus chunk 10, lines 2518–2875 (read in full). Mathematical prompts: five preferred three-position antipodes on eight ordered sites, changing tetrahedral matching, 120-degree rotation and quaternion lift, plus the eight-state augmentation ideal and cyclotomic-sheet precision. This note extends the earlier frame matching law by insisting on a literal Gray path, then measures the mixing of binary filtration grades. No developmental or Bott periodicity claim.

## 1. Open Gray path, closed Gray cycle, and orientation are distinct

Let E=(0,2,4,6), O=(1,3,5,7). A frame is any bijection E→O, its four pairs interpreted as cube antipodes. The other 12 cross-parity pairs are then precisely cube edges: K4,4 minus the antipodes is Q3. Thus a specified time sequence 0,1,...,7 is a Gray Hamilton path iff no antipodal pair has labels differing by 1. Require the five preferred antipodes (i,i+3), 0≤i≤4, to be covered by a bank of frames.

There are only three Gray-compatible frames, written by their images on E:
```
A=(3,5,7,1),   preference indices {0,2,4}, odd
B=(5,7,1,3),   preference indices {1,3},   even
C=(7,5,1,3),   preference indices {1,2,3}, odd.
```
To check exhaustively without any geometric search, enumerate 4! bijections and exclude adjacent-label pairs; adjacency is sufficient as well as necessary by the Q3 description above. Exactly A+B and A+C cover all five contacts. Their relative permutations have cycle type (4) and (3,1) respectively; thus A+C is the unique unordered Gray-compatible two-frame cover using a proper relative tetrahedral rotation. It retains the antipodal mark (2,5). In the explicitly marked ascending parity-shore slot coordinates it is odd/odd; an absolute-even constraint in *these* coordinates would leave only B and fail coverage. Relative parity is independent of that convention.

For a cyclic Gray traversal, additionally prohibit (0,7), eliminating C. The only remaining two frames A,B differ by an odd permutation, so *no bank connected exclusively by proper tetrahedral rotations* can cover all five preferred comparisons, no matter how many times the frames repeat. One reflection is sufficient and necessary. If all eight cyclic distance-three preferences are required, A,B are exactly the two disjoint perfect matchings of that preferred eight-cycle; the same obstruction applies. This is a physical open/closed time-seam effect.

Explicit vertices, keeping even labels at (000,011,101,110), are:
- A: 000,001,011,111,101,100,110,010 (closed);
- B: 000,010,011,001,101,111,110,100 (closed);
- C: 000,010,011,001,101,100,110,111 (open, last-first antipodal).

The original pair in the transcript uses auxiliary neighbor antipodes, hence does not itself preserve a Gray traversal. This alternative retains a 3-cycle in an open path, but does not allow closing it for free.

## 2. The relative 3-cycle is genuinely nonlinear on the binary cube

Use general coordinates (u,t) in F2^(d−1)×F2 where t labels the two shores. Allow independent affine frame permutations on those shores:
```
F(u,0)=(A0 u+b0,0),
F(u,1)=(A1 u+b1,1),
A0,A1 invertible.
```
As a Boolean map on the full d-cube this is
```
F(u,t)=(A0 u+b0+t[(A1+A0)u+b1+b0],t).
```
It is affine iff A0=A1, and has exact algebraic degree 2 otherwise. Every permutation of a four-site shore is affine on F2²; its 3-cycle fixing one vertex has a nontrivial order-three linear part, with no nonzero fixed vector. Therefore the proper A→C relative update, keeping the even shore fixed, cannot be an affine cube operation. Its quadratic terms have rank two, not one. This is not an assertion that an arbitrary permutation of eight sites is a Bott transformation.

## 3. All-order exact filtration defect

Let RM(s,d) be Boolean functions of multilinear polynomial degree at most s. Over F2, identify the coefficient-vector space of the group algebra F2[C2^d] with functions on its cube. The augmentation ideal m=(g_i−1) satisfies m^j = RM(d−j,d) under this linear identification. Indeed products of j distinct augmentation generators are indicator sums on coordinate j-subcubes, and their translates span all indicator monomials of degree at most d−j; dimensions agree by the square-zero variable basis. This is a vector-space identification, not identification of group-algebra multiplication with pointwise multiplication.

For the pullback F* on functions defined above, every degree ≤s function is mapped into degree ≤s+1. More strongly the exact number of missing dimensions from the degree-s filtration is
```
dim RM(s,d) − dim { f∈RM(s,d) : f∘F∈RM(s,d) }
= rank_F2( wedge^s A0* − wedge^s A1* ),
```
where the exterior representations act on the (d−1)-dimensional dual of the shore tangent. Interpret the exterior power as zero beyond that dimension, and constants as wedge^0 acting trivially. Proof: write f(u,t)=f0(u)+t(f0(u)+f1(u)), where both f0,f1 have degree≤s and share their degree-s coefficients (their difference has degree≤s−1). Conversely every shared highest homogeneous degree-s polynomial can be obtained with t-independent f. A shore-affine map acts on this highest squarefree homogeneous register by wedge^s A_i*: repeated coordinates reduce degree because u_i²=u_i, and the remaining determinant coefficients equal the exterior action (sign does not matter in F2). Translation affects only lower terms. The only potentially excessive degree comes from the degree-s difference of the two pulled-back restrictions multiplied by t. This difference is exactly the indicated linear map on the common degree-s coefficients. Rank-nullity proves the formula. It applies to the group-algebra coefficient permutation or its inverse, since the exterior inverse-difference has the same rank.

**An order-three frame on a named two-dimensional plane.** Take A0=I and A1=M of order three with no fixed vector on a 2-plane, identity on the remaining d−3 coordinates; translations arbitrary. Decomposing exterior powers by degree on the plane, degree 0 and 2 are fixed and degree 1 has rank-two difference. Thus exact defect at polynomial degree s is
```
2 binom(d−3,s−1).
```
At d=3, only s=1 loses dimensions: the four-dimensional affine register retains exactly dimension 2 (constant and parity), losing the two independent shore coordinates into quadratic terms. The augmentation filtration m² (dimension 4) has intersection dimension 2 with its transported copy; m and m³ survive. The surviving top sum of all eight group elements is invariant under *every* permutation and hence cannot distinguish the nonlinear 3-cycle. For the special order-three update there is also no identification of the operator F*−I with the nilpotent augmentation generators: F* has odd order and its nontrivial module is semisimple, satisfying X²+X+1, not a nilpotent chain. The cyclotomic sheet theorem measures yet another ideal.

More generally a transvection on that two-plane replaces the defect factor 2 by 1, by the same exterior-power calculation. Thus two different permutations can preserve the top sum, full state count and parity, and still have different exact grades of information loss. This is a candidate observer distinction in the broader binary tournament framework, not a physiological description.

## Replay

```js
function pop(x){let r=0;while(x){x&=x-1;r++}return r}
function rank(v){let p=new Map;for(let x of v){while(x){let b=x.toString(2).length-1;if(!p.has(b)){p.set(b,x);break}x^=p.get(b)}}return p.size}
function rm(d,s){return Array.from({length:1<<d},(_,a)=>a).filter(a=>pop(a)<=s).map(a=>{let v=0n;for(let x=0;x<1<<d;x++)if((x&a)===a)v|=1n<<BigInt(x);return v})}
function pull(v,F){let z=0n;for(let x=0;x<F.length;x++)if((v>>BigInt(F[x]))&1n)z|=1n<<BigInt(x);return z}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]]}
const E=[0,2,4,6],O=[1,3,5,7],frames=perms(O).filter(p=>p.every((x,i)=>Math.abs(x-E[i])!==1));
if(frames.length!==3)throw Error("frames");
let pairs=[];
for(let i=0;i<frames.length;i++)for(let j=i+1;j<frames.length;j++){let p=frames[i],q=frames[j],S=new Set([...p.map((x,k)=>Math.abs(x-E[k])===3?Math.min(x,E[k]):-1),...q.map((x,k)=>Math.abs(x-E[k])===3?Math.min(x,E[k]):-1)].filter(x=>x>=0));if(S.size===5)pairs.push([p,q,p.filter((x,k)=>x!==q[k]).length])}
if(pairs.length!==2||pairs.filter(p=>p[2]===3).length!==1)throw Error("frame cover");
function choose(n,k){if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return Math.round(z)}
let checks=0;
for(let d=3;d<=9;d++){let h=1<<(d-1),F=Array.from({length:2*h},(_,x)=>{if(x<h)return x;let u=x-h,a=u&1,b=(u>>1)&1;return h+((u&~3)|b|((a^b)<<1))});
 for(let s=0;s<=d;s++){let V=rm(d,s),R=V.map(v=>pull(v,F)),defect=rank([...V,...R])-V.length;if(defect!==2*choose(d-3,s-1))throw Error([d,s,defect]);checks++}}
for(let p of perms([0,1,2,3]))for(let q of perms([0,1,2,3])){let F=[...p,...q.map(v=>v+4)];let D=rank([1,2].map(i=>BigInt(p[i]^p[0]^q[i]^q[0])));
for(let s=0;s<=3;s++){let V=rm(3,s),R=V.map(v=>pull(v,F)),defect=rank([...V,...R])-V.length;if(defect!==(s===1?D:0))throw Error("all frames");checks++}}
console.log({frames,pairs,checks});
```

2353 exact filtration comparisons (all 24×24 shore frame pairs in d=3, all grades of the plane extension for d=3,...,9); literal Gray-frame enumeration gives the three frames and two covering pairs above.

## Cross-project connections

- [Peer two-frame partner law](https://github.com/eliottcassidy2000/each-problem/commit/0f1680da152b251b2a6dad1219bc727bfe277e4a) optimizes moved support without the temporal Gray constraint. The new constraint leaves a unique proper two-frame cover on the open path and none on a closed traversal.
- [Mixed prime-power cyclotomic-sheet nilpotence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/shannon_mixed_cyclotomic_sheet_nilpotence_20261212.md) proves a different observer's nilpotence slope. The present obstruction comes from an exact degree-raising Boolean action rather than an invisible product chain.
- [Two sixty-four cubes and opposite-pair involutions](https://github.com/eliottcassidy2000/math/blob/4806a6f12a490f8575dbd50cd0ef4d3645ea91bb/research/two-64-cubes-paley-27-cubic-discriminant.md): quotient coordinates alone need not preserve the involutions.
- [Marked harmonic tetrahedral matching boundary](https://github.com/eliottcassidy2000/math/commit/9ff2b90aa25721226ce314eb7008d005c62bb3ec): three opposite matchings and their labels, not automatically cube isometries.
- [Peer oblique quotient precision law](https://github.com/eliottcassidy2000/each-problem/commit/7d7d7e9c06f45b980bb19b69b3ddd83558bbac8d) similarly finds hidden binary bits when only axial observers are retained; here one independently changed shore raises concrete grades by a rank computed on the exterior representation.

Next: optimize frame moves with temporal Gray constraints on higher cubes (where deleting only antipodes from complete bipartite adjacency is no longer sufficient), or find an enlarged register making the independent shore permutation affine without losing named grades. This is not a theorem about unrestricted Hamilton spectra or an arithmetic conjecture.
