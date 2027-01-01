# The 23 gate, exponential swap, and a Cassidy-controlled Kempner renewal
2027-01-01. Independent synthesis, with exact finite checks. The word "Kempner constant" here means the no-9 harmonic sum (not the distinct lacunary Kempner transcendental number).

## Actual source anchors
- [Square-sum Q23 gate](https://github.com/eliottcassidy2000/math/commit/b48e206685681520793d4981b81e33ef6c83332d): three paths, forbidden fourth port combination, theta lengths 1,7,15. [First marked pentagons](https://github.com/eliottcassidy2000/math/commit/e838f3cb01452c8c7096c9d4c11fdb0f91770310) only at 58; local parity differs at the two ports.
- [Three-run Chan–Pak fork](https://github.com/eliottcassidy2000/math/commit/84d09e79cb59583bd3233f9ecbf8bebfba0f8fee): exact 3H0−2H−=23, H+−H−=2 across three independently growing runs. This is a specific count-realization family, not arbitrary integer coverage. [Chan–Pak's continued-fraction paper](https://www.math.ucla.edu/~pak/papers/CF8.pdf) states the logarithmic linear-extension count-realization conjecture.
- [Self-calibrated Cassidy C](https://github.com/eliottcassidy2000/each-problem/commit/edaa3e607082add2a053631c32fea046a599bad8) is the unique positive solution K C=2π(1−C)/arccos(1−C), K=26149. Proven transcendental there; the old tournament-derived epsilon is not identical. [Rational-cosine alternative](https://github.com/eliottcassidy2000/each-problem/commit/230f3bfbe73007030ce3fe9ef51c2f38141c1e54) is a distinct definition.
- [Archived exponential commas](https://github.com/eliottcassidy2000/math/commit/206b76381ad5a065446211de58dd78f744934327); [Kempner original](https://doi.org/10.1080/00029890.1914.11998004); [Schmelzer–Baillie](https://arxiv.org/abs/0806.4410). The archival Kempner digit-exclusion note (commit 07f3b4e5939c036b9ca791b375761a0e39014a03) has a valid geometric-shell bound but no established LRC consequence.

## 1. A literal digit compiler from a marked square-sum path
In Q23 join distinct positive integers when their sum is a square. Vertex 18 is its unique leaf. Starting there gives exactly three Hamilton paths, with terminal labels 2,9,22; the no-pruning DFS below visits 677 states. Give the paths digits 0,1,2 by increasing terminal label. Two independently marked copies encode one decimal digit d=3a+b in {0,...,8}, injectively. This is a *product of path registers*, not a square-sum graph gluing theorem.

The same three-valued register is realized by the three cyclic rotations of a directed triangle. In a tournament ordinal sum of 2m directed triangles every Hamilton path visits the blocks in the prescribed order, with independent choices inside them. Thus H=9^m on 6m vertices. In the poset counterpart take two m-fold copies of a three-element poset consisting of a two-chain and an isolated element, in ordinal order. Each has three linear extensions per block, giving 9^m extensions on 6m vertices. Omit the leading pair 00, yielding exactly 8·9^(m−1) named positive m-digit addresses. The even number 8·9^(m−1) is not an unmarked tournament Hamilton path count (Rédei parity). The leading rejection is a marked filter.

The 23 fork survives in the same register without confusing a scalar with a label. Prefix each of its three tournament boards by 2m cyclic triangles in ordinal order. Then each all-digit word has one fiber of H_i continuations and the unmarked counts are 9^m H_i. Hence the count-gap formulas become 3H0'−2H−'=23·9^m and H+'−H−'=2·9^m. For positive no-9 labels the corresponding restricted counts have common factor 8·9^(m−1). This is a logarithmic-size family for the multiplicative count column, with an exact marked affine offset; it is not the unrestricted Chan–Pak theorem.

## 2. The missing-digit defect has an exact renewal pole
Give the previously forbidden digit 9 a separate outside state of weight z∈[0,1]. This is an additional marked option, not a tenth Hamilton path of the triangle product. A chain of nine elements with one isolated element supplies a 10-extension poset alphabet with one designated exceptional extension, if an actual finite ten-state carrier is desired. The weight enumerator at length m is (8+z)(9+z)^(m−1). Set
 F(s,z)=Σ_(n≥1) z^(number of 9s in n) n^(−s).
At z=0, s=1 use 0^0=1, so F(1,0) is Kempner's sum. Let q=(9+z)10^(−s). Take independent digits D_j with P(D=d)=1/(9+z) for 0≤d≤8 and P(D=9)=z/(9+z). Put X_j=Σ_(i=1)^j D_i10^(−i), X=lim X_j. Define
 A_m(s,z)=Σ_(d=1)^9 z^[d=9] E[(d+X_(m−1))^(−s)],  A(s,z)=the same with X.
Exactly F(s,z)=Σ_(m≥1) q^(m−1) A_m(s,z) when Re(s)>log_10(9+z). Since 0≤X−X_j≤10^(−j), the derivative of y^(−s) is bounded on [1,10] uniformly on compact s-sets. Hence A_m−A=O(10^(−(m−1))). For each fixed real z this gives the meromorphic decomposition
 F(s,z)= A(s,z)/(1−q)+R(s,z),
with R holomorphic on Re(s)>log_10(9+z)−1 (normal convergence). At the real threshold s0=log_10(9+z), A>0 proves a simple pole of residue A(s0,z)/ln10. The other candidate poles are s0+2πik/ln10; no noncancellation assertion for them. At real s above s0 the exact all-later-shell estimate is
 Σ_(m>M) q^(m−1) A_m = q^M A/(1−q) + O((q/10)^M/(1−q/10)).
This is a genuine weighted branch-tail law. Finite height and the entire infinite remainder are controlled independently.

At s=1 choose z=1−10C for any Cassidy clock C with 0<C<1/10 (including C_26149). Then q=1−C *exactly*, so the marked digit tree's lost mass per additional decimal site is C. At z=1, X is uniform on [0,1], and A(1,1)=Σ_(d=1)^9 ∫_0^1 dx/(d+x)=ln10. Consequently, as C→0 through the self-calibrated family,
 C F(1,1−10C)=ln10+O(C).
Proof of the uniform error: couple the z-digit distribution with a uniform decimal digit by maximal coupling. Their total variation is Δ=9(1−z)/(10(9+z))≤(1−z)/10. The expected absolute difference of X's is at most Σ9Δ10^(-j)=Δ. The reciprocal derivative gives |A(1,z)−ln10|≤(1−z)/9+ΔΣ_(d=1)^9 d^(−2). Meanwhile |A_m−A|≤10^(−(m−1))Σ d^(−2), so R is uniformly bounded (denominator 1−q/10≥0.9). This is an explicit linear error bound, not just Abelian convergence. At fixed real z the leading tail estimate holds uniformly for s=1. In particular the fraction of total mass above M tends to e^(−λ) if C→0 and MC→λ≥0. From the calibration C_K~(√2π/K)^(2/3), the natural height scale is K^(2/3), while one triangle pair per new site keeps the combinatorial address length linear. The weighted exceptional state is essential; the original z=0 Kempner sum is a fixed 10% contraction, not the C-clock.

## 3. Certified numerical separation at the shared integer 23
For s=1,z=0 let S_j=sum of reciprocals of positive no-9 integers with j digits. A length-L prefix n has all extensions lying between normalized denominators n and n+8/9. Thus using only L=5,
 Σ_(j<5) S_j + 10 Σ_(n five-digit,no9) 1/(n+8/9) ≤ F(1,0) ≤ Σ_(j<5) S_j + 10 S_5.
Directed fixed-point rounding at scale 10^15 (below) gives 22.920375279075933 ≤ F(1,0) ≤ 22.920918295532918 after checking 59,048 prefixes. These brackets are intentionally independent of published high-precision computation.

For x>0, log(e^x/x^e)=x−e log x is nonnegative and uniquely zero at x=e. Its second derivative is e/x², hence it separates quadratically near equality, unlike the first-order integer bin crossing. In particular π^e<e^π. Standard rational bounds 3.141<π<3.142, and exp-series bounds below imply 22.4<π^e<22.6 and 23<e^π<23.2. For the exact C at K=26149, compare the defining equation using √(2c)≤arccos(1−c)≤2√(c/(2−c)); the evaluations c=.003 and .0031 give .003<C<.0031. The result is the rigorous chain
 π^e < F(1,0) < 23(1−C) < 23 < e^π.
Moreover (11/10) C < (23−F(1,0))/23 < (6/5) C.
This establishes a numerical scale relation with explicit bounds, not an identity linking the independent definitions. In particular the 23 in the exponent floor alone cannot prove anything about Q23 or the fork. The exact bridge is instead the digit register and weighted renewal.

## 4. Conditional exponential independence with Cassidy
Let C=C_26149 and β=2(1−C)/(26149 C)=arccos(1−C)/π. β is irrational, because the archived transcendence theorem for C would be contradicted by C=2/(2+26149β) rational. Also z_C=exp(iπβ) is algebraic over Q(C), a root of Z²−2(1−C)Z+1. Gelfond–Schneider gives e^π=(-1)^(−i) transcendental on the principal branch. It does not directly decide π^e.

Under the classical complex Schanuel conjecture, the six numbers e,π,lnπ,e^π,π^e,C are algebraically independent. Proof: applying Schanuel to 1,iπ first proves e,π independent. Then 1,iπ,lnπ are Q-linearly independent: the imaginary coefficient vanishes and lnπ∈Q would contradict independence of e,π by clearing the rational exponent. Applying Schanuel gives e,π,lnπ algebraically independent. Now the arguments 1,iπ,π,lnπ,e lnπ,iπβ are Q-linearly independent: the imaginary part separates iπ and iπβ (β irrational); the real part is a rational combination of distinct monomials in independent e,π,lnπ. Their exponentials are e,−1,e^π,π,π^e,z_C. All the arguments and exponentials are algebraic over the field generated by the six claimed numbers. Schanuel forces transcendence degree ≥6, exactly the number of generators. This does not presume Schanuel or establish an arithmetic independence assertion for the Kempner harmonic sum.

## 5. Replay (JavaScript, integer arithmetic)
```js
let nodes=0, ends=[];
function dfs(v,mask,depth){nodes++;if(depth===23){ends.push(v);return}for(let w=1;w<=23;w++)if(!(mask&(1<<w))&&Number.isInteger(Math.sqrt(v+w)))dfs(w,mask|(1<<w),depth+1)}
dfs(18,1<<18,1);
if(nodes!==677||ends.sort((a,b)=>a-b).join()!=='2,9,22')throw Error('gate');
const Q=10n**15n;
let a=[0n],lo=0n,hi=0n,count=0;
for(let k=1;k<=5;k++){
 a=a.flatMap(n=>Array.from({length:9},(_,d)=>10n*n+BigInt(d)).filter(n=>n>0n));
 count+=a.length;
 let l=0n,u=0n,t=0n;
 for(const n of a){l+=Q/n;u+=(Q+n-1n)/n;t+=9n*Q/(9n*n+8n)}
 if(k<5){lo+=l;hi+=u}else{lo+=10n*t;hi+=10n*u}
}
if(count!==59048||lo!==22920375279075933n||hi!==22920918295532918n)throw Error('Kempner');
function expB(p,q){p=BigInt(p);q=BigInt(q);let a=1n,b=1n,t=1n;
 for(let j=1n;j<=24n;j++){a=a*q*j+t*p;t*=p;b*=q*j}
 const d=q*25n-p;return [a,b,a*d+t*p,b*d]}
function lt(p,q,u,v){let [,,c,d]=expB(p,q);return c*BigInt(v)<d*BigInt(u)}
function gt(p,q,u,v){let [a,b]=expB(p,q);return a*BigInt(v)>b*BigInt(u)}
if(![gt(1,1,2718,1000),lt(1,1,2719,1000),lt(1144,1000,3141,1000),gt(1145,1000,3142,1000),gt(2718*1144,1000000,224,10),lt(2719*1145,1000000,226,10),gt(3141,1000,23,1),lt(3142,1000,232,10)].every(Boolean))throw Error('exponent');
const K=26149n,D=10000n,U=31n,L=30n;
if(!(K*K*2n*U**3n*1000n**2n>4n*3142n**2n*(D-U)**2n*D&&K*K*L**3n*1000n**2n<3141n**2n*(D-L)**2n*(2n*D-L)))throw Error('Cassidy');
```

## Scope and next question
The 23 theta gate is a physical three-choice address, the square-sum and poset/tournament products give marked realizations, and the tilted harmonic series turns the self-calibrated epsilon into an exact defect parameter. This is a controlled analogy to the Hadwiger–Nelson regular-cover no-growth argument and the 3→5 transition: retaining named local alternatives makes accumulation summable, but neither a finite palette nor a scalar tail proves a global coverage theorem. A further question is whether a bounded family of tournament/poset interfaces can implement the extra digit 9 as a genuine *coupled* branch while preserving the normalized 23 fork and a linear-size certificate. No unrestricted count-realization, Hardy discrepancy, or unconditional π^e transcendence theorem is claimed.
