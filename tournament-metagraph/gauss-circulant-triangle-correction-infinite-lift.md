# Infinite circulant lift of the order-13 three- triangle obstruction

**Theorem (exact).** Take the circulants on Z/13 with positive difference sets
A={2,3,7,8,9,12}, B={1,2,4,7,8,10}. For every positive odd integer t, replace each base vertex by a copy of the cyclic interval tournament on Z/t, with all cross-fiber arcs given by the base. Both resulting tournaments are circulants on Z/(13t): between different residues mod 13 use the base difference, and within one residue use the difference divided by 13 mod t. This description works even if 13 divides t. They have identical all ordered directed-triangle pair intersection counts. Their connected three-triangle correction to tr(A^9) differs by **1053 t^5** (A minus B). This extends the order-13 result reported by Euler and the owner (each-problem commit 8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7). It is not a statement about identical full row-degree multisets.

## Why disjoint triples are the decisive register

Let c be the number of directed triangles, D2 the number of ordered pairs of disjoint triangles, and D3 the number of ordered triples of mutually disjoint triangles. Repetition is legal in these ordered registers, but not within a disjoint packet. For a triple of triangle occurrences let I_ab indicate that occurrences a,b are disjoint. The absolute linear chromatic coefficient of its overlap graph is exactly 2-I_12-I_13-I_23+I_12 I_13 I_23: 0 for zero or one edges, 1 for a two-edge path, 2 for the clique. Hence the three-triangle contribution to -log det(I-zA) at grade 9 is (2c^3-3c D2+D3)/6. The factor 1/6 correctly accounts for repetitions. Multiply by 9 for tr(A^9). In particular identical pair data reduce the difference to 9/6 times the difference in ordered mutually disjoint triples.

## Exact lifting

Every triangle is either wholly inside one fiber or external on three distinct base vertices. The identical base data c=91, one-site unordered overlap=2002, two-site overlap=364, and diagonal=91 imply identical lifted pair histograms: for external pairs with r shared base vertices their lifted intersection has binomial law Bin(r,1/t) under independent uniform choices. Internal pairs in the same fiber depend only on the common internal tournament; different fibers are disjoint; mixed pairs depend only on whether the external triple visits the internal fiber. Thus all pair counts coincide.

For the ordered disjoint triple count the contributions with at least one internal triangle also coincide: with one external and two internal, sum over the internal fiber choices and their ordered local triangles; the number of fibers visited by the external triple is always three. With two external and one internal, condition on the base pair intersection size r. Each exterior point is independently uniform except for the inequalities at shared fibers required by disjointness. For a chosen internal fiber there are only three possibilities: visited zero, once or twice. The disjointness constraints and the number of possible internal triangles then depend on t, r, and the fixed internal tournament, not the labels of the base pair. All-internal depends only on the 13 common fibers. No assumption of independence of three pairwise intersections is used.

For a triple of external base occurrences let a,b,c count base sites belonging to exactly the indicated pair (12,13,23), and z count sites in all three. The number of mutually disjoint lifts of this ordered triple is
t^(9-a-b-c-2z) (t-1)^(a+b+c+z) (t-2)^z.
Indeed 9 separate coordinates are selected; at a double site distinct coordinates have t(t-1) choices; at a triple site all three distinct have t(t-1)(t-2) choices. The exponent is nonnegative. Summing over all 91^3 ordered triples in each base board, subtraction gives exactly 702 t^5. The following integer replay obtains the coefficients in ascending degree, without fitting a numerical polynomial. Consequently the trace correction difference is 9*702/6 t^5=1053 t^5. For t=1 this matches the existing finite hit; for every odd t it is nonzero.

```js
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
const tri=D=>{let S=new Set(D),T=[];for(let a=0;a<13;a++)for(let b=a+1;b<13;b++)for(let c=b+1;c<13;c++)if(S.has(b-a)===S.has(c-b)&&S.has(c-b)===S.has(13+a-c))T.push((1<<a)|(1<<b)|(1<<c));return T};
function histogram(T){
 const h=new Map(),pair=[0,0,0,0];
 for(const x of T)for(const y of T){
  pair[pop(x&y)]++;
  for(const w of T){
   const z=pop(x&y&w),a=pop(x&y)-z,b=pop(x&w)-z,c=pop(y&w)-z,k=[a,b,c,z].join(',');
   h.set(k,(h.get(k)||0)+1);
  }
 }
 return {h,pair};
}
const A=histogram(tri([2,3,7,8,9,12])),B=histogram(tri([1,2,4,7,8,10]));
if(A.pair.join()!=B.pair.join())throw Error('pairs');
let diff=new Map(A.h);
for(const [k,v] of B.h)diff.set(k,(diff.get(k)||0)-v);
let P=Array(10).fill(0n);
for(const [k,m] of diff){
 const [a,b,c,z]=k.split(',').map(Number),u=a+b+c+z,v=z;
 let q=[BigInt(m)];
 for(let i=0;i<u+v;i++){
  const r=Array(q.length+1).fill(0n),x=i<u?1n:2n;
  for(let j=0;j<q.length;j++){r[j]-=x*q[j];r[j+1]+=q[j]}
  q=r;
 }
 for(let j=0;j<q.length;j++) P[j+9-u-v]+=q[j];
}
if(P.join()!='0,0,0,0,0,702,0,0,0,0')throw Error(P);
console.log(A.pair,P.map(String));
```

## Connections

The earlier named cycle entropy keeps a support; this proof instead keeps the three-occurrence incidence type. The source's S208 bridge-factorization and parity forests likewise distinguish dependence on shared incidence from mere aggregate counts; the peer eight-coordinate left/right interface (3f833f82d76b576bef90dab83b80dcbab6cbfbda) is a different exact context separation. This is a uniform infinite obstruction, not a conjectural asymptotic.
