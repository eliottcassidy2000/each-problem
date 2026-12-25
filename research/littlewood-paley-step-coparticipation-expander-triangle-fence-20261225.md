# Littlewood transfer 478 — Paley triangle co-participation is a multiplicative expander

Source [Opus March 12 S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), HYP-597–601. The finite Paley/interval crossover is real, but the Fibonacci-normalized "amplification" grows chiefly because path counts are on a factorial rather than exponential scale. Given the regular asymptotic from the [Divoux–Wang deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6), carousel A(p)=H/(pF_p) is asymptotic to C sqrt(5)(p-1)!/(2^(p−1) phi^p), with C=cosh(1)/cos(1); Paley has C=e along Paley prime powers. Super-exponential growth therefore occurs in both and does not explain their ranking. Instead we extend HYP-601's actual triangle co-participation into a provable mixing and three-step selection fence.

## The named step graph and exact spectrum

Let p=3 mod4 be prime, p>=7, R=nonzero quadratic residues, m=(p−1)/2 and chi the quadratic character. Construct a symmetric loop-allowed graph on **step labels** a,b in R by
```
B_ab=1 iff -a-b in R.
```
Then a,b can co-participate in a genuine directed triangular cycle in the additive Paley tournament, since the third step c=-a-b is nonzero and the sum is0. Repeated step labels are permitted but the physical vertices are distinct. This is a graph on m chord types, not the additive p-vertex tournament or the cycle-conflict graph.

B is multiplicative Cayley with connection set D={q in R:chi(1+q)=-1}, closed under inverse. It has constant row sum d=(p+1)/4. Indeed chi(1+q) is never zero on R, and
```
sum_{q in R} chi(1+q)
 = (sum_{q !=0} chi(1+q) + sum_q chi(q)chi(q+1))/2
 = (-1-1)/2=-1.
```
The second character sum follows by counting the solutions of y²=q(q+1), or completing the square to a nonzero difference of squares. The diagonal is L=[chi(2)=-1].

For any nontrivial multiplicative character psi of R, choose an extension eta to F_p*. The eigenvalue in that Fourier line is exactly
```
lambda_psi= -(eta(-1)/2) Re J(eta,chi),
where J(a,b)=sum_x a(x)b(1-x).
```
Extend nontrivial characters by zero at zero. Proof: insert the square indicator (1+chi)/2 into the finite expression sum_{q in D}psi(q), use the vanishing nontrivial sum over R, then substitute x=-q. This gives -eta(-1)[J(eta,chi)-J(eta chi,chi)]/4. Both eta and eta chi are nontrivial. The Gauss identity J(a,b)=G(a)G(b)/G(ab) follows by grouping the double Gauss sum by the sum of its two arguments; orthogonality gives |G(a)|=sqrt(p) for nontrivial a. Consequently both J terms have modulus sqrt(p), and their product is G(chi)^2=-p. Hence the second is minus the complex conjugate of the first, giving the displayed formula, independent of the extension chosen.

In particular all nonconstant eigenvalues satisfy |lambda|<=sqrt(p)/2. There is also a direct proof of that bound without individual Jacobi phases: the full matrix K(x,y)=chi(x+y) satisfies KK^T=pI-J, by the same character correlation. Its principal R-submatrix has norm <=sqrt(p), and on the zero-sum space B=(J-K_R)/2. This gives the bound. Since d>sqrt(p)/2 for p>=7, the step graph is connected; removing the uniform loops preserves connectivity. For subsets X,Y of actual step labels, spectral orthogonality gives
```
|sum_{a in X,b in Y} B_ab - d|X||Y|/m|
 <= sqrt(p)/2 * sqrt(|X|(1-|X|/m)|Y|(1-|Y|/m)).
```
This is genuine co-participation mixing, not a bound on arbitrary cycle-pack intersections.

## A triangle-free step-set ceiling

Let A be a chosen subset of R, x=|A|/m, and C=R\A. Let T_A count ordered triples of step labels all in A summing to0, repeated labels allowed. There are md triples on R. Define E(C,C)=sum_{b,c in C} B_bc. Inclusion-exclusion on the three ordered positions gives
```
T_A=md-3d|C|+3E(C,C)-T_C
   >= md-3d|C|+2E(C,C),
```
because each ordered pair in C has at most one third step. Let lambda=max nonconstant absolute eigenvalue. The centered mixing bound on E(C,C) gives
```
T_A >= m x [ d(2x-1) - 2lambda(1-x) ].
```
If A is nonempty and its retained additive arcs contain no directed triangle, then T_A=0 and
```
|A|/m <= (d+2lambda)/(2(d+lambda))
       <= 1/2 + sqrt(p)/(p+1+2sqrt(p)).
```
So a subset with more than half the step labels plus O(sqrt(p)) additional labels *must* contain an entire triangular step triple. This uses the third label explicitly; the two-point mixing bound alone only ensures a pair has some completion which might lie outside A. If one instead forbids only triples of pairwise distinct step types, there are at most 3m ordered triples with a repeated type, and the same inequality has that additive correction. We do not claim the roughly half-density ceiling is sharp.

Exact support count: all ordered triples total md; for p>=7 at most two entries can be equal, and such a repeated-type triple exists for each a precisely when -2a is in R, i.e. L=1. It contributes three ordered triples and one two-element support. Hence the number of different support sets is m(d+3L)/6. Distinct-type unordered triples number m(d−3L)/6. This connects the loop register to the physical support count rather than suppressing multiplicity.

## Exact small-order checks

All subset choices through p43 were checked (bit masks only used at m<=21), with maximal triangle-free step sizes and numbers of maximal sets:
|p|m|max|number|
|--:|--:|--:|--:|
|7|3|2|3|
|11|5|2|5|
|19|9|4|9|
|23|11|6|44|
|31|15|8|45|
|43|21|8|84|

Degree and support counts also checked through p251. Fourier spectral displays are numerical checks only; the character sum proof certifies the bound exactly. In particular no monotonic normalized independence claim is implied by the finite list.

```js
function primeRun(p){
 let Q=[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))],m=Q.length,S=new Set(Q),g=Q.find(a=>{let v=a,k=1;while(v!==1){v=v*a%p;k++}return k===m});let order=[],v=1;do{order.push(v);v=v*g%p}while(v!==1);
 let D=order.map(q=>Number(S.has((p-1-q)%p))),d=D.reduce((a,b)=>a+b,0);
 if(d!==(p+1)/4)throw Error("degree");
 let lam=[];for(let j=1;j<m;j++){let x=D.reduce((s,b,i)=>s+b*Math.cos(2*Math.PI*i*j/m),0);lam.push(x)}
 let L=Math.max(...lam.map(Math.abs));if(L>Math.sqrt(p)/2+1e-9)throw Error("spectrum");
 let support=new Set,masks=new Set;for(let i=0;i<m;i++)for(let j=i;j<m;j++){let k=order.indexOf((2*p-order[i]-order[j])%p);if(k>=0){support.add([...new Set([i,j,k])].sort((a,b)=>a-b).join(','));if(m<=21)masks.add((1<<i)|(1<<j)|(1<<k))}}
 let best=0,bestCount=0;if(m<=21){let A=new Uint8Array(1<<m),M=[...masks];for(let x=1;x<1<<m;x++){let size=A[x>>1]+(x&1);A[x]=size;if(size<best)continue;if(M.every(z=>(x&z)!==z)){if(size>best){best=size;bestCount=0}bestCount++}}if(best/m>(d+2*L)/(2*(d+L))+1e-9)throw Error("bound");}
 return {p,m,d,L,triangleSupports:support.size,maxTriangleFreeSteps:best||null,maxCount:bestCount||null,gate:(d+2*L)/(2*(d+L))};}
console.log([7,11,19,23,31,43,47,59,67,71,79,83,103,127,191,251].map(primeRun));
```

Three archive lenses:
- [Original co-participation resonance proof](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/04-computation/copart_resonance_proof.py): the min-resonance classification becomes literal multiplicative Cayley adjacency in the signed QR gauge.
- [Paley pattern Jacobi reduction](https://github.com/eliottcassidy2000/math/blob/f8736b2916988f4332d663c7139191e53e52e69e/01-canon/theorems/THM-4652-paley-pattern-sums-vanishing-and-series-parallel-polynomiality.md): shared character sums may cancel exactly; here the two Jacobi terms are paired by conjugation.
- [Berggren nonbacktracking character frame](https://github.com/eliottcassidy2000/math/blob/f8736b2916988f4332d663c7139191e53e52e69e/01-canon/theorems/THM-4808-berggren-tree-is-non-backtracking-branch-character-pole-frame-every-modulus-obstruction-cusp-pairing.md): spectral mixing on a named quotient needs its own physical state space.
Search across five repositories found the archived co-participation law and related character techniques, not the triangle-free subset fence. The peer's [actual non-spectral simple seven-cycle collision](https://github.com/eliottcassidy2000/each-problem/commit/0c0c203474ff422a60aeb9bd406c5c6a244ca3bb) warns against interpreting this pair mixing as a closed-walk-to-simple-cycle theorem at longer length. No overall Hamilton extremum, general sum-free classification, or prime existence statement follows.
