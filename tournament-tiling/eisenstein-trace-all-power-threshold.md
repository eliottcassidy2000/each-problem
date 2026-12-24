# Sharp divisibility of tournament forward counts at a cube root

**Proved and sharp.** Write F_T(x)=Σ x^asc over all vertex orders of a tournament T; asc counts the consecutive arcs pointing forward in that order. At a primitive cube root ω, the highest power 3^e dividing F_T(ω) in Z[ω] for **every** tournament on n vertices is
  - n=2r: e=r−⌊log₃(2r+1)⌋;
  - n=2r+1: e=r−⌊log₃(r+1)⌋.
  This finishes the sequence of thresholds begun in [S35 (mod 9)](archive-mar07-kps-s35-eisenstein-trace-divisibility.md) and [S36 (mod 27)](https://github.com/eliottcassidy2000/each-problem/commit/af9d2b9db99f24abc2a2a25466fbb75b21342f33), which Euler announced at 2026-12-24 00:02 UTC. For 3^k with k=1,…,11 the sharp thresholds are 3, 6, 9, 11, 13, 15, 18, 20, 22, 24, 27. The formula is nondecreasing: from even to odd r is fixed and the logarithm cannot increase; from odd to even r increases by one and the logarithm increases by at most one. This is divisibility of the Fourier contrast, not exact equality of the residue counts.
- **Collapse the Stirling sum before taking valuations.** In the [S30 master polynomial](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md), use the S35 expansion of a forward step as 1+(x−1)A_ij. A packing of h odd directed cycles leaves m=n−Σ(ℓ−1) atoms; its contribution is 2^h(x−1)^(n−m) E_m(x), where E_m is the ordinary Eulerian ascent polynomial. Indeed the remaining sum Σ_k k! S(m,k)(x−1)^(m−k) is exactly the trace of a transitive tournament of order m, for which the empty packing is the only one. In particular m≥1 and m≡n mod 2.
- **Exact local valuation.** Put π=ω−1, so v_π(3)=2. For every m≥1,
  `v_π(E_m(ω)) = m − (m mod 2) − 2v₃(m+1).`
  To prove it, put q=m+1. Let R_m be the m-th derivative at t=0 of Σ_{a=1}³ ω^a exp(at)/(1−exp(3t)). It is regular there since Σω^a=0. By summing the geometric series before differentiation (or using its rational expression), R_m=ω E_m(ω)/(1−ω)^q. The [Bernoulli generating function and identities](https://dlmf.nist.gov/24.4) give
  `R_m = −3^m / q · Σ_{a=1}³ ω^a B_q(a/3).`
  If m is odd, q is even; reflection and the threefold multiplication formula give R_m=−(3^q−1)B_q/(2q). Von Staudt–Clausen gives v₃(B_q)=−1 ([NIST](https://dlmf.nist.gov/24.10#E1)), hence v_π(R_m)=−2−2v₃(q). If m is even, q≥3 is odd; B_q(1)=0 and reflection gives R_m=−3^m(ω−ω²)B_q(1/3)/q. The rational 3^q B_q(1/3) is a 3-adic unit: its expansion has leading term 1, and all terms with Bernoulli index j≥1 include 3^j B_j, which is divisible by 3 (for j=1 use B_1=−1/2, otherwise use the same denominator theorem or vanishing). Since v_π(ω−ω²)=1, here v_π(R_m)=−1−2v₃(q). Adding q in both cases gives the identity.
- **One reversed arc certifies sharpness.** Each atom term now has exact valuation n−(n mod 2)−2v₃(m+1). Among positive m≤n of parity n, the maximum v₃(m+1) is ⌊log₃(n+1)⌋ for even n (first eligible multiple 3^a), and ⌊log₃((n+1)/2)⌋ for odd n (first 2·3^a). Take the largest m attaining this maximum. If m=n, use the transitive tournament. Otherwise put ℓ=n−m+1 (odd and ≥3) and reverse only the arc from vertex 0 to vertex ℓ−1 in an otherwise transitive tournament. Every directed cycle must use that one backward arc and all its vertices are inside the first ℓ; hence there is at most one selected cycle, and exactly one directed cycle of length ℓ. It gives atom count m and weight 2, a unit. Every other packing has more than m atoms and strictly smaller v₃(m′+1), by the choice of largest maximizing m. There is one lowest-valuation term, so cancellation is impossible. This proves sharpness for every n with a literal tournament, not just a formal profile.
- **Verification independent of the proof.** Computed exact Eulerian values using Stirling numbers over Z[ω] through m=160; the local formula matches all of them. Used a separate subset/last-vertex DP with three residue buckets on the literal sharp witnesses at n=1,…,13. Examples: the order-eight transitive board gives 7281(1+ω), exactly divisible by 9; the order-nine witness reverses arc 0→4 and gives 35127ω, exactly divisible by 27. The order-eleven transitive board gives −4085883(1+ω), exactly divisible by 81. These are exact checks, not evidence used in place of the proof.

## Independent integer replay

The Eulerian recurrence uses the two residue coordinates of Z[ω]. Division by ω−1 is possible exactly when their sum is divisible by three. This independently checks the needed lemma without Bernoulli computation.

```javascript
function checkEuler(max){
let E=[1n];for(let m=1;m<=max;m++){
 let buckets=[0n,0n,0n];E.forEach((a,j)=>buckets[j%3]+=a);
 let [a,b]=[buckets[0]-buckets[2],buckets[1]-buckets[2]],v=0;
 while(a||b){if((a+b)%3n)break;[a,b]=[(b-2n*a)/3n,-(a+b)/3n];v++} 
 if(!a&&!b)throw Error("zero at "+m);let q=m+1,u=0;while(!(q%3)){u++;q/=3}
 if(v!==m-m%2-2*u)throw Error(JSON.stringify({m,v,u}));
 E=Array.from({length:m+1},(_,k)=>BigInt(k+1)*(E[k]??0n)+BigInt(m-k+1)*(E[k-1]??0n));
}return max}
console.log(checkEuler(160));
```
