# Rooted-tree deficit: sharp collision envelope and positive all-order CRT gluing

Archive rotation 5871. Source [rooted-tree deficit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_rooted_tree_deficit_20261208/README.md). Adjacent [pinned shared average](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_pinned_dyadic_prime_average_20261208) and [sparse Riesz](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_sparse_samples_and_gram_twists_20261208/SPARSE-RIESZ.md). Compare [exact joint sieve pin](hadamard-archive-5870-optimal-crt-sieve-pin-shifts.md), [positive four-card interactions](../chan-pak/hadamard-archive-5859-four-card-positive-run-obstruction.md), and the [regular tournament compression](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md). Fermat's positive mixed pack law and Cauchy's normalized unit mark combine naturally with the log determinant instead of the raw tree probability.

Let G be a finite abelian group of size g>1. Normalize the nonnegative arithmetic weight W to a probability p on G; a=M/(M+U) lies in (0,1), where M is its mass and U the expected mass. For nonprincipal characters t_chi=|sum_x p(x)chi(x)|², in [0,1]. The source's two-sheet tree probability satisfies N*tau=(1-(2a-1)^2)F, with
 F=product_(chi!=1)(1-a² t_chi)^2,
 D=1-F, T=sum_(chi!=1)t_chi=g sum_x p(x)^2-1.
We separate the exactly known principal register before measuring the nonprincipal tree deficit D. The total collision T can be any real in [0,g-1].

## Sharp envelope at every collision mass

Write d=g-1 and k=floor T, u=T-k. Then
 1-(1-a² T/d)^(2d) <= D <= 1-(1-a²)^(2k)(1-a²u)^2.
The lower bound is sharp for every G and T. The upper bound is sharp precisely in these cases:
- T integer with T+1 dividing g;
- 0<T<1 when G has an order-two character;
- T=0 is included in the integer case.

Proof: strict concavity of log(1-a²t) on [0,1] gives maximum log product at all t=T/d. This is realizable by p=(1-c)uniform+c delta_x, with c=sqrt(T/d); it has every nonprincipal squared coefficient c². The minimum of the strictly concave function over the cube slice of fixed sum is attained at its vertices (k coordinates 1, one u if nonzero, others zero). Strictness implies equality only at such a vertex.

There is a stringent arithmetic constraint on that formal maximum. The characters with |hat p|=1 form the subgroup H annihilating all differences of points in the support of p. Their Fourier magnitude is one because a convex combination of unit phases has modulus one exactly if the phases all agree. All squared Fourier magnitudes are constant on each coset of H in the character group, since multiplication by a character in H changes the weighted Fourier sum by a fixed phase on the entire support. If u=0, the proposed vertex has H of order k+1 and the magnitude is zero on all other cosets. Fourier inversion says exactly that p is uniform on one coset of H's annihilator in G. Conversely such a uniform coset realizes it, and finite abelian groups have a subgroup of each divisor order. If 0<u<1, exactly one character has a strictly intermediate squared magnitude, so |H|=1 and k=0. That one character must equal its conjugate because p is real, hence must have order two. Conversely p(x)=(1+sqrt(T)chi(x))/g realizes the upper bound for every T in (0,1) on an order-two character. This proves the exact feasibility statement. In particular the formal max is strictly unattainable for noninteger T>1, even though the scalar collision admits the number. Compactness of the probability simplex ensures a strictly smaller actual maximum there. This is a genuine marked subgroup obstruction, not obtained from the eigenvalues' individual ranges alone.

At low collision mass, the optimizing uniform perturbation and the single-character perturbation are completely different physical boards, yet they have the same second-moment certificate. Their deficits agree to first order but differ in the higher tree orders. The original tree criterion bounds D and T equivalently when small; this new envelope quantifies the information that a single total collision omits.

## All-order gluing for CRT product probabilities

Now use genuinely independent probability slots p_i on finite abelian G_i, i=1,...,m, and keep the same principal mixing parameter a in all comparisons. For a subfamily S, take the product distribution on product G_i; denote its nonprincipal tree log-loss by L(S)=-log F(S), L(empty)=0. Define E_i(j)=sum_(chi_i!=1) |hat p_i(chi_i)|^(2j). The product characters yield the exact formula
 L(S)=2 sum_(j>=1) (a^(2j)/j)[product_(i in S)(1+E_i(j))-1].
Absolute convergence follows since a<1 and the group products are finite. Thus for any nonempty set J the full mixed Boolean coefficient is
 I(J)=sum_(S subset J)(-1)^(|J|-|S|) L(S)
     =2 sum_(j>=1) (a^(2j)/j) product_(i in J) E_i(j).
This is an all-order **positive interaction law**. It vanishes exactly when one slot is uniform, because E_i(1)=0 is precisely uniformity. Let T_i=E_i(1), b_i=max_(chi_i!=1) |hat p_i|², B=product_(i in J)b_i. Then
 2 a² product T_i <= I(J)
 <= 2 product T_i * [-log(1-a² B)/B],
with ratio interpreted continuously at B=0. Proof: retain j=1 below, and E_i(j)<=T_i b_i^(j-1) above. The upper envelope is attained when each slot has constant nonzero squared Fourier magnitude on its active characters (uniform plus atom is one family); lower is strict if all slots are nonuniform. This identifies the exact residual mixed term between local logs, with no unjustified cancellation when the slots are glued. It is the multiplicative counterpart of the old positive four-card run-coefficient obstruction.

This formula assumes product probabilities, not the actual joint prime-residue law. The latter has correlations between slots; even if every one-slot marginal is uniform, its joint characters may be nonuniform. For example on G=C2×C2 uniform on diagonal {(0,0),(1,1)} has both uniform marginals but one nonprincipal squared coefficient 1. It has positive conditional tree deficit 1-(1-a²)^2 where the independent-slot comparison predicts zero. The extra mixed character must be retained. This is the same hidden mixed direction appearing in tensor charts: product local data alone do not determine the joint arithmetic state.

## Replay

Numerical sanity control on probability vectors with denominator 6 for binary groups of order 2,4,8: all 1,807 vectors obey both envelope bounds. On denominator 5 for C2×C2², all 336 product pairs agree with the mixed log expansion to 2.7e-15 (100 terms tested, a²=.49; analytic tail bounded by the corresponding geometric series). Proof above is exact.

```js
function comps(n,g,p=[]){if(g===1)return [p.concat(n)];return Array.from({length:n+1},(_,i)=>comps(n-i,g-1,p.concat(i))).flat()}
function spec(p){let n=p.reduce((a,b)=>a+b,0),g=p.length;
 return Array.from({length:g-1},(_,i)=>{let k=i+1,t=0;
 for(let a=0;a<g;a++){let z=a&k,sgn=1;while(z){sgn=-sgn;z&=z-1}t+=sgn*p[a]}return (t/n)**2})}
let checks=0;
for(let g of [2,4,8])for(let p of comps(6,g)){
 let t=spec(p),T=t.reduce((a,b)=>a+b,0),A=.49,D=1-t.reduce((v,x)=>v*(1-A*x)**2,1),
 k=Math.floor(T+1e-12),u=Math.max(0,T-k),
 low=1-(1-A*T/(g-1))**(2*(g-1)),hi=1-(1-A)**(2*k)*(1-A*u)**2;
 if(D<low-1e-10||D>hi+1e-10)throw Error("bound");checks++;
}
let mix=0;
for(let a of comps(5,2))for(let b of comps(5,4)){
 let p=a.flatMap(x=>b.map(y=>x*y)),t=spec(p),ta=spec(a),tb=spec(b),A=.49,
 H=v=>-2*v.reduce((s,x)=>s+Math.log1p(-A*x),0),target=H(t)-H(ta)-H(tb),sum=0;
 for(let k=1;k<=100;k++)sum+=2*A**k/k*ta.reduce((s,x)=>s+x**k,0)*tb.reduce((s,x)=>s+x**k,0);
 if(Math.abs(target-sum)>1e-10)throw Error("mix");mix++;
}
console.log(checks,mix);
```

This strengthens the geometry of the tree criterion, without independently proving its analytic bound. Both the principal register and actual mixed CRT correlations remain essential.
