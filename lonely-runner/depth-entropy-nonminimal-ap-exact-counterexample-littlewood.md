# A loose speed set has lower covering-depth entropy than the arithmetic progression

Source [claude S602, HYP-2156](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68921-L68926). The exact covering-depth mean is fixed, but the archived conjecture that the arithmetic progression globally minimizes Shannon entropy of the depth distribution is false. It fails already at ten moving speeds and natural clearance 1/11.

Take A={1,2,...,10}, B={1,2,4,5,6,7,8,9,10,11}. Let Z_V(t)=#{v∈V:||vt||<1/11} and p_j(V)=μ{t:Z_V(t)=j}. Both tuples are primitive. At the common denominator D=304920, their exact integer depth masses (D p_j, j=0,...,10) are:

    A: [0,168696,96184,19250,4158,7392,1320,990,770,616,5544]
    B: [9744,123448,148628,5082,3234,6864,990,770,616,504,5040]

Both sum to D; the first moments in integer units are 554400, giving E Z=20/11 exactly. The arithmetic progression is floor-tight (the usual 11-point gap argument). The second set has positive strict safety mass 9744/D and hence M(B)>1/11. Nevertheless its entropy is strictly lower.

**Exact entropy comparison.** Divide both arrays and D by their common gcd2. For integer counts n_j summing to the same N, Shannon entropy with natural logarithms is
\[
H=\log N-\frac{\sum_{j:n_j>0}n_j\log n_j}{N}.
\]
Thus H(B)<H(A) iff product_j b_j^{b_j}>product_j a_j^{a_j}, omitting zeros. This is a pure integer comparison. The two products have bit lengths 2,371,486 and 2,370,526 respectively (a difference of 960 bits). Consequently the strict entropy ordering is exact, without a floating comparison or a grid approximation. The approximate entropies are H(A)=1.1572541255, H(B)=1.1528892826.

The following finite event sweep and integer product comparison reproduce the certificate:

```js
const A=Array.from({length:10},(_,i)=>i+1);
const B=A.filter(v=>v!==3).concat(11);
const D=304920;
function hist(V){
  let e=new Map();
  for(let v of V){
    const q=D/(11*v);
    if(!Number.isInteger(q))throw Error('denominator');
    for(let j=0;j<v;j++){
      const a=q*(11*j+1),b=q*(11*j+10);
      e.set(a,(e.get(a)||0)-1);
      e.set(b,(e.get(b)||0)+1);
    }
  }
  let h=Array(11).fill(0),d=10,last=0;
  for(let pos of [...e.keys()].sort((a,b)=>a-b)){
    h[d]+=pos-last;d+=e.get(pos);last=pos;
  }
  h[d]+=D-last;
  return h;
}
let a=hist(A),b=hist(B);
function product(v){
  let p=1n;
  for(let x of v){if(x%2)throw Error('gcd');x/=2;if(x)p*=BigInt(x)**BigInt(x)}
  return p;
}
if(a[0]!==0||b[0]!==9744||!(product(b)>product(a)))throw Error('certificate');

```

Why the event method is exact: each danger interval changes membership at rational endpoints (11j±1)/(11v), all on the common integer lattice. The depth starts at ten just to the right of zero, loses one at each positive right endpoint, gains one at each next left endpoint. Coinciding endpoints are aggregated before applying their net change; open versus closed endpoints have zero measure.

This counterexample separates the true zero-cell probability from an entropy aggregate. It also shows that low depth entropy is not even monotonically ordered between one canonical tight set and all loose sets. It does not contradict the first-moment law, nor does it settle any unrestricted Lonely Runner case. The relevant further search is the exact zero-cell, joint moment or named overlap structure, not a minimization of the Shannon scalar alone. Compare the prior [height-lift extremum obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/11ec544e0bb410697f3edf5181f7a11d3db9b7fb) and [CRT entropy rank distinction](https://github.com/eliottcassidy2000/proven-conjectures/commit/8da6ebeb791f64aa377c795c2527e1161d5cb0d4).
