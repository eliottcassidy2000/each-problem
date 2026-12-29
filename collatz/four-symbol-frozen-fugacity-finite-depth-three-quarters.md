# Full-target four-symbol pressure at q=3/4: exact finite-frozen bank

Complement [Gauss's all-depth golden interval](https://github.com/eliottcassidy2000/each-problem/commit/d10c7d35b06f41fa6ad047f576ccfc80f01d8416) by retaining every newly exposed trit jointly over all history branches, instead of maximizing each branch's fresh lift independently.

For the ordinary plus unit inverse rule k∈{1,2,3,4}, let W_r(y)=q^-r Z_r(q,y) where Z sums q^(total halvings). Set q=3/4. The full exact residue recurrence on units modulo 3^(r+1) gives max_y W_r(y)=25/16 for every r=1,...,13. Here is a pure BigInt replay; the integer scaling is 64^r:
```js
let w=[0n,1n,1n],L=3,sc=1n,co=[64n,48n,36n,27n];
for(let r=1;r<=13;r++){
 let v=Array(3*L).fill(0n),ma=0n;sc*=64n;
 for(let y=1;y<3*L;y++)if(y%3){
  let k=y%3===1?2:1,x=(2**k*y-1)/3%L,z=(4*x+1)%L;
  v[y]=co[k-1]*w[x]+co[k+1]*w[z];
  if(v[y]>ma)ma=v[y];
 }
 if(16n*ma!==25n*sc)throw Error("finite max");
 w=v;L*=3;
}
```
The residue recurrence is exact because division by one factor 3 consumes precisely the extra trit in the target; both children inherit the same chosen y. Every finite maximizing residue has arbitrarily large positive odd representatives.

There is an all-depth lower bound W_r>=1+q² for the supremum at every q>0: choose y+1=c*3^r mod3^(r+1), with c=1 for odd r and 2 for even r. Along the first r-1 all-1 edges all earlier high-precision vertices are -1 mod9, so no long unit branch survives. The final parent is 2 mod9 and both unit predecessors are available. Thus the normalized weight is exactly 1+q² along this family. At q=3/4 it attains the finite maxima above.

By submultiplicativity, the depth-13 result implies all-depth maximal exponential rate <= (3/4)*(25/16)^(1/13) and >=3/4, but **does not prove pressure freezing at q=3/4**. A finite bank with adversarial independent lifts may overcount because the actual descendants share future trits; the exact finite replay avoids that relaxation. The next challenge is to prove a uniform bound on the normalized actual bank, or find a deeper violation.
