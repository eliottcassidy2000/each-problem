# Transfer 801: S25 random Farey hunt replaced by exact height-60 certificate

Named source index 3083, kind-pasteur:2026-07-06:s25. Read [the actual program](https://github.com/eliottcassidy2000/math/blob/7b14da2cb9fc51fb86fa0ef0923740ed39599bc6/04-computation/lrc_sternbrocot_gap_hunt_kps_S25.py), [output](https://github.com/eliottcassidy2000/math/blob/7b14da2cb9fc51fb86fa0ef0923740ed39599bc6/05-knowledge/results/lrc_sternbrocot_gap_hunt_kps_S25.out) and [reflection](https://github.com/eliottcassidy2000/math/blob/7b14da2cb9fc51fb86fa0ef0923740ed39599bc6/07-reflections/the-gap-values-are-a-stern-brocot-tree-and-the-census-was-blind-kps-S25.md). Its 199,828 randomly generated divisibility-rich samples were not exhaustive, so its assertion of an empty gap through height 45 did not follow from that code. Also the generator requires distinct representatives of the six divisibility demands, even when one speed could satisfy multiple demands.

The Farey denominator lever sharpens slightly: for distinct positive integer speeds, at any global maximum M<1/2 of min_v ||vt||, at least two different tent functions tie there, one with increasing slope and one decreasing. Indeed no individual tent has a strict local maximum below 1/2 and the minimum of the active slopes on the right (maximum on the left) must have opposite signs. Thus (v+w)t is integral for distinct binding speeds v,w. If M=c/q is in lowest terms, the denominator of t is a multiple of q, and therefore q divides v+w. Moreover if t=a/b is reduced and v,w bind at M=c/q then gcd(v,b)=gcd(w,b)=b/q. In particular q<=2H-1. Since (1/13,2/25) consists of Farey descendants with q=13u+25v>=38, u,v positive coprime, the first possible height is 20 rather than 19. This is only a necessary bound.

**Exact stronger finite result.** For twelve distinct positive integer speeds up to 60, every set except a dilation d{1,...,12}, 1<=d<=5, admits a rational t with clearance >=2/25. For the five dilations M=1/13, by the circular pigeonhole principle on 0,t,...,12t and t=1/13 (scale by d). Hence the gap is truly empty through height 60.

Proof by exact finite hitting-set recursion. For every reduced a/q, 2<=q<=2H, 1<=2a<=q, create its bad mask B={v<=H: 25 min(av mod q, q-av mod q)<2q}. A set with no such witness must hit every B. Deduplicate masks, sort in increasing cardinality, remove every superset of an earlier retained mask. Maintain chosen V, available A, unhit masks R. If some R intersects A trivially no hit is possible. A greedily selected bank of pairwise disjoint R intersections with A gives a literal lower bound on additional speeds. If it exceeds remaining capacity, reject. Otherwise branch on a smallest R intersection. Among its elements choose the first selected element as the child; in successive branches exclude all previous elements of that intersection. Every completion hits that intersection, so appears in exactly one child. Stop when all masks hit; each terminal selected set potentially allows arbitrary extra speeds, so we record its size too. Here all leaves have size exactly 12. This argument neither assumes coverage by the AP nor filters out a family having only shared divisibility representatives.

Exact replay:
H | unique masks | minimal masks | recursion nodes | leaves
45 | 786 | 288 | 25892 | 3
50 | 965 | 372 | 130037 | 4
60 | 1390 | 535 | 670511 | 5

All leaves are the indicated dilations. Partial height-75 run was stopped at 45 seconds and is NOT evidence of completeness.

```js
for(const H of [45,50,60]){
 const k=12, all=(1n<<BigInt(H))-1n, gcd=(a,b)=>b?gcd(b,a%b):a;
 const pop=x=>{let c=0;while(x){x&=x-1n;c++}return c};
 let rowmap=new Map();
 for(let q=2;q<=2*H;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
  let r=0n;for(let v=1;v<=H;v++){let y=a*v%q;if(25*Math.min(y,q-y)<2*q)r|=1n<<BigInt(v-1)}
  if(!rowmap.has(r))rowmap.set(r,[a,q]);
 }
 let orig=[...rowmap.keys()].map(x=>[x,pop(x)]).sort((a,b)=>a[1]-b[1]),rows=[];
 for(const [a] of orig)if(!rows.some(b=>(a&b)===b))rows.push(a);
 let nodes=0,sols=[];
 function rec(V,A,R,n){
  nodes++;if(!R.length){sols.push([V.toString(),n]);return}
  if(n>=k||pop(A)<k-n)return;
  let best=0n,c=H+1,packed=0n,lower=0;
  for(const r of R){const s=r&A,u=pop(s);if(!u)return;if(u<c){c=u;best=s}
   if(!(s&packed)){packed|=s;lower++;if(n+lower>k)return}}
  let nextA=A;
  while(best){let b=best&-best;best^=b;nextA^=b;rec(V|b,nextA,R.filter(r=>!(r&b)),n+1)}
 }
 rec(0n,all,rows,0);
 console.log(H,rowmap.size,rows.length,nodes,sols)
}
```

Archive analogues: [Stern-Brocot regime recursion](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lrc_regimes_stern_brocot_recursion_opus_20260630.py), [disjoint physical-fault witness lower bound](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/hardy-gilbreath-row73-physical-fault-three-witness-lower-bound.md), [minimal compulsory-prime hitting-set branch](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/cauchy-crypto056-joint-wheel-compulsory-prime-hitting-set.md). The [translated AP observer obstruction](https://github.com/eliottcassidy2000/each-problem/commit/28172af47368fd4ccdcc2fe8783b41ee24fef242) illustrates why the actual speed labels and observer are indispensable in these masks. This result is a bounded exhaustion, not proof of the spectral gap for unbounded heights or general LRC.
