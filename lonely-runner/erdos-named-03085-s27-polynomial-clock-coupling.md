# Transfer 803: exact polynomial-clock equidistribution coupling and a hostile clustered pair

Named source index 3085, kind-pasteur:2026-07-06:s27. Read [actual reflection](https://github.com/eliottcassidy2000/math/blob/a5da39e9b73a5d7ff30c58d6189ff12a8517d73a/07-reflections/the-equi-axis-equicontinuity-is-equidistribution-is-dodge-not-patch-kps-S27.md) and [broadcast](https://github.com/eliottcassidy2000/math/blob/a5da39e9b73a5d7ff30c58d6189ff12a8517d73a/agents/broadcast/MSG-1778-from-kind-pasteur-2026-07-06-kps-2026-07-06-s27-the-equi.md). Its equidistribution versus patch analogy is useful, but a scale gap alone does not give joint independence, and a bounded ratio of speeds does not imply bounded primitive height. Even the primitive consecutive banks (N,N+1,...,N+11) grow without bound while every ratio tends to 1.

## Exact coupling for arbitrary fixed polynomial speed charts

Fix integral rows c_i=(c_{i0},...,c_{ih}), i=1,...,n, none zero. For integer N>=2 put v_i(N)=sum_j c_{ij} N^j (consider heights with all speeds nonzero). Let H be the image of the (h+1)-torus under x_i=sum_j c_{ij} u_j mod1. It is a connected subtorus, not necessarily the full n-torus. Put B_i=sum_{j<h}|c_{ij}|, B=max_i B_i. For fixed r in [0,1/2] let safe_r denote the event that every coordinate has distance >=r from Z.

**Theorem.** For physical time t uniform on [0,1) and U uniform on the (h+1)-torus,
|Pr(safe_r(v(N)t))-Pr(safe_r(cU))| <= min(1,4 sum_i B_i/N).
Also max_{x in H}min_i||x_i||-B/N <= M(v(N)) <= max_{x in H}min_i||x_i||. These bounds are uniform in r and keep the named phase chart.

Proof: take independent uniform U_0,...,U_h in [0,1). Set d_j=floor(N U_j) for j<h and
t=sum_{j<h} d_j/N^(j+1) + U_h/N^h.
Then t uniform: its first h base-N digits are independent uniform digits and the residual tail independent uniform. For j<h the fractional part of N^j t is in the same N-adic half-open interval as U_j (both have first digit d_j), and for j=h it equals U_h. Hence coordinate phase difference is at most B_i/N in circle distance. Because row c_i is an integer nonzero row, its ideal phase c_i dot U is uniform on the circle. The i-th safety indicator can change only within distance B_i/N of the two threshold endpoints, of measure at most 4B_i/N. Union bound proves the mass statement. For maxima choose any ideal maximizer and the corresponding digit/time map; distance to Z is 1-Lipschitz. Every actual time phase lies in H exactly (take U_j={N^j t}), proving the opposite bound. No independence across the output coordinates is asserted.

In particular, a truly fixed slow bank plus a dilated fixed fast bank has factorized safety when the row chart separates into disjoint input coordinates. A common fast cluster (N,N+1) does NOT factor from a slow 1, even though each fast speed tends to infinity relative to the slow one.

## Actual strict hostile test

For (1,N,N+1), the ideal phases are (u,w,u+w). For 0<r<=1/4, write d=||u||. Given safe u, the allowed w mass for both fast coordinates is 1-4r+(2r-d)_+, because the two bad arcs have overlap exactly (2r-d)_+. Integrating over u with d>=r gives
lim Pr(all safe)= (1-2r)(1-4r)+2 integral_r^(2r) (2r-d) dd = 1-6r+9r^2.
The independent product of slow and fast marginal limiting masses is (1-2r)^3, since (w,u+w) jointly has uniform Haar law. At r=2/25 these are 361/625 and 9261/15625, difference 236/15625 in favor of the product. This is an actual locked two-fast-phase correlation, not a numerical analogy. The relation v_3=v_1+v_2 persists exactly, matching the [S26 annihilator replacement](https://github.com/eliottcassidy2000/each-problem/commit/0b0ae5fd99f0cb17a85d7fe63d869cbc82b7eab0).

Integer-grid replay for every N=2,...,120, 29,589 interval checks. No floating point comparisons of threshold contacts. The derived error bound here is 8/N, since B=(1,0,1).
```js
let checks=0;
for(let N=2;N<=120;N++){
 let V=[1,N,N+1],Q=25*N*(N+1),ends=new Set([0,Q]);
 for(let v of V)for(let i=0;i<v;i++){
  ends.add((25*i+2)*(Q/(25*v)));ends.add((25*i+23)*(Q/(25*v)));
 }
 let E=[...ends].sort((a,b)=>a-b),good=0;
 for(let j=1;j<E.length;j++){
  const t=E[j]+E[j-1];
  if(V.every(v=>{let x=(v*t)%(2*Q);return 25*Math.min(x,2*Q-x)>=4*Q}))good+=E[j]-E[j-1];
  checks++;
 }
 if(Math.abs(good*625-361*Q)*N>8*625*Q)throw Error("bound");
}
console.log(checks);
```

Three archive analogues: [paired digit-address carry](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md), [finite precision gluing](https://github.com/eliottcassidy2000/math/commit/7b0497b2e1ec95400ac2daef897c23cc46ada96b). This is complementary to the [actual one-sided first-chamber compiler](https://github.com/eliottcassidy2000/each-problem/commit/8f82aec4495475dd1f7174082e547f3d2d79b594) and the peer fast inserted phase baseline: here all phases are coupled at once, independently only at the input digit level. No full gap proof, AP uniqueness or unbounded-height reduction to finitely many primitive integer vectors follows.
