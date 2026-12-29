# S427: odd-cycle conflict components and the complete all-order ten-cycle polynomial bank

Transfer of [archive S40](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473), which used the odd-cycle conflict graph to exclude H=21, with the mixed 8-cycle and 10-cycle cases still listed open. The actual H gaps were subsequently settled; this work reconstructs and extends the archived packing counts at the exact resource parameter, the number of directed odd cycles, rather than H or tournament order.

## 1. Conflict components are precisely the nontrivial SCCs

The graph on directed triangles, joined when they meet a vertex, has connected groups whose union is strongly connected: each triangle is strong and overlapping strong induced sets have strongly connected union. Every vertex on a directed cycle of any length is in a directed triangle (in a strong tournament this follows by the same mixed-vertex cycle-expansion idea, or directly: if no triangle through v then its out-neighbors all lose to its in-neighbors, so v cannot lie on a cycle). Alternatively, surround each triangle-overlap union by singleton vertices not in triangles. If an external vertex has mixed contacts to a strongly connected union, a directed path inside that union crosses from the external vertex's out-neighbor side to its in-neighbor side; one such arc creates a directed triangle crossing the union. Contradiction. Thus all external contacts are uniform to each union. Two strongly connected unions cannot have mixed directions across them: first each vertex of one sees the other uniformly; then a directed path within the former across the two contact types makes a crossing directed triangle. This also covers singleton unions. Quotient arcs are homogeneous, and no cyclic triple of unions can exist (it would make a crossing triangle). The quotient is transitive. Hence these unions and singleton spectators are exactly the SCCs.

Every odd directed cycle is confined to an SCC, and connects in the conflict graph to some triangle of that SCC, since each of its vertices is in a triangle there. Accordingly the full odd-cycle intersection graph O(T) has exactly one connected component for each nontrivial SCC. We do not need to guess the type of every individual odd cycle. If an overlap-connected bank of odd cycles spans q vertices, its union is strongly connected; it forces at least q-l+1 distinct l-cycles for every 3<=l<=q.

For the last bound: any strong tournament has an induced strongly connected (q-1)-set by the cycle expansion argument in [S426](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883). For every vertex v, it has an l-cycle THROUGH v (Moon's vertex pancyclicity, whose direct proof starts with a triangle through v and expands it, retaining v when replacing a cycle vertex with two outsiders). Induct on q, retaining q-1 subset and adding one l-cycle through the deleted vertex. Hence total odd cycles >= floor((q-1)^2/4). In particular c<=10 forces each nontrivial SCC to have order <=7, independent of the total number of spectators or SCCs.

## 2. Complete bank and the two missing cases

Let P_T(z)=sum a_j z^j count sets of pairwise disjoint directed odd cycles, a_1=c. For an SCC with c<=10, enumerate recursively from C3 as in S426, but prune by odd-cycle count, and enumerate literal directed cycles by fixing their smallest vertex at the start (no reversal quotient). Only 1136 extensions, 20 nontrivial strong isomorphism classes retained; eight sites have none. The packing polynomial multiplies in ordinal joins. The lists below are therefore complete at ALL orders, with arbitrary singleton padding, for c=0,...,10.

```json
[
  {
    "n": 3,
    "c": {
      "1,1": 1
    },
    "classes": 1
  },
  {
    "n": 4,
    "c": {
      "1,2": 1
    },
    "classes": 1
  },
  {
    "n": 5,
    "c": {
      "1,4": 2,
      "1,5": 1,
      "1,6": 1,
      "1,7": 2
    },
    "classes": 6
  },
  {
    "n": 6,
    "c": {
      "1,8": 1,
      "1,9,1": 2,
      "1,7": 2,
      "1,9": 2,
      "1,10,2": 1,
      "1,6,1": 1
    },
    "classes": 9
  },
  {
    "n": 7,
    "c": {
      "1,10,2": 2,
      "1,9,3": 1
    },
    "classes": 3
  },
  {
    "n": 8,
    "c": {},
    "classes": 0
  }
]
```

All-order possible second coefficients and number of distinct complete packing polynomials:
```json
[
  {
    "c": 0,
    "N": 1,
    "i2": [
      0
    ]
  },
  {
    "c": 1,
    "N": 1,
    "i2": [
      0
    ]
  },
  {
    "c": 2,
    "N": 2,
    "i2": [
      0,
      1
    ]
  },
  {
    "c": 3,
    "N": 2,
    "i2": [
      2,
      3
    ]
  },
  {
    "c": 4,
    "N": 4,
    "i2": [
      0,
      4,
      5,
      6
    ]
  },
  {
    "c": 5,
    "N": 5,
    "i2": [
      0,
      4,
      8,
      9,
      10
    ]
  },
  {
    "c": 6,
    "N": 9,
    "i2": [
      0,
      1,
      5,
      8,
      9,
      12,
      13,
      14,
      15
    ]
  },
  {
    "c": 7,
    "N": 11,
    "i2": [
      0,
      6,
      7,
      10,
      11,
      14,
      15,
      18,
      19,
      20,
      21
    ]
  },
  {
    "c": 8,
    "N": 17,
    "i2": [
      0,
      7,
      12,
      13,
      14,
      16,
      17,
      18,
      20,
      21,
      22,
      24,
      25,
      26,
      27,
      28
    ]
  },
  {
    "c": 9,
    "N": 23,
    "i2": [
      0,
      1,
      3,
      8,
      14,
      15,
      20,
      21,
      22,
      24,
      25,
      26,
      28,
      29,
      30,
      32,
      33,
      34,
      35,
      36
    ]
  },
  {
    "c": 10,
    "N": 33,
    "i2": [
      2,
      9,
      10,
      12,
      16,
      17,
      23,
      24,
      25,
      28,
      29,
      30,
      31,
      32,
      33,
      34,
      35,
      36,
      37,
      38,
      39,
      40,
      41,
      42,
      43,
      44,
      45
    ]
  }
]
```

In particular, the archived missing (8,1) and (10,0) cases are impossible: at c=8 no a_2=1, at c=10 no a_2=0. For a SINGLE strong SCC with c8 there is one iso class, polynomial 1+8z; at c10 there are three classes (one at n6 and two at n7), all polynomial 1+10z+2z^2. The old assertion about a_2=2 for all c10 boards needs the strong restriction: ordinal joins give many other second coefficients. There are exactly 33 complete packing polynomials at c10, produced by 424 ordered singleton-stripped cores. At c8 there are 17 polynomials, 107 such cores.

The odd-cycle formula H=P_T(2) now excludes H21: with H21 there cannot be three disjoint odd cycles, because their subpacks alone contribute 27. Thus c+2a_2=10. The complete bank excludes (0,5),(2,4),(4,3),(6,2),(8,1),(10,0). It also excludes H7 (c+2a_2=3, since a_3=0): c1,a2=1 impossible; c3,a2=0 absent. These are independent finite reductions for the already known gaps, not novel claims of their discovery. The exact polynomial bank contains more information than those gaps and reaches boards with H>99 (including 10 disjoint triangles), which the S426 height census does not cover.

## 3. Full ordered-core polynomial distribution
```json
[{"c":0,"N":1,"i2":[0],"p":[{"p":[1],"count":1}]},{"c":1,"N":1,"i2":[0],"p":[{"p":[1,1],"count":1}]},{"c":2,"N":2,"i2":[0,1],"p":[{"p":[1,2,1],"count":1},{"p":[1,2],"count":1}]},{"c":3,"N":2,"i2":[2,3],"p":[{"p":[1,3,3,1],"count":1},{"p":[1,3,2],"count":2}]},{"c":4,"N":4,"i2":[0,4,5,6],"p":[{"p":[1,4,6,4,1],"count":1},{"p":[1,4,5,2],"count":3},{"p":[1,4,4],"count":1},{"p":[1,4],"count":2}]},{"c":5,"N":5,"i2":[0,4,8,9,10],"p":[{"p":[1,5,10,10,5,1],"count":1},{"p":[1,5,9,7,2],"count":4},{"p":[1,5,8,4],"count":3},{"p":[1,5,4],"count":4},{"p":[1,5],"count":1}]},{"c":6,"N":9,"i2":[0,1,5,8,9,12,13,14,15],"p":[{"p":[1,6,15,20,15,6,1],"count":1},{"p":[1,6,14,16,9,2],"count":5},{"p":[1,6,13,12,4],"count":6},{"p":[1,6,9,4],"count":6},{"p":[1,6,5],"count":2},{"p":[1,6,12,8],"count":1},{"p":[1,6,8],"count":4},{"p":[1,6],"count":1},{"p":[1,6,1],"count":1}]},{"c":7,"N":11,"i2":[0,6,7,10,11,14,15,18,19,20,21],"p":[{"p":[1,7,21,35,35,21,7,1],"count":1},{"p":[1,7,20,30,25,11,2],"count":6},{"p":[1,7,19,25,16,4],"count":10},{"p":[1,7,15,13,4],"count":8},{"p":[1,7,11,5],"count":3},{"p":[1,7,18,20,8],"count":4},{"p":[1,7,14,8],"count":12},{"p":[1,7,6],"count":2},{"p":[1,7,7,1],"count":2},{"p":[1,7,10],"count":2},{"p":[1,7],"count":4}]},{"c":8,"N":17,"i2":[0,7,12,13,14,16,17,18,20,21,22,24,25,26,27,28],"p":[{"p":[1,8,28,56,70,56,28,8,1],"count":1},{"p":[1,8,27,50,55,36,13,2],"count":7},{"p":[1,8,26,44,41,20,4],"count":15},{"p":[1,8,22,28,17,4],"count":10},{"p":[1,8,18,16,5],"count":4},{"p":[1,8,25,38,28,8],"count":10},{"p":[1,8,21,22,8],"count":24},{"p":[1,8,13,6],"count":3},{"p":[1,8,14,8,1],"count":3},{"p":[1,8,17,10],"count":6},{"p":[1,8,7],"count":8},{"p":[1,8,24,32,16],"count":1},{"p":[1,8,20,16],"count":6},{"p":[1,8,12],"count":2},{"p":[1,8,13,2],"count":2},{"p":[1,8,16],"count":4},{"p":[1,8],"count":1}]},{"c":9,"N":23,"i2":[0,1,3,8,14,15,20,21,22,24,25,26,28,29,30,32,33,34,35,36],"p":[{"p":[1,9,36,84,126,126,84,36,9,1],"count":1},{"p":[1,9,35,77,105,91,49,15,2],"count":8},{"p":[1,9,34,70,85,61,24,4],"count":21},{"p":[1,9,30,50,45,21,4],"count":12},{"p":[1,9,26,34,21,5],"count":5},{"p":[1,9,33,63,66,36,8],"count":20},{"p":[1,9,29,43,30,8],"count":40},{"p":[1,9,21,19,6],"count":4},{"p":[1,9,22,22,9,1],"count":4},{"p":[1,9,25,27,10],"count":12},{"p":[1,9,15,7],"count":12},{"p":[1,9,32,56,48,16],"count":5},{"p":[1,9,28,36,16],"count":24},{"p":[1,9,20,12],"count":6},{"p":[1,9,21,15,2],"count":6},{"p":[1,9,24,16],"count":12},{"p":[1,9,8],"count":2},{"p":[1,9,24,20],"count":3},{"p":[1,9,14],"count":8},{"p":[1,9,20],"count":4},{"p":[1,9,1],"count":2},{"p":[1,9],"count":2},{"p":[1,9,3],"count":1}]},{"c":10,"N":33,"i2":[2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],"p":[{"p":[1,10,45,120,210,252,210,120,45,10,1],"count":1},{"p":[1,10,44,112,182,196,140,64,17,2],"count":9},{"p":[1,10,43,104,155,146,85,28,4],"count":28},{"p":[1,10,39,80,95,66,25,4],"count":14},{"p":[1,10,35,60,55,26,5],"count":6},{"p":[1,10,42,96,129,102,44,8],"count":35},{"p":[1,10,38,72,73,38,8],"count":60},{"p":[1,10,30,40,25,6],"count":5},{"p":[1,10,31,44,31,10,1],"count":5},{"p":[1,10,34,52,37,10],"count":20},{"p":[1,10,24,22,7],"count":16},{"p":[1,10,41,88,104,64,16],"count":15},{"p":[1,10,37,64,52,16],"count":60},{"p":[1,10,29,32,12],"count":12},{"p":[1,10,30,36,17,2],"count":12},{"p":[1,10,33,40,16],"count":24},{"p":[1,10,17,8],"count":3},{"p":[1,10,33,44,20],"count":12},{"p":[1,10,23,14],"count":24},{"p":[1,10,29,20],"count":12},{"p":[1,10,10,1],"count":4},{"p":[1,10,9],"count":4},{"p":[1,10,12,3],"count":2},{"p":[1,10,40,80,80,32],"count":1},{"p":[1,10,36,56,32],"count":8},{"p":[1,10,28,24],"count":3},{"p":[1,10,29,28,4],"count":3},{"p":[1,10,32,32],"count":12},{"p":[1,10,16],"count":2},{"p":[1,10,24],"count":4},{"p":[1,10,25,4],"count":4},{"p":[1,10,25],"count":1},{"p":[1,10,2],"count":3}]}]
```

## 4. Reproduction
Represent arcs by out-neighbor masks. Canonicalization sorts scores and minimizes the bitstring over each equal-score class permutation; enumerate children only of strong parents with c<=10, because odd cycle count is monotone under induced subgraph. The following actual traversal reconstructs the data.

```javascript
const cap=10;
function score(A){return A.map(x=>{let r=0;while(x){x&=x-1;r++}return r})}
function canon(A){let n=A.length,s=score(A),groups=[];for(let a of [...new Set(s)].sort((x,y)=>x-y))groups.push(s.map((x,i)=>x===a?i:-1).filter(i=>i>=0));let p=[],best=null;function go(g,remaining){if(g===groups.length){let b="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)b+=(A[p[i]]>>p[j])&1;if(best===null||b<best)best=b;return}if(!remaining.length){go(g+1,groups[g+1]??[]);return}for(let i=0;i<remaining.length;i++){p.push(remaining[i]);go(g,remaining.filter((_,j)=>i!==j));p.pop()}}go(0,groups[0]);return best}
function cycles(A){let n=A.length,L=[];function dfs(s,i,mask,len){if(len>=3&&len%2&&(A[i]>>s&1)){L.push(mask);if(L.length>cap)return}let bits=A[i]&~mask&~((1<<(s+1))-1)&((1<<n)-1);while(bits&&L.length<=cap){let b=bits&-bits;bits-=b;dfs(s,31-Math.clz32(b),mask|b,len+1)}}for(let s=0;s<n&&L.length<=cap;s++)dfs(s,s,1<<s,1);return L}
function extend(A,m){let n=A.length,B=A.slice();for(let i=0;i<n;i++)if(!(m>>i&1))B[i]|=1<<n;B.push(m);return B}
function pol(L){let p=Array(1+L.length).fill(0);function g(i,mask,k){if(i===L.length){p[k]++;return}g(i+1,mask,k);if(!(mask&L[i]))g(i+1,mask|L[i],k+1)}g(0,0,0);while(p.length>1&&!p.at(-1))p.pop();return p}
let maps=[{A:[2,4,1],L:[7]}], rows=[],tries=0, founders=[];
for(let n=3;n<=8;n++){if(n>3){let map=new Map();for(let {A} of maps)for(let m=1;m<(1<<(n-1))-1;m++){tries++;let B=extend(A,m),L=cycles(B);if(L.length<=cap){let k=canon(B);if(!map.has(k))map.set(k,{A:B,L})}}maps=[...map.values()]}let c={};for(let {A,L} of maps){let p=pol(L),key=p.join(",");c[key]=(c[key]??0)+1;founders.push({n,p,A})}rows.push({n,c,classes:maps.length})}
let psets=Array.from({length:11},()=>new Map());psets[0].set("1",{p:[1],count:1});
for(let k=1;k<=10;k++)for(let f of founders){let i=f.p[1];if(i>k)continue;for(let {p,count} of psets[k-i].values()){let q=Array(p.length+f.p.length-1).fill(0);for(let a=0;a<p.length;a++)for(let b=0;b<f.p.length;b++)q[a+b]+=p[a]*f.p[b];let key=q.join(",");let old=psets[k].get(key);if(old)old.count+=count;else psets[k].set(key,{p:q,count})}}
console.log({rows,tries,table:psets.map((map,c)=>({c,p:[...map.values()]}))});
```

## 5. Three archive lenses
- [Connected-overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) uses connected cycle overlaps, now identified physically with SCCs for the entire bank.
- [Cubic independence data](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) separates a scalar evaluated height from the polynomial.
- [Relative homological inclusion versus rank](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) emphasizes the distinction between vertex-overlap components here and the ARC-overlap relation used in [root H1](https://github.com/eliottcassidy2000/proven-conjectures/commit/73c5e3465f278a8da64ab9aadb9b7264a36ae306). Do not identify these two overlap graphs. The exact ten-cycle bank also complements the peer's [odd-ray port-height threshold](https://github.com/eliottcassidy2000/each-problem/commit/8c8bc31f258109859207c34899d48acd7c945a60), which charges large SCCs. No arbitrary Chan–Pak coverage is claimed.
