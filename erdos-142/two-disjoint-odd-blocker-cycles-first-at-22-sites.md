# A single exterior pair can have two disjoint odd blocker cycles, first at 22 old sites

Use the same two-target buffered model as the [exact first-cycle classification](https://github.com/eliottcassidy2000/each-problem/commit/edf7dc9b343786477afd5eb46187fc6ce0502915). If A is AP-free, targets x,x+d are on its right, and Q=x−A has min Q>d, the graph has edges from q to 2q or 2q+d when the latter belongs to Q. The minimum cover of this graph is exactly the repair cost for inserting both targets.

The least number of old sites that can support two vertex-disjoint odd cycles is **22**. For d=32 the following two offset sets form an induced disjoint union C9 ⊔ C13:
    
```
36 72 104 120 144 240 272 288 576
37 58 74 106 116 148 232 244 464 488 960 976 1952
```

Their union is 3-AP-free. The first cycle runs 576,288,144,72,36,104,240,120,272,576. The second runs 1952,976,488,244,106,37,74,148,58,116,232,464,960,1952. Checking the two doubling edges at each smaller endpoint gives exactly 22 edges, so the cycles are induced and there are no cross edges. At x=1952 the old set A=x−Q lies in [0,1917), and the inserts 1952,1984 are both in the outer half of [1917,1985). The buffer min Q=36 exceeds d=32. The exact cover is 12 and the maximum matching is 10. In particular the uniqueness of the first nine-cycle does not cap the matching shortfall at one.

## Minimality and exact replay

The previous exact girth result rules out every cycle shorter than nine and the coexistence of two nine-cycles. For ≤21 old sites, the only remaining disjoint odd pairing is 9+11. The same four affine moves w/2,(w−1)/2,2w,2w+1 apply to normalized offsets w=q/d. At odd length the total exponent of 2 is odd and therefore nonzero, so a cyclic word has at most one fixed point. The code enumerates every cyclically reduced word, keeps distinct AP-free vertices all w≥1, and normalizes their rational coordinates. There are six nine- and 35 eleven-cycle sets; of the 210 mixed pairs, 72 have disjoint vertices, but all 72 unions contain a nonconstant 3-AP. This exclusion allows cross edges.

```js
const g=(a,b)=>b?g(b,a%b):Math.abs(a), inv=[2,3,0,1];
const AP=Q=>{
  const S=new Set(Q);
  return Q.some((a,i)=>Q.some((b,j)=>i<j&&S.has((a+b)/2)));
};
function census(n){
  const D=2**n,M=new Map();
  function go(w,Z){
    const [a,b]=Z.at(-1);
    if(w.length===n){
      if(inv[w[0]]===w.at(-1))return;
      let c=D-a,p=b;if(!c)throw Error("odd exponent");
      if(c<0){c=-c;p=-p;}
      const X=Z.slice(0,-1).map(([u,v])=>u*p+v*c);
      if(X.some(v=>v<D*c)||new Set(X).size!==n||AP(X))return;
      const h=X.reduce((s,v)=>g(s,v),D*c),d=D*c/h;
      const Q=X.map(v=>v/h).sort((u,v)=>u-v);
      M.set(d+"/"+Q.join(),{d,Q});return;
    }
    for(let k=0;k<4;k++)if(!w.length||inv[k]!==w.at(-1))
      go([...w,k],[...Z,k<2?[a/2,(b-k*D)/2]:[2*a,2*b+(k-2)*D]]);
  }
  go([],[[D,0]]);
  return [...M.values()];
}
const A=census(9),B=census(11);let dis=0;
if(A.length!==6||B.length!==35)throw Error("cycle shapes");
for(const {d,Q} of A)for(const {d:e,Q:R} of B){
  const Z=Q.map(v=>v*e).concat(R.map(v=>v*d));
  if(new Set(Z).size!==Z.length)continue;
  dis++; if(!AP(Z))throw Error("unexpected union");
}
if(dis!==72)throw Error("disjoint pairs");
const Z=[36,72,104,120,144,240,272,288,576,37,58,74,106,116,148,232,244,464,488,960,976,1952];
if(AP(Z)||Z.flatMap(v=>[2*v,2*v+32].filter(w=>Z.includes(w))).length!==22)
  throw Error("witness");
```

This establishes the first disjoint-cycle amplification, not the first possible gap of two among all graphs with overlapping cycles. The set A is prescribed, not asserted to be a maximum AP-free set in its ambient interval. No signed mean or fixed-length asymptotic follows.
