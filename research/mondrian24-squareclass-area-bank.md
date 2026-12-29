# Squareclass decomposition of the Mondrian 24 area bank

Use the [primitive integer chart and 262 distinct aspect walls](https://github.com/eliottcassidy2000/each-problem/commit/38ddb0a90d2498cb9fc9fd60143f4443e8a49410). For a fixed positive integral area multiplier M, count all ordered integral axis scales alpha,beta with alpha beta=M; there are tau(M). A reduced aspect wall a/b can occur iff M=ab t² for some positive integer t, in which case exactly one scale realizes it: (at,bt). Write ab=d h² with d squarefree. Then M=d H² and the wall is forbidden iff h divides H. This gives a finite classification of the forbidden scale count at every height, not just powers of two.

All 32 squareclasses of primes {2,3,5,7,11} occur. The busiest class is d=77, with 31 walls, whose h values have lcm 240. Thus the maximum number of forbidden shapes in any tile-wall area bank is exactly 31, attained first in that class at M=77*240²=4,435,200. Every other squareclass contains at most 14 walls. The square canvas adds one separate wall 275/672 of squareclass 462 and h=20; it increases that class from 8 to 9 and leaves the global maximum unchanged.

Swapping axes sends a/b to b/a. Exactly 25 of the 262 walls are accompanied by their reciprocal, including 1; the other 237 have safe reciprocal aspect (unless it is the square canvas). In particular for any M>1 at least one of (M,1),(1,M) is safe for this chart, even when square canvas is excluded: the only positive integer wall with its reciprocal present is 1. The square canvas and its reciprocal are both noninteger. Hence every positive integral area multiplier greater than one admits an integral valid nonsquare-canvas scale, independent of its prime support. This is for the fixed oriented chart, not all possible layouts.

Replay:
```js
const w=[768,1280,14080,1408,12672,1584,11088,1848,7700,1540,5775,1925,4200,1575,1920,6720,1680,3465,2688,1792,2240,5040,5376,8960],
 A=4435200,gcd=(a,b)=>b?gcd(b,a%b):a,W=new Map();
for(let i=0;i<w.length;i++)for(let j=i;j<w.length;j++){
 let x=w[i]*w[j],g=gcd(A,x),a=A/g,b=x/g;
 W.set(a+'/'+b,[a,b]);
}
let C=new Map();
for(let [a,b] of W.values()){
 let s=a*b,d=s;
 for(let p of [2,3,5,7,11])while(d%(p*p)===0)d/=p*p;
 let h=Math.sqrt(s/d);
 if(!C.has(d))C.set(d,[]);
 C.get(d).push(h);
}
let max=[...C].sort((a,b)=>b[1].length-a[1].length);
console.log(W.size,C.size,max[0][0],max[0][1].length,
 max[0][1].reduce((a,b)=>a/gcd(a,b)*b,1),max[1][1].length);
let both=[...W.keys()].filter(s=>W.has(s.split('/').reverse().join('/')));
console.log(both.length,both.filter(s=>s.endsWith('/1')));
```

Outputs 262,32,77,31,240,14 and 25,['1/1']. This separates an exact squareclass read from the signed aspect mark; neither alone gives a planar Jacobian equivalence.