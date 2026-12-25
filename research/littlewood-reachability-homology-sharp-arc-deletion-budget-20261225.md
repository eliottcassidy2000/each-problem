# Reachability homology deletion budget and directed Tutte / Hamilton readout audit

Pass 502/5413, pinned index 238. Source [Kind-Pasteur March 14 S70, investigations INV-144–147](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e). We follow the actual Awan–Bernardi and Hepworth–Roff papers rather than assuming that similarly named deletion/contraction operations categorify Hamilton counts.

## 1. Exact all-order reachability deletion theorem

[Hepworth–Roff, *The reachability homology of a directed graph*, arXiv:2312.01378, §2–3](https://arxiv.org/html/2312.01378v3) constructs reachability homology using the preorder defined by directed reachability. Quotient each strongly connected component (SCC) to one point: this gives an equivalent category whose nerve is the ordinary order complex of the SCC poset. Thus they have the same homology.

For an intact nonempty tournament, all SCCs are totally ordered. In particular reachability homology is wholly trivial in reduced degrees, even if ordinary path homology is nontrivial. This immediately limits the proposed invariant as a tournament discriminator. After deleting arcs, however, there is an exact nontriviality budget.

**Theorem.** Among all n-vertex tournaments, the minimum number of arcs to delete to make reduced reachability homology in degree d≥0 nonzero is

```
n−d−1,    provided n≥2d+2.
```

For n<2d+2 it is impossible. The lower bound holds over every field and over Z; the sharp examples have an integral sphere class. Moreover, at equality the deleted graph is an ordinal sum of d+1 blocks, each block the disjoint union of one isolated vertex and a nonempty intact tournament, with no other deletions. All cross-block arcs were present and stay forward; the deleted edges in each block are exactly all contacts to its isolated vertex. In particular at the first order n=2d+2 every block consists of two isolated vertices and the **original** tournament is transitive.

**Proof.** After deletion take the SCC quotient poset P with q nodes of weights a_i≥1 summing to n. Its order complex is the independence complex I(G) of the incomparability graph G. A comparable-to-all node is a cone point, so if reduced homology is nonzero every vertex of G has degree≥1. Write e for the edge count. Every incomparable SCC pair required deleting every original arc between the two classes; hence the number r of removed arcs satisfies
```
r ≥ Σ_{ij∈E(G)} a_i a_j
  = e + Σ_i deg(i)(a_i−1) + Σ_{ij∈E(G)}(a_i−1)(a_j−1)
  ≥ e+n−q.
```

By [Björner–Tancer combinatorial Alexander duality](https://arxiv.org/abs/0710.1172), the nonzero degree-d reduced homology of I(G) corresponds to nonzero reduced cohomology in dimension q−d−3 of its Alexander dual. The dual is the union of simplices complementary to the e named edges of G. Their nonempty intersections are simplices, so this union has the homotopy type of the nerve on at most e nodes. Its reduced cohomology vanishes in degree ≥e−1 (either it is the full simplex or has dimension ≤e−2). The degenerate single-edge case q=2 has the empty-face complex and the same degree −1 bound. Thus e≥q−d−1, giving r≥n−d−1.

For completeness, a flag complex with nonzero reduced H_d has at least 2d+2 vertices. Take a smallest induced subcomplex carrying such a class; the deletion of any vertex has zero H_d; the Mayer–Vietoris sequence of its star and deletion forces nonzero reduced H_(d−1) of the link. Induct from disconnectedness at d=0. The link contains at least 2d vertices, and there is at least one nonneighbor, or the star is a cone. Add the removed vertex and that nonneighbor. This proves q≥2d+2 and thus n≥2d+2.

**Equality classification.** If r=n−d−1, both inequalities are equalities, hence e=q−d−1, all enlarged SCC nodes have incomparability degree one, no edge joins two enlarged SCCs, and there are no deletions except the incomparable cross-SCC contacts. Nonzero top cohomology in degree e−2 of the nerve on its e edge-nodes forces the boundary of the full (e−1)-simplex: every codimension-one face must be present. In fact if one facet is missing, every present facet shares a ridge with that missing facet; that ridge's coboundary is exactly the present facet cochain with unit sign, so top cohomology vanishes even integrally. This also holds for e=1 with the empty-face complex. Therefore every edge of G has a private endpoint, one covered by no other edge (all edges together cover all vertices; omitting any edge leaves some vertex uncovered). Equivalently every edge has a degree-one endpoint. Since G has no isolates, it is a disjoint union of stars. Its number of star components is q−e=d+1.

In a poset, incomparability components are totally ordered relative to each other. Indeed a vertex outside a component must compare in the same direction with both ends of any incomparability edge, or transitivity would compare the ends; propagation along a connected component gives uniform direction. Applying the same to the other component shows a total order on components. Within each star the leaves form a chain, while the center is incomparable with that chain. If a star has two or more leaves its center must be singleton by the weight equality; if it has just one leaf, at least one endpoint is singleton and can be named center. Leaf SCCs may have any realizable size and contain intact tournament arcs. Thus precisely the classified blocks occur, all cross-block contacts intact and forward.

Conversely for any n≥2d+2 choose d+1 blocks of size ≥2 summing to n, concatenate ordinally, and in each isolate one named vertex by deleting all its contacts within the block. Its reachability space consists of two contractible components (the singleton and remaining tournament). Order-complex join over blocks is homotopy equivalent to a join of d+1 copies of S^0, hence S^d. Total cost Σ(block size−1)=n−d−1. This constructs and classifies the sharp equality without assuming connectivity of the original tournament.

## 2. Why the naive path-homology skein sequence cannot work

[Sazdanović–Yip](https://arxiv.org/abs/1506.03133) categorify a chromatic symmetric function via graded symmetric-group modules and a specific long exact sequence; this does not assert a GLMY deletion-contraction sequence for Hamilton paths. A directed triangle is a direct obstruction to the latter in ordinary regular GLMY path homology. Its degree-1 class is Z: three directed edges form a cycle and every allowed two-step path has a different forbidden face, so Omega_2=0. Remove one arc: a directed two-edge path remains, reduced homology zero (a tree with no positive path cycles). Contract one arc in the ordinary graph-theoretic sense (identify endpoints, discard resulting loop): the two remaining directed edges form a two-vertex bidirected edge. It contracts by graph homotopy, and in degree one the regular allowed 2-path u,v,u has boundary uv+vu, killing its cycle. Reduced homology vanishes. Consequently no deletion–contraction long exact sequence with these ordinary complexes as the two ends can recover the triangle's nonzero H_1, regardless of ordinary degree shifts. A *different* contraction with separated incoming/outgoing ports, or a different complex, would be needed. This is not an obstruction to categorification in general.

[Asao's magnitude-path spectral sequence](https://arxiv.org/abs/2201.08047) and the [reachability target of Hepworth–Roff](https://arxiv.org/abs/2312.01378) make the distinction precise: the diagonal of Asao's second page reads reduced path homology, while the final target in intact tournaments is contractible. Hence vanishing of the target cannot be substituted for path homology or for the intermediate cancellation ledger.

## 3. B-polynomial readout controls

[Awan–Bernardi, *Tutte polynomials for directed graphs*, Theorem 3.1 and Proposition 3.2](https://arxiv.org/html/1610.01839) define B_T(q,y,z) by counting all ordered colorings with weights for arcs across unequal color classes. Precisely, its coefficient in the binomial q basis at color count k counts ordered partitions into k nonempty color classes. At k=n this is the permutation inversion enumerator on **all pairs**, not the Hamilton path forward polynomial (adjacencies alone). At q=2, B on a tournament depends only on the score multiset: for chosen first color class U, the first-to-second arc count equals Σ_{v∈U}outdegree(v)−binom(|U|,2), with other cross arcs determined by |U|(n−|U|). Summation over all U then depends only on the multiset. Consequently this two-color specialization cannot recover H. Exact examples are the order-five pair [14,12,24,16,3] and [22,12,24,17,2], H=11 and 13.

An exact ordered-partition census through order seven finds equal-full-B classes only with equal H up to that order, not proving all-order recovery. The highest binomial coefficient in q already fails to recover H at n=6: [14,12,56,48,35,3] and [14,44,24,48,35,5] have identical all-pair inversion enumerator (top coefficient) but H=45 and 43. These are a separate obstruction to the most obvious specialization. Exact group counts and representative witnesses:
```json
[
 {
  "n": 2,
  "classes": 1,
  "full": 1,
  "top": 1,
  "tw": 1,
  "coll": [],
  "tc": [],
  "twc": []
 },
 {
  "n": 3,
  "classes": 2,
  "full": 2,
  "top": 2,
  "tw": 2,
  "coll": [],
  "tc": [],
  "twc": []
 },
 {
  "n": 4,
  "classes": 4,
  "full": 3,
  "top": 3,
  "tw": 3,
  "coll": [],
  "tc": [],
  "twc": []
 },
 {
  "n": 5,
  "classes": 12,
  "full": 10,
  "top": 9,
  "tw": 7,
  "coll": [],
  "tc": [],
  "twc": [
   {
    "old": {
     "A": [
      14,
      12,
      24,
      16,
      3
     ],
     "h": 11
    },
    "obj": {
     "A": [
      22,
      12,
      24,
      17,
      2
     ],
     "h": 13
    }
   },
   {
    "old": {
     "A": [
      14,
      12,
      24,
      16,
      3
     ],
     "h": 11
    },
    "obj": {
     "A": [
      22,
      12,
      24,
      1,
      10
     ],
     "h": 15
    }
   }
  ]
 },
 {
  "n": 6,
  "classes": 56,
  "full": 34,
  "top": 31,
  "tw": 14,
  "coll": [],
  "tc": [
   {
    "old": {
     "A": [
      14,
      12,
      56,
      48,
      35,
      3
     ],
     "h": 45
    },
    "obj": {
     "A": [
      14,
      44,
      24,
      48,
      35,
      5
     ],
     "h": 43
    }
   },
   {
    "old": {
     "A": [
      14,
      12,
      56,
      48,
      35,
      3
     ],
     "h": 45
    },
    "obj": {
     "A": [
      14,
      44,
      24,
      48,
      3,
      21
     ],
     "h": 43
    }
   }
  ],
  "twc": [
   {
    "old": {
     "A": [
      30,
      60,
      56,
      48,
      32,
      1
     ],
     "h": 17
    },
    "obj": {
     "A": [
      30,
      60,
      56,
      16,
      32,
      9
     ],
     "h": 15
    }
   },
   {
    "old": {
     "A": [
      30,
      60,
      56,
      48,
      32,
      1
     ],
     "h": 17
    },
    "obj": {
     "A": [
      30,
      60,
      24,
      16,
      32,
      13
     ],
     "h": 15
    }
   }
  ]
 },
 {
  "n": 7,
  "classes": 456,
  "full": 271,
  "top": 234,
  "tw": 37,
  "coll": [],
  "tc": [
   {
    "old": {
     "A": [
      30,
      28,
      120,
      112,
      96,
      67,
      3
     ],
     "h": 137
    },
    "obj": {
     "A": [
      30,
      28,
      56,
      112,
      96,
      3,
      39
     ],
     "h": 145
    }
   },
   {
    "old": {
     "A": [
      30,
      28,
      120,
      112,
      32,
      67,
      19
     ],
     "h": 109
    },
    "obj": {
     "A": [
      30,
      60,
      88,
      112,
      32,
      69,
      19
     ],
     "h": 105
    }
   }
  ],
  "twc": [
   {
    "old": {
     "A": [
      62,
      60,
      120,
      112,
      96,
      64,
      3
     ],
     "h": 47
    },
    "obj": {
     "A": [
      62,
      60,
      120,
      48,
      96,
      64,
      11
     ],
     "h": 45
    }
   },
   {
    "old": {
     "A": [
      62,
      124,
      56,
      112,
      96,
      64,
      5
     ],
     "h": 39
    },
    "obj": {
     "A": [
      62,
      124,
      56,
      48,
      96,
      64,
      13
     ],
     "h": 37
    }
   }
  ]
 }
]
```
The full three-variable specialization question is not settled by these partial projections.

## 4. Exact finite verification

All 59,809 oriented graphs (including absence of edges) at orders 1–5 are enumerated directly rather than sampled. For each, compute reflexive transitive closure, SCC quotient, clique-complex boundary ranks over F2, and verify the deletion inequality and equality characterization. The global proof supplies the integral result:
```json
{
 "stats": [
  {
   "n": 1,
   "all": 1,
   "min": {},
   "equal": {},
   "nonzero": 0
  },
  {
   "n": 2,
   "all": 3,
   "min": {
    "0": 1
   },
   "equal": {
    "0": 1
   },
   "nonzero": 1
  },
  {
   "n": 3,
   "all": 27,
   "min": {
    "0": 2
   },
   "equal": {
    "0": 6
   },
   "nonzero": 7
  },
  {
   "n": 4,
   "all": 729,
   "min": {
    "0": 3,
    "1": 2
   },
   "equal": {
    "0": 32,
    "1": 6
   },
   "nonzero": 111
  },
  {
   "n": 5,
   "all": 59049,
   "min": {
    "0": 4,
    "1": 3
   },
   "equal": {
    "0": 320,
    "1": 120
   },
   "nonzero": 4691
  }
 ],
 "checks": 59809
}
```
```js

function pc(x){let k=0;for(;x;x&=x-1)k++;return k}
function idx(x){return 31-Math.clz32(x)}
function inspect(A){let n=A.length,r=A.map((x,i)=>x|(1<<i));for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(r[i]>>k&1)r[i]|=r[k];
let reps=[],w=[],used=0;for(let i=0;i<n;i++)if(!(used>>i&1)){let comp=0;for(let j=0;j<n;j++)if((r[i]>>j&1)&&(r[j]>>i&1))comp|=1<<j;used|=comp;reps.push(i);w.push(pc(comp))}let q=reps.length,I=Array(q).fill(0),h=Array(q+1).fill(0),F=Array.from({length:q+1},()=>[]);F[0]=[0];let e=0,weight=0;for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)if(!(r[reps[i]]>>reps[j]&1)&&!(r[reps[j]]>>reps[i]&1)){I[i]|=1<<j;I[j]|=1<<i;e++;weight+=w[i]*w[j]}
for(let m=1;m<1<<q;m++){let ok=true;for(let i=0;i<q;i++)if((m>>i&1)&&(I[i]&m)){ok=false;break}if(ok)F[pc(m)].push(m)}
function rank(k){let piv=new Map,base=new Map(F[k-1].map((f,i)=>[f,i]));for(let f of F[k]){let v=0n;for(let b=f;b;b&=b-1)v^=1n<<BigInt(base.get(f^(b&-b)));while(v){let a=v.toString(2).length-1;if(piv.has(a))v^=piv.get(a);else{piv.set(a,v);break}}}return piv.size}
let prev=0;for(let k=1;k<=q;k++){let a=rank(k),b=k<q?rank(k+1):0;h[k-1]=F[k].length-a-b}return {q,w,I,e,weight,h}}
let stats=[],checks=0;for(let n=1;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let min={},equal={},nonzero=0;for(let z=0;z<3**E.length;z++){let A=Array(n).fill(0),a=z,del=0;for(let [i,j] of E){let d=a%3;a=Math.floor(a/3);if(d===0)del++;else if(d===1)A[i]|=1<<j;else A[j]|=1<<i}let {q,w,I,e,weight,h}=inspect(A);checks++;for(let d=0;d<h.length;d++)if(h[d]!==0){nonzero++;min[d]=Math.min(min[d]??Infinity,del);if(n<2*d+2||del<n-d-1)throw Error([n,A,d,del]);if(del===n-d-1){equal[d]=(equal[d]??0)+1;let ok=true,num=0;for(let i=0;i<q;i++){if(!I[i])ok=false;if(w[i]>1&&pc(I[i])!==1)ok=false;for(let j=i+1;j<q;j++)if(I[i]>>j&1){if(pc(I[i])>1&&pc(I[j])>1)ok=false;if(w[i]>1&&w[j]>1)ok=false}}if(!ok||weight!==del||q-e!==d+1)throw Error([n,A,d,del,q,w,I,e,weight])}}}stats.push({n,all:3**E.length,min,equal,nonzero})}console.log(JSON.stringify({stats,checks}));
```

Ordered-partition replay (all classes through seven):
```js

function pc(x){let k=0;for(;x;x&=x-1)k++;return k}function idx(b){return 31-Math.clz32(b)}
function bp(A){let n=A.length,N=1<<n,E=n*(n-1)/2,K=(E+1)*(E+1),a=new Int32Array((n+1)*K),C=[];for(let m=0;m<N;m++){let d=new Int32Array(n);for(let i=0;i<n;i++)d[i]=pc(A[i]&m);C.push(d)}function go(m,k,y,z){if(!m){a[k*K+y*(E+1)+z]++;return}for(let S=m;S;S=(S-1)&m){let r=m^S,v=0;for(let s=S;s;s&=s-1)v+=C[r][idx(s&-s)];go(r,k+1,y+v,z+pc(S)*pc(r)-v)}}go(N-1,0,0,0);return a}
function sig(a){let s=[];for(let i=0;i<a.length;i++)if(a[i])s.push(i+":"+a[i]);return s.join(",")}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let q=A[i]&~m;q;q&=q-1){let b=q&-q;d[(m|b)*n+idx(b)]+=d[m*n+i]}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}

let rep=[[0]],out=[];for(let n=2;n<=7;n++){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()];let full=new Map,top=new Map,tw=new Map,collision=[],tc=[],twc=[];let E=n*(n-1)/2,K=(E+1)**2;for(let A of rep){let a=bp(A),h=H(A),s=sig(a),t=sig(a.slice(n*K)),b=sig(a.slice(2*K,3*K)),obj={A,h};for(let [g,x,c] of [[full,s,collision],[top,t,tc],[tw,b,twc]]){let old=g.get(x);if(old&&old.h!==h)c.push({old,obj});else if(!old)g.set(x,obj)}}out.push({n,classes:rep.length,full:full.size,top:top.size,tw:tw.size,coll:collision.slice(0,2),tc:tc.slice(0,2),twc:twc.slice(0,2)})}console.log(JSON.stringify(out));
```

## 5. Cross-theme archive pointers

[Path deletion kernel](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) is a different homology and cannot be inferred from the SCC quotient. [Tournaments and even graphs](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) keeps actual cut marks; [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) emphasizes a named complement. The peer's [strong path H3 deletion example](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) retains an integral class under every one-site deletion, whereas reachability homology of its full board is zero. Both the degree and the deletion operation must be stated before comparing them. A possible next question is the minimum arc budget to create torsion, beyond the equality sphere family.
