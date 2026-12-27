# The first strict latest-word failure is at 977 odd marks

For the [paired carry product on first multiplicative-crossing words](https://github.com/eliottcassidy2000/math/commit/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b), the latest ballot word is **not** always optimal. At r=977 odd marks and k=1549 steps, the unique minimizing word moves just zero-based odd mark j=665 from position 1054 to 1053. Its product is smaller than the latest-word product by about 1.8638785×10^−8 relatively. Exhausting all product-minimizing candidates by exact integer arithmetic certifies no strict failure for 1≤r≤976.

The new reduction makes this check short: only one possible lift per mark matters, so there are at most r−1 product candidates instead of a quadratic number. This does not shrink the whole supported frontier for arbitrary linear objectives.

## Why a product minimum uses at most one lift

Let β=log₂3, φ_j={βj}, and h_j=βj−i_j. Then h_j ranges through φ_j plus an integer from 0 up to floor(βj)−j. In particular h_0=0, h_1=φ_1; all j≥2 allow at least one extra lift. The known center formula reduces the product minimization to minimizing Σ cosh((ln 2)(h_j−c)) over c and the legal lifts. For fixed c the nearest legal lift for each mark simultaneously gives legal increasing positions: rounding and the two clamps all increase by at least one per mark.

A global minimizing center must have c≥0 since all h_j≥0. If c≥3/2, replace it by c−1. For every h_j above its lowest lift also decrease h_j by one, preserving its distance exactly. For h_j already at its lowest lift φ_j<1, keep it: its distance to c−1 is no greater because φ_j<c−1/2. The h_0=0 term improves strictly. These choices lie in the per-mark allowed ranges, so the nearest-lift legal word for the new center has cost no greater. Hence a minimizing c is <3/2.

On [0,3/2) each j≥2 changes from the lowest lift to the next at just one threshold φ_j+1/2; a second threshold is outside. The two fixed marks do not move. Thresholds are distinct because β is irrational. Thus it suffices to start with the latest word and raise the first u eligible debts, in order of increasing φ_j, for u=0,…,r−2. Absolute products can be compared exactly via positive integers. In particular rank those phases by 3^j/2^floor(βj), avoiding numerical logarithms.

## Exact replay including the first strict switch

```js
const R=977,P=[1n],I=[0],L=[];
for(let j=1;j<=R;j++){P[j]=P[j-1]*3n;I[j]=P[j].toString(2).length-1;}
const cut=(j,l)=>{
  const x=P[j]<<BigInt(I[l]),y=P[l]<<BigInt(I[j]);
  return x<y?-1:x>y?1:0;
};
let C=0n,D=0n,K=0;
for(let r=1;r<=R;r++){
  const j=r-1,k=I[r]+1;
  C=3n*C+(1n<<BigInt(I[j]));
  D=(D<<BigInt(k-K))+(P[j]<<BigInt(k-1-I[j]));K=k;
  if(j>=2){
    let l=0,h=L.length;
    while(l<h){let m=(l+h)>>1;if(cut(L[m],j)<0)l=m+1;else h=m;}
    L.splice(l,0,j);
  }
  let a=C,b=D,best=C*D,win=0,multiplicity=1;
  for(let q=0;q<L.length;q++){
    const i=L[q];
    a-=P[r-1-i]<<BigInt(I[i]-1);
    b+=P[i]<<BigInt(k-1-I[i]);
    const v=a*b;
    if(v<best){best=v;win=q+1;multiplicity=1;}
    else if(v===best)multiplicity++;
  }
  if(r<R&&win)throw Error("earlier failure");
  if(r===R&&(k!==1549||win!==1||L[0]!==665||I[665]!==1054||multiplicity!==1))
    throw Error("incorrect first switch");
  if(r===R&&!(C*D-best>0n))throw Error("no strict improvement");
}
```

No assumption that the latest word gives an actual positive-orbit descent is used. The result concerns the exact finite dual-carry optimizer among legal first multiplicative-crossing words. The prior sharp asymptotic product constant is unaffected.
