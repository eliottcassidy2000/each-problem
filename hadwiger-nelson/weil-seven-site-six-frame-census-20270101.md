# Seven-site one-erasure optimum: full bank census by founder orbits

A complement to the six-chart bowtie results and conditioning proof [here](https://github.com/eliottcassidy2000/each-problem/commit/7623783b8cc84d72b92aa0a9fe3a5d0c4e633c15). Algebraic row rank only, no physical trace realization.

Theorem (exact enumeration): the number of unordered, labelled-vertex six-board banks of regular order-seven tournaments surviving any one board deletion at every root, modulo independent reversal of boards, is **1,311,240**. Without reversal quotient it is 83,919,360. Counts of banks containing a fixed founder from each of the three converse-isomorphism classes are 6517,5757,5712, with respective orbit sizes 360,840,120.

Why the finite search is exact. At a root orient each local row to make the selected reference-site sign negative; the remaining five entries have two negatives, encoding an edge of K5. The sign vector is obtained from the signless incidence vector by the invertible map J/2-2I. A bank of six that survives every single deletion cannot have repeated local split (otherwise remove a different row and at most four distinct rows remain). Thus the auxiliary graph is simple, has six edges and five vertices. Its signless incidence spans after every deletion iff it remains connected and nonbipartite after every deletion: null vectors in each connected bipartite component alternate signs; an odd cycle eliminates that component's null vector. To survive all removals requires minimum degree >=2 and no bridges; the only degree patterns are (4,2,2,2,2) and (3,3,2,2,2). The first forces two triangles sharing the degree-four vertex. The second is a theta (suppress degree-two vertices, use absence of bridges); if nonbipartite then its two odd cycles share one arm, whose deletion makes it bipartite. Therefore precisely the 15 labelled bowties are legal at each root. This verifies the search's local downset, including why filtering by that downset does not miss other optima.

The three representatives (decimal lexicographic i<j bit says i→j) are 1038791,780743,715591. Use the representative whose highest bit is zero for each converse class. Enumerating every mask in [0,2^20) yields 1320 regular boards. Applying all 5040 relabelings to each founder and folding by converse gives disjoint orbits of size 360,840,120 covering the full set. For each founder, count all five-element subsets of other classes, enforcing at each root that chosen local splits are distinct and extend to at least one of the 15 bowties. The following is equivalent replay code (the actual run pruned branches with too few candidates).

```js
const E=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)E.push([i,j]);
const B=[];
for(let m=0;m<2**20;m++){
 let d=Array(7).fill(0),o=Array(7).fill(0);
 E.forEach(([i,j],k)=>{let [x,y]=m>>k&1?[i,j]:[j,i];d[x]++;o[x]|=1<<y});
 if(d.every(x=>x===3))B.push({m,s:o.map((x,i)=>Math.min(x,127^(1<<i)^x))});
}
const labels=Array.from({length:7},(_,i)=>[...new Set(B.map(b=>b.s[i]))].sort((a,b)=>a-b));
for(let b of B)b.c=b.s.map((x,i)=>labels[i].indexOf(x));
const A=[];
for(let i=0;i<7;i++){
 let [r,...v]=[0,1,2,3,4,5,6].filter(j=>i!==j),a=[];
 for(let c=0;c<5;c++){
  let z=[0,1,2,3,4].filter(j=>j!==c);
  for(let t=1;t<4;t++){
   let p=[[z[0],z[t]],z.filter((_,j)=>j!==0&&j!==t),...z.map(j=>[c,j])];
   let mask=0;for(let [x,y] of p){let s=(1<<r)|(1<<v[x])|(1<<v[y]);mask|=1<<labels[i].indexOf(Math.min(s,127^(1<<i)^s))}
   a.push(mask);
  }
 }
 A.push(a);
}
const ok=A.map(a=>Array.from({length:1024},(_,m)=>a.some(x=>(x&m)===m)));
function count(r){
 let i=B.findIndex(b=>b.m===r),result=0;
 function rec(depth,m,C){
  if(depth===6){result++;return}
  for(let t=0;t<=C.length-(6-depth);t++){
   let j=C[t],p=m.map((v,h)=>v|(1<<B[j].c[h]));
   let D=C.slice(t+1).filter(k=>B[k].c.every((c,h)=>!(p[h]&(1<<c))&&ok[h][p[h]|(1<<c)]));
   if(D.length>=5-depth)rec(depth+1,p,D);
  }
 }
 let p=B[i].c.map(c=>1<<c);
 rec(1,p,B.map((_,j)=>j).filter(j=>j!==i&&B[j].c.every((c,h)=>!(p[h]&(1<<c))&&ok[h][p[h]|(1<<c)])));
 return result;
}
console.log([1038791,780743,715591].map(count));
```

Observed counts 6517,5757,5712. Nonzero counts at all founders confirm the existing feasibility certificates. Sum of founder incidences = 360*6517+840*5757+120*5712 = 7,867,440. Dividing by six since each bank contains exactly six founders gives 1,311,240. Each chart has two independent choices of global converse, so multiply by 64 to recover 83,919,360 distinct sets of six oriented regular tournaments on the named seven sites.

This is a full labelled incidence census, not enumeration up to simultaneous S7 relabeling. It identifies the precise difference between a single feasible founder and its number of extensions. In particular the orbit size alone does not predict extension counts. A natural next step is incidence census of the global matching systems and their multiplicity distributions, especially the F2^4 label register and triangle marks. 
