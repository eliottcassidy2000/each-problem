# Transfer 5362–5364: the two cospectral templates have different first relative corrections

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5364-L5366).

- [S296 multicore re-entry](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session296_multicore_metagraph_20261113/README.md): the same target can require changing the continuation carrier. Here eliminating the common degree by residue replaces a time-sum with a single angular saddle.
- [S297 cyclic cut origin](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session297_parity_cutoff_20261113/README.md): separate cyclic and marked views. The calculation uses one fixed coordinate to eliminate the common angular direction; it does not average away the boundary amplitude.
- [S298 marked root preparation](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session298_exact_target_geometry_20261113/README.md): a common unrooted count can hide future distinctions. The leading prefactor also agrees for our pair, but its next relative term can differ.

## Full first correction and exact separation

Use the [regular equal-block equivalent](https://github.com/eliottcassidy2000/each-problem/commit/f60ef0a44d335e72749f32a494f92c8eaf4dc876), with N=qm, z=log(1+1/d), adjacency A and leading equivalent L_A(m). The two [cospectral order-nine templates](https://github.com/eliottcassidy2000/each-problem/commit/7125207de00da507f7f938d122857cb447d694f2) satisfy

    H_A(m) = L_A(m) [1+C_A(z)/N+o(1/N)],
    H_B(m) = L_A(m) [1+C_B(z)/N+o(1/N)],    C_A(z)≠C_B(z).

The exact proof of inequality is modular algebra at a formal parameter followed by transcendence, not a finite-size fit. It does not give the sign at physical z.

### Pole and angular saddle

The nonempty directed run-word generating function at exponential block variables x is
F=1ᵀ W(I−AW)^(−1)1, with W=diag(e^(x_i)−1); the desired count is (m!)^q [x_1^m…x_q^m]F.
Write x_i=z w exp(t_i), t_q=0, and D(w,t)=det(I−AW), E(w,t)=det(I−(A+J)W). The rank-one determinant lemma gives F=1−E/D. On |w|≤1 the only possible singularity with pure imaginary t in the angular cube is w=1, t=0 modulo 2π. For |w|<1 the comparison matrix dW is strictly subcritical. On |w|=1, each |e^(x_i)−1|≤1/d, with equality only if w exp(t_i)=1, by the strict triangle inequality on its positive entire series. If any inequality is strict, irreducibility gives spectral radius <1; the fixed t_q then gives the uniqueness claim. Near the critical point the simple pole w=w(t) is analytic since w D_w(1,0)≠0. By compactness the complementary angles allow a uniformly larger radius, and near zero one may enlarge the w-contour through just this pole. The radial coefficient is therefore B(t)exp(N K(t)) up to an exponentially small error, with

    K(t)=−log w(t),     B(t)= E(w(t),t)/(w(t) D_w(w(t),t)).

The angular phase is K(t)−∑_(i<q)t_i/q. Its stationary Hessian Q is positive definite: the Perron exponent equation for the normalized tilted walk, followed by implicit differentiation, gives Q=(1/μ) times the transverse covariance pulled back along t→t−mean(t)·1, with t_q=0. Equivalently the linear shift −K removes the constant mode, and its second derivative divides by the scalar mean μ. This uses exactly the positive covariance computed in the leading theorem, with no new independence assumption.

Let K_j and B_j be their degree-j homogeneous Taylor terms at 0 and Z a centered (q−1)-variate Gaussian of covariance Q^(-1). Under t=iZ/√N the two odd terms of relative order N^(-1/2) integrate to zero. The relative 1/N coefficient is exactly

    C_A(z) = E[ −B₂(Z)/B₀ + (B₁(Z)/B₀)K₃(Z) + K₄(Z) − K₃(Z)²/2 ].

The real part of the centered exponent is strictly quadratic negative near zero; cut to |θ|≤N^(-1/2)log N and Taylor expand with a Gaussian integrable bound. The remainder is o(1/N) relative. The signs are from i²=−1, i³=−i and i⁴=1. Thus all four contributions are necessary, not just the [previous cubic separation](https://github.com/eliottcassidy2000/each-problem/commit/6b71c12ad87612b7ad969132a723fd32e0d8b516).

### Exact modular certificate

Replace e^(z w exp(t_i)) by (1+1/d) exp(ζ(w exp(t_i)−1)). It agrees at ζ=z and keeps the pole at (1,0) at every ζ. Finite jets, implicit solve, inversion of the Hessian, and Wick contraction show that C_A(ζ), C_B(ζ) are rational functions over Q. At ζ=1, reduction modulo 1009 gives 917,46 respectively; modulo 10007 gives 2704,6923; modulo 65521 gives 28490,43257. The legitimate nonzero denominators are checked by the modular inversions. The functions are therefore different over Q, and cannot agree at ζ=z by the transcendence of z (its exponential is rational and z is nonzero). The preceding Hessian and simple-pole checks ensure no denominator vanishes there. The modular certificate evaluates the **complete** coefficient, not a selected tensor component.

Here is the full small replay. Monomials use base-16 packed exponents (all degrees at most six and eight variables in the tested case), coefficient lists are grouped by degree, and the two determinants are expanded by multilinearity in their columns before truncation. The function evaluates at ζ=1 and uses Gaussian pairing recurrence. All products are exact JavaScript integers at the stated primes.

```javascript
const correction = (g,p)=>{
const n=g.length,h=n-1,d=h/2,M=(x)=>((x%p)+p)%p;
function inv(a){if(!a)throw Error("zero");let b=p-2,u=1;for(;b;b>>=1,a=a*a%p)if(b&1)u=u*a%p;return u}
const Kd=k=>{let x=(k&0x0f0f0f0f)+((k>>>4)&0x0f0f0f0f);return (x&255)+((x>>>8)&255)+((x>>>16)&255)+(x>>>24)};
const empty=()=>Array.from({length:7},()=>new Map());
const one=empty();one[0].set(0,1);
const t=Array.from({length:n},(_,i)=>{const z=empty();if(i<h)z[1].set(16**i,1);return z;});
function add(a,b,c=1,L=6){const r=a.map(x=>new Map(x));for(let i=0;i<=L;i++)for(const [k,v]of b[i]){let u=M((r[i].get(k)||0)+v*c);if(u)r[i].set(k,u);else r[i].delete(k);}return r}
function term(a,i){const r=empty();r[i]=a[i];return r}
function mul(a,b,L){const r=empty();for(let i=0;i<=L;i++)for(let j=0;j<=L-i;j++){const row=r[i+j];for(const [k,v]of a[i])for(const [u,w]of b[j]){const x=k+u;row.set(x,M((row.get(x)||0)+v*w));}}return r;}
function det(T){let z=1;for(let i=0;i<n;i++){let j=i;while(j<n&&!T[j][i])j++;if(j===n)return 0;if(j!==i){[T[j],T[i]]=[T[i],T[j]];z=M(-z)}const c=T[i][i],ci=inv(c);z=M(z*c);for(let r=i+1;r<n;r++){let a=M(T[r][i]*ci);for(let k=i+1;k<n;k++)T[r][k]=M(T[r][k]-a*T[i][k]);}}return z}
const y0=inv(d),v0=M((d+1)*y0),y=[y0,v0,v0,M(5*v0*inv(6)),M(15*v0*inv(24))];
const data=[];for(let b=0;b<1<<n;b++){const set=[];for(let i=0;i<n;i++)if(b>>i&1)set.push(i);if(set.length>4)continue;let c=[0,1].map(e=>det(g.map((r,i)=>g.map((_,j)=>{const u=(r>>j&1)+e;return (b>>j&1)?M(-u):M((i===j?1:0)-u*y0)}))));data.push([set,c]);}
function vec(K,L){return t.map(x=>{const v=add(x,K,-1,L);let a=empty(),b=empty(),w=one;for(let j=0;j<=L;j++){if(j){w=mul(w,v,L);a=add(a,w,y[j],L);}if(j+1<y.length)b=add(b,w,(j+1)*y[j+1],L);}return[a,b]})}
function fun(V,L,ix,rad=false){let r=empty();for(const [s,c]of data){if(!c[ix]||s.length>L+(rad?1:0))continue;for(const a of rad?s:[-1]){const u=s.filter(x=>x!==a);let z=one;for(let i=0;i<u.length;i++)z=mul(z,V[u[i]][0],L-(u.length-1-i));if(rad)z=mul(z,V[a][1],L);r=add(r,z,c[ix],L)}}return r}
const r0=fun(vec(empty(),0),0,0,true)[0].get(0),ri=inv(r0);let K=empty();
for(let k=1;k<=4;k++)K=add(K,term(fun(vec(K,k),k,0),k),ri,k);
if(fun(vec(K,4),4,0).some(r=>[...r.values()].some(x=>x!==0)))throw Error("nonzero K residual");
const V=vec(K,2),E=fun(V,2,1),R=fun(V,2,0,true),U=add(add(empty(),R,ri,2),one,-1,2);
const B=mul(add(empty(),E,inv(E[0].get(0)),2),add(add(one,U,-1,2),mul(U,U,2),1,2),2);
const corr=add(add(add(add(empty(),term(B,2),-1),mul(term(B,1),term(K,3),4)),term(K,4)),mul(term(K,3),term(K,3),6),-inv(2));
const G=Array.from({length:h},(_,i)=>Array.from({length:2*h},(_,j)=>j<h?M((K[2].get(16**i+16**j)||0)*(i===j?2:1)):Number(i===j-h)));
for(let i=0;i<h;i++){let j=i;while(j<h&&!G[j][i])j++;if(j===h)throw Error("singular Hessian");[G[i],G[j]]=[G[j],G[i]];const c=inv(G[i][i]);G[i]=G[i].map(x=>M(c*x));for(j=0;j<h;j++)if(j!==i){const a=G[j][i];G[j]=G[j].map((x,k)=>M(x-a*G[i][k]));}}
const memo=new Map([[0,1]]);function moment(k){if(memo.has(k)) return memo.get(k);let i=0;while(!(15&(k>>>(4*i))))i++;let z=k-16**i,s=0;for(let j=0;j<h;j++){const a=15&(z>>>(4*j));if(a)s=M(s+a*G[i][j+h]*moment(z-16**j));}memo.set(k,s);return s}
return M(corr.reduce((v,r)=>[...r].reduce((w,[k,a])=>M(w+a*moment(k)),v),0));
};
const A=[228,53,464,71,201,284,418,298,27];
const B=[228,53,464,263,105,396,170,282,83];
for(const p of [1009,10007,65521])
  console.log(p,correction(A,p),correction(B,p));
```

Compare [the scalar resonance's explicit Taylor remainder](https://github.com/eliottcassidy2000/each-problem/commit/537ec41974313b1422b2f47a96c8eb01178a79e1): in both settings the cubic alone is insufficient, but the analytic variables and the correction are different. This separates the two asymptotic sequences at relative order 1/N; no Chan–Pak occupancy claim.
