# Rounded Collatz return words: both sign dwell counts have a full lattice, joint local limit and exponential modular mixing

2026-12-24. Extend [the exact bounded-debt return graph](https://github.com/eliottcassidy2000/each-problem/commit/65a4d25cb6dca272bf2b83d620d0e7edb2), inspired by [Gauss's positive marked cut-arc transfer and modular limit](https://github.com/eliottcassidy2000/each-problem/commit/1e532026ca9632487b38b96b09b9be278e9036d5). The ensemble here is bounded-debt rounded residue return classes, not tournaments or actual infinite Collatz orbits.

For finite caps -L<=s<=U with L,U>=1, take the reachable/co-reachable part of the exact relative (s,B) graph. It is finite by the normalized carry bound proved previously, and strongly connected by its construction. The root (0,0) has two self-loops, so it is primitive. Write lambda for its Perron eigenvalue.

For an accepted r-digit tape define N_- and N_+ as counts of arrivals with s<0 and s>0 respectively (departure counts agree for a closed root word). Each nontrivial primitive return must visit both signs, but this does NOT constrain the pair to a proper lattice. Two specific legal return tapes within [-1,1] are

    0122    : (0,0),(-1,0),(0,1),(1,2),(0,0)              -> (N_-,N_+)=(1,1)
    010202  : (0,0),(-1,0),(0,1),(0,1),(1,2),(1,2),(0,0)  -> (N_-,N_+)=(1,2).

Together with either root self-loop, they generate the full marked lattice with length:

    (1,0,0), (4,1,1), (6,1,2)   in Z^3,

whose determinant is 1. The two signs are independent lattice directions even though every nontrivial return requires both.

## 1. All fixed joint moduli mix exponentially

For each edge into state of debt s, mark g(e)=(1_{s<0},1_{s>0}). Define the weighted adjacency W(z)=sum_edges exp(z·g(e)) in each entry, so [W(0)^r]_{00} counts accepted words and [W(i theta)^r]_{00} is the Fourier-marked count. Edges of distinct rounded symbols are counted separately.

For every theta not zero modulo 2pi in both coordinates, spectral radius(W(i theta))<lambda. Proof: entrywise triangle inequality gives upper bound lambda. If equality holds, an eigenvector at eigenvalue eta lambda, |eta|=1, has coordinate moduli proportional to the positive Perron vector of W(0). (Multiply the componentwise triangle inequality by the positive left Perron vector to force equality everywhere.) Equality in each triangle inequality implies that for every labelled edge i->j,

    exp(i theta·g(e)) phase_j = eta phase_i.

A zero-mark root self-loop forces eta=1. Multiplying along the two displayed closed words forces theta_−+theta_+ and theta_−+2theta_+ both zero modulo 2pi. These imply theta=0 modulo 2pi, contradiction. The proof does not assume a simple graph or an unweighted special eigenvector.

For any fixed integer q>=2 the q^2 characters of the mark pair mod q include exactly one with Perron radius lambda. All other powers are exponentially smaller (polynomial Jordan factors can be absorbed into a slightly larger subunit exponential factor). Fourier inversion therefore gives

    Pr(N_-=a,N_+=b mod q | accepted r-digit bounded-debt word)
      = 1/q^2 + O_{L,U,q}(eta0^r),  eta0<1,

uniformly over residues. This is the exact independence-in-the-limit result for the two marks; no independence of individual departure steps is assumed.

For the 13-state cap L=U=1, the following exact q=5 computation gives max relative discrepancy max |25 count/total−1| as 1.59438 at r24, 0.246581 at r48, 0.0210893 at r96 and 0.00629460 at r120. The full denominator at r120 is
2238391943043155574903195284061852324085096592116532.
These values only illustrate the proved mixing; the asymptotic theorem holds for every fixed finite cap with both signs allowed.

## 2. Positive definite joint Gaussian local limit

Let lambda(z) be the analytic dominant eigenvalue near z=0 (simple eigenvalue of the finite primitive matrix), and define

    mu=grad log lambda(z)|0,
    Sigma=Hessian log lambda(z)|0.

For uniform accepted bounded-debt words the joint cumulant generating function is

    r(log lambda(z)-log lambda(0)) + O(1)

analytically near zero, by the dominant eigenprojection and spectral gap. Thus the mean is r mu+O(1), covariance r Sigma+O(1). We also prove Sigma is positive definite, not merely semidefinite.

Let R,L be positive right/left Perron vectors, normalize L·R=1, and put a probability P(e)=R_j/(lambda R_i) on each edge from i to j. The row sum is 1 and stationary weight pi_i=L_i R_i. Fix a real vector a and scalar edge mark f(e)=a·g(e), with stationary mean m. On this finite irreducible chain solve

    h-P h = E[f | start i]-m,

which is possible since pi annihilates the right side (invert I-P on the mean-zero subspace). The centered increment f(e)-m+h(j)-h(i) has zero conditional expectation. Its successive values are martingale differences, so the asymptotic variance per step is their stationary mean square; the telescoping h correction has bounded variance and does not affect the limit after division by r. This variance equals a^T Sigma a since tilting P is diagonally similar to W(z)/lambda. If it vanishes, each positive-probability edge obeys f(e)=m+h(i)-h(j). The root self-loop gives m=0, and the two closed words imply a·(1,1)=a·(1,2)=0, hence a=0. This proves positive definiteness.

Fourier inversion at theta in [-pi,pi]^2 now yields the bivariate lattice local limit

    P(N=v) =
      exp(-(v-r mu)^T Sigma^(-1)(v-r mu)/(2r)) /
      (2pi r sqrt(det Sigma)) + o(1/r),

uniformly over integer v. For completeness split the Fourier integral into a neighborhood of zero and its complement. On the complement the preceding strict spectral-radius comparison gives a uniform exponential gap by compactness. Near zero analyticity gives log(lambda(i theta)/lambda)=i mu·theta−theta^T Sigma theta/2+O(|theta|^3), and the eigenprojection ratio tends to 1. Positive definiteness gives an integrable Gaussian bound after scaling theta by sqrt(r); dominated convergence and Fourier inversion give the displayed approximation uniformly, since the remaining phase has modulus 1. All lattice points are on the single full two-dimensional lattice (no parity factor), by the explicit determinant-one cycles.

This separates the two sign occupations as genuine joint statistics, not a single folded count, and shows that a finite cap retains enough excursions to erase modular phase bias without forcing unrestricted return growth 3.

## Exact finite replay

```js
const J=[0,1,1,2],C=[0,1,2,5],p=[1,3,9,27],
 m4=x=>((x%4)+4)%4,G=[[0,0]],id=new Map([["0,0",0]]),adj=[];
function get(s,b){let k=s+","+b;if(id.has(k))return id.get(k);
 let i=G.length;G.push([s,b]);id.set(k,i);return i}
for(let i=0;i<G.length;i++){
 let [s,b]=G[i],a=p[Math.max(s,0)],d=p[Math.max(-s,0)],L=[];
 for(let e=0;e<3;e++){
  let v=m4(m4(a*e+b)*m4(d)),j=J[v],t=s+j-1;
  if(Math.abs(t)>1)continue;
  let bb=s>=0&&t>=0?(p[j]*b+C[v]-p[t]*e)/4:(3*b+C[v]*p[-t]-e)/4;
  L.push(get(t,bb))
 }adj.push(L)
}
const q=5,N=G.length;
let dp=Array.from({length:N},()=>Array(q*q).fill(0n));dp[0][0]=1n;
for(let n=1;n<=120;n++){
 let f=Array.from({length:N},()=>Array(q*q).fill(0n));
 for(let i=0;i<N;i++)for(let j of adj[i])
  for(let a=0;a<q;a++)for(let b=0;b<q;b++){
   let x=(a+(G[j][0]<0?1:0))%q,y=(b+(G[j][0]>0?1:0))%q;
   f[j][x*q+y]+=dp[i][a*q+b]
  }
 dp=f;
 if([24,48,96,120].includes(n)){
  let total=dp[0].reduce((a,b)=>a+b,0n),
      err=dp[0].reduce((a,b)=>{let v=25n*b-total;if(v<0)v=-v;return v>a?v:a},0n);
  console.log(n,String(total),String(err))
 }
}
if(N!==13||dp[0].reduce((a,b)=>a+b,0n)!==
 2238391943043155574903195284061852324085096592116532n)throw Error("replay");
```

## Archive lenses

- [Pisano periods and Fibonacci/Lucas modular registers](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc) suggests identifying the exact modular period first. Here the marked determinant-one cycles prove there is no missing coset for any q, not merely a favorable sample at prime moduli.
- [Exact tight-rung finite margin audit](https://github.com/eliottcassidy2000/math/commit/ed9cfdcacb07e09747a291e0f022ddda667a79fc) distinguishes a checked finite cap from a statement uniform in cap. The local-limit constants here may depend on L,U.
- [Fourier resonance and marked endpoint coupling](https://github.com/eliottcassidy2000/math/commit/06c3b6a5ab76114021cc6949c859e2867dba9fa7) motivates retaining the exact resonant loops rather than relying on generic phase cancellation. We explicitly prove the nontrivial characters have strict spectral gap; we do not import that session's empirical coefficient.

Next: does a cap-independent estimate on the two-mark covariance or Fourier gap yield a growing-cap return law? Every fixed finite cap is handled here, but no upper bound or equality for unrestricted asymptotic growth follows. Collatz remains open.