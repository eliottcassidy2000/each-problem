# S116b transfer: both-prime owner graph is a union of short Pell paths

Status: unconditional elementary theorem, with exact finite census. Not an existence theorem for a prime of the form (N-a²)/2.

Archive source: [actual S116b session](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883), Cayley lens, Fibonacci and Pythagorean square ratio. Peer inspiration: [Gauss's residual minimum-owner matching](https://github.com/eliottcassidy2000/each-problem/commit/d35fcda8ffe24d324f2dca9c438314f45b0daf17), Euler's resultant restriction, and Ramanujan's marked norm quotient question. We instead retain BOTH prime factors of a nonsquare surviving semiprime.

## Exact theorem

Fix positive N=3 mod 8. Form a graph on primes greater than sqrt(N)/2, with an edge p--t whenever p<t and N=a²+2pt for a positive odd integer a. Label each edge by a. Then the graph is a disjoint union of simple paths, each with at most 1+floor(log_(2+sqrt(3))(6N)) edges. Moreover the Cayley values Q(a/sqrt(N)) of all these marked roots have independent squareclasses in Q(sqrt(N))*/squares, where Q(x)=(1+x)/(1-x).

### Proof of the path law

Every vertex q has at most two incident edges. Indeed their roots satisfy a²=N mod q, and a positive odd root lies strictly between 0 and sqrt(N)<2q. In each residue class mod q there is at most one such odd root, since q is odd; q=2 cannot divide an odd candidate. If two roots occur, they are opposite modulo q, so their sum is 2q: it is a positive even multiple of q below 4q. Distinct roots cannot yield the same prime pair.

Traverse any nonbacktracking path of edges, orient each current edge (a,p,t) with t its outgoing prime. The next edge must have root a'=2t-a and pair (t,p'), where p'=p+2(a-t), by comparing N=a²+2pt=(2t-a)²+2tp'. The oriented edge map is therefore
S(a,p,t)=(2t-a,t,p+2a-2t).
In difference coordinates u=a-p, v=a-t, it is exactly
(u',v')=(-v,u-4v).
Its matrix has eigenvalues -2 +/- sqrt(3), neither a root of unity. A graph cycle would return to the same oriented edge after traversing the cycle, so (u,v) would be fixed by a positive power. This forces u=v=0, impossible for p!=t. Thus maximum degree two plus acyclicity gives paths.

For the length bound put lambda=-2-sqrt(3), lambda'=-2+sqrt(3). The real linear form L=u+lambda*v is multiplied by lambda each step. Its conjugate satisfies L L'=u²-4uv+v², a nonzero integer (the slopes are irrational and (u,v) is nonzero). All a,p,t are positive and <sqrt(N), since p,t>sqrt(N)/2 and pt<N/2. Consequently |u|,|v|<sqrt(N), giving
|L| >= 1/[(1+|lambda'|)sqrt(N)],
and after k edges transitions |lambda|^k |L| < (1+|lambda|)sqrt(N).
The product of the two constant factors is 6. Therefore |lambda|^k<6N, giving the claimed bound of one plus floor(log(6N)/log(2+sqrt(3))) edges.

### Cayley independence

For K=Q(sqrt(N)), Q(a/sqrt(N))=(sqrt(N)+a)²/(2pt). Its squareclass equals that of 2pt. A nonempty subset of edges of a forest has a leaf of odd degree, so the product of its pt factors is not a rational square. It cannot become a square after multiplying by 2^k (k = number of selected edges), since the leaf prime is odd. A rational number is square in K iff it is a rational square or N times one: expand (x+y sqrt(N))² and use irrationality of sqrt(N) (N=3 mod8). The latter possibility is excluded: for odd k compare 2-adic valuations; for even k the odd factor product is 1 mod4 (each pt=(N-a²)/2=1 mod4), whereas N=3 mod4. This proves independence over K. Square candidates p² are explicitly excluded; their Cayley squareclass is 2, and independence need not hold if they are all included.

This is stronger than a graph of only the smaller qualifying prime owners, which is a matching. It identifies the hyperbolic transfer when the larger factor is kept as well. It provides independent squareclasses and an upper bound on connected-component lengths, not a prime exit: private semiprime edges could still cover every residual candidate.

## Replay

Every N=11,19,... <=200000 (24,999 boards), 38,963 nonsquare residual edges; every component was a path. Largest observed length five, N=147467:
307--199 (a=159), 199--227 (a=239), 227--223 (a=215), 223--211 (a=231), 211--263 (a=191).
Reconstruction:
```js
const max=200000, spf=new Int32Array(max/2+1);
for(let p=2;p<spf.length;p++)if(!spf[p]){
 spf[p]=p;
 if(p*p<spf.length)for(let j=p*p;j<spf.length;j+=p)if(!spf[j])spf[j]=p;
}
let total=0, tops=0, largest=0;
for(let N=11;N<=max;N+=8){
 let adj=new Map();
 for(let a=1;a*a<N-2;a+=2){
  let f=(N-a*a)/2,p=spf[f];
  if(!p||p>=f||4*p*p<=N)continue;
  let t=f/p;if(t===p||spf[t]!==t)continue;
  total++;
  for(let [x,y] of [[p,t],[t,p]]){
   let row=adj.get(x)||[];row.push(y);adj.set(x,row);
   if(row.length>2)throw Error("degree");
  }
 }
 tops++;let seen=new Set();
 for(let p of adj.keys())if(!seen.has(p)){
  let q=[p],nn=0,ee=0;seen.add(p);
  while(q.length){let x=q.pop();nn++;for(let y of adj.get(x)){
   ee++;if(!seen.has(y)){seen.add(y);q.push(y)}
  }}
  ee/=2;if(ee!==nn-1)throw Error("cycle");
  if(ee>1+Math.floor(Math.log(6*N)/Math.log(2+Math.sqrt(3))))throw Error("bound");
  largest=Math.max(largest,ee);
 }
}
console.log(tops,total,largest); // 24999 38963 5
```

## Source integration
The archived Pythagorean Cayley square identity follows immediately from c²-a²=b², and in fact each individual Cayley value is square. The present theorem gives a converse squareclass obstruction in a different quadratic field. The S116b prime telescope through 19 is exact; its general asymptotic is e^(2 gamma)/zeta(2) * log(x)² by Mertens, not a relation proving Hamilton count 21 impossible. The multinacci root alpha_r satisfying sum from j=1 to r alpha_r^(-j)=1 increases from phi (r=2) through tau (r=3) toward 2; log((alpha+1)/(alpha-1))/log(alpha) strictly decreases from 3 through 2 toward log_2(3). Thus only r=2,3 give integer Cayley power exponents among r>=2. These source facts are independent of the graph result.

Archive links: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The two-step Möbius-like transfer is literal, not merely a numerical correspondence.
