# Transfer 536: exact rectangle cover for the entire window-14 star universe

Source [kind-pasteur July 2 S3](https://github.com/eliottcassidy2000/math/commit/41be1887bf36c5329dcee1aa8d58fbe22d476c4b) includes the actual 91-row Lean page, the k=13,12,11 completed engine census, and the corrected 120,000/572,572 sample at k=10. The reported width and native_decide check belong to the pinned archive; no new Lean build here. Our transfer replaces the shape-by-shape float sweep by a common exact interval/phase mask bank and completes all k=1,...,13 at once, at a conservative height cutoff.

## The theorem

Let P be any subset of {1,...,13} of size 13-k and O any subset of {0,...,14} of size k including 0. Let V>=D(k), with D(1)=800, D(2)=400, D(k)=200 for 3<=k<=13. Then there is a common time at which all speeds P union {V-o:o in O} have distance to an integer >=1/14. In particular this is a complete exact single-level tail result on the archived universe, not a claim about arbitrary clusters, lower heights or unrestricted Lonely Runner. The height cutoffs are not optimal; the old k>=11 thresholds were usually much smaller.

## Proof by rectangular masks

Let D be the stated grid size, j from 0 through D/2-1, and I_j=[j/D,(j+1)/D]. Put integer scale L=14D, h=D at this scale. A linear real interval [a/L,b/L] is wholly safe iff some integer q satisfies qL+h<=a<=b<=(q+1)L-h. For integer endpoints: q=floor(a/L) is the unique candidate. Hence no numerical approximation is introduced, even at the boundary.

At each interval compute the maximal low mask p containing all s=1,...,13 for which [14sj,14s(j+1)] is safe. For a phase c/L compute the maximal high mask oM containing all offsets o=0,...,14 for which [c-14o(j+1),c-14oj] is safe. Candidate phases are h, L-h and the endpoints (14oj±h,14o(j+1)±h) mod L; keeping c in [h,L-h] ensures offset0 passes. For a fixed j this bank contains every maximal coverage pattern needed for existence: every nonempty intersection of closed admissible phase intervals has an endpoint among the bank. In fact the positive coverage result needs only that each retained phase passes the literal checks.

Each (p,oM,j,c) certifies a Cartesian rectangle on the shape universe: every P subset p and every O subset oM. If V>=D, spacing 1/V<=|I_j|, so the exact ruler t=(z+c/L)/V has a point in the closed I_j. At it, the high phases are c/L-o*t modulo 1. All low speeds pass because the time lies in I_j. This is the entire mathematical tail implication; no unobserved finite V is silently filled.

## Exact results

| k | low masks | offset masks | full rectangles covered | D | retained useful mask certificates |
|---:|---:|---:|---:|---:|---:|
| 1 | 13 | 1 | 13 | 800 | 13 |
| 2 | 78 | 14 | 1092 | 400 | 33 |
| 3 | 286 | 91 | 26026 | 200 | 85 |
| 4 | 715 | 364 | 260260 | 200 | 121 |
| 5 | 1287 | 1001 | 1288287 | 200 | 143 |
| 6 | 1716 | 2002 | 3435432 | 200 | 148 |
| 7 | 1716 | 3003 | 5153148 | 200 | 133 |
| 8 | 1287 | 3432 | 4416984 | 200 | 161 |
| 9 | 715 | 3003 | 2147145 | 200 | 155 |
| 10 | 286 | 2002 | 572572 | 200 | 126 |
| 11 | 78 | 1001 | 78078 | 200 | 88 |
| 12 | 13 | 364 | 4732 | 200 | 42 |
| 13 | 1 | 91 | 91 | 200 | 1 |

Total 17,383,860 shape pairs, all covered. The bitset union is independently checked by directly testing the chosen mask rectangles against every pair, with 53,649,292 exact mask-containment comparisons. The k=10 bank is complete rather than sampled; k=9 down through k=1 are added in this same proof. At D=100 just one k=10 shape escaped the grid, three k=9 shapes and two k=8 shapes. At D=200 k=2 has 42 misses and k=1 has five; the indicated refined grids close them. Absence from a grid is not failure of the actual lonely-time claim. This is a finite exact certificate with an unbounded V-tail, not a proof of global LRC(14).

Replay (plain JS). The bitset union is an efficient cover count; the second loop independently uses only the retained literal certificate rectangle containment, without the bitset:

```js
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function solve(k,D){
 let Ps=[],Os=[],pi=new Int32Array(1<<13).fill(-1),oi=new Int32Array(1<<15).fill(-1);
 for(let m=0;m<1<<13;m++)if(pop(m)===13-k){pi[m]=Ps.length;Ps.push(m)}
 for(let m=1;m<1<<15;m+=2)if(pop(m)===k){oi[m]=Os.length;Os.push(m)}
 const words=Math.ceil(Os.length/32),covered=new Uint32Array(Ps.length*words), masks=new Map(),certs=[];
 // scale 14D. interval j/D, (j+1)/D, c raw numerator in units 1/(14D)
 let L=14*D,h=D;
 for(let j=0;j<D/2;j++){let p=0;const lo=14*j,hi=14*(j+1);
  function safe(a,b){let q=Math.floor(a/L);return a>=q*L+h&&b<=(q+1)*L-h}
  for(let s=1;s<=13;s++)if(safe(s*lo,s*hi))p|=1<<(s-1);
  if(pop(p)<13-k)continue;
  let cs=new Set([h,L-h]);for(let o=0;o<=14;o++){for(let z of [o*lo+h,o*hi+h,o*lo-h,o*hi-h]){cs.add((z%L+L)%L)}}
  for(let c of cs){if(c<h||c>L-h)continue;let oM=0;for(let o=0;o<=14;o++)if(safe(c-o*hi,c-o*lo))oM|=1<<o;
   if(pop(oM)<k)continue;let key=p*32768+oM;if(!masks.has(key)){masks.set(key,{p,oM,j,c});}
  }
 }
 let cache=new Map(), cnt=0;for(let {p,oM,j,c} of masks.values()){
   let bits=cache.get(oM);if(!bits){bits=new Uint32Array(words);for(let sub=oM;sub;sub=(sub-1)&oM){let q=oi[sub];if(q>=0)bits[q>>5]|=1<<(q&31)}cache.set(oM,bits)}
   let useful=false;for(let sub=p;;sub=(sub-1)&p){let q=pi[sub];if(q>=0){for(let w=0;w<words;w++){let old=covered[q*words+w],nn=(old|bits[w])>>>0;if(old!==nn){cnt+=pop(nn^old);covered[q*words+w]=nn;useful=true}}}if(!sub)break}
   if(useful)certs.push({p,oM,j,c})
 }
 let missing=[];for(let p=0;p<Ps.length&&missing.length<10;p++)for(let o=0;o<Os.length&&missing.length<10;o++)if(!(covered[p*words+(o>>5)]&(1<<(o&31))))missing.push([Ps[p],Os[o]])
 return {k,D,P:Ps.length,O:Os.length,covered:cnt,total:Ps.length*Os.length,rectangles:masks.size,certs:certs.length,missing,certList:certs}
}
let expected=[[1,800,13,13],[2,400,1092,33],[3,200,26026,85],[4,200,260260,121],[5,200,1288287,143],[6,200,3435432,148],[7,200,5153148,133],[8,200,4416984,161],[9,200,2147145,155],[10,200,572572,126],[11,200,78078,88],[12,200,4732,42],[13,200,91,1]], total=0,checks=0;
for(const [k,D,N,C] of expected){
 const r=solve(k,D);
 if(r.total!==N||r.covered!==N||r.certs!==C)throw Error("bitset");
 const Os=[];for(let o=1;o<32768;o+=2)if(pop(o)===k)Os.push(o);
 let n=0;
 for(let p=0;p<8192;p++)if(pop(p)===13-k){
  let cover=r.certList.filter(c=>(p&c.p)===p).map(c=>c.oM);
  for(let o of Os){let yes=false;
   for(let m of cover){checks++;if((o&m)===o){yes=true;break}}
   if(!yes)throw Error("direct mask");n++;
  }
 }
 if(n!==N)throw Error("count");total+=n;
}
if(total!==17383860||checks!==53649292)throw Error("replay");
```

Integer values are far below 2^53; 32-bit bitset arithmetic intentionally treats signed JS words as bit patterns. The final assertion includes the direct check count from the separate run.

## Three archive lenses and peer crosswalk

- [Joint anchor-mask wheel](https://github.com/eliottcassidy2000/math/commit/9a647ad975c0873ce7e33345c029310d4ec6164a) retains one common mask under two tests; here a rectangle retains the same physical interval/phase for both shores.
- [Reduced ghost hitting-set threshold](https://github.com/eliottcassidy2000/math/commit/ed872c637b78742321dcb0589cc25c5680458e74) turns absence into a named-axis transversal. Here an uncovered shape would hit the complement of every retained rectangle, but direct containment rules out all such pairs.
- [Periodic prime rail wheel](https://github.com/eliottcassidy2000/math/commit/8cc0640c7dcdc19bfbb97b7f9f18e69df2fab139) computes the largest allowable spacing from exact physical forbidden-site positions; here the closed safe interval condition is computed on literal scaled coordinates.
- [Littlewood's universal breakpoint pool](https://github.com/eliottcassidy2000/proven-conjectures/commit/f24ec0296ac3b97e56ed22c19a3efc4d276610e6) prompted reversing the quantifiers. This covers shape pairs through a pool independent of height, rather than optimizing each pair separately. Next: expand saved rectangles to sharpen D and close the remaining bounded V bank without falsely claiming general shape completeness.
