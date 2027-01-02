# Complete odd-cycle conflict graphs: eleven-site kernel and exact binary comb minimum

2027-01-02. Extends the [binary/ternary comb discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798895109015619?thread_ts=1798828932.833499&cid=C0CR5PHT4LR) and the [safe-clone formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798895297028769?thread_ts=1798828932.833499&cid=C0CR5PHT4LR). A complete conflict graph means that all pairs of distinct directed odd cycles intersect. Equivalently there are no two disjoint directed triangles: any directed cycle in a tournament contains a triangle. An apex here means a vertex in every directed triangle, equivalently a vertex whose removal makes the tournament transitive. We work on the unique nontrivial strong component; irrelevant transitive vertices can be discarded.

**Results.** The non-apex strong tournaments with complete conflict graph have exactly the following possible counts c of directed odd cycles:
```
c = 3*2^a, a>=1, or c = 9*2^a-2, a>=0.
```
This is an all-order, finite-template computer-assisted classification, not a scan of a finite order range. Only c=16 among these is a power of two. Consequently the exact minimum number of vertices of a tournament realizing conflict K_(2^a) is a+3 except a=4, where it is 6. The minimum site count for the full dyadic comb of length 2^h is (h+3)(h+2)/2 minus 1 if h>=5, and the uncorrected value otherwise. The quinary comb is realizable through depth 3 and impossible at every depth >=4 (K_125 is absent). The 9-ary comb is realizable through depth 2 and impossible at depth >=3 (K_81 is absent). These are complete-conflict results, NOT a theorem excluding Hamilton counts in arbitrary tournaments.

## 1. Fixed triangle and a two-vertex inversion cover

Fix a directed triangle A. The remaining tournament is transitive, with ordered vertices x_1,...,x_m. For a in A, put E_a={{i,j}: i<j, a->x_i, x_j->a}. These are bipartite Ferrers inversion graphs. Two edges from DIFFERENT E_a must intersect, or their corresponding triangles would be disjoint.

If some E_a contains a matching of size 3, neither a triangle using another single mark nor one using both other marks and an outside vertex can meet all three triangles through a. Since every triangle meets A, every triangle would contain a: an apex. Hence for a non-apex tournament, every E_a has matching number at most 2.

The UNION of these three inversion graphs has a vertex cover of size <=2:
- If just one is active, use Konig's bipartite matching/cover theorem.
- If any nonempty E_a has matching number 1, take any edge of it. It intersects all its own edges and all edges of the other rows.
- Otherwise at least two rows have matching number 2. Take two disjoint edges of the first row with endpoint set D of size four. All edges of the other rows join the two pairs within D. A matching of size 2 in the second row therefore has the very same endpoint set, so all first-row edges also lie in D. The union is not K4. Indeed, for i<j<k<l in D, if ij and kl occur, disjointness forces them to be in the same row (and no other row can contain either). In that row the bits are 1,0,1,0: il occurs, but jk does not. If jk occurred in any row, disjointness with il would force that same row, contradiction. A noncomplete four-vertex graph has a two-vertex cover.

Remove these at most two marked exceptions from the line of outside vertices. Each of the three mark-orientation bits is now monotone 0...01...1; there are at most four constant-type runs. Reinserting two exceptions splits at most two runs and adds at most two singleton runs. Thus the original line has at most eight maximal constant-type runs. Each run is a genuine transitive module (all three mark contacts identical, and every outside vertex lies before or after it). Compressing yields a strong quotient of at most 11 vertices: the three triangle marks and <=8 ordered run labels. This is the bounded kernel, independent of the number of cycles or original order.

## 2. Exact inflation polynomial

For any founder with the marked triangle and ordered outside word, inflate only outside run labels, to transitive fibers of sizes t_i>=1; the marked triangle remains singleton. The condition for a complete conflict graph is that every pair of founder triangles, allowing the same triangle twice, has a shared singleton. Necessity and sufficiency follow by lifting triangles pointwise. No physical directed cycle can visit a module in two separate runs: cut it at the first vertices of two runs of that module. The two incoming arcs come from outside and can be redirected to the other chosen vertex by uniform cross-orientation, giving two vertex-disjoint directed cycles. Each contains a triangle, contradiction.

Thus every physical cycle has a unique directed simple cycle of quotient labels and a nonempty subset of each used transitive module. The odd count is
```
2c = sum_(directed simple quotient cycles C) [prod_(i in C)(2^t_i-1) - (-1)^|C|].
```
This includes even quotient cycles, which may lift to odd physical cycles. The non-apex condition is precisely that no singleton occurs in ALL founder triangles: a common inflated label is not a common actual vertex.

## 3. Exhaustive symbolic certificate (all sizes)

Enumerate compressed outside words of length 0..8 over the eight three-bit types; consecutive types differ. Prune any prefix with disjoint triangles (hereditary). For strong prefixes enumerate every inflated subset S, applying the shared-singleton criterion including identical triangles, and the no-common-singleton condition. Expand the preceding formula symbolically in variables y_i=2^t_i for i in S and t_i=1 otherwise. No upper bound on t_i is used.

Exactly 13,813 prefixes visited, 2,747 pass the disjoint-triangle filter, 917 strong, 73 with an eligible no-apex inflation subset, 273 eligible subset patterns, at most three inflated labels in those patterns. Up to variable relabeling the coefficient arrays of 2c (ordered by binary monomial mask) are precisely
```
[68],[-4,36],[-4,0,0,18],
[48],[0,24],[0,0,0,12],[0,0,0,0,0,0,0,6],
[12],[0,6],[24],[0,12],[0,0,0,6],
[32],[-4,18],[14],[-4,9].
```
Here each variable is a power of two >=4. These give only the two claimed families. All values in the first occur: marked triangle 0->1->2->0, two ordered outside types [1,4] (bit j=1 means j->outside), inflate outside label 3 to t>=1; direct cycle formula is 2c=6*2^t. The second is realized by cyclic composition C3[T_(a+1),C3,T_1], where T_s is transitive, by the peer's direct count 9*2^a-2. Its cycles either are the internal C3 or go through the singleton and some directed path on each shore; all external cycles intersect each other and the internal triangle, with no common vertex.

A separate subset-DP implementation counted cycles by support instead of enumerating paths and tested the finite values <=125 with sum(t_i-1)<=7. This budget is exact: a strong quotient has a spanning directed cycle (Camion), whose lift alone gives 2c>=2^sum(t_i-1)-1. The 2,733 checked size assignments give the no-apex values 6,7,12,16,24,34,48,70,96. (For larger c use symbolic classification, not that numerical bound.)

## 4. Minimum binary cost; quinary break

In an apex tournament on n vertices, every odd cycle visits the apex and an even nonempty subset of its transitive remainder. At most one directed cycle is possible for each subset. Thus c<=2^(n-2)-1, and c=2^a needs n>=a+3. This is attained by reversing the endpoint arc of the transitive (a+3)-tournament. From the no-apex classification, the only additional possibility is c=16 (a=4); the cyclic composition with a=1 has six vertices. No order <=5 realizes 16: the triangle-marked census through five vertices counts at most 7 directed odd cycles on a strong complete-conflict board. (The order-five anchored census has 49 strong boards, counts 4,5,6,7.) Therefore the minimum for every single binary clique follows.

The nontrivial SCCs are exactly the connected components of the full odd-cycle conflict graph. To see this, take connected unions of triangles sharing vertices: each union is strong. Any outside vertex must be oriented uniformly toward each triangle or it makes a crossing triangle, and hence uniformly toward their connected union. The resulting quotient (including singleton vertices) is triangle-free and transitive. Every longer directed cycle lies in one such SCC and contains a triangle, so attaches to the same conflict component. Consequently site minima add across components, via ordinal sums, giving the exact binary comb formula.

For the apex case, encode the transitive remainder as a word w of length m=n-1 with 0 for apex->site and 1 for site->apex; strong implies first 0 and last 1. Each pair i<j with w_i=0,w_j=1 contributes 1 if adjacent and 2^(j-i-2) otherwise, because the inner subset must have even cardinality. In particular c>=2^(m-3) for m>=3. The 255 binary words starting 0 and ending 1 of length 2..9 exhaust c<=125, and none yields 3,10,27,81,125. Neither non-apex family supplies these values. The words 0011 and 000111 realize K5 and K25, so the quinary depth-three comb is attained by joining the appropriate cliques, but every depth-four or deeper includes K125. K9 is attained by word 00101; the 9-ary depth three includes forbidden K81. No absence of a clique is being promoted into a general absence of Hamilton counts.

## Replay (exact symbolic integer computation)

```js
let P=new Map(),stat={visits:0,eligible:0,patterns:0};
function board(w){
 let n=w.length+3,all=(1<<n)-1,out=[2,4,1,...w.map((x,i)=>all&~((1<<(i+4))-1))];
 for(let i=0;i<w.length;i++)for(let j=0;j<3;j++)
  if(w[i]>>j&1)out[j]|=1<<(i+3);else out[i+3]|=1<<j;
 return out;
}
function triangles(out){
 let n=out.length,ts=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let ab=out[a]>>b&1,bc=out[b]>>c&1,ac=out[a]>>c&1;
  if(ab===bc&&ab!==ac){let t=(1<<a)|(1<<b)|(1<<c);
   for(let s of ts)if(!(s&t))return null;ts.push(t)}
 }return ts;
}
function strong(out){
 let n=out.length,all=(1<<n)-1,s=1;
 for(let old=0;s!==old;){old=s;for(let i=0;i<n;i++)if(s>>i&1)s|=out[i]}
 if(s!==all)return false;s=1;
 for(let old=0;s!==old;){old=s;for(let i=0;i<n;i++)if(out[i]&s)s|=1<<i}
 return s===all;
}
function cyc(out){
 let n=out.length,all=(1<<n)-1,bank=[];
 function walk(r,last,rem,S,l){
  if(l>=3&&(out[last]>>r&1))bank.push([S,l%2?1:-1]);
  let x=rem&out[last];while(x){let z=x&-x;x^=z;walk(r,31-Math.clz32(z),rem^z,S|z,l+1)}
 }
 for(let r=0;r<n-2;r++)walk(r,r,all&~((1<<(r+1))-1),1<<r,1);return bank;
}
function canon(idxs,cycles){
 let m=idxs.length,best=null;
 function perm(p,rest){
  if(!rest.length){
   let coef=Array(1<<m).fill(0);
   for(let [S,sgn] of cycles){
    let b=0;for(let j=0;j<m;j++)if(S>>p[j]&1)b|=1<<j;coef[0]+=sgn;
    for(let t=b;;t=(t-1)&b){let z=t^b,c=0;while(z){z&=z-1;c++}
     coef[t]+=c%2?-1:1;if(!t)break}
   }
   let k=coef.join(",");if(best===null||k<best)best=k;return;
  }
  for(let i=0;i<rest.length;i++)perm([...p,rest[i]],rest.filter((_,j)=>i!==j));
 }perm([],idxs);return best;
}
function rec(w){
 stat.visits++;let out=board(w),n=out.length,all=(1<<n)-1,ts=triangles(out);if(!ts)return;
 let common=ts.reduce((a,b)=>a&b,all);
 if(!(common&7)&&strong(out)){
  let sets=[];
  for(let f=0;f<(1<<w.length);f++){let mask=f<<3;
   if((mask&common)!==common||ts.some(a=>ts.some(b=>!(a&b&~mask))))continue;sets.push(mask)}
  if(sets.length){stat.eligible++;let cy=cyc(out);
   for(let x of sets){let ids=[];for(let i=3;i<n;i++)if(x>>i&1)ids.push(i);
    let k=canon(ids,cy);stat.patterns++;P.set(k,P.get(k)??{w:[...w],ids})}
  }
 }
 if(w.length<8)for(let a=0;a<8;a++)if(a!==w.at(-1))rec([...w,a]);
}
rec([]);console.log(stat,[...P]);
```

Three archive lenses: [interleaved staircase](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd) makes a binary mark distinct from a physical edge; [simplex–cuboid](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5) separates triangular site cost from crossing cardinality; [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) retains actual complementary support. These are provenance and reusable mechanisms, not assumed statements of this theorem.
