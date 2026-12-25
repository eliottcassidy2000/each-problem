# Three literal midpoint centers: nine-site component cutoff and 24/17 weighted rounding

2026-12-25. Refines [the fixed-matching sqrt(2) bound](https://github.com/eliottcassidy2000/each-problem/commit/b7461324d6a67d241518b50e48cab7f36f314952). The left and right candidate lists are individually 3-AP-free. Their graph has an edge of color c when x+y=2c for one of three distinct removable old centers. No assumption is made about which center costs are small, or about the presence of this configuration in real extremizers.

**Results.** Each connected component has at most **nine vertices**, sharply; a simple path has at most seven edges. The weighted integral cover costs at most **24/17** of the LP for this physical three-center problem. The latter improves sqrt(2), but is not asserted sharp; the proof allows local equalities that may not coexist.

## Universal lattice enumeration

Negate the coordinate on one shore, translate to fix a root, and divide out the factor two formally: the three center labels can be modeled by step vectors 0, e1, e2 with alternating signs as the shore changes. The original integer locations are recovered by an affine map on each shore. For a spanning tree of an actual component rooted at a left site, assign lattice coordinates by traversing the named tree edges. These assigned coordinates are distinct on each shore because original sites are distinct. A three-term progression of assigned coordinates on one shore would map to three distinct sites in arithmetic progression on that shore, impossible. Extra edges of the original component that are not represented in the lifted spanning tree cause no problem: connectedness is witnessed just by the selected edges, and the proof does not require all cycles to lift.

Grow connected rooted lists in this lattice, adding a possible neighbor on the opposite shore and rejecting an equal point or a new progression. The levels of sizes 1 through 9 have 1,3,9,28,75,174,266,252,54 lists respectively, and level 10 is empty. Thus no larger component exists, since any larger tree contains a rooted connected ten-site subtree. A separate depth-first path growth, disallowing immediate backtracking, gives 1,3,6,12,18,30,30,18 possible rooted paths at lengths 0 through 7 and zero at length 8. Both counts are necessary-only covers of possible physical lists; possible additional progressions after projecting to integers can only reduce them.

A physical nine-site example is L={-1696,-1498,-1500,-1700,-1302}, R={9698,9500,9700,9502}, and old parent B={4000,4001,4100} inside [0,8000). It is the lattice lift x=-1500-2(u+100v) on the left and y=9500+2(u+100v) on the right of one of the nine-site lists. The lists are AP-free by direct arithmetic (or digit separation), and all are individually released because completing any two parent sites stays close to 4000. There are eight cross edges, forming one connected component.

## Discrete residuals improve the rounding bound

Take an LP vertex optimum. The cases with at most one fractional center have factor at most 4/3 by the earlier threshold theorem. Otherwise one fixed residual equals 1 by simultaneous scaling and the other residuals are 0<a<=b<1. Fix a zero-valued shore site in every connected component of tight edges; if any tight component lacks a zero site, its alternating bipartite direction is a two-sided perturbation. Propagate tight edge equalities across a spanning tree. Residual equations come only from paths between zero sites or cycles given by an extra edge and its tree path. Those are alternating sums of colors over simple paths of length at most seven, or over simple even cycles of length at most eight. Their coefficient bank is covered by the enumerated paths and by appending one closing color (different from the first and last colors) to an odd path. Two independent equations are needed for a and b, or a small perturbation of the residuals and all the propagated site values would remain feasible. Bounds are not active on a,b. This leaves 44 rational pairs from the overcomplete bank, up to the order a<=b.

Now normalize the fractional shore cost to one and let s in [0,1] be the exact cheaper-endpoint cost of the fixed matching. By the [fixed-matching argument](https://github.com/eliottcassidy2000/each-problem/commit/b7461324d6a67d241518b50e48cab7f36f314952), the best of its three repair bounds M obeys M<=(1-(1-2a)_+ s)/a. The fractional total cost is at least
```
1 + (b-a)(M-1/b)_+ + (1-b)(M-s).
```
For M<1 the ratio is at most one. Otherwise split the polygon in (s,M) at M=1/b. On either piece the ratio of M to the displayed lower cost is linear-fractional with positive denominator, so an extremum occurs at a vertex. The necessary checks are s=0,1 and the crossing of the slanted upper bound with M=1/b, and at each such s the boundary values M=1,1/b or the upper bound when feasible. The upper bound never drops below 1. Exact rational replay over the 44 allowed residual pairs gives 24/17. No bound on the number of components sharing the three center variables is needed.

```js
const vecs=[[0,0],[1,0],[0,1]], key=(x,y)=>x+","+y;
const allow=(q,x,y)=>{const s=new Set(q.map(t=>key(...t)));if(s.has(key(x,y)))return false;for(const [a,b] of q)if(s.has(key(2*x-a,2*y-b))||s.has(key(2*a-x,2*b-y)))return false;return true;};
const paths=[], P=[[[0,0]],[]];
function dfs(x,y,p){paths.push(p);if(p.length>=8)throw Error("path");const c=(p.length+1)%2,sg=c?1:-1;for(let i=0;i<3;i++)if(p.at(-1)!==String(i)){let [a,b]=vecs[i], u=x+sg*a,v=y+sg*b;if(allow(P[c],u,v)){P[c].push([u,v]);dfs(u,v,p+i);P[c].pop();}}}
dfs(0,0,"");if(paths.length!==118)throw Error("path count");
let C=new Map([["0,0|",[[[0,0]],[]]]]),levels=[1];
for(let n=1;C.size;n++){
 if(n>=10)throw Error("component");let N=new Map;
 for(const B of C.values())for(let i=0;i<2;i++)for(const [x,y]of B[i])for(const [a,b] of vecs){let l=1-i,u=x+(l?1:-1)*a,v=y+(l?1:-1)*b;if(!allow(B[l],u,v))continue;
 let D=B.map(a=>a.slice());D[l].push([u,v]);for(const q of D)q.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);N.set(D.map(q=>q.map(x=>key(...x)).join(";")).join("|"),D);}
 C=N;if(C.size)levels.push(C.size);
}
const terms=new Set(paths.filter(Boolean));for(let p of paths)if(p.length>=3&&p.length%2)for(let d of "012")if(d!==p[0]&&d!==p.at(-1))terms.add(p+d);
const eq=[...terms].map(p=>{let q=[0n,0n,0n];[...p].forEach((x,i)=>q[x]+=i%2?-1n:1n);return q});
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function Q(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const A=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), N=x=>Q(-x[0],x[1]),D=(x,y)=>A(x,N(y)),T=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),I=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>x[0]*y[1]-x[1]*y[0];
const z=Q(0n),one=Q(1n),two=Q(2n),pos=x=>cmp(x,z)<0n?z:x;
const pairs=new Map;
for(const[q,u,v]of eq)for(const[r,s,t]of eq){const det=u*t-v*s;if(!det)continue;const a=Q(v*r-t*q,det),b=Q(s*q-u*r,det);if(cmp(z,a)<0n&&cmp(a,b)<=0n&&cmp(b,one)<0n)pairs.set(a.join("/")+"|"+b.join("/"),[a,b]);}
let best=one;
for(let [a,b] of pairs.values()){
 const h=pos(D(one,T(two,a))), inv=I(one,b), S=[z,one];
 if(cmp(h,z)>0n)S.push(I(D(one,T(a,inv)),h));
 for(const s of S)if(cmp(s,z)>=0n&&cmp(s,one)<=0n){
  let B=I(D(one,T(h,s)),a);
  for(const M of [one,inv,B])if(cmp(M,one)>=0n&&cmp(M,B)<=0n){
   const cost=A(one,A(T(D(b,a),pos(D(M,inv))),T(D(one,b),D(M,s))));
   let ratio=I(M,cost);if(cmp(ratio,best)>0n)best=ratio;
  }
 }
}
if(levels.join(",")!=="1,3,9,28,75,174,266,252,54"||pairs.size!==44||cmp(best,Q(24n,17n))!==0n)throw Error("replay");
console.log({levels,paths:paths.length,residualPairs:pairs.size,best:best.map(String)});
```

Three archive lenses: [conflict strands](https://github.com/eliottcassidy2000/math/commit/26f3fad17e495e76813f609a676edc4796564b89) suggest growing literal connected supports instead of only recording degrees; [parity conflict banks](https://github.com/eliottcassidy2000/math/commit/dcebba6b8bb5c16a00e22d2833788845b01da89f) suggest retaining the alternating signature of each tight path; [zero-loss repair census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) motivates enumerating actual finite obstructions before optimizing a scalar cost. The missing transfer is still cheap-cover prevalence on actual extremizers. Neither [signed mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) follows.
