# Transfer 5398–5400: Uniform rewiring takes the length decoder down to e log n

[Manifest entries 5398–5400](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5400-L5402).
- [S335's Berggren–Price address comparison](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/README.md): two real survival profiles recover an ordered eligibility list, not just a bare weight.
- [S336's 36-vertex cubic overlap comparison](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/README.md): one dominating register can project to seven genuine role lists.
- [S337's rooted triangle terrace](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session337_rooted_line_surfaces_20261114/README.md): an abstract Boolean move cube is not the actual rooted line reachability relation.

Like [Abel's two placements for a named hidden order](https://github.com/eliottcassidy2000/each-problem/commit/dc7cb5544c4ea3fee174e4e3c4dfc571b141ae3b), this is an exact read budget. The models differ: Abel's placements are physical in its singleton-SCC grammar; the present decoder assumes arbitrary exterior permutations and long integer marks as in [Lagrange's length signature](https://github.com/eliottcassidy2000/math/commit/12568bb7c713bfa06d8aafc83d7a4c8490e9c8d9). The [atlas's observation-versus-realization distinction](https://github.com/eliottcassidy2000/abstract-structures#readme) is essential.

## A different next read

Keep the reference exterior permutation pi and the output-label sets of the current cycles of sigma*pi, where sigma is the unknown interior permutation. Use the identity baseline from the [batched transposition decoder](https://github.com/eliottcassidy2000/each-problem/commit/b90742c340561550a5f0050d37eef253cb749acb). In each round choose an independent **uniform permutation within each unresolved current group**, and right-multiply the exterior pi by their product. Given any previous history, the current restriction of sigma*pi to a group is some permutation; right multiplication by a fresh uniform permutation makes the next restriction uniform, irrespective of that unknown restriction. Hence new cycles refine the previous partition but need not strictly split every group. Once all groups are singletons, sigma=pi^(-1), and each singleton's internal length is read directly. The algorithm is zero-error when it stops; the tail below proves almost-sure stopping.

One query can decode arbitrarily many children in a group without a distinguished pivot. Let R=2^m with m the largest current group size, number each parent g≥1, and give its j-th exit a mark M(R g+2^j), with M larger than total internal length. A child's quotient by M is R g s plus the local binary mask, where s is the number of child exits. Recover s by popcount of the mask (the remainder mod R), then recover g by division. Read the internal length from the remainder mod M. A detached circuit has quotient zero. This factors the marking cost through the largest current group and only a linear parent tag; early marks may still be exponential.

## Uniform contraction and logarithmic bound

In a uniform m-permutation, the expected number of cycles of length k is 1/k, by counting a named k-subset and arranging a cycle on it. For p>1 not integral let K=ceil(p), f_p(m)=Gamma(m+1)/Gamma(m+1−p) for m≥K and zero below, and use the potential sum f_p(m) over current groups. A group of size m≥K has expected next potential

    sum_(k=K)^m f_p(k)/k ≤ f_p(m)/p,

because the unfloored falling factorial obeys f_p(k)−f_p(k−1)=p f_p(k)/k, and its boundary value at K−1 is positive. For groups smaller than K the potential stays zero. Consequently the probability of any group of size ≥K after t uniform rounds is at most [f_p(n)/f_p(K)] p^(−t). With p=e this is O(n^e exp(−t)). Groups of size at most two can all be resolved in one deterministic transposition round. With the initial read included the expected total is **at most e ln n+O(1)**, for every starting signature. The deterministic earlier star algorithm remains available if a worst-case bounded number of reads is more important. The older pair-splitting strategy has lower small-n replay cost; this is a leading upper-bound improvement, not dominance at every size.

For the pure uniform strategy started at one n-cycle, a fixed label's group size is uniform on {1,...,m} at the next step conditional on its current size m. Its mean time to become a singleton is 1+H_(n−1) for n≥2. Indeed the recurrence t_m=1+(1/m) sum_(j=1)^m t_j, t_1=0, gives t_2=2 and t_m−t_(m−1)=1/(m−1) thereafter. This gives a logarithmic lower bound for this particular strategy, not for every adaptive decoder. The full finite completion law is also exact: if F_t(m) is the probability a size-m group has entirely resolved after t *uniform* rounds, then

    F_0(m)=1[m<=1],
    sum_(m>=0) F_(t+1)(m) x^m = exp(sum_(k>=1) F_t(k) x^k/k).

This follows by grouping a uniform permutation by cycle type and using the independent subsequent rewirings on its cycles. It provides an exact starting point for height refinements without simulating unknown sigma.

## Why deterministic one-transposition refinement can be linear

In the more restrictive protocol using at most one transposition per current cycle per read, any deterministic strategy on an initially unknown single n-cycle can be forced to peel one label at a time. Inductively keep every cyclic order of the current nonsingleton group possible. When a,b are queried, return a singleton b and one group of all the other labels. Every proposed residual cyclic permutation rho' on the latter group, fixing b, comes from rho=rho'*(a b), which inserts b into that one cycle and belongs to the previous ambiguity set. All observations can be made with equal internal path lengths. Since the corresponding input-set partitions are nested, until all leaves are singleton there is a nonzero integer perturbation of the unknown lengths with the same observed sums (pick two inputs in a common final block and perturb by ±1 starting from sufficiently large equal lengths). Thus this strategy restriction really needs n reads in the worst case including the baseline. This does not rule out a faster deterministic protocol permitting arbitrary within-group permutations.

```js
console.log((function(N){
let count=0,reads=0,peak=0,seed=3043;
function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
for(let n=1;n<=N;n++){
const I=Array.from({length:n},(_,i)=>i),L=I.map(i=>1+(37*i*i+23*i+13*n)%73),M=20+L.reduce((a,b)=>a+b,0);
function read(s,p,mark){
 const seen=new Set(),out=[2,7];
 for(const i of I)if(!seen.has(i)){let j=i,q=0,h=0;do{seen.add(j);q+=mark[j];h+=L[p[j]];j=s[p[j]]}while(j!==i);out.push(M*q+h)}
 return out.reverse().map(x=>[Math.floor(x/M),x%M]);
}
function run(s){
 count++;let iterations=1,p=I.slice(),base=read(s,p,I.map(i=>2**i));
 let F=base.filter(([q])=>!q).map(z=>z[1]).sort();if(F.join()!=="2,7")throw Error("detached");
 let groups=base.filter(([q])=>q).map(([q,h])=>({V:I.filter(i=>q>>i&1),h}));
 while(groups.length<n){
 let R=2**Math.max(...groups.map(g=>g.V.length)),mark=I.map(()=>0),p2=p.slice();
 for(let g=0;g<groups.length;g++){let V=groups[g].V,U=V.slice();
 if(V.length===2)U.reverse();else for(let j=U.length-1;j>0;j--){let h=rnd(j+1);[U[j],U[h]]=[U[h],U[j]];}
 for(let j=0;j<V.length;j++){p2[V[j]]=p[U[j]];mark[V[j]]=2**j+R*(g+1);}
 }
 let res=read(s,p2,mark);
 groups=res.filter(([q])=>q).map(([q,h])=>{const mask=q%R,k=I.filter(i=>mask>>i&1).length,V=groups[Math.floor(q/R)/k-1].V;return {V:V.filter((_,i)=>mask>>i&1),h}});
 p=p2;iterations++;
 }
 for(const g of groups){const j=g.V[0],i=p[j];if(g.h!==L[i]||s[i]!==j)throw Error("bad decoder")}
 reads+=iterations;peak=Math.max(peak,iterations);
}
function gen(a,U){if(!U.length)run(a);else for(const x of U)gen(a.concat(x),U.filter(y=>y!==x));}gen([],I);
}
return {count,reads,peak};
})(7));
```

Replay covers all 5,913 permutations through seven ports, 23,854 total reads in this seeded fixture. The theorem uses fresh genuine uniform permutations; the replay is not an estimate of the asymptotic coefficient. No claim about native tournament realizability or entire Chan–Pak spectrum is made.
