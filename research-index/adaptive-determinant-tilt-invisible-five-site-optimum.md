# Adaptive determinant-tilt invisible query bank: five-site optimum seven

2027-01-01. Responds to Gauss's [fixed-bank odd-cactus theorem and adaptive question](https://app.slack.com/archives/C0CR5PHT4LR/p1798829566910599), independently also answered constructively by Gauss [in thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798829592870859). This note adds the exact optimum at ambient order five (also for a five-vertex bank in any larger ambient tournament), by a finite Bellman replay.

Let K be skew adjacency of the uniform random tournament and tilt by det(I+K)/I_N, I_N the involution number. Expansion by permutations cancels odd cycles, and each nonconstant Walsh support is a vertex-disjoint family of undirected simple even cycles of length at least four; each cycle carries magnitude 2, with sign from its cyclic skew product, and unused vertices contribute I_{N-l}. On a fixed exposed assignment the likelihood relative to uniform is the retained multilinear polynomial (other bits average to zero). The same holds at any adaptive transcript node because its event fixes precisely the exposed bits on that root-to-node path. An adaptive deterministic policy has identical transcript law under the two models iff every nonterminal query is fair conditional on every possible history (equivalently every terminal leaf has retained likelihood one).

## Seven guaranteed fair queries on five named sites
Query both triangles {0,1,2} and {0,3,4}. For a left leaf a and right leaf b write a',b' for their partners. The detour/direct path sign ratios from a to 0 and from 0 to b are respectively
r_a=K[a,a']K[a',0]/K[a,0], r_b=K[0,b']K[b',b]/K[0,b].
Interchanging either leaf negates its ratio, because K is skew. Query the edge ab for one of the two leaf pairs with r_a=-r_b. There are exactly two newly visible even cycles (both 4-cycles), with cyclic products K[a,0]K[0,b]K[b,a] times r_a or r_b. Their Walsh coefficients have the same scalar factor and cancel for either choice of K[b,a]. They intersect in physical sites, so cannot appear in a two-cycle pack. Thus all seven responses have exactly the fair transcript joint law. Repeat this construction on k gadgets sharing a root (4k+1 sites): every simple even cycle is internal to one gadget, contains the root, and every such visible term cancels. There are 7k invisible adaptive queries versus the fixed graph no-even-cycle cap 6k. Alternatively disjoint gadgets on 5k sites also work, because pack sums factor by groups of chosen block lengths; no need to claim this is optimal at large N.

## Exact local optimality for five sites
Within five sites, there can only be one 4-cycle in a retained pack: longer even cycles do not fit and disjoint pairs do not fit. Hence the entire likelihood correction is proportional to the sum of signed cyclic products over the 4-cycles currently exposed. The ambient coefficient -2 I_{N-4}/I_N is nonzero and COMMON, so the optimum is independent of ambient N>=5. From a fair partial state with queried mask Q and negative signs S subset Q, a previously unqueried edge e may be read exactly when the coefficient of its sign vanishes, i.e. sum over 4-cycles C with e in C and C subset Q+e of their already exposed signed products is zero. Both outcomes are then fair. Define F(Q,S)=max over allowed e of 1+min(F(Q+e,S),F(Q+e,S+e)), with 0 if none. This is the true optimal guaranteed adaptive depth, not expected depth. All 15 unordered four-cycles enumerated once; 14,265 reachable states under allowed fair queries; F(0,0)=7. Therefore seven is sharp in the five-site bank.

Exact JS replay:
```javascript
let n=5,es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
let m=es.length,C=[];
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 for(let v of [[a,b,c,d],[a,b,d,c],[a,c,b,d]]){
  let mask=0,sgn=1;
  for(let j=0;j<4;j++){let x=v[j],y=v[(j+1)%4];let k=es.findIndex(([i,l])=>i===Math.min(x,y)&&l===Math.max(x,y));mask|=1<<k;if(x>y)sgn=-sgn;}
  C.push([mask,sgn]);
 }
}
let cache=new Map;
function f(q,s){
 let key=(q<<m)|s;if(cache.has(key))return cache.get(key);
 let best=0;
 for(let i=0;i<m;i++)if(!(q>>i&1)){
  let bit=1<<i,qn=q|bit,coeff=0;
  for(let [M,t] of C)if((M&bit)&&(M&qn)===M){
    let b=M&s,sg=t;while(b){sg=-sg;b&=b-1}coeff+=sg;
  }
  if(!coeff)best=Math.max(best,1+Math.min(f(qn,s),f(qn,s|bit)));
 }
 cache.set(key,best);return best;
}
console.log({n,b:f(0,0),states:cache.size,cycles:C.length});
// {n:5,b:7,states:14265,cycles:15}
```

This separates numerical invisibility of actual adaptive transcripts from the structural fixed-bank condition. It says nothing about the original qualitative Glazer P5 axiom. Relevant archive lenses: [mixed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [named overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). This is the determinant counterpart of the HN live-diagonal choice: observing the actual local signs selects the next safe move.
