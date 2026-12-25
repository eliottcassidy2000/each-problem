# Two-fugacity ambiguity at the first cubic rung, and exact λ-preserving four-reversals

Transfer 493, [Opus March 13 S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), index 229. The archive's two-read Vandermonde formula for n≤8 is correct when α_j counts packs of actual directed odd cycles modulo rotation. Define P_T(x)=Σ α_j x^j; P_T(2)=H. See [the all-base archive](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md). No claim that arbitrary integer coefficient vectors are tournament-realizable.

## Minimal physical failure at n=9

For degree ≤2, P(0)=1 and the two evaluations 2,3 suffice. At degree 3, the **entire integer kernel** of these reads is
`ΔP = c x(x−2)(x−3), c∈Z`,
because the difference has three named roots and integer leading coefficient. Thus (Δα1,Δα2,Δα3)=(6c,−5c,c). This is not just a formal obstruction: five independent physical pairs of nine-site strong tournaments realize primitive c=±1 while matching their score multisets and *triangle-incidence histogram* (the multiset of t_e, not the named matrix λ). Here are their exact records:

| pair | (α1,α2,α3) A | (α1,α2,α3) B | P(2) | P(3) |
| --- | --- | --- | --- | --- |
| 1 | 605,244,6 | 611,239,7 | 2235 | 4174 |
| 2 | 520,185,6 | 514,190,5 | 1829 | 3388 |
| 3 | 617,252,8 | 623,247,9 | 2307 | 4336 |
| 4 | 538,201,7 | 532,206,6 | 1937 | 3613 |
| 5 | 722,273,8 | 728,268,9 | 2601 | 4840 |

The out-neighbor masks (least significant bit is vertex 0) are
```
1A: 310,300,208,165,330,468,267,339,12
1B: 456,53,409,34,361,69,398,58,170
2A: 146,196,177,327,170,139,309,72,183
2B: 276,141,216,289,202,151,171,9,246
3A: 496,153,259,405,132,94,30,356,114
3B: 454,168,66,117,263,277,178,316,78
4A: 492,153,218,304,385,86,410,40,166
4B: 144,229,41,195,46,393,181,276,95
5A: 410,364,193,388,46,13,185,306,116
5B: 174,176,282,418,457,84,271,356,35
```
Independent direct DFS over simple directed odd cycles, explicit disjoint packs and literal Hamilton words confirms every number, strong connectivity, identical score multiset and identical arc-triangle incidence histogram within each pair. In particular order 9 is sharp: no smaller order has degree 3. A third read at x=1 is enough through n=11, and
`α3=(3P(1)−3P(2)+P(3)−1)/6`.
It reads the primitive kernel at displacement 2c. The usual two-read formulas then apply after subtracting the cubic contribution. More generally the difference of polynomials agreeing at m distinct integer fugacities and 0 is divisible over Z[x] by x∏(x−b_i); interpolation can never erase the higher-degree kernel merely by evaluating at small integer points.

## Five independent physical ambiguity directions

The ten cubic polynomials in the table are distinct and irreducible over Q. Indeed any rational root must be −1/q where q is a positive divisor of α3 (constant term one, positive coefficients); checking q³−α1 q²+α2 q−α3≠0 for those divisors suffices. For each of the five pairs, use k ordered strong components, each independently chosen to be A or B. Every directed cycle stays inside its strong component, so the packing polynomial multiplies under ordinal sum. Thus choosing j_i of the k components of type B in pair i gives distinct polynomials
`∏_{i=1}^5 P_(i,A)^(k−j_i) P_(i,B)^j_i`,
by unique factorization. All (k+1)^5 choices have exactly the same P(2),P(3), order 45k, score multiset, and arc triangle-incidence histogram. Scores may be made the same at every named vertex by sorting corresponding component vertices before joining. The histogram is unchanged because all cross-component arcs have zero triangle incidence. Padding by singleton components preserves the collision at every n≥45k. Consequently the true physical two-fugacity fiber can have Ω(n^5) different coefficient polynomials even with these extra reads; the displayed nine-vertex pairs are strong, the large ordinal products are not. This does not give a general lower bound for arbitrary real or adaptive fugacity queries.

## Exact classification of the archive's λ-preserving four-site reversal

Fix a labeled four-set B and reverse all six internal arcs, leaving every exterior contact unchanged. Let λ_ij count cyclic triples containing the pair {i,j}. We claim λ stays equal as a *named matrix* iff one of the following holds:

1. B is a module (every outside vertex unanimous to B).
2. The internal tournament contains a directed four-cycle with alternating bipartition U,V, |U|=|V|=2; every outside vertex is either unanimous or has one of the two split contacts, beating all of U and losing to all of V, or vice versa; the numbers of the two split contacts are equal.

Proof: a changed cyclic triangle meets B in exactly two sites and has a mixed external contact w. For fixed w, the change in λ_(w,i) for i∈B is the signed imbalance between internal arcs from i to the opposite bit shore of w and reversed arcs. For all four deltas to vanish, every row must have as many arcs pointing each way across those shores. A nontrivial contact must therefore be 2+2, with cross arcs a directed alternating four-cycle. On four vertices the directed Hamilton cycle, if it exists, is unique (order it 0→1→2→3→0; each different cyclic order uses at least one opposite cycle arc). Its bipartition is therefore fixed, so all mixed contacts use the same U,V. Interior triples keep their cyclic supports under full reversal. For a crossing pair in U×V, each mixed w contributes exactly ±1 to its λ change, with the opposite sign for the opposite external contact type. Equal numbers are necessary and sufficient. All other λ entries stay unchanged. This also includes the case of no mixed contacts, regardless of internal orientation.

**Stronger consequence:** every such reversal preserves the full *triangle-only* vertex-disjoint packing polynomial, at every order. If B is a module, all triangle supports stay fixed. Otherwise a packing containing an entirely internal triangle cannot have any other triangle meeting B in more than one vertex. All its triangles remain present under reversal, so keep that packing identical. For a packing containing no internal triangle, swap the two labels of U (or the two of V) in all triangles. A triangle using two inside vertices can only use one vertex of each shore, and the swap toggles its crossing arc, exactly compensating the reversal. Single-contact triangles stay eligible because each outside vertex sees U uniformly, and triangles disjoint from B are unchanged. This is an involutive bijection, and the two packing categories cannot mix. Thus α3 at n=9 is preserved by all λ-preserving four-reversals, although the unrestricted two-read collision above changes it. One such local move cannot realize the cubic kernel at n=9; higher α_j involving 5- and 7-cycles are not asserted invariant.

Exhaustive contact-bank check: all 64 internal boards, all 16^r external contact lists r=0,1,2,3. Since λ changes depend only on changed triples, the outside internal edges are irrelevant. Exactly 279,616 checks, 1,296 accepted lists, of which 336 have mixed contacts. A separate seeded sample of 10,000 nine-site boards found 133 actual λ-preserving four-reversals; none changed α3, consistent with the theorem. This classifies actual contact conditions, not just the archival score pattern (1,1,2,2).

## Replay

Independent literal verification of the ten witnesses:
```js
function verify(A){let n=A.length,L=[],C=[],by=Array(n+1).fill(0);function dfs(s,v,m,d){if(d>=3&&d%2&&(A[v]>>s&1)){C.push(m);by[d]++}for(let x=s+1;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))dfs(s,x,m|(1<<x),d+1)}for(let s=0;s<n;s++)dfs(s,s,1<<s,1);
let a2=0,a3=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j])){a2++;for(let k=j+1;k<C.length;k++)if(!(C[k]&(C[i]|C[j])))a3++}
let scores=A.map(x=>x.toString(2).replace(/0/g,"").length).sort((a,b)=>a-b),hist=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=A[i]>>j&1,t=0;for(let k=0;k<n;k++)if(k!==i&&k!==j&&(a?(A[j]>>k&1)&&(A[k]>>i&1):(A[i]>>k&1)&&(A[k]>>j&1)))t++;hist[t]++}let reach=Array.from({length:n},(_,i)=>{let r=1<<i;for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(r>>k&1)r|=A[k];return r});let H=0;function path(v,m){if(m===(1<<n)-1){H++;return}for(let x=0;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))path(x,m|(1<<x))}for(let i=0;i<n;i++)path(i,1<<i);return {A,scores,hist,by,a:[C.length,a2,a3],H,strong:reach.every(x=>x===(1<<n)-1)}}
console.log([[310,300,208,165,330,468,267,339,12],[456,53,409,34,361,69,398,58,170],[146,196,177,327,170,139,309,72,183],[276,141,216,289,202,151,171,9,246],[496,153,259,405,132,94,30,356,114],[454,168,66,117,263,277,178,316,78],[492,153,218,304,385,86,410,40,166],[144,229,41,195,46,393,181,276,95],[410,364,193,388,46,13,185,306,116],[174,176,282,418,457,84,271,356,35]].map(verify));
```
Complete four-contact bank:
```js
let checks=0,accepted=0,nonmodule=0,types={};
for(let bits=0;bits<64;bits++){let A=Array(4).fill(0),ix=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){if(bits>>ix++&1)A[a]|=1<<b;else A[b]|=1<<a}
let L=[],good=[];for(let mask=0;mask<16;mask++){let d=Array(6).fill(0),v=Array(4).fill(0),h=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){if((mask>>a&1)!==(mask>>b&1)){let cyc=(mask>>a&1)?(A[a]>>b&1):(A[b]>>a&1),delta=1-2*cyc;d[h]=delta;v[a]+=delta;v[b]+=delta}h++}L.push({d,v});if(mask!==0&&mask!==15&&v.every(x=>x===0))good.push(mask)}
if(good.length!==0&&good.length!==2)throw Error("partition nonunique");
for(let r=0;r<=3;r++)for(let w=0;w<16**r;w++){let m=w,contacts=[],sum=Array(6).fill(0),ok=true;for(let i=0;i<r;i++){let x=m%16;m=Math.floor(m/16);contacts.push(x);if(L[x].v.some(y=>y))ok=false;L[x].d.forEach((y,k)=>sum[k]+=y)}ok=ok&&sum.every(x=>x===0);let mixed=contacts.filter(x=>x!==0&&x!==15),pred=!mixed.length||(good.length===2&&mixed.every(x=>good.includes(x))&&mixed.filter(x=>x===good[0]).length===mixed.filter(x=>x===good[1]).length);if(ok!==pred)throw Error([bits,w,r]);checks++;if(ok){accepted++;if(mixed.length)nonmodule++;types[r]=(types[r]||0)+1}}
}
console.log({checks,accepted,nonmodule,types});
```

Archive and peer lenses:
- [Cycle multiplicity versus vertex sets](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/cycle_multiplicity.py): all witnesses count directed cycles, not merely supports.
- [Master cycle-packing polynomial](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/07-reflections/the-master-cycle-packing-polynomial.md): two evaluations collapse the level-sum register; the triangle-only local bijection does not preserve every length-typed read.
- [One-apex intercyclic rays](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md): single- and double-feedback words retain physical contacts, whereas the present block reversal needs the exact balanced 2+2 seam.
- [Peer odd-card observer](https://github.com/eliottcassidy2000/each-problem/commit/5b8503c73b3bfff0115530fb9447c238b6eeb64d) retains marked cyclic supports that both scalar reads and our unmarked histogram forget. The [peer fixed H and Z repair](https://github.com/eliottcassidy2000/each-problem/commit/fab1347f8baf72c33f3a29afd21faafb2d0c6ca5) likewise needs two separate physical readings, not polynomial equality.
