# S30: central factorials proved by literal padding, exact finite-jet clocks

Source [S30](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46) asked for an algebraic proof of the universal central factorial recurrence. The previous [tangent EGF transfer](https://github.com/eliottcassidy2000/each-problem/commit/4a90149a72688a2c0d66f31b23b25ade5cb811d8) gave the universal V_n for the transitive board. Here we identify the actual operation on coefficients and its complete finite-field clock.

Let D_x=(x²−1/4) d/dx +2x, u=x²−1/4. Then
V_1=1, V_(n+1)=D_x V_n.
Indeed the EGF G=2tanh(t/2)/(1−2x tanh(t/2)) satisfies ∂_t G=1+D_x G; compare t coefficients. Since the packing-defect expansion is W_T=Σ_d c_d V_(n−d), adjoining a universal source or a universal sink acts by D_x on W_T (the existing odd-cycle packings stay the same). This is an exact physical padding operation, not a claim that every one-vertex extension has this action.

For odd orders use e_j=(2j+1)! u^j. Direct differentiation:
D_x e_j=(2j+2)! x u^j,
D_x² e_j=e_(j+1)+(j+1)² e_j.
Thus the normalized u-coordinate vector of V_(2k+1) is B^k e_0 with the infinite bidiagonal shift B e_j=e_(j+1)+(j+1)^2 e_j. The even polynomial V_(2k+2) has the same coordinate vector on basis (2j+2)! x u^j. This proves the archived central factorial recurrence, including its indexing shift:
b_(k,j)=b_(k−1,j−1)+(j+1)^2 b_(k−1,j).
Here b_(0,0)=1, b outside 0≤j≤k vanishes. The t-ordinary generating function of a fixed column is
Σ_(k≥0) b_(k,j)t^k = t^j/Π_(i=1)^(j+1)(1−i²t).
For an arbitrary tournament of odd order 2k+1, sum c_(2d)·b_(k−d,j); for an even order 2k+2 use the same coefficients and the even basis. All normalized coefficients are nonnegative integers. At u=0 the j=0 coefficient equals H for either parity.

## Exact truncated finite-field clock
Retain normalized coefficients j=0,…,D (D here is a nonnegative integer jet bound, distinct from D_x). Dropping higher j is exact because B never moves a coefficient downward. Over F_p, put
m_a = #{1≤i≤D+1 : i² ≡ a mod p}.
The operator B_D has characteristic AND minimal polynomial Π_a (X−a)^(m_a). Proof of cyclicity: B_D^k e_0 has coefficient 1 at e_k and zero above it for k≤D, hence these D+1 vectors form a unit triangular basis over every field. Consequently each eigenvalue has one Jordan block of size m_a, including zero.

The sequence of full truncated coefficient vectors from the transitive founder is eventually periodic with exact preperiod μ=m_0 and exact period
P = lcm_(a≠0,m_a>0) ord_Fp*(a) · p^ceil(log_p max_(a≠0)m_a).
Proof: under a cyclic module decomposition, e_0 projects to a cyclic vector in each primary component. The nilpotent block of order m_0 dies precisely after m_0 steps. A nonzero block aI+N becomes identity precisely at exponents divisible by ord(a) and by the smallest p-power ≥m_a, using the binomial theorem in characteristic p. A common period therefore is exactly the displayed lcm. It is also the minimal common clock for every possible initial coefficient vector in this truncation. This prices two physical source/sink births per step.

At p=2 this specializes to preperiod floor((D+1)/2) and period 2^ceil(log₂ ceil((D+1)/2)). For odd p and D≥p−2 every nonzero square occurs, so the prime-to-p factor is exactly (p−1)/2, and the remainder is the p-power from the maximum multiplicity. This applies to factorial-normalized coordinates, not reduction of the raw W polynomial, where factorials can vanish and erase directions.

### Exact replay
For D=0,...,15 and p=2,3,5,7, iterating the normalized vector until its first repeated state gives the predicted μ and P in all 64 cases. Sample rows (p,D,μ,P):
(2,8,4,8),(2,15,8,8),(3,8,3,9),(3,15,5,27),(5,8,1,10),(5,15,3,50),(7,8,1,21),(7,15,2,21).
Replay:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
for(let p of [2,3,5,7])for(let D=0;D<=15;D++){
 let v=Array(D+1).fill(0);v[0]=1;
 let seen=new Map(),t=0;
 while(!seen.has(v.join(","))){
   seen.set(v.join(","),t++);
   v=v.map((x,j)=>((j+1)**2*x+(j?v[j-1]:0))%p);
 }
 let mu=seen.get(v.join(",")),period=t-mu,mul={};
 for(let j=1;j<=D+1;j++)mul[j*j%p]=(mul[j*j%p]??0)+1;
 let l=1,m=0;
 for(let [a,c] of Object.entries(mul)){if(+a===0)continue;let o=1,b=+a;while(b!==1){b=b*+a%p;o++}l=l*o/gcd(l,o);m=Math.max(m,c)}
 let po=1;while(po<m)po*=p;
 if(mu!==(mul[0]??0)||period!==l*po)throw Error([p,D,mu,period]);
}
```

### Further links
- [N-fold ways and representation density](https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5): the repeated physical operation has a separate exact clock from arbitrary graph expansion.
- [One shared relation lattice by order](https://github.com/eliottcassidy2000/math/commit/40ecc277d5e7e28f693585641836a72678dd3d9b): truncating an observer is safe only when the boundary prevents discarded levels from feeding back. Here triangularity proves that property.
- [Iso-invariance of packing alpha counts](https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7): the c vector is an invariant of the underlying tournament, while the normalized jet records its padding evolution.
- Peer [short-gap interlacing phase census](https://github.com/eliottcassidy2000/each-problem/commit/3e974a0b89b68cb25216d4249fa5b638e4bb3483) studies actual polynomial zeros; here the finite-field Jordan clocks do not determine real interlacing.

The operation preserves H exactly and therefore cannot by itself close the unrestricted Chan–Pak conjecture.
