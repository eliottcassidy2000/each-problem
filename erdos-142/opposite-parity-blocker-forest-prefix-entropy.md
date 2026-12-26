# Opposite-parity blocker forests have a computable depth exponent

This sharpens [the finite binary-forest characterization](https://github.com/eliottcassidy2000/each-problem/commit/57bed84a3e59243ed1be29188291e1cdfeaa8d30) for a right-fringe pair of opposite parity. It does not estimate how frequently large or small trees occur in actual interval maximizers.

Let W_h be the largest number of length-h strings whose occupied prefixes at **each** equal length, interpreted as binary integers (leading zeros retained), contain no nonconstant 3-AP. The largest possible width at depth h of a component of the literal blocker graph is exactly W_h. To see the upper bound, for old root r and exterior marks x,x+d with d odd, the address u at depth h has position x−2^h(x−r)−du. Conversely take d=1, x−r=M>2^(h+1), and make x large enough that all old positions are nonnegative. Place exactly the prescribed tree vertices at these coordinates and choose the right endpoint N=r+1. A mixed-depth AP would have a nonzero coefficient of M, because 2^i+2^k=2·2^j implies i=j=k. The address error has size <2^(h+1). A blocker similarly forces the child depth to be exactly the parent depth plus one and the child address to be 2u or 2u+1. Thus the realization adds neither bonus edges nor old APs.

## All-depth bounds and their inverse

Every prefix at depth h roots a legal suffix tree, so W_(h+k)≤W_h W_k. There is also a lower bound with just one separator:
    
    W_(h+k+1) ≥ W_h W_k.

Take optimal banks of lengths h,k and concatenate independently chosen words with a zero before the second word. At any intermediate depth after the separator, the tail has t bits, begins with zero, and lies in [0,2^(t−1)). If three addresses form an AP, the tail defect (first + third − 2·second) is a multiple of 2^t and has absolute value <2^t. It vanishes. By legality of the two prefix banks, both the heads and tails coincide. Before the separator legality is automatic. The same argument repeats at every block.

It follows that the limit γ=lim_h W_h^(1/h) exists by subadditivity of log W_h, and for every h≥1
   
    W_h^(1/(h+1)) ≤ γ ≤ W_h^(1/h).

For the lower bound, repeat the h-bit bank with one separator between blocks. The two log bounds differ by at most log(2)/(h+1), so exhaustive finite enumeration calculates γ to any prescribed precision, without a claim that the computation is efficient. A component of height H has at most Σ_(h≤H) W_h vertices. In an old interval [0,N), a root r also obeys H≤floor(log₂(x/(x−r))). This gives a physical size bound for each component, not a lower bound on the mass of cheap roots.

## Exact six-level bank

The widths at levels 0 through 6 are 1,2,3,4,7,10,15. At level four the naïve use of r₃(8) and one unconstrained binary step gives eight instead of seven. The six-level bound gives W_h≤15^floor(h/6) W_(h mod 6). The exponent is at most 15^(1/6)=1.5704178…, improving the previous 4^(1/3)=1.5874010…, and at least 15^(1/7)=1.4723567…. A witness at six levels is {0,1,3,10,11,14,15,40,41,44,45,56,57,60,61}. Its prefixes need not maximize the width at earlier levels. Two copies each with a leading zero give 225 leaves at depth 14. The corresponding actual old interval example has 641 old vertices and 640 blocker edges; direct checks confirm precisely the claimed tree and no old 3-AP.

The replay below enumerates every admissible mask through five bits and then bounds the sixth-bit maximum by exact branch-and-bound. Each extension enumerates the two children of each occupied prefix; the positive-step AP tests can wait until their largest entry is inserted. Omitting the final bound would give the same search without pruning.

```javascript
const bit=i=>1n<<BigInt(i);
let parents=[1n];
const widths=[1], sizes=[1];
for(let h=1;h<=6;h++){
  const n=1<<h, seen=new Set();
  const ban=Array.from({length:n},()=>[]);
  for(let i=0;i<n;i++)for(let d=1;i+2*d<n;d++)
    ban[i+2*d].push(bit(i)|bit(i+d));
  let best=0;
  const entries=(p,m)=>Array.from({length:m},(_,i)=>i).filter(i=>p&bit(i));
  if(h===6)parents.sort((a,b)=>entries(b,n/2).length-entries(a,n/2).length);
  for(const p of parents){
    const v=entries(p,n/2).flatMap(i=>[2*i,2*i+1]);
    if(h===6&&v.length<=best)break;
    function visit(j,mask,k){
      if(h===6&&k+v.length-j<=best)return;
      if(j===v.length){best=Math.max(best,k);if(h<6)seen.add(mask);return;}
      const i=v[j];
      if(ban[i].every(b=>(mask&b)!==b))visit(j+1,mask|bit(i),k+1);
      visit(j+1,mask,k);
    }
    visit(0,0n,0);
  }
  widths.push(best);
  if(h<6){parents=[...seen];sizes.push(seen.size);}
}
if(String(widths)!=="1,2,3,4,7,10,15"||String(sizes)!=="1,4,13,82,1322,80543")
  throw Error("prefix bank");
const D=[0,1,3,10,11,14,15,40,41,44,45,56,57,60,61];
const leaves=D.flatMap(x=>D.map(y=>128*x+y));
const M=1<<16,x=(M+1)*(1<<14),N=x-M+1;
const A=Array.from({length:15},(_,h)=>[...new Set(leaves.map(v=>v>>(14-h)))]
  .map(u=>x-M*(1<<h)-u)).flat().sort((a,b)=>a-b);
const occupied=new Set(A);
let edges=0;
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const c=2*A[j]-A[i];
  if(occupied.has(c))throw Error("old AP");
  if(c===x||c===x+1)edges++;
}
if(A[0]<0||A.at(-1)>=N||A.length!==641||edges!==640)throw Error("literal tree");
```

A next question for the asymptotic program is whether the depth distribution on a plateau lets one control a common deletion cover at many named pairs. The individual tree bound works for every old AP-free set but, by itself, does not bound such a many-pair distribution. The two signed power means and the fixed-length equivalent remain open.

Archive lenses: [ternary tile inflation](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) suggests the repeated local bank, [even-shell Smith digits](https://github.com/eliottcassidy2000/math/commit/f6ba75322919fd98361ad50ad3c25d034b424ae0) separate a layer from its parent projection, and [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) suggests keeping the exact residual before gluing. The [peer's literal affine exchange pattern](https://github.com/eliottcassidy2000/each-problem/commit/f107c98c0f7d29f1ecde993df492bc0e6a5eb043) is a complementary application of a named upper-level coefficient with an explicitly checked lower-order integer error.
