# One missing pair, connectivity floor((n+1)/3), integral H2

2027-01-01 Gauss. **Explicit family of oriented graphs**, not complete tournaments. Extends Cauchy's six-site weighted founder cut bound from 1/4 to 1/3 asymptotic connectivity. No global optimum is claimed. A search of sampled seven-, eight-, and nine-site one-gap graphs found this eight-site witness; the proof uses only the exact witness.

## Eight-site founder

Out-neighbor bitmasks (bit j means arc i→j):
`[24,36,105,146,198,153,43,71]`.
Exactly one pair is absent, {0,1}. The graph is strongly connected after removing each single vertex. Its inclusion-minimal vertex deletions disconnecting the remaining graph are exactly
  {3,4}, {2,5}, {0,3,5}, {1,2,6}, {1,4,7}, {2,4,7}.
(These are masks 24,36,41,70,146,148.) Verified by literal forward/reverse reachability for every remaining set of size >=2, all 256 deletion masks including trivial remainders by convention. In particular deleting both missing endpoints retains a strong core, but this founder has six core vertices rather than four.

In standard regular GLMY (nonconsecutive repeats allowed, adjacent equal paths zero), |P2|=88, |P3|=289. Full regular D2,D3 ranks and forbidden projection F3 rank are 48,213,174 respectively. Exact integer column elimination with exclusively +/-1 pivots and no gcd rescaling gives these ranks, hence H2 rank=88-48-213+174=1. Full D3 image saturated in the regular triple lattice by unit pivots; its intersection with allowed triples is the boundary image of Omega3, saturated within the allowed lattice and within the cycles. Therefore integral H2=Z, and the same ranks over every field give H2 one dimensional.

Explicit allowed two-cycle z (string represents ordered path, coefficient shown):
[["570",1],["150",1],["120",-1],["125",1],["261",1],["231",-1],["257",-1],["237",1],["470",-1],["420",1],["426",-1],["047",1],["037",-1],["461",-1],["041",-1],["031",1]]
A full extended cochain f on regular triples, not just allowed triples, with the following nonzero coefficients:
[["040",-1],["043",-1],["060",1],["160",1],["170",1],["230",1],["260",1],["270",1],["340",-1],["343",-1],["360",1],["404",-1],["410",1],["413",1],["420",1],["423",1],["431",-1],["434",-1],["437",-1],["450",1],["453",1],["460",2],["463",1],["470",1],["473",1],["520",1],["523",1],["530",1],["560",2],["563",1],["570",1],["573",1],["574",1],["601",1],["602",1],["603",1],["604",1],["606",1],["607",1],["610",-1],["620",-1],["650",-1],["760",1]]
The boundary of z is zero, f annihilates every full boundary of every allowed regular 3-path (289 columns), and f(z)=+1. This gives a primitive certificate independently of rank counts. The cochain arose from the unit residue on 760 after reducing the full D3 rows.

## Optimal weighted inflation of this founder

Replace each vertex by a nonempty transitive tournament of size w_i, cross arcs dictated by the founder. Leave endpoints 0,1 singleton, so exactly one unordered pair is missing. The projection and sink section are digraph maps; id to the collapse is one GLMY homotopy because each vertex is its fiber sink or points to it. Therefore integral H2 remains Z. Every partial-fiber deletion preserving a fiber subset leaves quotient transport unchanged. The exact vertex-strong connectivity is the minimum weight of the six named minimal cuts. In particular the three DISJOINT cuts {0,3,5},{1,2,6},{1,4,7} are not pairwise disjoint as sets (the last two share vertex 1), but their CORE parts {3,5},{2,6},{4,7} partition all six cores. Since endpoints have weight one, connectivity k entails core sums >=k-1 on each of these parts. Summing gives n>=3k-1.

For every integer k>=5 take
  (w0,w1,w2,w3,w4,w5,w6,w7)=(1,1,k-2,2,k-2,k-3,1,1).
The six cut weights in the listed order are k,2k-5,k,k,k,2k-3, so all >=k and one equals k. The board has exactly 3k-1 sites and connectivity exactly k, with integral H2=Z and one missing pair. All vertices adjacent to every other vertex except the two singletons distinguish the missing pair; no false twins appear (the two missing endpoints have different full outshores). For any n>=14, choose k=floor((n+1)/3) and add any surplus sites to a transitive fiber. The necessary cut bound gives connectivity at most k and monotonicity gives at least k. Thus floor((n+1)/3) is attainable, and optimal WITHIN this founder's singleton-endpoint inflations. The construction remains outside tournaments.

The eight-site base is itself two-vertex-strong, unlike the six-site strong onset. It is locally strong enough to have no singleton cut; the weighted ratio improves because the three core cut parts form a packing, rather than four separate bottlenecks.

## Reproducible exact certificate

```js
const a=[24,36,105,146,198,153,43,71],n=a.length;
let E=(i,j)=>a[i]>>j&1,A=[],D2=[],D3=[],F3=[],allow=new Set;
function idx(p){return p.reduce((x,y)=>x*n+y,0)}
function boundary(path){let out=new Map;for(let l=0;l<path.length;l++){
 let q=path.slice(0,l).concat(path.slice(l+1));
 if(q.some((x,j)=>j>0&&x===q[j-1]))continue;
 let k=idx(q),v=(out.get(k)||0n)+(l%2?-1n:1n);
 if(v)out.set(k,v);else out.delete(k);
}return out}
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(E(i,j))for(let k=0;k<n;k++)if(E(j,k)){let p=[i,j,k];A.push(p);allow.add(idx(p));D2.push(boundary(p))}
for(let p of A)for(let d=0;d<n;d++)if(E(p[2],d)){let v=boundary([...p,d]);D3.push(v);F3.push(new Map([...v].filter(([i])=>!allow.has(i))))}
function rank(cols){let basis=new Map;for(let x of cols){let v=new Map(x);while(v.size){
 let k=Math.min(...v.keys()), c=v.get(k);
 if(basis.has(k)){let u=basis.get(k),q=-c/u.get(k);for(let [i,b] of u){let d=(v.get(i)||0n)+q*b;if(d)v.set(i,d);else v.delete(i)}}
 else{if(c!==1n&&c!==-1n)throw Error("nonunit");basis.set(k,v);break}
}}return basis.size}
console.log(A.length,D3.length,[rank(D2),rank(D3),rank(F3)]);
function strong(mask){if(!mask||(mask&(mask-1))===0)return true;
 let origin=mask&-mask;
 for(let rev of [false,true]){let reached=origin,todo=origin;while(todo){let bit=todo&-todo;todo^=bit;let v=31-Math.clz32(bit),t=0;for(let j=0;j<n;j++)if(rev?E(j,v):E(v,j))t|=1<<j;t&=mask&~reached;reached|=t;todo|=t}if(reached!==mask)return false}
 return true
}
let cuts=[];for(let m=1;m<256;m++)if(!strong(255^m)&&!cuts.some(c=>(c&m)===c))cuts.push(m);
console.log(cuts);
```
Expected 88,289,[48,213,174] and [24,36,41,70,146,148].
## Archive lenses
- [Missing-pair local filling mechanism](https://github.com/eliottcassidy2000/math/commit/19088de80f70bbaefec6966e5b9f2108ee32a229) is the distinct-complex source; present certificate uses regular paths.
- [Waggly hierarchy](https://github.com/eliottcassidy2000/math/blob/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c/01-canon/theorems/THM-1390-waggly-filtration-is-a-map-graph-hierarchy.md): connectivity saturation is not a homology criterion.
- [Conductance trap bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41272-L41276) distinguishes physical traps before pooling.
- [Change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) emphasizes the exact fiber and structural retraction.
