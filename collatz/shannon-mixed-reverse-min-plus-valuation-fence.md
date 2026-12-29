# Mixed signed reverse Collatz: uniform min-plus 19/11 valuation tariff

This is a separate relaxation of the original Collatz inverse search, inspired by Fermat's [six-exponent original plus-rail bound](https://github.com/eliottcassidy2000/each-problem/commit/92b87454e2f92ef3bcd490399331a5294183e554), [unique-fork lifetime](https://github.com/eliottcassidy2000/each-problem/commit/ec11475a6292d13deabfc08b305491e7e29956c3), our [forward signed intervention](https://github.com/eliottcassidy2000/each-problem/commit/4456c39ba9e0333cbfcece0f3bc34dc4237d98d4) and [two-cost maximum pressure](https://github.com/eliottcassidy2000/each-problem/commit/0ed02a69edd6dce27d9ec2ab6a90c5b0e3970820).

Let y be positive odd and a unit modulo3. Allow a literal inverse x=(2^k y-s)/3, k in {1,2,3,4}, s in {+1,-1}; s is uniquely forced by 2^k y modulo3. Require x itself a unit mod3. A legal child is automatically positive odd. A path uses total halving exponent K_r and number B_r of minus-sign steps.

**Theorem:** Every such y admits an infinite mixed inverse history with EVERY prefix (indeed every consecutive subblock) satisfying each of the following bounds, as separate strategies:
- 11K_r <=19r+40, i.e. average exponent at most 19/11 asymptotically.
- 4K_r<=7r+12.
- 4K_r+2B_r<=8r+10.
The first improves the 7/4 numerical target in this reverse mixed-sign relaxation. The third charges the actual minus departures, not the parity of k or the number of successive sign changes.

Certificate: take L=3^9=19683. For each unit residue y mod L, include all three lifts Y=y+tL (t=0,1,2). The sign and each valid child residue are exactly determined. For parameters N,D,B, seek integer potential w on unit residues satisfying
```
min_valid_k [D k + B 1_(s=-1) - N + w(child)] <= w(y)
```
at every lift. Starting w=0, iterate the pointwise maximum of zero and the worst-lift minimum. At the stated parameters the iteration converges in finite time; directly check the final 39,366 integer row inequalities for each. Then choose a minimizing child for each actual endpoint and telescope the inequalities; every segment has total cost <=N r + max w−min w. Every step remains legal over positive integers, so the strategy yields an infinite history without a 3-adic-to-positive lifting assumption.

For 19/11 the maximum is 40, reached by iteration52; for 7/4 maximum12, iteration20; for (N,D,B)=(8,4,2) maximum10, iteration26. Since w>=0 these maxima suffice uniformly. Other successful configurations and lower candidate attempts:
```json
[
  {
    "N": 17,
    "D": 10,
    "B": 0,
    "done": false,
    "last": 84,
    "bad": 2740,
    "maxEx": 2,
    "it": 200
  },
  {
    "N": 12,
    "D": 7,
    "B": 0,
    "done": false,
    "last": 41,
    "bad": 2422,
    "maxEx": 1,
    "it": 200
  },
  {
    "N": 19,
    "D": 11,
    "B": 0,
    "done": true,
    "last": 40,
    "bad": 0,
    "maxEx": 0,
    "it": 52
  },
  {
    "N": 33,
    "D": 19,
    "B": 0,
    "done": true,
    "last": 68,
    "bad": 0,
    "maxEx": 0,
    "it": 63
  },
  {
    "N": 7,
    "D": 4,
    "B": 0,
    "done": true,
    "last": 12,
    "bad": 0,
    "maxEx": 0,
    "it": 20
  },
  {
    "N": 8,
    "D": 4,
    "B": 1,
    "done": true,
    "last": 9,
    "bad": 0,
    "maxEx": 0,
    "it": 26
  },
  {
    "N": 9,
    "D": 4,
    "B": 2,
    "done": true,
    "last": 1,
    "bad": 0,
    "maxEx": 0,
    "it": 2
  },
  {
    "N": 8,
    "D": 4,
    "B": 2,
    "done": true,
    "last": 10,
    "bad": 0,
    "maxEx": 0,
    "it": 26
  },
  {
    "N": 9,
    "D": 4,
    "B": 3,
    "done": true,
    "last": 9,
    "bad": 0,
    "maxEx": 0,
    "it": 25
  },
  {
    "N": 10,
    "D": 4,
    "B": 4,
    "done": true,
    "last": 2,
    "bad": 0,
    "maxEx": 0,
    "it": 2
  }
]
```
A nonstabilized iteration is not an impossibility proof for the rates below19/11. The result only states the verified upper tariffs.

Literal height consequence: along the first strategy, let rho=2^(19/11)/3>1, C=2^(40/11). From any block endpoint y_r <= C rho^r y_0+(C/3)(rho^r-1)/(rho-1), by solving the affine recursion and applying the segment tariff to each tail product. Thus every positive unit has a signed backward history of uniformly small exponential height, with base about 1.104. This is a one-history upper bound, not a claim of distinct descendants at every depth. It does NOT certify original plus-only Collatz or that a forward fixed positive seed has deterministic average halving >=7/4. Reversing a mixed-sign route changes the actual map at marked steps.

Exact replay:
```javascript
const L=3**9,cfg=[[17,10,0],[12,7,0],[19,11,0],[33,19,0],[7,4,0],[8,4,1],[9,4,2],[8,4,2],[9,4,3],[10,4,4]];
let E=new Int32Array(L*3*4),sg=new Uint8Array(L*4);
for(let y=1;y<L;y++)if(y%3)for(let k=1;k<=4;k++){let s=(2**k*y)%3===1?1:-1;sg[y*4+k-1]=s<0?1:0;for(let t=0;t<3;t++)E[(3*y+t)*4+k-1]=((2**k*(y+t*L)-s)/3)%L}
let res=[];for(let [N,D,B] of cfg){let w=new Int32Array(L),v=new Int32Array(L),last=0,done=false,it=0;function calc(y,t){let m=1e9;for(let k=1;k<=4;k++){let z=E[(3*y+t)*4+k-1];if(z%3)m=Math.min(m,D*k+B*sg[y*4+k-1]-N+w[z])}return m}
for(let iter=0;iter<200;iter++){it=iter+1;let mx=0,changed=0;for(let y=1;y<L;y++)if(y%3){let z=Math.max(0,calc(y,0),calc(y,1),calc(y,2));v[y]=z;mx=Math.max(mx,z);if(z!==w[y])changed++}let tmp=w;w=v;v=tmp;last=mx;if(!changed){done=true;break}}
let bad=0,maxEx=-1e9;for(let y=1;y<L;y++)if(y%3)for(let t=0;t<3;t++){let slack=calc(y,t)-w[y];if(slack>0)bad++;maxEx=Math.max(maxEx,slack)}res.push({N,D,B,done,last,bad,maxEx,it})}
console.log(res)
```

Archive lenses: [literal cubic address isometry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md), [signed Cayley gate](https://github.com/eliottcassidy2000/each-problem/commit/bf12b637281d5b5f4acda75f194984fdae2457d4), [ternary atom martingale](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/collatz-forward-entropy-ternary-atom-martingale-sharpening.md). Max-sum pressure and min-plus chosen history are different information reads, and forward direction is separate. A useful next test is a lexicographic budget minimizing departures first, then valuation cost, to isolate whether plus-only joins can replace each marked sign change.
