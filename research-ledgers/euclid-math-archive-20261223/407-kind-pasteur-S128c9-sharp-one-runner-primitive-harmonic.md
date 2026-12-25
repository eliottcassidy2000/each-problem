# Transfer 407 — sharp named one-runner cost on the primitive harmonic core
Source final-index4118 Kind-pasteur S128c9 [THM-817 primitive harmonic law](https://github.com/eliottcassidy2000/math/commit/cacc87070e8d20b0f82a0e0bc75ce85a5d18ff7f), already proves primitive inverse extents. [Transfer406](https://github.com/eliottcassidy2000/each-problem/commit/e0df47e678a8b315235a0c8c6d842c4d7d440ac9) retained their moments, not the phase centers. New result: at prime N≥7, adding any integer speed v>N to the interval core 1,...,N−1 at threshold 1/(N+1) leaves at least 1/[N(N+1)] good measure, with equality uniquely at v=2N. All N≥5 admit a sharp reduction to v<4N, even composite N. No unrestricted LRC claim.

Let n=N+1, δ=1/(nN). The positive good intervals are exactly
I_p=[p/N−δ/b,p/N+δ/(N−b)], p units mod N, b=p^{-1} mod N.
This follows from the archived formula. Define the primitive good comb cumulative F(x)=floor(x)(1−2/n)+clamp({x}−1/n,0,1−2/n). Then the exact measure after adding v is
M_N(v)=v^(-1) Σ_p [F(v(p/N+δ/(N−b)))−F(v(p/N−δ/b))].
All finite rational comparisons therefore preserve the literal p and b, not just the length deck. If N∤v every p-center is strictly safe for the added speed (its phase distance is at least1/N); if v=N k every center is killed but the gap wings may survive.

## All multiples, stronger exact layer cake
With added speeds N k_1,...,N k_j, scale a named wing by z=N|t−p/N|. Its extent is 1/(n b), and the simultaneous good indicator is independent of p and of wing side, equal to G(z)=∏_i 1[||k_i z||≥1/n]. Therefore
M_N(Nk_1,...,Nk_j) = (2/N) ∫_0^(1/n) #{b∈[1,N−1], gcd(b,N)=1, b≤1/(nz)} G(z) dz.
This is a literal unit-weight layer cake: positivity is equivalent to simultaneous good measure for the k_i on the short interval [0,1/n], since b=1 contributes throughout. It is not a statement that the k_i satisfy such a short-interval theorem.
For a single k≥2, the two b=1 wings each have good length at least δ/2. In z-scale, total good length on [0,1/n] is
[ floor(k/n)(n−2)+ max(0,(k mod n)−1)]/(nk).
For k<n this is (k−1)/(nk), ≥1/(2n) with equality k=2. For k≥n compare 2q(n−2)+2max(r−1,0)≥qn+r for k=qn+r; for n≥5 holds because q(n−4)≥0 and if r≥1 the residual is q(n−4)+r−2≥0. For n≥6 strict for k>2. At k=2 all other b≥2 wings have zero good length, so unique minimum δ among all positive integer multiples k≥2 when N≥5.

## Uniform large-v tail without variance or factorization
For an arbitrary comb phase interval of length L, the minimum good length is floor(L)(1−2/n)+max(0,{L}−2/n). Apply this to either b=1 wing, L=vδ. If 4N≤v and L≤1, L≥4/n and hence min good≥L/2 (strict unless v=4N). For L≥1, with p=2/n≤1/3 (N≥5), floor(L)(1−p)/(floor(L)+p)≥1/2, and the remainder beyond p only increases this ratio. Thus the two b=1 wings together always give M_N(v)≥δ for v≥4N, with strict inequality for N≥7 and v>4N. At v=4N the direct multiple formula is strict. This replaces a large arbitrary finite head with the exact all-N threshold 4N; no dependence on φ(N) or a discrepancy constant.

## Prime branch all v<4N
Write v=hN+r with h∈{1,2,3}, 1≤r<N (multiples already handled). At p=1, b=1 the long left wing descends in phase from r/N. Since the center itself is strictly good, its contiguous safe length is at least δ min(1,((r−1)N+r)/v). Its reflected wing at p=N−1 contributes the same. For r≥3 or for r=2,h≤2 this fraction exceeds 1/2. Only r=1 and r=2,h=3 remain.

For prime N≥7, b=2 is a unit. In r=1 case p=(N+1)/2, phase starts at p/N and decreases by <2/N along the b=2 left wing. It stays strictly inside the good phase [1/n,1−1/n]; thus the two named reflected wings each provide δ/2, and the b=1 wing gives additional positive measure. For r=2,h=3 choose b=3 (unit for primes N≥7). Center residue r p modN is (N+2)/3 or (2N+2)/3, so with excursion <4/(3N) the entire b=3 left wing stays in the good phase. Both reflected wings provide 2δ/3; b=1 already gives strictly >2δ/3. No other cases. Therefore all v>N except v=2N have strict M_N(v)>δ, with equality at 2N. This is a sharp extremal measure theorem for the prime sub-tight core, not a global lonely runner result.

## Exact composite caveat and finite controls
The prime assumption is substantive. BigInt rational comb sweep over N=3..60 and N<v≤4N (extended to12N for N=3,4) checks 5,537 finite speeds. All minima at v=2N except N=4 (v=9, measure2/45), N=6 (v=13,6/455), N=12 (v=25,152/25025). For N≥5 the analytic 4N tail shows the finite minima are global whenever ≤δ; for N=3,4 only the stated finite scan is claimed. The general composite all-order classification remains open here. The cutoff and equality on prime orders are explicit rather than an extrapolation from this census.

```js
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}function f(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}function plus([a,b],[c,d]){return f(a*d+b*c,b*d)}function sub([a,b],[c,d]){return plus([a,b],[-c,d])}function cmp([a,b],[c,d]){return a*d-b*c}function inv(a,N){for(let b=1;b<N;b++)if(a*b%N===1)return b}
function measure(N,v){let n=BigInt(N+1),s=[0n,1n];function F([a,b]){let q=a/b,r=a%b,z=f(r,b),low=f(1n,n),hi=f(n-1n,n),tail=cmp(z,low)<=0?[0n,1n]:sub(cmp(z,hi)>0?hi:z,low);return plus(f(q*(n-2n),n),tail)}for(let p=1;p<N;p++)if(gcd(BigInt(p),BigInt(N))===1n){let b=BigInt(inv(p,N)),d=BigInt(N)-b,a=f(BigInt(v)*(BigInt(p)*n*b-1n),n*BigInt(N)*b),c=f(BigInt(v)*(BigInt(p)*n*d+1n),n*BigInt(N)*d);let dF=sub(F(c),F(a));s=plus(s,f(dF[0],dF[1]*BigInt(v)))}return s}
let R=[],num=0;for(let N=3;N<=60;N++){let best=[1n,1n],where=[],U=N<=4?12*N:4*N;for(let v=N+1;v<=U;v++){let x=measure(N,v);num++;let c=cmp(x,best);if(c<0){best=x;where=[v]}else if(c===0n)where.push(v)}R.push({N,where,mu:best.map(String)})}console.log(num,R.filter(r=>r.where.length!==1||r.where[0]!==2*r.N))
```
The [archived 13-witness covering law](https://github.com/eliottcassidy2000/each-problem/commit/460fa9c5deb849f1bf26fa625bc376b43da13f7d) for a different core has stronger dependence on one nonuniform interval, while [peer's all-shift independence](https://github.com/eliottcassidy2000/each-problem/commit/ac6d29ff84f05c33fcbe5b986a69619aef864e2a) applies to full Haar phases, not restricted wings. The named reciprocal harmonic layer separates these regimes. At N=13 gives δ=1/182, minimum v=26, while H_12/91=6617/194040 is the unpeeled mass. At N=7 gives δ=1/56, v14. Numerical echoes with 7/14/28 and 13/26 are exact phase thresholds here, not statements about Fermat primes.
