# The pure sixth forward-histogram mode mixes under the first regular inflation

Companion to [Cauchy's exact nine-founder forward histogram](https://github.com/eliottcassidy2000/each-problem/commit/99c08b1077ee6b029560bee384417267256eaa89). We test the same labeled cospectral founders, not a generic random cospectral example.

Let F_T(x)=sum over permutations x^(number of forward steps). On the two founders the difference is -6(1-x)^6(1+x)^2. Under inflation by directed triangles, N=27, the degree-six identity [302–304](https://github.com/eliottcassidy2000/each-problem/commit/2ff4d2eec1b111475a4c071e7b262d6456a12e3a) gives delta P6=-256*3^5/(27)_6 in the normalized Walsh coordinate. If the entire difference remained pure sixth mode, it would be C(1-x)^6(1+x)^20, with C=-256*3^5*21!/2^26=-47359844008351875. We disprove this already at x=0.

## A literal 18-register occupancy DP

Replace every founder by the 3-cycle. A permutation prefix retains the count (0,1,2,3) of visited vertices in each of the nine fibers, its last fiber i, and if that fiber contains exactly two visited vertices, the bit f specifying whether the last vertex beats its sole remaining vertex. All actual vertex assignments are counted with multiplicities, not collapsed to indistinguishable symbols.

Moving to a different fiber has a common edge weight w=x or 1 according to the founder arc. If the destination count is zero there are three choices; if it is one there are two choices, one into each orientation bit f at new count two; if it is two there is one choice. Moving within the last fiber at count one, there is one backwards step (f=0, weight 1) and one forwards step (f=1, weight x). At count two there is one possible next vertex, with weight x iff f=1. Thus the count-vector DP has 4^9 states times eighteen registers and never needs a full 2^27 subset over vertices.

Exact modular result at prime p=1,000,000,007:

| x | founder A inflation | founder B inflation | B−A mod p |
|---|---:|---:|---:|
|0|317858753|664937403|347078650|
|1|394134213|394134213|0|
|2|150260707|641808064|491547357|

The x=1 value is exactly 27! mod p, an independent total-permutation check. Pure sixth-mode C mod p is 323167033, not 347078650. At x=2 it would be 694155906, not 491547357. Thus **higher modes genuinely appear at the first odd regular inflation**. The argument establishes integer polynomial inequality, not merely a floating-point mismatch. It does not identify the first nonzero higher degree.

Replay JavaScript:
```js
const founders=[[156,105,58,480,202,337,389,294,23],[154,108,57,480,202,337,389,294,23]],p=1000000007,K=1<<18;
function eval3(A,x){
 let dp=new Uint32Array(K*18),put=(k,v)=>dp[k]=(dp[k]+v)%p;
 for(let i=0;i<9;i++)dp[(1<<(2*i))*18+2*i]=3;
 for(let mask=1;mask<K;mask++){
  let off=mask*18;
  for(let i=0;i<9;i++){
   let ci=mask>>(2*i)&3;if(!ci)continue;
   for(let f=0;f<(ci===2?2:1);f++){
    let v=dp[off+2*i+f];if(!v)continue;
    for(let j=0;j<9;j++){
     let cj=mask>>(2*j)&3;if(cj===3)continue;
     let b=(mask+(1<<(2*j)))*18+2*j;
     if(j===i){
       if(cj===1){put(b,v);put(b+1,v*x)}
       else if(cj===2)put(b,v*(f?x:1));
     }else{
       let w=(A[i]>>j&1)?x:1;
       if(cj===0)put(b,v*w*3);
       else if(cj===1){put(b,v*w);put(b+1,v*w)}
       else put(b,v*w);
     }
    }
   }
  }
 }
 let out=0;for(let i=0;i<18;i++)out=(out+dp[(K-1)*18+i])%p;return out;
}
for(let x of [0,1,2])console.log(x,founders.map(A=>eval3(A,x)));
```
Here all products are < 7p for the tested x, so JavaScript integer arithmetic is exact.

## Exact source-cone comparator
Adding a source or sink, not regular inflation, has the differential update F_new=(1+nx)F+x(1-x)F'. Proof: inserting the source at either end contributes x or 1, at a forward gap contributes 1, at a backward gap x. For a permutation with a forward steps, weight of all insertions is (a+1)+(n-a)x. For a pure difference C(1-x)^s(1+x)^t with s+t=n-1, this yields C(1-x)^s(1+x)^(t-1)[1+(2t+2)x+x²], with the evident cancellation when t=0. In normalized Walsh coordinate the map is
P_new=[(n+1-(n-1)z²)P-z(1-z²)P']/(n+1).
A pure degree s acquires degree s+2 unless s=n-1. In particular at n9 the pure sixth mode already mixes under one ordinary cone. This does not rule out a different special family preserving a pure mode.

## Three randomized archive lenses
[Points of symmetry](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490) distinguishes score symmetry from actual path equality; [TNC literature audit](https://github.com/eliottcassidy2000/math/commit/e809da198031c7e177c96ef941c97460e29937fe) distinguishes Laurent-polynomial coefficient vanishing from numerical specialization; [CRT singleton obstruction](https://github.com/eliottcassidy2000/math/commit/76c428128e831ca7bf8c60cd5bcbd78ca0fd578c) retains a residual singleton register, here analogous to the one residual orientation bit needed when a fiber has two used vertices. The exact modular tests are a finite regular inflation and are not an asymptotic Edgeworth remainder.
