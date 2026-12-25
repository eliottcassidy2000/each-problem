# Same-shore two-anchor repair: exact five-cycle exceptions and a moving-owner lower bound

Extends [Parmenides's odd-gap forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/3405921e71abb14a24a9d24c077c74ca916dd203). Let A⊂[1,N] be three-term-AP-free, adjoin −D and 0 with D positive integer, and delete only old sites to preserve progression-freeness. D itself, if present, is a compulsory deletion. The remaining blocker graph G_D has undirected edges x--2x and x--(2x+D) when both positive endpoints remain. Its minimum vertex cover is precisely the discretionary repair. Odd D has at most one smaller parent per site, so is forest/integral as proved by the source. The even-gap parity hypothesis cannot be omitted.

## 1. The first LP obstruction is completely classified

The graph after deletion of D is triangle-free for EVERY D. Indeed if x<y<z form a triangle then y≥2x,z≥2y≥4x. The direct x-to-z edge must have z=2x+D. The x-to-y edge cannot be this same formula; hence y=2x. The y-to-z edge is 4x or 4x+D; only 4x can equal 2x+D with x>0. Then D=2x=y, the compulsory deleted site. Contradiction.

**Exact five-cycle rule.** Up to a common positive integer dilation, every five-cycle in this graph has one of three vertex sets (with the named D):
|D|cycle vertex set|
|---:|---|
|4|{1,2,6,8,16}|
|4|{3,6,10,12,24}|
|14|{1,2,4,8,16}|

Each set is 3-AP-free, omits D, and its induced blocker graph is exactly C5. Hence every D divisible by 4 or 14 admits a sufficiently large AP-free old set with this LP gap; no other D admits a five-cycle. For these cycles unit fractional cover cost 5/2 versus integral cost 3, matching number2. This is the smallest possible odd-cycle obstruction, not a complete classification of bipartiteness for other even gaps.

Proof by a small exact symbolic enumeration, independent of N or D magnitude. Divide all vertices by D. Edges become the two affine maps t↦2t and t↦2t+1 or their inverses. Any cyclic walk of odd length ℓ is a word in four moves. Its composition is t↦a t+b for a power of two a=2^(#forward−#backward)≠1, so it has at most one fixed starting point, the rational b/(1−a). Enumerate the 4^ℓ words, compute this exact rational, reject a nonpositive or repeated vertex or normalized vertex 1 (compulsory deletion). Sort and deduplicate the vertex sets, then reject a 3-AP. Every actual simple cycle maps to one of these words regardless of input scale. For each surviving set, the least positive integer D yielding all integral vertices is the lcm of its denominators. Any larger valid D is a multiple of that lcm. At ℓ=5 this gives exactly the displayed three sets; at ℓ=7 there are 24 normalized sets before AP filter and 15 after it; at ℓ=9 there are 146 and83 respectively. These latter counts are fixed-length enumeration, not complete projective infinite classification.

Infinite sharp odd-cycle family: for odd k≥3 take D=2x(2^k−1), A={x,2x,...,2^(k+1)x}. Distinct powers of two times x form a three-AP-free set by comparing lowest 2-adic valuations. D is absent. Doubling gives a length k+1 path and the only positive-shift edge is x→2x+D=2^(k+1)x, since the other candidates exceed the max. Thus G_D=C_(k+2). The LP cover half-unit gap persists for arbitrarily long odd cycles, with gaps D of valuation determined by the scale. In particular even-gap failure is not a finite boundary anomaly.

Replay of all three exact odd lengths:
```js
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=(x,y)=>R(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]),neg=x=>R(-x[0],x[1]);
const cmp=(x,y)=>{let z=x[0]*y[1]-x[1]*y[0];return z===0n?0:z>0n?1:-1},str=x=>x[0]+"/"+x[1];
for(let n of [3,5,7,9]){
 let any=new Set,by=new Map;
 for(let w=0;w<4**n;w++){
  let ops=[],a=R(1n),b=R(0n),z=w;
  for(let i=0;i<n;i++){let op=z%4;z>>=2;let v=R(BigInt(op&1)),s=op<2?R(2n):R(1n,2n),c=op<2?v:mul(neg(v),s);a=mul(a,s);b=add(mul(b,s),c);ops.push([s,c])}
  let h=add(R(1n),neg(a));if(!h[0])continue;let x=mul(b,R(h[1],h[0]));if(x[0]<=0n)continue;let C=[x];
  for(let i=0;i<n-1;i++){x=add(mul(x,ops[i][0]),ops[i][1]);C.push(x)}
  if(C.some(y=>y[0]<=0n||cmp(y,R(1n))===0)||new Set(C.map(str)).size!==n)continue;
  C.sort(cmp);let key=C.map(str).join(",");any.add(key);
  let ap=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(cmp(add(C[i],C[k]),mul(C[j],R(2n)))===0)ap=true;if(ap)continue;
  let D=C.reduce((a,b)=>a*b[1]/gcd(a,b[1]),1n);
  by.set(key,[String(D),C.map(x=>String(x[0]*D/x[1]))]);
 }
 console.log(n,any.size,by.size,n===5?[...by.values()]:null);
}
```

## 2. Varying D: when a plateau actually forces new physical owners

Let A actually maximize r₃(N), and let S be any family of odd D in an interval of H consecutive positive integers, with D absent from A and r₃(N+D+1)=r₃(N). Write s=|S|. Let m be the matching number of the fixed pure-doubling graph x--2x on A (independent of D). It is a forest, so let C be a minimum pure-doubling vertex cover of size m.

If m≤1, every D∈S forces at least 2−m shifted-edge witnesses in A\C, in disjoint pairs for a given D. Indeed deleting C and any further deletions that repair the shifted conflicts must cost at least two in total, by the actual plateau. The graph induced on A\C after adding odd-gap anchors is a forest containing ONLY shifted edges, so its minimum vertex cover equals its matching number, and that number is at least 2−m. Every shifted witness (x,y) with y=2x+D identifies D uniquely; no shifted pair can be reused for two different gaps. Thus across S there are at least (2−m)s distinct physical shifted edges.

More sharply, for a fixed left owner x the possible D=y−2x in the H-window form an AP-free set (translated from A), so at most r₃(H) of the selected witnesses may use that left owner. For a fixed right owner y the possible D=y−2x similarly form an AP-free set (an injective affine image of A inside the length-H interval). Therefore BOTH the number of distinct physical left owners and that of distinct physical right owners outside C are at least

    ceil((2−m)s/r₃(H)).

If a prescribed finite prior owner pool is smaller than that, the scan forces a newly named owner. This answers the moving-gap question under the precise m≤1 guard. If the pure doubling graph already has two disjoint edges, the mere two-anchor plateau condition cannot force fresh shifted owners: those same pure edges block every gap. No global claim that actual extremizers have m≤1, or that long enough plateaux occur. For a plateau covering every D in an H-window, one can take all odd D absent A: at least floor(H/2)−r₃(ceil(H/2)) candidates. The resulting owner count grows if the standard r₃(H)=o(H) bound is invoked, but no signed mean follows.

Three archive lenses read: [Fermat synchronized doubling chart](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/fermat-five-ternary-synchronized-doubling.md) retains the common doubling phase across distinct carriers; [microcosm gate and doubling resolvent](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/microcosm_gate_doubling_resolvent_20261106.md) separates the two affine recursions and their physical interfaces; [ternary digit cycle named ports](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/digit_cycle_ternary_20261103/SYMMETRY_AND_PORTS.md) keeps actual named relations rather than just scalar counts. The new normalized fixed-point bank is exact on the blocker graph, not a transport of tournament cycle ranks. Neither signed mean nor unrestricted Erdős 142 is settled.
