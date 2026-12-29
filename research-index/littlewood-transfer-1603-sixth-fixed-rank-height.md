# Transfer 1603 — sixth fixed-packing Hamilton height, with three distinct structural routes

Source [Oracle May 30 S8](https://github.com/eliottcassidy2000/math/commit/2c751fab2133aa790b534b7dce16621c7707e9cf), actual index 1339/raw 1340. The source's arbitrary-rank Pascal lower bound uses OCF and alpha descent. The [first-five hierarchy](https://github.com/eliottcassidy2000/proven-conjectures/commit/72cb08ce5b5056cb89cc6faf8027f58ee26642a8) sharpens that lower bound. We establish the sixth distinct attained height and classify its equality family.

## Theorem

For each maximum disjoint directed odd-cycle packing rank k≥2, the sixth-smallest distinct Hamilton count is **27·3^(k−2)**. Equality holds precisely for ordinal joins of singleton spectators and one of the following:

1. k−2 cyclic triples and a strong six-vertex block of two cyclic triples whose minority cross-arcs constitute an entire row or column of their 3×3 cross chart (three arcs with one common endpoint).
2. k−2 cyclic triples and a strong seven-vertex block formed by two ordered cyclic triples with a singleton between them and one return cross-arc between the triples.
3. k−1 cyclic triples and a strong five-vertex tournament of H=9 (two isomorphism types).

In particular, the sixth height has three genuinely different local carriers. These are all-order fixed-rank claims; no assertion about unrestricted Chan–Pak or rank-independent impossibility.

## Proof

Fix k disjoint directed triangles. As in the preceding transfers, OCF gives weight 3^k from their subpacks; each additional odd cycle meeting r of the chosen triples adds 2·3^(k−r) via subpacks of disjoint chosen triangles. These families have different named extra cycles and do not overlap.

### Nonconstant selected pair contacts

Three or more nonconstant pair contacts force ≥33·3^(k−2) (each contributes at least four extra odd cycles). If exactly two, an extra count above four at either pair must be at least seven, by all 512 two-triple contact charts. Then H≥3^k+2(7+4)·3^(k−2)=31·3^(k−2). If both have four, they are precisely H17 one-return boards: disjoint contacts give 289·3^(k−4)>27·3^(k−2), and overlapping contacts give 97·3^(k−3)>27·3^(k−2), by the [648 exact charts](https://github.com/eliottcassidy2000/each-problem/commit/8839c26068e66aec04161bed43e92ea055615b46). Hence there is at most one nonconstant contact for H≤27·3^(k−2).

If precisely one, its six-block B has H=17,23 or27 by the cross spectrum. For H(B)=27 the matching equality forces no odd cycle outside the listed local blocks. The 512-table gives exactly 12 H27 six-site masks, precisely minority weights three in a common row/column. The mixed-contact triangle argument makes each strong block homogeneous, and the quotient transitive, as in the previous transfers. This is equality class 1.

If H(B)=23, the stronger prior bounds still exclude every outside defect through 27: mixed singleton gives ≥41, opposed uniform third triple ≥237, mixed singleton at another chosen triple yields product ≥115·3^(k−3), and a cyclic quotient adds at least 12·3^(k−2) above 23·3^(k−2). Thus this case supplies only the fourth height.

If H(B)=17, opposite-direction uniform contacts with an outside chosen triple give ≥135·3^(k−3)>27·3^(k−2); a singleton mixed toward another chosen triple gives ≥85·3^(k−3)>27·3^(k−2), and a cyclic quotient of homogeneous blocks gives ≥29·3^(k−2). The only newly possible defect is a mixed outside singleton toward B: the exact 18 H17 founders ×62 nonconstant attachments have minimum H=27, achieved precisely once per founder by inserting the singleton between the two original triples in their majority order. This enlarges B to a strong seven-block (both-direction contact to a strong set). Equality precludes any further odd cycle outside this block or the other selected triples. Homogeneity and a transitive quotient follow as before. This is equality class 2; if no mixed singleton occurs then H=17·3^(k−2).

### Constant selected pair contacts

A directed triangle touching zero selected triples contradicts rank. A directed triangle touching two gives the exact 7-site lower bound 31·3^(k−2), already above 27. A directed triangle touching three implies 27 transversal triangles, giving exactly 27·3^(k−2) as an additive lower bound. But among these transversals there exist two disjoint triangles by selecting different sites in each of the three triples. Their two-extra-cycle pack is not included in the single-extra contributions. It gives strictly more than 27·3^(k−2), eliminating equality.

Therefore all extra directed triangles touch exactly one selected triple. If there are four or more, the additive lower bound exceeds 27·3^(k−2). If there are exactly three, the bound equals 27·3^(k−2), so equality prohibits any other odd cycle or additional pack. An extra triangle sharing exactly one site with its selected triple makes a strong five-site induced tournament and hence a directed pentagon, contradicting equality. Thus each extra shares two sites. If two target the same selected triple, they have distinct outside sites (a four-vertex tournament has at most two directed triangles); the induced union of size five is again strong and contains a directed pentagon. Hence all three extra triangles must target distinct selected triples. Their three outside singletons are distinct because a shared singleton with mixed contact to two constant-interaction triples creates an extra triangle touching two. The resulting three disjoint strong-four blocks give ≥5³·3^(k−3)=125·3^(k−3)>81·3^(k−3)=27·3^(k−2). Thus no equality for three extras.

Zero or one extra gives the first or second height. Exactly two targeting distinct selected triples create two strong-four blocks as in the fifth-height proof; there cannot be another triangle outside them, so they and the other selected triples are modules and the quotient is transitive. Their height is 25·3^(k−2).

Finally suppose exactly two extra triangles target the same selected triple C. Their union with C is a strong five-site induced tournament. To justify the size explicitly: if both extras share two sites with C, their outside sites must differ, giving five sites. If one shares only one site, it includes two outside vertices. If both outside contacts are uniform toward C, varying the site of C would produce three distinct extra triangles, impossible. At least one is mixed, giving an extra triangle with two sites of C and that outside vertex; this must be the other listed extra. Thus their combined support is again exactly five sites. This induced strong five-board contains at least three directed triangles and a pentagon. Hence H≥9 and H(T)≥9·3^(k−1)=27·3^(k−2). Equality imposes H=9 locally and no further odd cycles outside this block or the remaining selected triangles; as above all these blocks are homogeneous with a transitive quotient. The order-five H9 census gives precisely two isomorphism classes, described below. This is equality class 3. All three equality constructions have rank k since the local blocks of order 6/7 have rank exactly two, and the order5 block rank exactly one. All attain 27·3^(k−2). The prior hierarchy excluded intermediate values through 25, and the preceding analysis excludes any other value up to 27. QED.

## Exact finite replay

Independent reviewer passed all cases, separately reproduced the 512 pair charts and 1,116 mixed apex charts, and independently verified precisely two strong five-site H9 classes.

The 512 fixed cross-contact charts yield H=27 precisely at masks
7,56,63,73,146,219,292,365,438,448,455,504
in row-major orientation. Each minority set is an entire row or entire column; there are six choices at weight 3, six complements at weight 6.

For the 18 H17 founders, let the first cyclic triple be A, the second B, and the singleton attachment mask x encode outneighbors of the singleton. If the cross mask has one bit set, its majority direction is B→A and the unique minimum is x=7 (B→singleton→A). If it has eight bits set, the unique minimum is x=56 (A→singleton→B). All 1,116 mixed attachments checked; exactly 18 achieve H27. The earlier singleton bank missed no lower value.

At order5 the 1,024 labeled tournaments have exactly 240 with H9, all strong, scores (1,1,2,3,3); canonical masks 8 and 10, each with 120 labels. The convention for canonical masks is lexicographic pairs (i,j), i<j; bit one means i→j. Minimization is over all 5! relabelings. Hence the two types are completely specified without a drawing.

```js
function ham(A){let n=A.length,M=1<<n,P=new Int32Array(M*n);
 for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(P[s*n+i])for(let j=0;j<n;j++)
  if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=P[s*n+i];
 return P.slice((M-1)*n).reduce((a,b)=>a+b,0);}
function board(m){let A=Array.from({length:6},()=>Array(6).fill(0));
 for(let k of [0,3])for(let i=0;i<3;i++)A[k+i][k+(i+1)%3]=1;
 let b=0;for(let i=0;i<3;i++)for(let j=3;j<6;j++){A[i][j]=m>>b++&1;A[j][i]=1-A[i][j];}return A;}
function apex(A,x){let n=A.length;return [...A.map((row,i)=>[...row,1-(x>>i&1)]),[...Array.from({length:n},(_,i)=>x>>i&1),0]];}
let e6=[],e7=[];for(let m=0;m<512;m++){let A=board(m),h=ham(A),w=m.toString(2).replace(/0/g,"").length;
 if(h===27)e6.push(m);
 if(h===17)for(let x=1;x<63;x++){let v=ham(apex(A,x));if(v<27)throw Error("apex");
  if(v===27){if(x!==(w===1?7:56))throw Error("equality");e7.push([m,x]);}}
}
if(e6.join(",")!=="7,56,63,73,146,219,292,365,438,448,455,504"||e7.length!==18)throw Error("counts");
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));}
const ps=perms([0,1,2,3,4]);let types={};
for(let m=0;m<1024;m++){let A=Array.from({length:5},()=>Array(5).fill(0)),b=0;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){A[i][j]=m>>b++&1;A[j][i]=1-A[i][j];}
 if(ham(A)!==9)continue;let min=1024;
 for(let p of ps){let x=0,k=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)x|=A[p[i]][p[j]]<<k++;min=Math.min(min,x);}
 types[min]=(types[min]||0)+1;
}
if(JSON.stringify(types)!=='{"8":120,"10":120}')throw Error("five");
```

## Connections

- [Oracle S8 Pascal phase transition](https://github.com/eliottcassidy2000/math/commit/2c751fab2133aa790b534b7dce16621c7707e9cf) supplies 3^k; fixed-rank first gaps refine that scalar threshold and now split the sixth rung into distinct module sizes.
- [Source-padding vs physical onset](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) distinguishes spectators from the binding singleton between two triangles.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) is a useful analogue of insisting that a pentagon really exists rather than reading three triangle numbers alone.
- [Three-block interference](https://github.com/eliottcassidy2000/each-problem/commit/8839c26068e66aec04161bed43e92ea055615b46) excludes the tempting overlapping-contact alternative; the old [unique-top gap equality](https://github.com/eliottcassidy2000/each-problem/commit/7fa064307316aa5a948f760905573ab11ec49a96) independently explains the one-return interval construction. Here the full sixth-height equality family does not assume top uniqueness.

Open: seventh fixed-rank height and the competition between further local block types. No unrestricted Chan–Pak proof.
