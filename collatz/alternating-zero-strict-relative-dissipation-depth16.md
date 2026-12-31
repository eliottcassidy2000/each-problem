# Alternating-zero relative detail: strict dissipation identity and depth-16 certificate

The [monotone relative detail theorem](https://github.com/eliottcassidy2000/each-problem/commit/f5ccc6af0e8ea747b1dc0d7fbaa34a978bd79d6a) introduces K_m=chi²(f_(m+1)||f_m) and J_m=KL(f_(m+1)||f_m), which are monotone under renewal. Here the actual loss is a positive posterior-variance form; strictness has an elementary all-depth proof. An extended exact replay improves both the information-dimension and lower pointwise-dimension certificates.

## Literal loss and strictness
Let f=f_m, g=f_(m+1), U=g/f. Split the geometric waiting clock h into h=r+3l, r in {0,1,2}, and l>=0 independently. Write a=27/64 and q_l=(1−a)a^l. Set F=B^(-1) A³ B on X, the isometry from the first-phase grouping, and Rv(x)=sum_l q_l v(F^(-l)x). On the r-phase output after the map A^r B, the two transformed densities are a common positive constant times Rf and Rg. In particular the common first phase cancels in the likelihood ratio and relative detail:
    K_(m+1)=integral Rf (Rg/Rf−1)^2.
Define f_l(x)=f(F^(-l)x) and U_l(x)=U(F^(-l)x). The exact variance-of-mixture identity is
    K_m−K_(m+1)
      =(1/2) integral sum_(l,k>=0) [q_l q_k f_l f_k/Rf] (U_l−U_k)^2.
It is simply the posterior variance of U under weights q_l f_l/Rf. This is a law-specific positive conductance, not an arbitrary signed-packet norm.

The summand l=0,k=1 alone forces strict loss unless U is invariant under F. On the depth-(m+1) cylinder quotient, F is a cyclic permutation of order N=3^(m+1), since B identifies it with one phase in the next quotient and A³ acts transitively there. Every f_l is strictly positive. Hence U invariant implies U constant, then U=1 by normalization. But the first nonzero detail never vanishes: T is injective on signed densities, by the invertible geometric resolvent and the injective B pushforward, or by the [all-depth lower detail norm](https://github.com/eliottcassidy2000/each-problem/commit/a10ab777968edc913c43d1f6d2da0aed9e8df867). Thus K_m>0 and K_(m+1)<K_m at every m. Similarly J decreases strictly by strict convexity of x log x.

There is a universal explicit (vanishing) lower tariff: put L=min f_m, M=max f_m. For all x, f_l f_k/Rf>=L²/M. Then
    K_m−K_(m+1) >= (L²/M)(||U||_2²−||RU||_2²).
On the N-cycle the resolvent multiplier at phase theta is (1−a)/(1−a e^(i theta)), so for nonconstant modes the loss is at least
    gamma_N = 2a(1−cos(2pi/N))/[(1−a)^2+2a(1−cos(2pi/N))].
The Haar variance of U is >=K_m/M (weighted variance minimizes over constants, and integral f U=1). Therefore
    K_(m+1) <= [1−(L/M)^2 gamma_N] K_m.
In particular L/M>=(27/48)^m by the exact first-phase multipliers and convex averaging. This confirms a strict all-depth quantitative decrease, but the displayed fractional payments are summable and cannot force K_m->0. The remaining task is to exploit the ACTUAL likelihood-ratio phase distribution in the positive posterior form. The analogous KL and chi-square loss are comparable by Taylor curvature on the actual likelihood-ratio range [27/37,48/37]: their quotient lies between 37/96 and 37/54.

## Depth 16 exact certificate
Using the same directed-rounded normalized-density recurrence as the prior note, but walking backwards by x -> (x+kM)/4, k chosen modulo 4 (to avoid unsafe integer multiplication by an inverse mod M), the exact relative-detail bounds are:
    n     cells      eps_n    lower K_(n−1) * 10^15   upper * 10^15
    14    4782969    674      243417301                243419036
    15    14348907   880      104383437                104385053
    16    43046721   1147     44807957                 44809470
The last level streams the final quotient with no output array; all counts above are integer bounds (not approximated logarithms). Max f_15<2.043 by its finite interval certificate (lower-entry max 2.0422318096561867, error 880/2^40). Consequently
    J_infty <= (5/9)K_15 <= 2.489415e-8,
    dim_info > 0.999999977,
    founder mutual information I_m <= 37K_15 < 1.658e-6 nats, m>=15.
Also the raw Haar squared detail D_16 <= max f_15 * K_15 < 9.155e-8. The [conditional Haar-shell inequality](https://github.com/eliottcassidy2000/each-problem/commit/643a4f02efa08de4a287458028c17a43f51d4ff2) thus gives lower pointwise dimension >0.999999916 via its all-depth exponential collision bound. These remain separate dimension statements and do not prove absolute continuity or ordinary Collatz convergence.

Exact replay, modifying the previous proof only to make backward modular division safe and stream the last level:
```js
let Q=2**40,lo=new Float64Array([Q]),eps=0;
for(let n=1;n<=16;n++){
 let N=3**n,M=3*N,back=x=>(x+M*((4-(x%4)*(M%4)%4)%4))/4,
 out=n<16?new Float64Array(N):null,E=Math.ceil(48*eps/37)+5,x=back(1),v=0;
 const get=x=>x%9===7?lo[((2*(x-1)/3)%N-1)/3]:0;
 for(let j=0;j<200;j++){v=Math.floor(3*(v+get(x))/4);x=back(x)}
 let UP=0n,LOW=0n,min=Infinity,max=0;
 for(let j=0;j<N;j++){
  v=Math.floor(3*(v+get(x))/4);let i=(x-1)/3;if(out)out[i]=v;
  min=Math.min(min,v);max=Math.max(max,v);
  if(n>=14){let g=lo[i%(N/3)],h=v;
   let a=Math.max(h+E-g,g+eps-h),b=Math.max(0,h-g-eps,g-h-E),ag=BigInt(g);
   UP+=(BigInt(a)**2n+ag-1n)/ag;LOW+=BigInt(b)**2n/BigInt(g+eps)}
  x=back(x)
 }
 if(n>=14){let den=BigInt(N)*BigInt(Q),mul=10n**15n;
  console.log(n,E,String(LOW*mul/den),String((UP*mul+den-1n)/den));
  if(n===15 && (BigInt(max+E)*1000n>=2043n*BigInt(Q)))throw Error("max");
  if(n===16 && UP*mul>44809470n*den)throw Error("K15");
 }
 lo=out;eps=E
}
```

Three archive bridges: [deadline seam covariance contraction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-deadline-seam-variation-information-contraction.md) uses the actual conditional suffix laws, not ranks alone; [inhomogeneous tree-broadcast feedback](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-tree-broadcast-inhomogeneous-feedback.md) distinguishes cumulative from level-wise information budgets; [polymer Dirichlet sidecar](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc14_polymer_dirichlet_bridge_codex_s239.out) proposes retaining boundary conductance, which here becomes an exact law-specific positive pair form. No infinite tail estimate is claimed from these finite values.
