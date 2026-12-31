# Transfer 1742/5412 — S532: disjoint marks are not independent channels

Actual source [opus S532](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b), especially its literal n=4 tile program and CRT pair formulas. The source's matching observation is useful, but both the asserted isomorphism independence and probabilistic independence fail. Here are exact replacements.

## 1. Marked tile matching

On a descending Hamilton spine of order n, the eligible tile graph is the complement of the undirected path P_n. The number of k-edge independent tile banks (disjoint endpoints) is

    M(n,k)=sum_{j=0}^k (-1)^j binom(n-j,j) * (n-2j)!/[2^(k-j)(k-j)!(n-2k)!].

This is inclusion-exclusion over forbidden consecutive pairs; exactly binom(n-j,j) j-matchings lie in a path, and after fixing them the remaining matching is arbitrary in K_(n-2j). For n>=4 maximum size is floor(n/2), achieved by pairing i with i+floor(n/2) for 1<=i<=floor(n/2), dropping the final vertex when odd. For n=3 it is one, n=2 zero.

A maximum independent bank nevertheless cannot determine the tournament isomorphism type even at n=4. Orient 4→2 and 3→1 downward in both boards. With the dependent edge 4→1 downward the tournament is transitive, with 1→4 instead it contains a directed triangle 1→4→3→1. Same two independent bits; different score multiset and H. The independent bits are free, but the dependent bit is not redundant. The archive's equality 2²=4 only compares two cardinalities.

## 2. CRT matching capacity

For n=pq, partition speeds 1,...,n−1 into q classes mod q. The zero class has p−1 elements; others p. Maximum vertex-disjoint pairs using only these classes:
 floor((p−1)/2)+(q−1)floor(p/2).
For even p this equals floor((n−1)/2)=n/2−1.
For odd p it equals q(p−1)/2 and loses floor((q−1)/2) pairs compared to unrestricted matching. The archive's actual p=2 examples are valid. Its arbitrary-composite extrapolation is false; odd p,q>1 necessarily leave unmatched sites across distinct residue classes.

## 3. Exact nonindependence of CRT pair phases

Write B_a(t)=1[||at||<h], 0<h<1/2. For coprime a,b, Haar covariance is

 Cov(B_a,B_b) = [B2({(a−b)h})−B2({(a+b)h})]/(ab).

This is the absolutely convergent Fourier product from the sole pair relation k a + l b=0 and 2 sin products. For noncoprime speeds first divide both by gcd. Safe indicators have the same covariance. For q an odd prime and h=1/(2q), the matched pair (a,a+q), 1<=a<q, has covariance
 -min(a,q−a)^2/[q² a(a+q)].
The weights vary with a; they are not a universal Bernoulli value −1/12. At q=7 the first pair covariance is −1/392, whereas the CROSS pair (1,2) has covariance +5/98, twenty times that absolute size. Disjoint speed labels and distinct CRT residue classes do not imply even weak pair mixing.

More concretely, actual threshold-1/14 simultaneous safe masses are
 M(1,8)=41/56, M(2,9)=46/63, M(1,2,8,9)=281/504.
The last differs from the product of the first two, so even the two complete disjoint channel events are dependent. Verification by exact rational breakpoint sweep is given below. This is a literal correction of the archive's inference from disjoint endpoints to probabilistic channel independence, not a claim negating CRT constructions.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function mass(v){let N=v.reduce((x,y)=>lcm(x,14*y),1),c=0;
 for(let k=0;k<N;k++)if(v.every(a=>{let f=a*(2*k+1)%(2*N);return 14*Math.min(f,2*N-f)>=2*N}))c++;
 let g=gcd(c,N);return [c/g,N/g]}
for(let v of [[1,8],[2,9],[1,2,8,9]])console.log(v,mass(v));
```

Three archive lenses: [balanced relation kernels](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Peer connection: [Erdős's exact nonadditive triple deficit](https://github.com/eliottcassidy2000/each-problem/commit/cae09abecad0de92297b0929218cb9d1c1245fe1) keeps actual joint phase instead of inferring independence from a disjoint graph. The corrected marked matching count and actual Fourier relation may be used jointly but must remain distinct.
