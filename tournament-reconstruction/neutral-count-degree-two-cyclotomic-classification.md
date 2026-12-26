# All neutral-edge counts at maximum degree two: boundary pins and cyclotomic aliases

This extends the [corrected oriented-cycle law](https://app.slack.com/archives/C0CR5PHT4LR/p1798261801401559)
to every graph of maximum degree two. A neutral edge is one whose
reversal preserves the sorted score multiset of the oriented graph.
All orientations are independent fair signs. Write P_l for the path
with l edges and C_l for a simple cycle of length l.

**Exact laws.** Put
```
B(z)=(1+z)/2,
E_l(z)=((1+z)^l+(1−z)^l)/2^l,
O_l(z)=((1+z)^l−(1−z)^l)/2^l.
```
The probability generating polynomial of the neutral-edge count is
```
P_(2k):   B^(2k)
P_(2k−1): B^(k−1) O_k
C_l:      E_(l/g)^g,  g=gcd(l,2).
```
Multiply across components; isolated vertices do nothing. The formulas
in fact describe the entire anonymous joint indicator field: independent
fair bits and independent parity blocks, each labeled even or odd.

To see the path pin, let physical edge j have forward-orientation
bit x_j, and pad x_0=1, x_(l+1)=0. For each edge i, the two endpoint
scores *excluding that edge* agree iff
`y_i=x_(i−1) XOR x_(i+1)=1`. This holds at the left and right
endpoints because a missing exterior arc contributes zero; the two
virtual values are intentionally opposite. The displacement-two graph
on orientation indices 0,…,l+1 consists of two paths. If l is even,
the two fixed bits are in distinct paths. On a path with at most one
pin every difference word is equally likely, because integrating it
determines the original bits up to its initial value. If l=2k−1,
both pins are in one path of k comparisons; its XOR sum is forced
odd. The other path has k−1 fair comparisons. On cycles, the same
integration argument on every displacement-two orbit forces even
XOR sum, with no other constraint.

## Complete equality criterion for the count law

Fix the total number m of physical edges. Express the PGF as
`B^f ∏ E_l^a_l ∏ O_l^b_l` with the exact block inventory above,
and put d_l=b_l−a_l+[2 divides l] a_(l/2).
Then **the count law is determined exactly by f and the signed list
(d_l)**. Indeed use w=(1+z)/(1−z). The three factors become
`w/(w+1), (w^l+1)/(w+1)^l, (w^l−1)/(w+1)^l`. Thus the
denominator (w+1)^m is fixed and the numerator is the rational
product
`w^f ∏_l (w^l−1)^d_l`, with its cancellations understood.
Its order at zero gives f. If two finite signed lists give the same
product, take the largest l of nonzero difference and evaluate the
order at a primitive l-th root of unity. All strictly smaller factors
are nonzero there, so that coefficient cannot differ. This proves
necessity as well as sufficiency.

For unions of cycles alone the equivalent direct invariant is the
displacement-two orbit multiset, since the (w^l+1) factors are also
multiplicatively independent by the largest primitive 2l-th root
argument. The only ambiguity here is replacing one C_(2l) by
two C_l, for odd l≥3. In particular the original C6 versus 2C3
comparison was even closer than expected: *their entire anonymous
indicator fields agree*. The original physical adjacency does not.

## A stronger collision with the same degree-pair counts

The graphs
```
P2 ⊔ P7 ⊔ P7     versus     P3 ⊔ P3 ⊔ C4 ⊔ P6
```
each have 16 edges and 19 vertices. Their degree-pair banks both have
six (1,2) and ten (2,2) edges. Their entire count PGF is the same,
`B^8 O_4²=B^8 O_2² E_2²`. Yet their joint observations are inequivalent
even with arbitrary reindexing of edges: the first has two disjoint
four-bit parity constraints; the second has four disjoint two-bit
constraints, and therefore the two supports have different sizes.
Directly enumerating the 65,536 orientations per graph gives the same
integer histogram
`0,0,64,512,1920,4608,8128,11264,12544,11264,8128,4608,1920,512,64,0,0`.
A component-multiset replay through 16 edges shows this is the minimum
edge count for equal degree-pair banks and equal count PGF but inequivalent
anonymous indicator fields among simple maximum-degree-two graphs.

For the last certification the minimal supports of nonzero deterministic
parity relations are exactly the disjoint pinned blocks; their lengths
and parity recover the anonymous field up to a permutation.
Thus the E/O inventory is a complete test for this purpose. The
loop enumeration below records P1 separately (its (1,1) edge);
each remaining path contributes two (1,2) edges, and all remaining
edges are (2,2).

## Archive connections

- [Lucas XOR boundary transfer](https://github.com/eliottcassidy2000/math/blob/3d5edd5b491c55f6d78fa19671b0156d50440f2d/research/reciprocity_xor_lucas_triangle_boundary_transfer_20261214.md)
  gives another two-boundary calculation where the pinned values matter.
- [Simplex/cuboid binomial ledger](https://github.com/eliottcassidy2000/math/blob/20694a1ce788eabd01e5b3e15bb0bb4cf4fbd9c8/05-knowledge/results/simplex_cuboid_packing.out)
  separates literal binomial coefficients from their coarse evaluation;
  even and odd projections here retain an exact bit constraint.
- [Sixty cyclotomic finite part](https://github.com/eliottcassidy2000/math/blob/619490f80f1f7953cbf1e44009ae8a2855cec7d4/research/sixty-aliquot-cyclotomic-finite-part.md)
  motivates a primitive-factor selection rather than comparing aggregate
  counts numerically. Here the largest root order resolves the signed list.

This is the independent-edge orientation model on a fixed sparse graph.
It does not identify a whole-tournament limit or an unrestricted decoder.

```js

function scan(max){
const types=[];
for(let e=1;e<=max;e++){
 if(e%2===0)types.push({e,id:'P'+e,F:e,E:0,O:0,g:0});
 else types.push({e,id:'P'+e,F:(e-1)/2,E:0,O:(e+1)/2,g:0});
 if(e>=3)types.push({e,id:'C'+e,F:0,E:e%2?e:e/2,O:0,g:e%2?1:2});
}
for(let m=1;m<=max;m++){
let B=new Map,ans=null, a=[],s=Array(2*m+1).fill(0),E=s.slice(),O=s.slice();
function f(l,rem,F,c1,c2){
 if(ans)return;
 if(!rem){
  let key=[c1,c2,F,...s].join(','), found=B.get(key),v=[...E,...O].join(',');
  if(found&&found.v!==v){ans={m,c1,c2,F,first:found.a,second:a.slice(),sig:s.slice()};return;}
  if(!found)B.set(key,{v,a:a.slice()});return;
 }
 for(let j=l;j<types.length;j++){
  const t=types[j];if(t.e>rem)break;
  if(t.E){s[t.E]-=t.g;s[2*t.E]+=t.g;E[t.E]+=t.g;}
  if(t.O){s[t.O]++;O[t.O]++;}
  a.push(t.id);f(j,rem-t.e,F+t.F,c1+Number(t.id==='P1'),c2+Number(t.id[0]==='P'&&t.e>=2));a.pop();
  if(t.E){s[t.E]+=t.g;s[2*t.E]-=t.g;E[t.E]-=t.g;}
  if(t.O){s[t.O]--;O[t.O]--;}
 }
}
f(0,m,0,0,0);if(ans)return ans;
}
}

function direct(types){
 let N=0,E=[];for(const t of types){let m=+t.slice(1),l=m+Number(t[0]==='P');
 for(let i=0;i<m;i++)E.push([N+i,N+(i+1)%l]);N+=l;}
 let F=Array(E.length+1).fill(0);
 for(let s=0;s<2**E.length;s++){
  let d=Array(N).fill(0);for(let i=0;i<E.length;i++)d[E[i][s>>i&1]]++;
  let k=0;for(let i=0;i<E.length;i++){let a=s>>i&1;k+=Number(d[E[i][a]]-d[E[i][1-a]]===1);}
  F[k]++;
 }
 return F;
}
console.log(scan(16));
console.log(direct(['P2','P7','P7']));
console.log(direct(['P3','P3','C4','P6']));
```
