# S58: Exact spectral runner-up and the ternary-fiber exception for all odd circulants

Transfer 968. Source [opus S58, spectral concentration/crossover](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4). The archive correctly records a counterexample to Paley H-maximization at order19, but spectral concentration cannot simply be substituted for a Hamilton-path comparison. Here we solve the spectral extremal AND second extremal problem, including composite order, independently of H.

## Theorem

For n=2m+1>=7, x=pi/(2n), let I={1,...,m} and J={1,...,m-1,m+1}. For a skew connection set S let K(S)=A-A^T and R(S)=||K(S)||_op. Then:
* Maximum R=cot x, attained exactly by the unit-multiplier images of I (phi(n) distinct words).
* Outside those words, if 3 does not divide n, the maximum is cot x-4 sin(2x), attained exactly by the unit-multiplier images of J. There are phi(n) such words for n>=11, and two at n=7 (Paley and converse).
* If 3 divides n, the second maximum is 3 cot(3x), attained exactly by the lexicographic cyclic blow-ups of an interval multiplier on Z/(n/3) with the cyclic three-tournament fiber. Equivalently every nonzero quotient connection class is taken in full iff it belongs to that interval multiplier; at the zero class take either possible skew half of the size-three subgroup. There are 2 phi(n/3) such named words.

The gap from the maximum satisfies n times gap -> 4pi/3 along multiples of three and -> 4pi along odd nonmultiples of three. This is an exact ternary-fiber transition in spectral radius, not a proof of the interval Hamilton maximum.

## Proof

The characters diagonalize the skew circulant. At frequency k the imaginary skew eigenvalue is 2i sum_{s in S} sin(2pi ks/n). For each antipodal pair of nonzero residues we choose one sign independently. Let d=gcd(k,n), q=n/d. Each nonzero antipodal pair of residues modulo q has d preimage pairs, and the kernel pairs contribute zero. Thus the absolute value is at most d cot(dx): use sum_{j=1}^{(q-1)/2} sin(2pi j/q) = (1/2)cot(pi/(2q)). Equality iff every nonzero quotient pair is oriented in the maximizing sine direction (up to overall negation). The restricted kernel can be arbitrary. The function y cot y is strictly decreasing on (0,pi/2): its derivative is (sin y cos y-y)/sin²y<0. Thus primitive frequencies alone can reach cot x, and their maximizing sign selections are exactly multipliers of I.

At a primitive frequency choose the overall sign so the sum is nonnegative. Any changed sign from the ideal costs exactly four times the absolute sine of its pair. These absolute values are the distinct list sin(j pi/n), 1<=j<=m (fold the even indices 2,4,...,2m about n/2). The smallest is sin(pi/n), unique, attained by the pair {m,m+1} in the frequency-1 chart. Therefore among noninterval words the primitive maximum is at most cot x-4 sin(2x), with equality exactly at a unit image of J. J cannot be an interval multiplier: compare common-step autocorrelations N_S(a)=|S intersect (S+a)|. For distances a=1,...,m, N_I(a)=m-a; N_J(1)=m-2, N_J(a)=m-a for 2<=a<=m-1, N_J(m)=1. These follow by counting within the consecutive subinterval [1,m-1] and the isolated top point m+1. Hence the maximum offzero correlation for J is m-2 rather than m-1. For n>=9 the maximizer distances of J are exactly ±1,±2. Any multiplier stabilizing J must permute that set, so is ±1 or ±2, and multiplication by ±2 cannot preserve it since 4 is absent. Negation reverses the skew half, leaving only 1. For I, the max-correlation distances ±1 give the same trivial-stabilizer conclusion at all q>=3. For n=7, J={1,2,4}, stabilizer {1,2,4}, hence two words.

For imprimitive frequencies the smallest possible d is at least 3. If d>=5 then d cot(dx)<=5 cot(5x). The exact expansion cot y=1/y - sum_{j>=1} a_j y^{2j-1} for |y|<pi has a_1=1/3 and every a_j>0: compare coefficients in (cot y)'=-1-cot²y to obtain (2j+1)a_j=1_{j=1}+sum_{r+s=j}a_r a_s over positive indices. The analytic expansion has radius pi after removal of the simple pole. It follows that cot x-5cot(5x)>8x>4 sin(2x). If 3|n, the d=3 bound instead beats the best defect-one primitive frequency: writing c=cot x,
cot x-3cot(3x)=8c/(3c²-1) < 8c/(1+c²)=4sin(2x),
since c>1. Equality at d=3 requires exactly the stated full quotient rails and a skew kernel of size3. None is an interval multiplier: a consecutive half in a unit chart contains at least one representative of every residue modulo q=n/3, as does its negative; a nonzero quotient class cannot be taken fully. Multiplication by units permutes those classes, preserving the assertion. The quotient interval stabilizer is trivial by the autocorrelation argument and the kernel contributes two independent choices. This proves the classification and count. The asymptotics follow from cot x=1/x-x/3+O(x³) and sin(2x)=2x+O(x³).

## Quantitative stability

Whenever a largest mode is primitive and the word differs in r antipodal marks from its maximizing interval chart, the deficit is at least 4 sum_{j=1}^r sin(j pi/n), attained for the r smallest marks at that *fixed* frequency. In particular since sin(j pi/n)>=2j/n for 1<=j<=m, the number of defects in a maximizing primitive chart is constrained by R_max-R >=4r(r+1)/n. This gives a sharp weighted local tariff and a physical edit bound near the maximum; a largest imprimitive mode requires at least the explicit imprimitive spectral gap calculated above. No positive comparison of Hamilton counts follows from this inequality.

## Checks

Exhaustively scanned all labeled connection choices for n=7,9,...,25 as a floating-point spectral corroboration (not the proof): runner-up counts 2,4,10,12,8,16,18,12,22,20. In particular n=9 has four runner-up words, and n=15 has eight; these are the size-three fiber, not the one-pair defect. The closed-form proof makes no numerical assumptions.

The [peer composite harmonic census](https://github.com/eliottcassidy2000/each-problem/commit/7238b9430402862d2fc797c1cc9898b630a48558) likewise separates imprimitive rails from unit marks. Three lenses: [fundamental cycle labels](https://github.com/eliottcassidy2000/math/commit/a4440d59e2cfc9d1a1c727dfb6624934a879f267), [divisor lattice](https://github.com/eliottcassidy2000/math/commit/3caec9e6452259ddb4e7d8cfb32f2b08b77ca365), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df).

```js
function test(n){let m=(n-1)/2, gcd=(a,b)=>b?gcd(b,a%b):a,units=Array.from({length:n-1},(_,i)=>i+1).filter(k=>gcd(k,n)===1),mask=S=>S.reduce((b,x)=>b|1<<(Math.min(x,n-x)-1),0);function word(S){return S.reduce((b,x)=>b|(x>m?1<<(n-x-1):0),0)}let I=new Set(units.map(k=>word(Array.from({length:m},(_,i)=>k*(i+1)%n))));let sin=Array.from({length:m},(_,j)=>Array.from({length:m},(_,i)=>2*Math.sin(2*Math.PI*(i+1)*(j+1)/n))),best=-1,num=0;
for(let b=0;b<1<<m;b++)if(!I.has(b)){let val=Math.max(...sin.map(row=>Math.abs(row.reduce((s,v,i)=>s+((b>>i&1)?-v:v),0))));if(val>best+1e-9){best=val;num=1}else if(Math.abs(val-best)<1e-9)num++}
let x=Math.PI/(2*n),pred=n%3===0?3/Math.tan(3*x):1/Math.tan(x)-4*Math.sin(2*x),count=n%3===0?2*units.length/(n%(9)===0?3:2):(n===7?2:units.length);if(n%3===0)count=2*Array.from({length:n/3-1},(_,i)=>i+1).filter(d=>gcd(d,n/3)===1).length; if(Math.abs(best-pred)>1e-9||num!==count)throw Error(JSON.stringify({n,best,pred,num,count}));return{n,best,pred,num}}
return Array.from({length:10},(_,i)=>test(7+2*i))
```
