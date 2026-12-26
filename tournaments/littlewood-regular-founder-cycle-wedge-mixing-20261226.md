# A second-scale spectral test for nearly regular founders of the arc-flip quotient

Transfer 840, raw ordinal 577, Opus S90dg [source](https://github.com/eliottcassidy2000/math/commit/fe9d3f1ab8ee9fd05434b5562591ee031c74b868). The diff is only session-state metadata, so this is a title-motivated extension, not a missing-proof transcription. The rational eigenvalue headline needs the correct denominator: on the ordinary quotient of the M=binom(n,2) arc cube the discrete eigenvalues are 1-2j/M on those Walsh degrees admitting invariant functions. For n>=3 the first nonconstant degree is 2, so the right spectral gap is 4/M, not 2/n. Relaxation and total-variation mixing are different quantities; see [Lagrange's rate-one worst-founder cutoff](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/lagrange-tournament-quotient-flip-cutoff-profile-20261225.md), at M*(3/8)log n with window M. Here we identify the surviving scales when the wedge mean is much smaller than for a transitive founder.

Time is continuous, total flip rate one. Write rho=exp(-2t/M), and set
```
 t=M[(1/4) log n+s],    c=e^(-4s),    rho²=c/n.
```
Let S_n be the original skew sign matrix of a deterministic founder, s_i its row sums, L=n binom(n-1,2), and a_n=(sum_i s_i²-n(n-1))/(2L), the mean signed wedge product. Suppose sqrt(n)*a_n→gamma finite and for every fixed even l>=4, tr(S_n^l)/n^l→tau_l. This includes regular founders with gamma=0.

## A joint Gaussian observable in the ordinary quotient

On the noisy tournament define W_2 to be the sum of outward signed wedge products divided by sqrt(L). For even l>=4 let W_l be the sum around every unoriented simple l-cycle of the complete underlying graph of the signed arc product (either circuit orientation gives the same even product), divided by sqrt((n)_l/(2l)). These are well-defined ordinary-isomorphism invariants.

For any finite menu of even l, the stationary observables (W_2,W_l) converge jointly to independent standard normals. At the stated noisy time, they instead converge jointly to independent unit normals with means
```
 theta_2 = c gamma / sqrt(2),
 theta_l = c^(l/2) tau_l / sqrt(2l).
```
Consequently the ordinary quotient's limiting inferior total variation is at least
```
 2 Phi( (1/2)*sqrt( c² gamma²/2 + sum_(l in menu) c^l tau_l²/(2l) ) ) - 1.
```
This is an explicit simultaneous **crossover** between the near-regular score signal and the full spectral cycle menu.

Proof. Conditional on the original labelling, observed independent signs are rho*S_ij+eta_ij with centered independent eta and variance 1-rho². An even cycle mean equals rho^l times its original signed product. The sum of signed products over distinct unoriented simple cycles is tr(S^l)/(2l)+O_l(n^(l-1)), since closed walks with repeats use fewer labels. This yields theta_l. Terms with a proper nonempty selected set of k centered arc factors correspond to a forest of paths on v>=k+1 labels. Given its labels there are O_l(n^(l-v)) parent cycles, so its contribution to the squared norm of the normalized polynomial is O_l(n^v * n^(2(l-v)) * rho^(2(l-k))/n^l)=O_l(n^(k-v))=O(1/n). This is the founder-uniform version of the connected cycle argument in the archive.

For the wedge, the constant part is rho² sqrt(L) a_n, giving theta_2. The linear centered term is rho/sqrt(L) times the sum over unordered pairs i<j of eta_ij*(s_i-s_j-2S_ij). Its variance is bounded by O(rho²/L)*(n sum_i s_i²+M)=O(n^(-1/2)), because a_n=O(n^(-1/2)). The fully centered terms give the stationary Gaussian limits. In a mixed moment involving r wedges and cycle lengths l_1,...,l_b, any nonzero arc product repeats every edge. The union has at most (2r+sum l_j)/2 distinct edges. A tree component cannot contain a cycle, and each tree component needs at least two wedge occurrences, so there are at most r/2 tree components. Hence the number of distinct vertices is at most 3r/2+sum l_j/2, exactly the exponent of normalization. Equality requires each tree component to be one doubled wedge, and every other component a simple cycle appearing twice (when its edge and vertex counts coincide and every edge occurs exactly twice). All remaining patterns lose a label and vanish. Thus the leading moments are precisely independent Wick pairings, under either law as the variances tend to one. Testing a hyperplane normal to the mean vector gives the Gaussian TV lower bound. This argument uses only fixed menus, not a time-dependent menu.

## Regular founders reduce to cycles at every fixed Walsh degree

There is a stronger algebraic statement for exactly regular founders. Randomize vertex labels of S_n before forming the full likelihood of the ordinary projected process. At the above scale, for each fixed degree d in its Walsh expansion, every non-cycle component contributes o(1) in L². A support G with v vertices, e=d edges has coefficient rho^e times the injective mean of the skew sign product.

If G has a vertex of degree one, in the partition-inversion formula for its injective mean that leaf cannot remain a singleton block: the corresponding unrestricted homomorphism sum annihilates by S1=0. If there are q leaves, every contributing partition thus merges at least ceil(q/2) labels. The mean is O_G(n^(-ceil(q/2))) since the pattern is fixed. If G has t tree components then v-e<=t and q>=2t. Its aggregate squared coefficient is O_G(n^(v-e-2ceil(q/2))), vanishing for t>0. When t=0, any component with more edges than vertices already loses a label; equality of total vertices and edges with no leaves forces every component to be a simple cycle. Odd cycles vanish by reversing their order in the relabel average. For a disjoint union of even cycles, the asymptotic coefficient factors into the individual tau_l, because the sampling of their separate label sets is independent up to probability O_G(1/n) of collision.

Thus every fixed Walsh truncation in the ordinary regular-founder chain matches the Wick cycle expansion. **This does not bound the combined higher-degree remainder** at the earlier window. The previous worst-start ordinary cutoff proof uses rho²=O(n^(-3/2)), where its connected-tree majorant is summable; using that proof at rho²=c/n would be invalid.

## Exact profile for the switching quotient at 0<c<1

A separate complete result is available if we additionally project by arbitrary cut switches. For an arbitrary deterministic sequence of founders with the stated cycle limits (no score assumption needed), at every 0<c<1,
```
 TV_switch → 2 Phi(sqrt(V(c))/2)-1,
 V(c)=sum_(even l>=4) c^l tau_l²/(2l).
```
This extends Hadamard's transitive-founder calculation to arbitrary founders. The cut-sign average kills every support of odd vertex degree. For c<c'<1 the degree>K squared-L² tail is bounded by (c/c')^K times the entire weighted Eulerian-support sum at q=c'/n, with coefficients replaced by absolute upper bound 1. This sum equals E_z product_(i<j)(1+q z_i z_j), for z_i independent fair signs. Completing squares gives
```
 (1-q²)^(M/2) exp(-n atanh(q)/2)
 * E exp(atanh(q)(sum z_i)²/2).
```
The subgaussian sign-sum Gaussian integral bounds it by (1-n atanh(q))^(-1/2)=O_(c')(1). Thus the uniform tail bound is valid for all founders. At fixed degree, a non-cycle Eulerian component has fewer vertices than edges, so disappears, while disjoint even cycles factor asymptotically exactly as above. The independent cycle Gaussian moments and doubled-component pairing identify the finite likelihood truncation as the corresponding Hermite/Wick polynomial of the shifted normals, and the uniform tail lets the truncation tend to infinity. Since |tau_l|<=1, V(c)<infinity. The limiting likelihood is exp(N(0,V)-V/2); its mean absolute deviation gives the stated TV. This is a proof for the additional switching quotient, not an upper bound on the ordinary quotient.

## The regular carousel has a sharp spectral separation wall

There is a particularly clean regular founder with no macroscopic wedge: the odd cyclic interval tournament. It is cut-switch equivalent to the transitive tournament: order the vertices 0,...,n-1 and switch by z_i=(-1)^i; the forward residues become the even residues 2,4,...,n-1, which rescale to 1,...,(n-1)/2 modulo n. Thus the ordinary regular carousel retains exactly the even-cycle signal of the transitive switching problem, despite the different score scale.

The skew circulant eigenvalues are i times
```
 (cos(pi*j/n)-(-1)^j)/sin(pi*j/n)
 = cot(pi*j/(2n)) if j odd; -tan(pi*j/(2n)) if j even,
```
for 1<=j<n, with zero at j=0. The limiting positive singular eigenvalues divided by n are alpha_j=2/[pi(2j+1)], j>=0, together with their negative partners in the imaginary spectrum. In particular tau_(2r)=2*(-1)^r sum_j alpha_j^(2r). More generally if liminf ||S_n||op/n>=lambda>0, the trace limits satisfy |tau_(2r)|>=2 lambda^(2r). With c lambda²>=1, the lower-bound cycle signal sum diverges harmonically or faster. Increasing the fixed menu after taking the n-limit forces TV→1. Equality is included. For the carousel the wall is c=pi²/4, i.e. s=-(1/4)log(pi²/4). Below that wall (c<pi²/4) the explicit cycle signal is
```
 V(c)=sum_(j,k>=0) [-log(1-c² alpha_j² alpha_k²)-c² alpha_j² alpha_k²].
```
At c=1 it is about .01558013; at c=2 about .41974048. The leading fourth moment is tau4=1/3. The exact separation at/above the wall applies to the ordinary regular carousel; the equality of TV with this Gaussian lower profile is established only for the switching quotient at c<1 by the preceding tail bound. In particular no ordinary early-window cutoff upper bound is being asserted.

## Historical roots and finite check

* [Lagrange's ordinary quotient worst-start Gaussian cutoff](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/lagrange-tournament-quotient-flip-cutoff-profile-20261225.md) identifies the earlier-damped wedge; the present theorem isolates the smaller score scale and fixed-degree regular cancellation.
* [Hadamard's switching cycle lognormal profile](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/hadamard_tournament_switching_arc_flip_cutoff_cycle_profile_20261211.md) proves the transitive-founder special case, and [its spectral threshold](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/hadamard_tournament_switching_cycle_spectral_separation_20261211.md) retains the complete fixed cycle menu.
* [Connected Gaussian and disconnected Wick lemma](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/hadamard_tournament_log_score_joint_connected_gaussian_20261211.md) supplies the pairing vocabulary; the new mixed wedge/cycle read retains the separate centering rate rather than identifying their time scales.
* [Our previous seventh score-return separator](https://github.com/eliottcassidy2000/each-problem/commit/65c53886889039e2fdcf3d6fbce796c880ea4102) proves that finite history/return structure can distinguish cospectral founders, so the present Gaussian cycle family is not a full finite observer.

The replay exactly sums 3,633 named four-cycles of carousels at orders 5,7,9,11,13; the closed-walk identity tr(S^4)=8*sum_simple_signed_cycles+n(n-1)(2n-3) agrees. The Fourier trace and logarithmic profile evaluations are numerical controls on the exact formulas, not numerical proofs. No general deterministic high-degree ordinary likelihood estimate or new conjecture solution.

```js
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function combos(n,k){let o=[];function f(a,p){if(p.length===k){o.push(p);return}for(let i=a;i<=n-(k-p.length);i++)f(i+1,[...p,i])}f(0,[]);return o}
let checks=0,rows=[];for(let n of [5,7,9,11,13]){let m=(n-1)/2,S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:((j-i+n)%n<=m?1:-1)));let M=n*(n-1)/2,C=combos(n,4),w=0;for(let a of C)for(let p of perms(a.slice(1)))if(p[0]<p[2]){let q=[a[0],...p],z=1;for(let i=0;i<4;i++)z*=S[q[i]][q[(i+1)%4]];w+=z;checks++}let A=S.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*S[k][j],0))),tr=A.flat().reduce((s,v)=>s+v*v,0),val=n*(n-1)*(2*n-3);if(8*w+val!==tr)throw Error("trace");let ft=0;for(let j=1;j<n;j++){let x=Math.PI*j/n,l=j%2?1/Math.tan(x/2):-Math.tan(x/2);ft+=l**4}if(Math.abs(ft-tr)>1e-6*tr)throw Error("spectrum");rows.push({n,cycles:3*C.length,signed4:w,trace4:tr,tau4:tr/n**4})}
let alphas=Array.from({length:100},(_,j)=>2/(Math.PI*(2*j+1))),profile=[];for(let c of [0.5,1,1.5,2,2.4]){let V=0;for(let a of alphas)for(let b of alphas){let x=c*c*a*a*b*b;V+=-Math.log1p(-x)-x}profile.push({c,V})}console.log({rows,checks,profile})
```
