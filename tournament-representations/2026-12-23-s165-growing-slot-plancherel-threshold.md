# S165: sharp growing-slot Plancherel threshold n^(2/3)

Status: proved uniform growing-r upper bound and sharp asymptotic lower bound (including strong tournaments). The source [S165 uniform Plancherel theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md) proves O_r(n^−2) for fixed r, with optimal quadratic order. Its [slot representation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/NOTE.md) is a genuine S_r action on path-cover slots, not on tournament vertices. Here the rank grows with n; column orthogonality and the actual empty-slot distribution determine a phase threshold. No literature priority claimed.

## 1. Uniform upper bound with no factorial loss

For a tournament T on n vertices, let F_T(r) be its ordered r-slot path-cover count, empty slots allowed. Write V=V_T(r) for the slot permutation module, D=F_T(r), and χ_V(σ)=F_T(fix σ) as proved in S165. On partitions λ of r put

 P(λ)=d_λ m_λ/D,  Pl(λ)=d_λ²/r!,

where d is the irreducible dimension and m its multiplicity. These are probability distributions.

There is an *exact* character expression for their chi-square divergence:

 χ²(P||Pl)=Σ_(σ≠1) |χ_V(σ)/D|².                    (1)

Indeed P/Pl = r! m_λ/(Dd_λ) = Σ_σ (χ_V(σ)/D)(χ_λ(σ)/d_λ). Subtract the identity contribution. When squared and averaged under Plancherel, the d_λ denominators cancel. Orthogonality of character columns, grouped by conjugacy class, gives one term |C||χ_V(C)/D|² per nonidentity class, since |C|·|centralizer|=r!. Characters of the symmetric group are real; complex conjugates give the same general argument.

S165's cut-join inequality gives for a permutation moving j slots, j≥2, with r−j>0,

 0≤χ_V(σ)/D ≤ binom(n+r−j−1,r−j−1)/binom(n+r−1,r−1)
             = (r−1)_j/(n+r−1)_j ≤ (r/n)^j.

If no slot is fixed, χ=0 for nonempty T. The number of permutations moving j slots is binom(r,j)·!j≤r^j. Therefore, when z=r³/n²<1,

 χ²(P||Pl)≤Σ_(j≥2) z^j=z²/(1−z),
 TV(P,Pl) ≤ z/(2√(1−z)).                              (2)

In particular **uniform convergence for all tournaments and all growing slot ranks r=o(n^(2/3))**, with explicit O(r³/n²). For fixed r this recovers the archival quadratic order. The entire argument uses only S165's path-cover cut inequality, so applies to any digraph with nonzero r-slot module. Crucially the factorial number of conjugacy classes/partitions is not a multiplicative prefactor.

## 2. Matching lower scale: actual tournament ensemble

Take a uniform labeled tournament, but form the direct sum of all its V_T(r); equivalently mix isotypic distributions with weights proportional to their true dimensions. Write f_r=E[F_T(r)] (the common normalization cancels in ratios). The source derives

 f_r = n! 2^(−n) Σ_(k=1)^min(n,r) 2^k binom(n−1,k−1) binom(r,k),  (3)

because each ordered arrangement with k nonempty paths needs n−k distinct directed arcs, independent under the uniform tournament. It is an exact expected cover count, not a random tournament independence assumption on different covers. Let m=r−k be the empty-slot count in the dimension-weighted ensemble; assume r=o(n), with r²/n→∞. Its unnormalized weights W_m satisfy

 W_(m+1)/W_m = ((r−m−1)(r−m))/(2(m+1)(n−r+m+1)),
 0≤m<r−1.                                              (4)

Define μ=r²/(2n). The empty-slot law obeys m/μ→1 in probability and in every fixed moment. For a self-contained verification, note μ→∞, μ/r→0. For fixed ε>0, uniformly through m≤(1−ε/2)μ the ratio is at least 1+ε/3 for all sufficiently large n; for m≥(1+ε/2)μ it is at most 1−ε/4 (and remains so by monotonicity of (4)). Comparing the mass ≤(1−ε)μ to a term near (1−ε/2)μ gives an exponential small factor in μ; summing the geometric upper tail beyond (1+ε)μ similarly gives an exponentially small factor, even with any fixed polynomial moment weight. On the middle band m/μ is within ε of 1. Let ε→0. This proves the claim, including uniform integrability of fixed falling-factorial moments.

By slot exchange symmetry, for fixed j the probability that j specified slots are empty is exactly the ratio f_(r−j)/f_r. Thus

 f_(r−j)/f_r = E[(m)_j]/(r)_j
             ∼ (r/(2n))^j                         (j fixed).  (5)

### Strong tournament restriction

The same asymptotic holds for f_r^str=E[F_T(r)·1{T strong}]. Under the dimension-weighted ensemble, sample a valid cover by giving it weight proportional to its probability of being valid, then choose uniformly among orientations conditioned on its n−k path arcs. This gives the correct tournament marginal. For a nonempty proper candidate source cut A→B, if the cover's fixed arcs violate the cut its conditional probability is zero. Otherwise at most min(|A|,|B|) cross arcs are fixed: each directed path crosses A→B at most once, and its crossing uses distinct endpoints. Every other cross orientation remains independent fair. Thus conditional probability is at most 2^(−a(n−a)+min(a,n−a)), for a=|A|. Union bound over A shows

 Pr_weighted(nonstrong)=O(n 2^(−n))

uniformly in r (the a=1,n−1 terms dominate; for 2≤a≤n−2 use a(n−a)−min(a,n−a)≥2(n−3) and sum binomial coefficients). Every nonstrong tournament admits a source cut by the condensation order. Consequently f_r^str/f_r=1−O(n2^−n) for every rank with nonzero module, and (5) holds for the weighted strong direct sum.

## 3. A transposition receiver detects the transition

Let N=binom(r,2) and consider the central sum of all transpositions in the representation. On Specht λ its normalized eigenvalue is

 Y(λ)=√N χ_λ(τ)/d_λ,

where τ is any transposition. Under Plancherel, E Y=0 and E Y²=1, by the trace in the regular representation. Under the dimension-weighted strong tournament mixture P_str,

 E Y = √N · f_(r−2)^str/f_r^str,
 E Y² = 1+2(r−2) f_(r−3)^str/f_r^str + binom(r−2,2) f_(r−4)^str/f_r^str.   (6)

The second formula follows by multiplying the two actual transposition sums: fixing the first transposition, the second is identical (product identity), shares one endpoint (2(r−2) choices, product a 3-cycle), or is disjoint (binom(r−2,2) choices, product moves four slots). Thus all coefficients and their normalization are exact.

Take r∼c n^(2/3), c>0. Equation (5) implies

 E Y→m_c=c³/(4√2),    E Y²→1+m_c².

For any two finite probability measures P,Q, Cauchy–Schwarz with |P−Q|≤P+Q gives

 |E_PY−E_QY|² ≤ 2 TV(P,Q)·(E_PY²+E_QY²).

Apply to P_str and Plancherel, and use convexity of TV under mixing to conclude that some strong tournament at every sufficiently large n has distance bounded below asymptotically by

 liminf_n max_(T strong, |T|=n) TV(P_T,Pl) ≥ m_c²/[2(2+m_c²)] = c^6/(128+2c^6).

At c=1 the lower bound is 1/130. Thus the threshold n^(2/3) in (2) is sharp in order *even among strong tournaments*.

There is a further sharp separation for n^(2/3)≪r=o(n). Here E_Pstr Y∼r³/(4√2 n²) tends to infinity, and (5),(6) show E[Y²]/(EY)²→1 (the overlap correction divided by the squared mean is O(n/r²), tending to zero). Therefore Y/(E Y)→1 in probability under P_str, while Plancherel's second moment1 forces its probability of Y≥EY/2 to tend to0. This event yields TV(P_str,Pl)→1, hence max over strong T also tends to1. No assertion about r comparable to or much larger than n is needed for this threshold.

This is a worst-case theorem, not a claim that every fixed tournament family has slow convergence. The archived repeated-C construction retains exponentially faster convergence at fixed rank.

## 4. Exact weighted-model controls

The following BigInt recurrence evaluates the exact weights and moments for five growing ranks r=n^(2/3), n=64,512,4096,32768,262144; the displayed ratios convert exact integer numerators and denominators only at the final read. The mean of Y is .1371405,.1660391,.1740345,.1760874,.1766041, approaching 1/(4√2)=.1767767. The Cauchy–Schwarz lower bound from the all-tournament weighted mixture is .0045963,.0067193,.0074074,.0076053,.0076631, approaching 1/130. Strongness has the uniform proof above; these finite means are for the unconditioned weighted mixture.

```js
function choose(n,k){
 let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x;
}
function calc(n,r){
 let w=(1n<<BigInt(r))*choose(n-1,r-1),Z=0n,S=[0n,0n,0n,0n,0n];
 for(let m=0;m<r;m++){
  Z+=w;let f=1n;
  for(let j=1;j<=4;j++){f*=BigInt(m-j+1);S[j]+=w*f}
  if(m+1<r){
   let num=w*BigInt((r-m-1)*(r-m)),den=BigInt(2*(m+1)*(n-r+m+1));
   if(num%den)throw Error("weight");w=num/den;
  }
 }
 let rat=(a,b)=>Number(a*10n**18n/b)/1e18,R=[0],f=1n;
 for(let j=1;j<=4;j++){f*=BigInt(r-j+1);R[j]=rat(S[j],Z*f)}
 let mean=Math.sqrt(r*(r-1)/2)*R[2],
     second=1+2*(r-2)*R[3]+(r-2)*(r-3)/2*R[4];
 return [mean,second,mean**2/(2*(1+second)),rat(S[1],Z)];
}
for(let t=2;t<=6;t++)console.log(2**(3*t),2**(2*t),calc(2**(3*t),2**(2*t)));
```

## Structural joins

- [S146 full parity Fourier-hook blocks](https://github.com/eliottcassidy2000/each-problem/commit/8bb646e33ca165d8f4f9fe15d34358a825c34b49): the group character basis preserves an actual physical read, whereas fractional rank or counting the number of partitions introduces irrelevant factors.
- [S152 ear cut Johnson-slice variance](https://github.com/eliottcassidy2000/each-problem/commit/25f5a0343fba2e8ecd02595598f5555182cae303): low-order support interactions are explicit; here the transposition receiver and the two distinct second-moment overlap types (share one or disjoint) set the critical exponent.
- [S158 mixed modulus height law](https://github.com/eliottcassidy2000/each-problem/commit/347c809e34feab134384587794ba608c77f03ac1): representation dimension weighting is as indispensable here as height weighting there; sampling uniform tournaments and averaging their individual normalized ratios is not (3).
- Peer [S5970 six-phase Collatz clock](https://github.com/eliottcassidy2000/each-problem/commit/4be5307f5c47273b25e1f416880cdaf2c80264f2) computes the stationary weighted distribution and a true history variance instead of independent resampling. Here transposition pair types determine the exact stationary-reference variance and reveal the growing-r boundary, not an equivalence of the two chains.

Open: determine a critical-window limit distribution of Y and the full character likelihood ratio at r∼c n^(2/3), and ask whether asymptotically extremal strong tournaments can be made explicit.
