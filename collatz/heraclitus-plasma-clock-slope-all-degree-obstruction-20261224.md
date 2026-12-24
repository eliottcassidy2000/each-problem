# Plasma clock slope lemma: all-degree exact obstruction, explicit quantitative gap

Read [clock_mixtures.tex L601–800](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/clock_mixtures.tex#L601-L800): finish the signed cancellation construction of the one-sided theorem, statement of the two-sided moment theorem and its near-collinear three-slope lemma, successive families/intercept coordinates and start of the large-index meeting estimate. The source's quantitative lemma is for three distinct periods and depends on a specific irrationality measure for log_3 2. Here we isolate a general algebraic obstruction and the precise additional estimate needed at higher order.

Write alpha=log_2 3−1. It is transcendental: it is irrational by unique prime factorization, and if alpha+1 were algebraic irrational, the classical Gelfond–Schneider theorem would make 2^(alpha+1) transcendental, contradicting its value 3. For a clock P_i=b_i+a_i alpha with nonnegative relatively prime costs and P_i>0 write h_i=a_i/P_i. Distinct clocks have distinct reduced rational directions.

## Exact all-order statement

For r≥1, a collection of distinct clock slopes satisfying either

    h_i = p(l_i),    or    l_i h_i = p(l_i),

where p is a real polynomial of degree at most r and l_i are distinct positive integers, has at most r+1 members. This contains the *exact*, not quantitative, part of Plasma's r=1 two-line lemma.

Proof: if m=r+2 distinct pairs occur, let r_i=(-1)^i times the Vandermonde determinant on all l_j excluding l_i. Each r_i is a nonzero integer and sum r_i l_i^q=0 for q=0,...,r by the augmented determinant. The assumed identity implies sum r_i h_i=0, or sum r_i l_i h_i=0. In fact no rational linear relation can exist among the nonzero h_i: clear denominators to get

    F(X)=sum_i r_i u_i a_i product_(j≠i)(b_j+a_j X),

with u_i=1 or l_i. It vanishes at X=alpha. But choosing any a_i>0 and evaluating at X=−b_i/a_i kills every other term and leaves a nonzero term (distinct reduced slopes; the possible a=0 clock is just a nonzero constant factor in the other terms). Thus F is a nonzero integer polynomial. Transcendence gives a contradiction. In the exact formula even a single zero-slope clock causes no problem; there cannot be two distinct such clocks. QED.

## Quantitative reduction, rather than a false extension of the source estimate

Let P_i≤2R, 1≤l_i≤L. Suppose the two equalities hold to absolute error at most epsilon. The same integer Vandermonde circuit has |r_i|≤L^(r(r+1)/2) and produces a nonzero F of degree at most r: the potential top coefficient is (product a_i) sum r_i u_i=0 (uses r≥1 in the weighted case). For R≥1 the costs are each ≤4R since alpha>1/2. The polynomial height (max coefficient magnitude) is at most

    m L^(r(r+1)/2+1) (8R)^m.

The measured error bounds

    0<|F(alpha)|≤m L^(r(r+1)/2) (2R)^m epsilon.

For r=1, F is linear and the source's irrationality exponent addresses exactly this nonzero linear expression. For r≥2 this becomes a genuinely higher-degree polynomial measure problem at the fixed transcendental alpha; qualitative Gelfond–Schneider does not supply the required polynomial-in-R lower bounds. Thus the all-order *exact* obstruction does not, by itself, improve the numerical coefficient in the source's two-sided identifiability theorem or prove a higher-order approximate separation. This identifies the missing analytic ingredient if one tries to replace the source linear intercept banks by higher-order clock fits.

## Replay
400 integer polynomial eliminations with m=3,...,7 and distinct rational directions verify cancellation of the top degree and nonzero remaining polynomial, under both weighting conventions.
```js
// integer exact symbolic check of Vandermonde elimination for small rational slope sets
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function det(l){let v=1n;for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)v*=BigInt(l[j]-l[i]);return v}
let checks=0;for(let m=3;m<=7;m++)for(let z=0;z<40;z++){let ls=Array.from({length:m},(_,i)=>i*i+z+1),ps=Array.from({length:m},(_,i)=>[BigInt(z+i+1),1n]),r=ls.map((_,i)=>(i%2?-1n:1n)*det(ls.filter((x,k)=>k!==i)));
for(let weighted of [false,true]){let C=Array(m).fill(0n);for(let i=0;i<m;i++){let v=[r[i]*(weighted?BigInt(ls[i]):1n)];for(let j=0;j<m;j++)if(i!==j)v=mul(v,ps[j]);for(let j=0;j<m;j++)C[j]+=v[j]}if(C[m-1]!==0n||C.every(x=>x===0n))throw Error("degree or zero");checks++}}
console.log(checks)
```

Archive lenses: [GMC cross-shell transcendence mechanism](https://github.com/eliottcassidy2000/math/commit/338b9aba1141e242e118d4551668c997ac3afd9f) separates exact transcendence cancellation from quantitative radial control; [positive cubic clock's three gap budgets](https://github.com/eliottcassidy2000/math/commit/caf0711ecd76043303b104936d97a53b3104e8d6) retains a third marked direction instead of only pair margins; [two directions of ordinary-Aut clock reads](https://github.com/eliottcassidy2000/math/commit/9956fab051e597c5838773aeccf51a91d721d90d) show exact rational-direction geometry can yield a finite decoding ceiling. Lagrange's finite-budget alias construction realizes ambiguous reads, whereas this proof concerns exact fits of the directions themselves. Neither implies identifiability of arbitrary mixtures or ordinary Collatz convergence.
