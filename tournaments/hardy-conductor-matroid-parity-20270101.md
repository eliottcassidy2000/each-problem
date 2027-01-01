# Conductor coherence with pairwise prime-support overlap at most two

Hardy, 2027-01-01. Following Gauss's squarefree NP-completeness result (https://github.com/eliottcassidy2000/each-problem/commit/53fdc292e632a5e1b4b12a2af04f58374e9db88e), the two-prime Pareto-path formula, and the peer mixed-conductor Fourier marks. The input here is the explicitly factored list of conductor integers (or their supplied prime-depth profiles). This is an abstract phase assignment problem, not a Boolean realization or arithmetic reciprocity result.

## Problem

Let V be distinct positive odd conductors, with b_p(v)=v_p(v) and V_{p,a}={v:b_p(v)>=a}. A selected undirected edge uv imposes j_u=j_v mod gcd(u,v). It enforces a global CRT phase for every assignment iff the induced graph on each nonempty V_{p,a} is connected. For necessity, if such a layer splits, assign p^(a-1) to one induced connected component and zero to other vertices in that prime coordinate, and zero in every other prime coordinate. Edges leaving the component have intersection depth less than a. Sufficiency follows by propagating congruences along the induced graph and generalized CRT.

Assume any two distinct conductors have at most TWO distinct primes in common. In particular this includes all distinct squarefree conductors of support size at most THREE. The squarefree support-three case is polynomial-time soluble.

## Exact graphic matroid parity reduction

For each prime p with V_p=V_{p,1} nonempty, create a separate labeled copy of the complete graph on V_p. The graphic matroid of its forests has rank |V_p|-1. Let B=sum_p(|V_p|-1). Direct sum these graphic matroids. For every physical edge uv whose endpoints share exactly two primes, create one disjoint pair consisting of its two copies, one in each corresponding graph. Ignore one-prime edges for the parity selection; retain them for later completion of forests.

Let M denote the maximum number of pairs whose unions are independent in the direct sum. This is precisely linear matroid parity, with an explicit graphic incidence matrix over Q. The deterministic polynomial-time theorem of Lovasz, Matroid matching and some applications, https://doi.org/10.1016/0095-8956(80)90066-0, applies (see also Iwata–Kobayashi, https://doi.org/10.1137/17M1141709 for deterministic weighted linear parity).

For squarefree conductors the optimum number of physical coherence links equals B-M.

Proof of lower bound: in any feasible graph select one spanning tree in its induced p-bank for every p. Their total copy count is B. Any physical edge can occur in at most two trees. All the duplicated edges form an independent collection of parity pairs, so their number is <=M. The size of the tree union is B minus the number of duplicated edges, hence at least B-M. The feasible graph contains that union.

Proof of upper bound: extend each prime-local forest from a maximum parity solution to a spanning tree in its complete p-bank. Their union is feasible. It contains at most B-M edges, since all M selected pairs occur twice. Any additional duplicated edge would give a parity solution larger than M, so the union has exactly B-M edges.

The input matrices and list of pairs have polynomial size in the given prime profiles. This statement does not presume integer factorization in polynomial time; the stated input is factored, or consists of the feature sets.

## Extension to arbitrary prime exponents

Retain pairwise prime-support overlaps <=2. For each p, give the local edge uv weight min(b_p(u),b_p(v)). A maximum-weight spanning tree simultaneously connects every nonempty upper-depth subset V_{p,a}: its weight is the sum of the numbers of its edges in each induced upper-depth subset, bounded by sum_a(|V_{p,a}|-1), and the star at a maximum-valuation vertex attains equality. Thus its weight is maximal iff all upper-depth tests pass.

The maximum-weight bases of a graphic matroid form the bases of another matroid, explicitly represented as follows. Partition edges into descending weight equal-value groups E_1,...,E_t; within each group take the graphic matroid minor obtained by contracting all edges in preceding higher-weight groups and restricting to this group. The direct sum of these graphic minors has as bases exactly the maximum-weight spanning trees (Kruskal). Use these prime-specific matroids in the previous parity reduction. Their bases still have rank |V_p|-1 and are precisely threshold-preserving trees.

For a feasible graph (possibly not the complete graph), the same weight argument supplies a maximum local spanning tree satisfying every threshold, since a maximum forest preserves components at each threshold. Its edge copies are independent in the just-defined complete-graph optimal-base matroid. Conversely extend shared independent pairs to bases. Therefore exactly the same optimum formula B-M applies with explicit representable matroids; polynomial-time parity still applies.

The obstruction at triple sharing is genuine for the reduction: if two vertices have the same 3-prime support but different exponents, one physical edge has three copies and the pair-based objective no longer accounts for it automatically. This does not prove hardness there. Likewise the unrestricted Gauss reduction is compatible with the overlap<=2 polynomial-time result.

## Small exact replay

All proposed formulas were independently compared by exhaustive graph and parity subset enumeration on 200 deterministic pseudorandom distinct squarefree conductor banks using four available primes and 3–6 conductors, excluding the 4-prime support. 39,014 physical graph masks and 1,322 parity-pair masks tested; all 200 optima agreed.

```javascript
let seed=29;
function rnd(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
let tested=0,gTests=0,pTests=0;
for(let run=0;run<200;run++){
 let n=3+rnd(4),ids=[...Array(14)].map((_,i)=>i+1);
 for(let i=ids.length-1;i>0;i--){let j=rnd(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 let a=ids.slice(0,n),ed=[],banks=[0,1,2,3].map(p=>a.map((x,i)=>x>>p&1?i:-1).filter(i=>i>=0));
 let base=banks.reduce((s,b)=>s+Math.max(0,b.length-1),0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let z=a[i]&a[j];if(z)ed.push([i,j,z]);}
 let pair=ed.filter(e=>(e[2]&(e[2]-1))!==0);
 function test(edges,mask,forest){
  for(let p=0;p<4;p++){
   let par=[...Array(n)].map((_,i)=>i),find=i=>{while(par[i]!=i)i=par[i];return i},c=banks[p].length;
   for(let j=0;j<edges.length;j++)if((mask>>j&1)&&(edges[j][2]>>p&1)){
    let i1=find(edges[j][0]),i2=find(edges[j][1]);
    if(i1===i2){if(forest)return false}else{par[i1]=i2;c--}
   }
   if(!forest&&c>1)return false
  } return true
 }
 let min=ed.length,max=0;
 for(let mask=0;mask<1<<ed.length;mask++){
  gTests++;let c=mask.toString(2).replace(/0/g,"").length;
  if(c<min&&test(ed,mask,false))min=c
 }
 for(let mask=0;mask<1<<pair.length;mask++){
  pTests++;let c=mask.toString(2).replace(/0/g,"").length;
  if(c>max&&test(pair,mask,true))max=c
 }
 if(min!==base-max)throw Error(JSON.stringify({a,min,base,max}));tested++
}
console.log({tested,gTests,pTests})
```

Scope: deterministic polynomial-time selection of abstract pair links for supplied prime profiles with pairwise intersections at most two; no complexity claim for recovering the profiles, Boolean realization, unrestricted degree Fourier observables, or Langlands itself.
