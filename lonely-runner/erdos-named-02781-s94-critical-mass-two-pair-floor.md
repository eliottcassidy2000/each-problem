# S94: An order-1/n critical-mass floor and exact two smallest pair overlaps

Source: [THM-594, pair overlap and continuous exact-tiling obstruction](https://github.com/eliottcassidy2000/math/blob/8824dafa9d822366b9f1b1cd73cea19ba405cac5/01-canon/theorems/THM-594-pair-overlap-law-mirsky-newman-floor.md), and [THM-595's explicitly conditional residual census](https://github.com/eliottcassidy2000/math/blob/8824dafa9d822366b9f1b1cd73cea19ba405cac5/01-canon/theorems/THM-595-r2-residual-census-exhaustiveness.md). The latter has two open legs. We substantially sharpen the former's global critical-mass floor, without claiming local compact-deep control.

For integer speeds and r=1/(2n), n>=3, write I(p,q) for the overlap of danger rows, with p<q coprime after dividing out the gcd. The exact two lowest values are

    min I = 1/[n(2n-1)]  only at (p,q)=(1,2n-1);
    next I = 1/[n(2n-2)] only at (p,q)=(1,2n-2).

The general pair expression is the periodic Bernoulli formula
    I(p,q)=1/n^2 + (B2({(p-q)/(2n)})-B2({(p+q)/(2n)}))/(pq),
where B2(x)=x^2-x+1/6 for x in [0,1]. This follows from the Fourier divisor support and cosine-series identity. It also corrects the archived one-wrap formula when higher wraps occur; e.g. n=7, (p,q)=(1,27) gives 1/63, not 5/63.

## 1. Two lowest overlaps for all heights

If p+q<=2n, neither absolute argument needs another wrap and the formula simplifies to I=1/(nq). The largest q here is 2n-1 only with p=1. The next q is 2n-2, possible with p=1 (p=2 fails coprimality).

For p+q>2n consider three cases.

(i) 2<=p<n. Set a=p/(2n). The periodic difference B2(b-a)-B2(b+a) has minimum -2a(1-2a), as seen from the piecewise-linear function at b=a,1-a,0,1. Consequently
    I>=1/n^2 -(n-p)/(n^2 q).
As q>=2n-p+1, (n-p)/q<=(n-2)/(2n-1)<(n-2)/(2n-2), giving strict I>1/[n(2n-2)].

(ii) p>=n. Periodic B2 has range of length 1/4, so I>=1/n^2-1/(4pq)>=1/n^2-1/[4n(n+1)]>1/[n(2n-2)], using n>=3.

(iii) p=1, q>=2n. The pair covariance is nonnegative when q mod 2n lies in [0,n]; this follows from the sign of B2(b-a)-B2(b+a) for b in [0,1/2]. When negative, q>=3n+1. The same minimum difference as above gives I>=1/n^2-(n-1)/(n^2(3n+1))>1/[n(2n-2)] for n>=3. The inequalities prove the claims, including uniqueness.

## 2. Critical-mass uncovered floor stronger by two powers of n

Let S be ANY n distinct positive integer speeds at r=1/(2n). Total mass sum_v |D_v|=1. For any spanning tree T on the runners, the tree union inequality says
    |union D_v| <= sum |D_v| - sum_(ij in T) |D_i intersect D_j|.
Proof: root T and add a child after its parent. Its new area is at most its area minus its overlap with that parent. Therefore uncovered measure u is at least the tree edge sum.

The edges of minimum overlap join speeds with ratio exactly R=2n-1: these edges form a disjoint union of paths, each speed having at most one predecessor and one successor at that ratio. The complement of this forest is connected for n>=4: if disconnected, a complete bipartite cut would lie in the minimum-edge graph; maximum degree two forces each side size at most two, and the only n>=4 possibility K2,2 has a cycle, impossible. Thus there is a spanning tree entirely of edges whose overlap is at least the SECOND minimum, giving

    u >= (n-1)/[n(2n-2)] = 1/(2n).

The inequality is strict. For n>=4 some edge has ratio neither 2n-1 nor 2n-2 (any increasing triple cannot have all three ratios in that two-element set), so this edge has strictly greater overlap than the second minimum and belongs to a spanning tree of the connected complement. At n=3, if the complement is connected the same argument applies. Otherwise the three speeds are a,5a,25a, whose outer pair overlap is >1/9 by the Bernoulli formula, and one minimum edge gives u>1/9+1/15>1/6. At n=2 the corresponding pair floor is 1/6, not 1/4.

So the old order-n^-3 Parseval floor at critical mass can be replaced by **u>1/(2n)**. At n=7,r=1/14 this is >1/14 rather than roughly 0.00545. This is a strict global bound, not a uniform lower bound on safe density inside an arbitrary small named interval of a fixed base: THM-595's compact-deep leg is still not established. The exact minimum of u among all n-tuples is not claimed.

## 3. Integer replay

For p,q coprime and r=1/(2n) all Bernoulli residues have common denominator 2n. The following direct integer test checks both pair minima against all n=3..36, p<=80, q<=160, p<q: 199,512 coprime comparisons, 34 occurrences of each equality.

```js
function check(){let N=0,eq1=0,eq2=0;const gcd=(a,b)=>b?gcd(b,a%b):a;for(let n=3;n<=36;n++)for(let p=1;p<=80;p++)for(let q=p+1;q<=160;q++)if(gcd(p,q)===1){let mod=2*n,a=((p-q)%mod+mod)%mod,b=(p+q)%mod,num=4*p*q+a*(a-mod)-b*(b-mod),den=4*n*n*p*q;
let d1=num*n*(2*n-1)-den,d2=num*n*(2*n-2)-den;if(d1<0||d1===0&&!(p===1&&q===2*n-1))throw Error("min");if(d1===0)eq1++;else{if(d2<0)throw Error("second");if(d2===0)eq2++}N++}
return {N,eq1,eq2}}
console.log(check());
```

This integrates the source's no-exact-tiling Fourier idea with physical pair ownership rather than a scalar Parseval estimate. The pairwise tree inequality is safe despite the recent [C=60/C=210 cyclic separator obstructions](https://github.com/eliottcassidy2000/each-problem/commit/8de66245971cab1782fd316fce3c6eddc685fef9): it subtracts overlaps on an actual acyclic tree, not pairwise feasibility as if it were joint feasibility. The two exact lowest ratios are distinct from the marked CRT pinch constraints. A meaningful next step is determining whether a similar physical tree charge bounds localized overlap in the compact-deep cluster leg, rather than incorrectly importing the full-circle lower bound into a small arc.
