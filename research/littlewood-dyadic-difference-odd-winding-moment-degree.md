# Dyadic skew-difference bank: first parity-sensitive degree is an odd-winding metric

Extend the [single named difference law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) and [two-coordinate transfer](https://github.com/eliottcassidy2000/each-problem/commit/b0aee4c5335533b09a12134b8b1120567caadc5b).

On one paired orbit of odd length l, write u_i=+1 if the original consecutive bits agree and -1 otherwise. Its actual law is uniform on product u_i=+1. Let X_k be the contribution of this paired orbit to the multiplicity of kd, for 1<=k<l. Then

X_k = sum_i (1+ product_{j=0}^{k-1} u_(i+j))/2.

Compare to fictitious independent fair u_i. Every term in a mixed factorial moment of the X_k is a nonnegative multiple of a Walsh monomial, with support the XOR of selected cyclic intervals. The two distributions agree on every support except the full cycle; the discrepancy there is +1. Therefore the first total degree that detects the parity constraint is exactly the smallest number of available intervals whose XOR is the entire cycle. At that minimum, no interval can be repeated (otherwise remove the two copies), so the corresponding factorial moment really exists and has strictly positive difference.

## Exact graph interpretation

Use available lengths K⊂{1,...,l-1}. View each cyclic interval as a directed arc from i to i+k on the l-cycle, endowed with its actual positive path, not just endpoints. If XOR of intervals fills the cycle, their endpoint incidences cancel. Their undirected endpoint multigraph is Eulerian, and decomposes into closed trails. The parity of the total winding is one: after lifting these trails to integers, the sum of their signed displacements divided by l is odd. Hence some trail has odd winding and length no greater than the interval count. Conversely, any closed trail with odd winding has odd mod-two coverage of every cyclic edge; its chosen intervals XOR to the full cycle. Therefore the smallest number equals the shortest walk from 0 to l in Z/(2l), with allowed steps ±k, k in K. Reversing an arc uses the same physical interval and negates its displacement. A minimum walk cannot use the same physical interval twice, because that would cancel two intervals and contradict minimality.

For K={1,2,4,...<l}, the exact degree is the shortest signed power-of-two representation of an odd multiple of l (equivalently the BFS distance above). It is at most popcount(l), by partitioning the cycle into intervals of the binary digits of l. The upper bound is often far from sharp: for l=2^a-1, a>=3, it is exactly three, by 2^(a-1)+2^(a-1)-1. Two moves cannot produce an odd multiple of l, since exactly one would have to be 1 and the other is too small; one move cannot suffice. Thus the all-ones Mersenne word needs degree three, not a.

Holding the central factor unchanged and independently replacing each paired orbit by its fictitious reference, the same first degree holds for the sum of any positive number of paired orbits. Lower moments match termwise under the factorial multinomial expansion, and at the first differing degree the relevant terms have positive contributions. If there are no paired orbits this comparison is vacuous.

## Exact finite search, not a closed asymptotic law

For odd l=3..4095 the first lengths realizing degrees 2,3,4,5,6,7 are 3,7,27,107,427,1709. Counts at those degrees are 11,100,408,790,617,121 respectively. Each count concerns possible orders of the named difference, not primes. Independent XOR-state BFS agrees on every odd l<=19.

```js
function depth(l){let moves=[];for(let k=1;k<l;k*=2)moves.push(k,-k);let d=new Int16Array(2*l).fill(-1),q=[0];d[0]=0;for(let j=0;j<q.length;j++){let x=q[j];if(x===l)return d[x];for(let k of moves){let y=(x+k+2*l)%(2*l);if(d[y]===-1){d[y]=d[x]+1;q.push(y)}}}}
let H={},M={};for(let l=3;l<=4095;l+=2){let k=depth(l);H[k]=(H[k]||0)+1;if(!M[k])M[k]=l;}JSON.stringify({H,M,examples:[3,5,7,9,11,13,15,31,63,127,255,511,1023,2047,4095].map(l=>[l,depth(l)])})
```

```js
function depth(l){let moves=[];for(let k=1;k<l;k*=2)moves.push(k,-k);let d=new Int16Array(2*l).fill(-1),q=[0];d[0]=0;for(let j=0;j<q.length;j++){let x=q[j];if(x===l)return d[x];for(let k of moves){let y=(x+k+2*l)%(2*l);if(d[y]===-1){d[y]=d[x]+1;q.push(y)}}}}
function xorDepth(l){let V=[];for(let k=1;k<l;k*=2)for(let i=0;i<l;i++){let a=0;for(let j=0;j<k;j++)a|=1<<((i+j)%l);V.push(a)}let N=1<<l,D=new Int16Array(N).fill(-1),Q=[0];D[0]=0;for(let p=0;p<Q.length;p++){let x=Q[p];if(x===N-1)return D[x];for(let v of V){let y=x^v;if(D[y]<0){D[y]=D[x]+1;Q.push(y)}}}}
let result=[];for(let l=3;l<=19;l+=2){let a=depth(l),b=xorDepth(l);if(a!==b)throw Error([l,a,b]);result.push([l,a])}JSON.stringify(result)
```

Archive connections: [CRT apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293) distinguishes literal marked sheets from a scalar summary; [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) motivates testing the all-ones integers; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) suggests measuring the least detecting degree, not the total number of moments. The construction gives an exact joint observer threshold, not a proof that an arbitrary tournament is an interval or a result on prime gaps.
