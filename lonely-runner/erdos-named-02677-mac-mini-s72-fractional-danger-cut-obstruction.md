# S72 transfer 395 — the complete linear danger bank cannot certify construction-scale exclusion

Source [mac-mini S72, HYP-3782](https://github.com/eliottcassidy2000/math/commit/fa887b14119e9bc855e7ba2b9d1a53f2e630d4bd). The archive's lazy integer cuts are valid for strict beaters; the suggested *nonnegative linear combination* certificate is a distinct claim. Here is an explicit obstruction even for the FULL continuous cut bank.

## 1. All-height-in-n uniform fractional danger lemma

For integer n≥3 put V=n(n−1), h=n/(V+1). At every t on the circle,
\[
 \#B(t)\ge n,\quad B(t)=\{1\le v\le V:\|vt\|<h\}.
\]
This is sharp at t=1/(n−1), where precisely the n multiples of n−1 are bad.

Proof: place the V+1 points {jt}, j=0,...,V into n half-open equal bins of width 1/n<h. At least one bin contains n or more indexed points. Differences from the smallest index give n−1 distinct positive bad speeds. Suppose |B|=n−1. The selected n indices c₀<...<c_{n−1} must be an arithmetic progression of step d: their distinct positive differences are exactly {c_j−c₀:j≥1}, and the n−2 ordered positive differences c_j−c₁ (j≥2) must be exactly its smallest n−2 elements, since all are smaller than c_{n−1}−c₀. Thus c_j−c₁=c_{j−1}−c₀. In particular B={d,2d,...,(n−1)d}, d≤n.

All the selected angular points are in one bin, so their consecutive angular differences are the same signed representative δ=dt−a (a integral); they cannot wrap within the bin. Hence |δ|<1/[n(n−1)]=1/V. If d>1 and gcd(a,d)=g>1, the positive speed d/g<d is bad (distance ≤|δ|/g), a contradiction. Thus a is a unit modulo d when d>1.

If d=n, choose 1≤v<d with av≡−sign(δ) mod d, choosing either sign when δ=0. Then ||vt||≤1/n<h, because v|δ|<1. This contradicts B. If d<n and |δ|<1/(V+1), speed nd≤V is bad, since its distance is ≤n|δ|<h. Otherwise choose v∈[V−d+1,V] with av≡−sign(δ) mod d. For d>1 this is not a multiple of d; for d=1 take v=V>n−1. Now (V−d+1)/(V+1)≤v|δ|<1, so ||vt||≤(1−v|δ|)/d≤1/(V+1)<h. Again a contradiction. This proves the strict count.

The uniform rational vector x_v=1/n thus satisfies every continuous strict danger cut ∑_{v∈B(t)}x_v≥1, cardinality ∑x=n−1 and bound constraints 0≤x≤1. All divisibility cuts q≤n−1 hold, but q=n misses by 1/n. That last deficit distinguishes the extra covering obligation from the uniform continuous danger bank.

## 2. Repair the missing divisor, with an exact fractional certificate

Define the following explicit vector, independent of any solver:
\[
 x_1=0,\quad x_n=2/n,\quad x_v=1/n\ (2\le v\le V,\ v\ne n).
\]
Its mass is n−1. For every q=2,...,n−1 at least n candidates are divisible by q, none is v=1, and the extra weight cannot hurt. At q=n the n−1 multiples plus the extra unit at n meet the cut exactly. Every primitivity cut ∑_{p∤v}x_v≥1 also holds: for n≥4 at least V−floor(V/2)−1≥n nonmultiples remain even after dropping v=1 (check p=2,3,5 separately for n=3, all larger primes give the full mass).

Let the weighted multiplicity be w_1=0,w_n=2,w_v=1 otherwise; g_n(t) is the n-th smallest member of the multiset of ||vt|| where each distance appears w_v times. The strict continuous danger cuts hold exactly when g_n(t)<h for every t. The maximum G_n of g_n is an exact rational obtained from the full rational breakpoint bank a/d with 1≤d≤2V, 0≤a≤floor(d/2): each distance has affine segments with slopes ±v; order-statistic changes can occur only at individual bends (denominator 2v) or intersections (denominator v+w or |v−w|). Equal slopes do not create extra breakpoints. The maximum of the continuous piecewise affine function occurs on this finite bank by symmetry.

An exact integer replay for n=3,...,24 finds
\[
 G_n=\frac{n}{n^2-1}\quad(n\ne4),\qquad G_4=2/7.
\]
In each case the displayed maximum is attained at t=1/(n²−1) (n=4 at 1/7). In particular:
| n | V | G_n | strict construction threshold h |
|---:|---:|---:|---:|
|12|132|12/143|12/133|
|13|156|13/168|13/157|
|14|182|14/195|14/183|

These are explicit, strictly feasible fractional witnesses for the complete construction-scale linear relaxation at all three target sizes, not merely for a finite lazy-cut subset. The proof of the continuous bound uses the rational bank; the observed all-n pattern beyond 24 remains a conjecture. The unweighted lemma in part 1 is unconditional for all n.

Consequences: no Farkas certificate consisting solely of nonnegative combinations of these linear cuts, cardinality and box constraints can prove integer infeasibility at these sizes, because the exact rational vector satisfies them. The actual integer case may still be infeasible: integrality or higher-degree constraints are indispensable. The appropriate optimization object is the integer set-cover problem, not a scalar log-concavity or Toeplitz positivity reframe. The archived SciPy code also treats any non-success status as INFEASIBLE; timeout/iteration-limit or numerical error are not certificates. A valid integer closure requires exact enumeration, a verified unsatisfiability certificate, or a solver result with its actual infeasible status plus independent exact proof of the rows. We do not assert the historical n=12 collaborator proof is false; we do not establish it here either.

## 3. Exact replay (no LP package needed)

This checks the maximum with integer arithmetic. All products are small at n≤24; include duplicated n, not duplicated speed identities in the actual integer problem.

~~~js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=3;n<=24;n++){
 const V=n*(n-1);let best=[0,1],at=[0,1];
 for(let d=1;d<=2*V;d++){
  let f=new Uint16Array(1+Math.floor(d/2));
  for(let a=0;a<=Math.floor(d/2);a++){
   f.fill(0);
   for(let v=2;v<=V;v++){let r=a*v%d;f[Math.min(r,d-r)]+=v===n?2:1}
   let s=0,k=0;while(s<n)s+=f[k++];
   let x=k-1;if(x*best[1]>best[0]*d){best=[x,d];at=[a,d]}
  }
 }
 let g=gcd(...best),t=gcd(...at);
 let expect=n===4?[2,7]:[n,n*n-1];
 if(best[0]*expect[1]!==best[1]*expect[0])throw Error("max");
 if(best[0]*(V+1)>=best[1]*n)throw Error("not strictly feasible");
 const w=v=>v===1?0:v===n?2:1;
 for(let q=2;q<=n;q++){let s=0;for(let v=q;v<=V;v+=q)s+=w(v);if(s<n)throw Error("divisor")}
 for(let p=2;p<=V;p++){let s=0;for(let v=1;v<=V;v++)if(v%p)s+=w(v);if(s<n)throw Error("nonmultiple")}
 console.log(n,best.map(x=>x/g),at.map(x=>x/t));
}
~~~

Three archive roots: HYP-3731 danger circulant integer program, HYP-3778 bounded transition, HYP-2974 full Fourier/Toeplitz bank. The peer's [actual joint min-cost flow](https://github.com/eliottcassidy2000/each-problem/commit/b370868e17f68d6bb00d7f2b545a09a866f8f694) is an instance where the constraint graph really is integral; our explicitly fractional feasible vector shows where that inference fails for general runner covering. The next useful step is a low-degree Boolean certificate or an exact branch cover separating this vector, not adding arbitrarily many continuous phase rows in the same relaxation.
