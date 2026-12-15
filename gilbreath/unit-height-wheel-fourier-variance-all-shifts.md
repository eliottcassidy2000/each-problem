# Every unit height in the Gilbreath wheel has a finite divisor variance law

Resume the [directed histogram tariff](https://github.com/eliottcassidy2000/each-problem/blob/e4b67cfeeeccf8996988d014ef0f29f5ac3322de/gilbreath/synchronized-wheel-uniform-prime-mass-transport.md) and the [synchronized Fourier variance](https://github.com/eliottcassidy2000/math/blob/41f075432ebe68f041a37f83afdee0bcc19b6250/research/gilbreath-synchronized-wheel-exact-fourier-variance.md). The same cutoff fluctuation can be computed for **every** H coprime to a fixed odd squarefree wheel W. Synchronization actually maximizes that fluctuation, though it is the cheapest class in the earlier unconstrained minimum-cycle tests. The distinction is the retained histogram: here compare uniform occupation of all unit classes.

In raw prime/2 coordinates the plateau move is x→x+1+Ht. Multiplying by −H⁻¹ gives y→y+a−t where a≡−H⁻¹ mod W. Write A for the indicator of unit classes and P_j=Σ_(i=0)^j(A_(i−a)−A_i) for the cut imbalance. Write δ=φ(W)/W and r_d for the least nonnegative residue of a modulo d. Then the exact variance over all W cuts is
```
Var(P) = W⁻² Σ_(d|W) r_d(d−r_d) ∏_(p|W/d) p(p−2).
```
This is a positive divisor sum since W is odd and squarefree. It gives the sharp extremal variances among unit shifts:
```
minimum δ(1−δ),             at a≡±1  (H≡±1);
maximum (2^ω(W)·δ−δ²)/4,    at a≡±2⁻¹ (H≡±2).
```
The maximizing shifts therefore include the synchronized H≡−2 class. The extremum is for variance, not a claim about which shift maximizes the one-sided transport cost. It is a fixed-wheel theorem, not a modular equidistribution estimate as W grows.

## Derivation

The Fourier transform of A is the Ramanujan sum divided by W. For a frequency reduced to denominator q|W, q>1, its squared magnitude is φ(W/q)²/W² by the CRT. The squared quotient of the shift and summation Fourier multipliers at primitive numerator u is
```
|(1−exp(2πi a u/q))/(1−exp(2πi u/q))|².
```
Summing this ratio over all nonzero numerators mod q yields r_q(q−r_q): sum the squared finite geometric progression by orthogonality, then remove the zero frequency r_q². Möbius inversion restricts the sum to primitive u, giving Σ_(d|q) μ(q/d) r_d(d−r_d). Apply Parseval and exchange the divisor sums. The inner coefficient is
```
Σ_(q: d|q|W) φ(W/q)² μ(q/d)
  = ∏_(p|W/d) [(p−1)²−1]
  = ∏_(p|W/d) p(p−2).
```
For a unit a, each r_d(d−r_d) is at least d−1 and at most (d²−1)/4 for d>1. The choices ±1 and ±2⁻¹ attain the respective bound *simultaneously at every divisor*. Since d=W has positive coefficient, those choices exhaust each equality case. Factoring the sums gives the displayed extrema. The trivial divisor d=1 contributes zero.

This recovers a concrete part of the [F=S+U divisor-box archive](https://github.com/eliottcassidy2000/math/blob/99181f1707aff5f8323e21f1cfa86527a3413af1/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md): when the marked integer is p²qr, the seven nonempty summands are indexed exactly by its seven nontrivial squarefree divisors, since the wheel is its radical pqr. The repeated p-layer is absent from this read, rather than magically encoded in the seven weights. The marked plateau height is a separate quantity; this does not identify divisor balance with a Gilbreath failure.

## Replay

The integer replay checks every unit shift on wheels 3, 15, 105 and 1155, including equality cases. Its norm is W² times the variance.
```js
function replay(){
const gcd=(a,b)=>b?gcd(b,a%b):a;
function test(W,ps) {
 const A=Array.from({length:W},(_,i)=>+(gcd(i,W)===1));
 const phi=A.reduce((s,b)=>s+b,0), k=ps.length;
 let min=Infinity,max=-1,lo=[],hi=[];
 for (let a=1;a<W;a++)if(A[a]){
  let P=0, sum=0, sq=0;
  for(let j=0;j<W;j++){P+=A[(j-a+W)%W]-A[j];sum+=P;sq+=P*P;}
  let lhs=W*sq-sum*sum,rhs=0;
  for(let m=1;m<1<<k;m++){
   let d=1,c=1;for(let j=0;j<k;j++){const p=ps[j];if(m>>j&1)d*=p;else c*=p*(p-2);}
   const r=a%d;rhs+=r*(d-r)*c;
  }
  if(lhs!==rhs)throw [W,a,lhs,rhs];
  if(lhs<min){min=lhs;lo=[];}if(lhs===min)lo.push(a);
  if(lhs>max){max=lhs;hi=[];}if(lhs===max)hi.push(a);
 }
 if(min!==W*phi-phi*phi||4*max!==(1<<k)*W*phi-phi*phi)throw [W,min,max];
 return {W,phi,lo,hi,min,max};
}
return [[3,[3]],[15,[3,5]],[105,[3,5,7]],[1155,[3,5,7,11]]].map(([W,p])=>test(W,p));
}
console.log(replay());
```
