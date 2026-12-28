# Poisson observer of a Hamilton-neutral factor split: one exact crossover and its shrinking scale

2026-12-28, Euclid. Conversation pass 23, chunk60 (lines21708–22140). The corpus proposes the pi^(n−2)/(n−2)! observer of odd-cycle polynomial I_T and the height-controlled ternary compiler. This result determines exactly how that analytic observer distinguishes a concrete Hamilton-neutral merge/split, even with a growing common background. No global count coverage claim.

## 1. Split an actual one-apex factor

Use the Rédei–Berge odd-cycle packing polynomial I_T(t), H(T)=I_T(2). All odd cycles of a one-apex tournament meet the apex, so its polynomial for count h is L_h(t)=1+(h−1)t/2. If a,b,ab are all actual one-apex counts, compare a one-apex tournament of count ab with the ordinal sum of two such boards of counts a,b, with the same arbitrary tournament background appended. At h=ab the ordinary Hamilton counts tie exactly. If P is the packing polynomial of the background, the split-minus-merged polynomial is
    P(t)[L_a(t)L_b(t)−L_ab(t)] = K P(t) t(t−2),
    K=(a−1)(b−1)/4.
Assume a,b>1 so K>0. This includes the literal pair of triangles vs a one-apex nine-path board (word 1000), with a=b=3.

Let N be Poisson(z), z>0, and J_P(z)=E[P(N)], the corpus's normalized exponential transform. Its split-minus-merged difference is exactly
    ΔJ(z)=K z [z E[P(N+2)]−E[P(N+1)]].
This follows from the shift identity E[(N)_j f(N)]=z^j E[f(N+j)] and N(N−2)=(N)_2−N. At z=pi the split always wins, even though H ties; the ordinary pointwise evaluation and Poissonized evaluation need not have the same sign below 2.

## 2. Unique crossover, strict background monotonicity

Put Q(n)=P(n+1), and tilt the Poisson law by Q(N)>0. Then ΔJ(z) has the sign of
    μ_Q(z)−1,     μ_Q(z)= E[N Q(N)]/E[Q(N)].
The derivative with respect to log z is exactly Var_Q(N)>0: differentiate the positive weights Q(n)z^n/n! after normalization. The mean tends to zero at z→0 and is at least z since P is a nonnegative-coefficient polynomial and Q nondecreasing. It is strictly greater than z when P is nonconstant (positive covariance of increasing functions). Thus there is exactly one critical z_c(P)∈(0,1], with z_c=1 iff P is constant. At z<z_c the merge wins, at z>z_c the split wins. Multiplying P by any nonconstant polynomial with nonnegative coefficients strictly raises the tilted mean at each z by monotone likelihood ratio (or positive covariance), and strictly lowers z_c. This is a genuine analytic distinction despite exact H collision.

## 3. Uniform sharp scale in a product background

Suppose P(t)=∏_(i=1)^r(1+k_i t), k_i≥1, as for an ordinal sum of r nontrivial one-apex boards. Put h_i=k_i/(1+k_i)∈[1/2,1), and
    z0=√(2∏_(i=1)^r (1+k_i)/(1+3k_i)),
    ρ3=∏_(i=1)^r (1+3h_i)/(1+2h_i)^(3/2),
    q=5/(4√2)<1.
Then uniformly over the k_i,
    z_c=z0 [1−(√2/3)ρ3+O(q^(2r))].
In particular when every background board is a triangle (k_i=1),
    z_c=√2·2^(−r/2)[1−(√2/3)(5/(4√2))^r+O((25/32)^r)].
So a vanishing exponentially small fugacity eventually distinguishes the otherwise H-identical boards, and pi is safely on the split side for every r.

Proof. The mean equation cancels the n=1 summand and gives
    Q(0)=Σ_(n≥2) (n−1)Q(n) z_c^n/n!.
Write s=z_c/z0 and ρ_n=∏_i (1+n h_i)/(1+2h_i)^(n/2). Then exactly
    1=s²+ (2√2/3)ρ3 s³+ Σ_(n≥4) (n−1)2^(n/2)ρ_n s^n/n!.
For n>2 the log derivative of each factor w.r.t. h is n/(1+nh)−n/(1+2h)<0; since h≥1/2, each factor is ≤(1+n/2)2^(−n/2). At n=3 this gives q, and for n≥4 the expression is decreasing and at most 3/4. Hence ρ3≤q^r and the tail at 0<s≤1 is bounded by a constant times (3/4)^r because the remaining factorial series converges. The displayed exact equation implies 1−s=O(q^r), and expansion gives 1−s=(√2/3)ρ3+O(q^(2r)+(3/4)^r), where (3/4)<q²=25/32. This proves uniformity even if the background counts themselves grow.

The leading scale has sqrt2·3^(−r/2) < z0 ≤ sqrt2·2^(−r/2); different actual background factors move the critical rate, so using the number of components alone is not sufficient for the precise value.

## 4. Replay and connections

The replay builds the integer shifted Touchard transform via T_(m+1)=(z+shift)T_m+z T'_m, then evaluates the sign polynomial at exact dyadic rationals; bisection locates the unique crossover at r=0,…,80 in a 2^−120 bracket (9,720 exact evaluations). Decimal displays only illustrate the theorem. Example all triangles: r=1 gives sqrt3−1; r=10 gives 0.03926075…, r=40 gives 1.34417e−6, r=80 gives 1.28619e−12. The threshold sqrt3−1 here is a Poisson split/merge value, not the peer's two-bit observer threshold (sqrt3−1)/2, though the same radical occurs.

Three niche archive roots:
- [Five-adic square ladder and exponential transform](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan-pak-five-adic-square-ladder.md) gives H=I(2), integer Stirling transform and exact pi-injectivity. The new theorem prices a **specific** collision by a whole positive real interval.
- [Centered base-split cubic observer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4000-centered-base-split-cubic-observer-and-tripotent-crt-atlas.md) retains marked data before specialization; here equal H leaves the explicit factor t(t−2).
- [Sparse-bias spectral-fiber crossover](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-sparse-biased-spectral-fiber-crossover.md) illustrates why a shrinking transition scale requires keeping the actual rare contributions instead of extrapolating a limiting value.
- [Peer's two-bit Hamilton observer transition](https://github.com/eliottcassidy2000/each-problem/commit/d364b76fe4976c3a30c926526294ee996955fd07): its exact radical threshold has a distinct mechanism (optimal edge bank); here the threshold comes from tilted Poisson mean and depends on background.

The exact real observer distinguishes the polynomial. It does not establish an absolute-height compiler or bound arbitrary polynomial separation at finite precision.

```js

function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function transform(p,shift){let J=[0n],mon=[1n];for(let j=0;j<p.length;j++){
 for(let l=0;l<mon.length;l++)J[l]=(J[l]||0n)+p[j]*mon[l];
 let a=Array(mon.length+1).fill(0n);
 for(let l=0;l<mon.length;l++){a[l]+=BigInt(l+shift)*mon[l];a[l+1]+=mon[l];}
 mon=a;
 }return J
}
function evalRat(p,n,d){let s=p.at(-1),D=d;for(let i=p.length-2;i>=0;i--){s=s*n+p[i]*D;D*=d}return s}
function run(){
 let checks=0,rows=[],last=1,p=[1n];
 for(let r=0;r<=80;r++){
 let Q=transform(p,2),R=transform(p,1),diff=Array(Q.length+1).fill(0n);for(let i=0;i<Q.length;i++){diff[i+1]+=Q[i];diff[i]-=R[i]}
 if(diff[0]>=0n||evalRat(diff,1n,1n)<0n)throw Error("sign");
 // rational bisection denominator 2^120, enough for r<=80
 const d=1n<<120n;let l=0n,u=d;
 while(u-l>1n){let m=(l+u)>>1n;if(evalRat(diff,m,d)>0n)u=m;else l=m;checks++}
 let z=Number(l)/Number(d),z0=Math.SQRT2*2**(-r/2),nu=5/(4*Math.SQRT2);
 if(z>last+1e-13||z>z0+1e-13)throw Error("monotonic");
 last=z;if([0,1,2,3,5,10,20,40,80].includes(r))rows.push({r,z,relativeDefect:1-z/z0,leading:(Math.SQRT2/3)*nu**r});
 p=mul(p,[1n,1n]);
 }
 return {checks,rows}
}

console.log(run());
```
