# S387: pure doubling debt is an exact multiplicative coset partition

Source: [actual S387 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-cayley-dickson-tower-s387.md), [endpoint census](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_cayley_dickson_tower_s387.out), [original physical protection definition](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lonely_runner_endpoint_protection_s360.py). This proves the pure doubling **minimum denominator** layer statement at every dyadic precision, including the archived n=16 row, not the whole runner conjecture.

## Theorem

Let N=2^a, d=2^r, 1<=r<a, Q=Nd. For any skipped speed b in [1,N-1], let W={1} union {d v: 1<=v<N, v != b}. A mark t=k/Q with k odd is an endpoint of at least one non-gate speed, and is not strictly covered by any such speed. Exactly d(N/2-1) of these marks survive the gate 1. These are precisely the unprotected endpoints of minimum possible reduced denominator Q (among the dilated endpoints).

Fix the threshold 1/N throughout. Every extra gate v not divisible by Q covers exactly d marked sites when d does not divide v, and zero when d divides v. Consequently at least N/2-1 additional gates are necessary to kill all these minimum-denominator marks, excluding the exceptional gate v=0 mod Q. This lower bound is attained, regardless of b, by
[
 v_h=1+2dh,quad 1\le h<N/2.
]
These gates and the existing gate 1 partition all odd marks exactly once.

Proof. For each odd k, multiplication by k permutes the nonzero residues mod N. The two distinct speeds (in [1,N-1]) reading +1 and -1 survive at least one deletion; their dilates own the endpoint, and all dilates read nonzero integer residues so none is strictly bad. The original endpoint numerator Nv±1 is odd; reduced denominator for a dilate is divisible by Q because cancellation can only remove odd factors. Speed 1 endpoints at ±1/N are not in the odd board (and cannot make additional marks of denominator Q). Gate 1 strictly covers the d odd residues within distance d of zero modulo Q. This proves the exact count.

Write v=2^s u, u odd. If s<r, reduction to Q/2^s gives exactly d/2^s odd residues within strict distance d/2^s of zero; the lift multiplicity is 2^s. If s>=r but Q does not divide v, all nonzero residues have distance at least d, and zero cannot occur. The exceptional multiple of Q trivially covers the whole board; it is excluded from the budget.

Let A=the signed odd integers in (-d,d) modulo Q, and H={1+2dh:0<=h<N/2}. H is exactly the kernel of U(Q)->U(2d), a subgroup of size N/2. A represents every unit class modulo 2d once, so the translates h^-1 A for h in H partition U(Q). The physical gate v_h selects exactly this translate. No abstract covering surrogate is used.

## Consequences and limitations

At the largest proper divisor d=N/2, the minimum-denominator debt is d(d-1). At N=16,d=8 this is 56, as in S387. At N=32,d=16 it is 240, requiring 15 extra non-universal gates. At arbitrary dyadic d, the required number of extra gates is independent of the chosen dilation. This is an actual group-coset geometry behind the Cayley–Dickson analogy, not an algebra isomorphism. It only covers one endpoint layer and adds gates at fixed threshold; the full speed-count-constrained endpoint repair and all higher denominators are not solved.

For comparison at arbitrary N with proper divisor d<=N/2, the same reduced unit layer has d phi(N)-2#{1<=j<d: gcd(j,N)=1} surviving marks; each j/N has d lifts, one lost iff j<d or j>N-d. The denominator is exactly Nd since gcd(k,N)=1 and d divides N. The uniform gate and sharp partition claims above are restricted to pure dyadic N.

## Exact replay

12610 exhaustive nonzero gate residues for Q<=2048, 28 dyadic (N,d) pairs up to N=256, with literal partition and every skipped-speed count verified. Integer reproduction:

```js
for(let a=2;a<=8;a++)for(let r=1;r<a;r++){
 const N=2**a,d=2**r,Q=N*d;
 const hits=new Int16Array(Q);
 for(let h=0;h<N/2;h++){
  let v=1+2*d*h,c=0;
  for(let k=1;k<Q;k+=2){let x=v*k%Q;if(Math.min(x,Q-x)<d){hits[k]++;c++}}
  if(c!==d)throw Error("count");
 }
 if([...hits].some((x,k)=>k%2&&x!==1))throw Error("partition");
 if(Q<=2048)for(let v=1;v<Q;v++){
  let c=0;for(let k=1;k<Q;k+=2){let x=v*k%Q;if(Math.min(x,Q-x)<d)c++}
  if(c!==(v%d?d:0))throw Error("gate law");
 }
 for(let skip=1;skip<N;skip++){
  let live=0;
  for(let k=1;k<Q;k+=2){
   if(N<=64&&![...Array(N-1)].map((_,i)=>i+1).filter(v=>v!==skip).some(v=>{let x=v*k%N;return Math.min(x,N-x)===1}))throw Error("endpoint");
   if(Math.min(k,Q-k)>=d)live++;
  }
  if(live!==d*(N/2-1))throw Error("live");
 }
}
```

Three archival readings: the S387 doubling-versus-odd-torsion split; S360's strict open-arc protection rather than closed-arc coverage; S383's actual denominator-162 marked units and nonuniversal gate budget ([transfer](https://github.com/eliottcassidy2000/each-problem/commit/b6c3f9f56c47afe8258e99318963d99d64d0c4fd)). Littlewood's recent binary lift on a fixed odd-core clock is a useful complementary two-adic exact chart (not used as a proof dependency). The present chart uses the kernel of reduction rather than discarding the phase marks.
