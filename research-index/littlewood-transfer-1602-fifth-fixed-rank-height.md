# Transfer 1602 — fifth fixed-packing Hamilton height and three-block interference

Source [Oracle May 30 S7, ExamplesExtended](https://github.com/eliottcassidy2000/math/commit/1e345e50fe1f8735f1700d7fcf044eb11c3a4e63), actual chronological index 1338/raw 1339. The old session verified the Pascal threshold for k≤6 and listed arithmetic H=27 candidates. We now continue the all-order hierarchy from [Transfer 1600](https://github.com/eliottcassidy2000/each-problem/commit/e688ba6e3286670c5d6714bbf508021278e40716) and [Transfer 1601](https://github.com/eliottcassidy2000/each-problem/commit/14a7bc1eac3d8aeccfefed7fe3db7d3248d2f937). The key difference is that at the next candidate height, two nonconstant pair contacts are no longer excluded by counting individual cycles; we must examine their physical intersection.

## Theorem

For every maximum odd-cycle packing rank k≥2, the five smallest distinct attained Hamilton path counts are

3^k, 5·3^{k−1}, 17·3^{k−2}, 23·3^{k−2}, **25·3^{k−2}**.

At the fifth height equality holds precisely for ordinal joins of two strong four-vertex tournaments, k−2 directed triangles and singleton spectators. In particular the two-return-pair candidate with three named cyclic triples does not attain the fifth height, despite its first-order extra-cycle budget permitting it.

The theorem uses the standard odd-cycle formula, not a new proof of OCF. It is a rank-specific necessary condition for Chan–Pak, not a general scalar nonattainment theorem.

## Proof

Select k disjoint directed triangles as before. Each additional named odd cycle touching r selected triangles contributes 2·3^{k−r} by extending it with subpacks of those selected triangles it avoids. Such contributions for different additional cycles are disjoint. Distinguish the number of unordered pairs of selected triangles with nonconstant cross-contact.

### 1. At least two nonconstant pair contacts

Every nonconstant six-site cross board has at least four extra odd cycles touching both selected triangles (512 exact cross charts, Transfer 1601). Three or more such pairs yield H≥3^k+24·3^{k−2}=33·3^{k−2}. Exactly two yield the lower bound 25·3^{k−2}. For equality both must have exactly four extra cycles. The 512-chart census shows that only 18 cross masks have exactly four extras: precisely the one-minority-arc H=17 masks. Every chart with more extras gives strictly greater than 25·3^{k−2}, and its contribution is an integer multiple of 2·3^{k−2}.

If the two exceptional pairs of selected triangles are disjoint, their two disjoint six-site boards give H≥17²·3^{k−4}=289·3^{k−4}>225·3^{k−4}=25·3^{k−2}. If the pairs meet in one selected triangle, the third pair contact on the union of the three selected triangles is constant (otherwise there are ≥3 nonconstant pairs). There are 18²·2=648 named charts. The exact minimum Hamilton count is 97, strictly above 75. This is the three-block interference lemma proved by the direct finite replay below. Extending by the other k−3 selected triangles yields H≥97·3^{k−3}>25·3^{k−2}. Thus two nonconstant contacts, although their simple additive count allows equality at 25, cannot actually attain it.

### 2. Exactly one nonconstant contact

The two selected triangles form a strong six-vertex block B. The prior exact spectrum forces H(B)=17 or23 if H(T)≤25·3^{k−2}. For H(B)=17 all the module bounds in Transfer 1601 still apply at this wider threshold: mixed singleton min27, opposing uniform selected third triple min135 (relevant product compare 75), mixed outside singleton on another selected triple disjoint from B gives ≥85·3^{k−3}, and cyclic quotient raises the product by ≥12·3^{k−2}, to ≥29·3^{k−2}. Therefore below or at 25 the block must occur in an ordinal join with all remaining selected triangles and singleton spectators, giving H=17·3^{k−2}.

For H(B)=23 there are 36 possible founder masks. The new local replay gives minimum 41 for any mixed singleton on B (36×62 attachments), and minimum 237 for the two opposing uniform third-triangle charts (36×2). Thus neither is compatible with H≤25·3^{k−2} (using the remaining selected triangles as independent extensions). A mixed singleton on a different selected triangle gives a disjoint H=5 four-block and H(B)=23, hence ≥115·3^{k−3}>25·3^{k−2}. Thus the blocks B and the other selected triangles must be homogeneous modules. A cyclic triangle of quotient blocks produces extra lifted triangles whose extensions contribute at least (2·6/23)·(23·3^{k−2})=12·3^{k−2} (all ratios size/internal-H are one except B). This would force ≥35·3^{k−2}. So the quotient is transitive, and H=23·3^{k−2}.

### 3. All selected pair contacts constant

The earlier proof excludes extra directed triangles touching zero selected blocks by rank, touching 2 by the 7-site minimum 31, and touching 3 by the 27 bound. At most two extra triangles touching just one selected triangle can fit below or at 25·3^{k−2}, since three give at least 27·3^{k−2}. Zero and one yield the first two heights, respectively. Two touching the same selected triangle force an additional directed pentagon, hence at least four odd cycles on their combined support and H≥9·3^{k−1}=27·3^{k−2}, as proved in Transfer 1601.

Thus exactly two extra triangles touching distinct selected triangles remain. Each must share two vertices with its selected triangle (otherwise there is another extra on that selected block) and their outside vertices must be distinct (a common mixed vertex produces a forbidden touch-two triangle). They form two disjoint strong-four blocks. Their combined pack product with the remaining selected triangles is precisely 25·3^{k−2}. Equality permits no extra directed odd cycle beyond these blocks: its singleton packing would add positive weight. Hence every strong-four and selected triangle block is homogeneous, and the quotient has no directed triangle. It is transitive. Conversely any ordinal join of the specified blocks has rank k and height 25·3^{k−2}. This proves the complete fifth-height equality classification.

## Exact replay and three-block interference spectrum

Independent reviewer passed the all-order theorem and separately replayed the 648, 2,232 and 72 charts, including the exact four-extra-cycle mask equality.

Let two fixed directed cyclic triples have one minority cross-arc (18 possible masks). For three fixed triples whose first and second pairs (0,1),(1,2) have this type and outer pair (0,2) is constant, the 648-chart spectrum is:

H : multiplicity
97 : 54
105 : 54
111 : 54
149 : 108
215 : 108
233 : 108
2691 : 54
2751 : 54
2963 : 54.

For the 36 H=23 founder masks, attaching a singleton nonuniformly (2,232 charts) has minimum Hamilton count 41. Adding another selected cyclic triple with opposite uniform contacts (72 charts) gives 237 and 2385, each with multiplicity 36.

The finite comparisons use named 3×3 contacts, not arbitrary unlabeled tournament samples. Standalone exact integer replay:

```js
function ham(A){let n=A.length,M=1<<n,P=new Int32Array(M*n);
 for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(P[s*n+i])for(let j=0;j<n;j++)
  if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=P[s*n+i];
 return P.slice((M-1)*n).reduce((a,b)=>a+b,0);}
function blank(n){let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let k=0;k+2<n;k+=3)for(let i=0;i<3;i++)A[k+i][k+(i+1)%3]=1;
 return A;}
function pair(A,u,v,m){let b=0;for(let i=u;i<u+3;i++)for(let j=v;j<v+3;j++){
 A[i][j]=m>>b++&1;A[j][i]=1-A[i][j];}}
function apex(A,x){let n=A.length;return [...A.map((row,i)=>[...row,1-(x>>i&1)]),[...Array.from({length:n},(_,i)=>x>>i&1),0]];}
let low=[],next=[];for(let m=0;m<512;m++){let A=blank(6);pair(A,0,3,m);
 let h=ham(A);if(h===17)low.push(m);if(h===23)next.push(m);}
let hist={};for(let a of low)for(let b of low)for(let c of [0,511]){
 let A=blank(9);pair(A,0,3,a);pair(A,3,6,b);pair(A,0,6,c);
 let h=ham(A);if(h<97)throw Error("two contacts");
 hist[h]=(hist[h]||0)+1;}
let minA=Infinity,minB=Infinity;
for(let m of next){let A=blank(6);pair(A,0,3,m);
 for(let x=1;x<63;x++)minA=Math.min(minA,ham(apex(A,x)));
 for(let x of [1,2]){let B=blank(9);pair(B,0,3,m);
  pair(B,0,6,(x&1)?511:0);pair(B,3,6,(x&2)?511:0);
  minB=Math.min(minB,ham(B));}}
if(low.length!==18||next.length!==36||minA!==41||minB!==237)throw Error("local bank");
```

## Historical arithmetic correction and connections

The source's general phase transition actually follows immediately from OCF: choose any k disjoint odd cycles and sum the weights of all their subpacks, exactly (1+2)^k. Equality means no further cycle exists; the structural equality class was proved in Transfer 1600. The source's enumeration for H=27 is not a complete list of formal nonnegative alpha solutions (e.g. it omits (1,6,0,0), which is arithmetic but not geometrically realizable). This matters: a scalar sum is not a certificate for a realizable coefficient tuple. The present argument accounts for literal named cycle extensions and their intersections.

The [archive's complementary triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) isolate each contact; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) suggest keeping connected interactions distinct from product terms; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) are precisely the distinction between disjoint exceptional pairs and the three-triple seam. The [peer's all-contact theta correction](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) distinguishes different branch endpoint types; here the same nominal extra-cycle budget gives different minimum Hamilton values depending on whether the pair contacts share a selected block.

Open: the sixth height, where several different within-block configurations can compete. No unconditional resolution of Chan–Pak or Collatz follows.
