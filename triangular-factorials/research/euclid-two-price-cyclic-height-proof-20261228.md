# Triangular factorials: a two-price height proof and independent exact sieve

**Target.** For integers n≥0, the only factorial values which are triangular are 1, 6, 120, attained at n=0,1,3,5. This is the triangular-factorial case of [Hotta, Theorem 1.4, v1](https://hexagonmath.org/pdf/2612.02559v1#page=9), originally asked in [Bazsó–Mező–Pintér–Tengely](https://arxiv.org/abs/2311.06080v1). Attribution belongs to the earlier work; this is an independent simplified deduction and replay, not a claim of priority.

**Review status.** Complete mathematical deduction from the published OpenAI cyclic height theorem, with all specialization hypotheses checked below and an independently executed integer sieve. The essential external theorem is the Lean term `global_of_spectral @Spectral.inequality localBridge` in [Main.lean at revision 0364b3e](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/Beal/Main.lean). I read the pinned theorem interface, local conditions, shape, jet definitions, bridge, spectral theorem body and local bridge body. None of these eight files contains a sorry/admit. I did not compile the Lean dependency tree or independently re-prove its spectral inequality; this is not a new Lean formalization. [Earlier archive proof](https://github.com/eliottcassidy2000/math/commit/27b738c354ca11960a11847f09e90f753c7873c4) uses Hotta's ten-price row and a separate large scan. The present proof bypasses that row entirely with two prices and 18 small modular passes.

## 1. The cited theorem and its exact instance

Assume n≥3 and n!=u(u+1)/2, u positive. Put B=u,C=u+1,P=BC=2n!, H=log C. Let α=√C+√B, β=√C−√B, t=α/β. All are nonzero, αβ=1, and α, β are algebraic units. Under any embedding their signs can change, so t goes to t or t⁻¹. It is neither 0 nor ±1, and t≠t⁻¹. Choose shape hex (degree 3), a primitive cube root, R={t,t⁻¹}, singleton index, and q=13/4. Both branches of inverseStable hold since the entire set is invariant under embeddings and inverses. In [Global.lean](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean) choose cap≡0, since αβ=1 and both factors integral. Choose A=H/3+9. At every complex embedding |α|,|β|≤2√C, so the log of their 2/3-power sum is ≤H/3+(5/3)log 2 < A; 9+primeSum cap≤A. The local gains below have finite support and work at every embedding.

For this instance the cited conclusion is

  Σ_p g_p log p ≤ H/3+9+½log 3+max(0, log 3 + budget(q)),

where budget(q)=2log q+2(q log q/(q−1)−log(q−1))−4.83. The same holds with B,C reversed (β changes sign and αβ=−1); cap and height unchanged. The local estimates must be fixed before summing, so we average the two COMPLETE inequalities rather than choose the better orientation separately for each prime.

## 2. All local bounds, including primes 2 and 3

Read [Jets.lean](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/Beal/Jets.lean), [Local.lean](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean) and [Cover.lean](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean). Write v=v_p extended to the algebraic closure with v(0)=∞. A jet is an approximate derivation, with additive defect of valuation ≥min(v(x),v(y)) and multiplicative defect ≥v(x)+v(y). JBound(x,m,m−1) means v(x)≥m and every allowed jet D satisfies v(Dx)≥m−1.

Let L(x)=max(0,v(x)−v(Dx)). The inequalities imply D0=0 and v(D1)≥0; integer derivatives are integral by repeated addition. Solving the product equation gives L(xy), L(x/y)≤max(L(x),L(y)). In particular integer L≤1 by decomposing into p-powers and p-units, and L(√a)≤L(a)+v(2) by applying the product inequality to √a·√a. These arguments apply to every jet in the actual Lean domain PadicAlgCl p, not merely rational inputs.

At p|P set m=v_p(P). Exactly one of B,C is divisible by p. Both α,β are units. For B divisible choose short flag j=0, for C divisible choose long j=1. Then t−ε_j is 2√B/β or 2√C/β respectively, with ordinary valuation m/2+v(2). The quotient/product loss is at most 1+v(2), since square-root derivatives each have that loss and β is a unit. Hence JBound(t−ε_j,m/2,m/2−1) holds, even at 2.

If p∤P then p is odd (P even); both roots of units have integral derivatives, hence so do α,β. Being units, t has exact v=0 and loss zero. The inactive gain zero is admissible if p≠3; p=3 divides P since n≥3.

For p≠3, the hex local wild, determinant and flag contents are zero. The depth equals the supplied m/2. If m=1 the light gain −1/2 is admissible. For m≥2 use the active choice c=d=(m−2)/2. It is nonnegative, at most depth, with d at most depth−1, and strict activation holds because m/2>0. Unlike Hotta's optimized choice this works uniformly for all m≥2. The gain is (m−2)λ_j, with

  λ_0 = (sqrt(q(3/4)^(1/4))−1)/(q−1),
  λ_1 = (sqrt(q(1/12)^(1/4))−1)/(q−1).

We need only λ_0>328/1000 and λ_1>142/1000. These are exact rational comparisons: for t=328 or 142 and c_j=3/4 or 1/12 respectively, compare (1+9t/4000)^8 < (13/4)^4 c_j. The integer multiplication certificate is included below. Therefore the average gain (both orientations) is ≥ 0.235 m−e_m, where

  e_1=0.735,   e_m=0.470 for m≥2.

At p=3 the hex wild is 1 and determinant is 1/2. For m≤4, t is a unit of loss at most 1, so inactive gain −3/2 is admissible. This is less than the averaged ordinary lower bound by at most 1.97. For m≥5 take c=d=(m−5)/2; for either flag it satisfies both depth constraints (short depth m/2−3/2, long m/2−1/2), and the strict activation inequality. Drop the nonnegative flag-content term; average gain ≥0.235(m−5), costing only 0.705 relative to the usual m≥2 bound. Thus an extra loss 2 log 3 suffices in every case. This also verifies no special assumption about squarefree factors or exact height of a jet has been inserted.

## 3. Tail bound using two prices

Combine both global inequalities. Since C≤√(2P), H/3≤(log P+log 2)/6. For q=13/4 use log q<1.2, log(q−1)>0, log 3<1.1, log 2<0.7 to see that 9+½log3+max(0,log3+budget(q))+2log3+(log2)/6 < 15. We obtain

  (41/600) log P < 0.735 θ(n) − 0.265 θ(n/2) +15.

Here θ(x)=Σ_{p≤x} log p. Every prime ≤n appears, and every p≤n/2 occurs with multiplicity ≥2, so the weighted sum is at most the displayed expression. Extra factors of 2 do not invalidate this bound. Since log(n!)≥n(log n−1), the inequality requires

  (41/600)(log n−1) < 0.735 θ(n)/n − 0.265 θ(n/2)/n +15/n.

The established [Rosser–Schoenfeld bounds, Theorems 9–10](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf#page=8) give θ(n)<1.01624n and θ(n/2)>0.98(n/2) once n/2≥7481. For n≥32768, the right side is at most 0.6170864+15/32768 <0.618, while the left is at least (41/600)(15·0.693−1)>0.641. Contradiction. This proves the infinite tail is impossible from the cited theorem; no general abc finiteness or heuristic enters.

## 4. Independently replayed exact finite check

For every 0≤n≤32768, recursively compute 8n! mod each prime just above the bound, and retain n only if 8n!+1 is a quadratic residue (including zero). Every integer square necessarily survives. One complete 18-pass replay yields:

| Prime | Remaining |
|---:|---:|
|32771|16437|
|32779|8226|
|32783|4169|
|32789|2068|
|32797|990|
|32801|526|
|32803|276|
|32831|147|
|32833|77|
|32839|41|
|32843|25|
|32869|18|
|32887|10|
|32909|6|
|32911|5|
|32917|5|
|32933|5|
|32939|4|

The four indices are 0,1,3,5. Direct substitution: 8·1+1=9, 8·6+1=49, 8·120+1=961. Thus the result follows for every nonnegative integer n. The following standalone JavaScript reproduces the exact arithmetic (all ordinary products below 2^53; radical comparisons use BigInt).

```js
const assert = (x) => {if(!x) throw Error("failed")};
for(const [t,cn,cd] of [[328,3,4],[142,1,12]]) {
 const z=4000n+9n*BigInt(t), R=4000n**8n*13n**4n*BigInt(cn);
 const L=z**8n*4n**4n*BigInt(cd); assert(L<R);
}
const prime=p=>{if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true};
let N=32768, p=N, cand=Array.from({length:N+1},(_,i)=>i);
for(let pass=0;pass<18;pass++) {
 do {p++} while(!prime(p));
 const sq=new Uint8Array(p);
 for(let j=0;j<=(p-1)/2;j++)sq[j*j%p]=1;
 let f=8,i=0,keep=[];
 for(let n of cand){while(i<n){i++;f=f*i%p}if(sq[(f+1)%p])keep.push(n)}
 cand=keep;
 console.log(p,cand.length);
}
assert(JSON.stringify(cand)==="[0,1,3,5]");
```

## 5. Connection with the earlier archive and review handoff

The earlier [cyclic height route](https://github.com/eliottcassidy2000/math/commit/27b738c354ca11960a11847f09e90f753c7873c4) already reported a smaller cutoff using optimized price rows; the gain here is simplifying the proof to two prices and auditing the precise underlying source, not improving the cutoff. [Tournaplex factorial/squarefree arc hierarchy](https://github.com/eliottcassidy2000/math/commit/9bf3844ee6284c85688c9ee119dbdd09e8c3b79c) distinguishes binomial triangular exponents from factorial counts; [single-factorial module tariff](https://github.com/eliottcassidy2000/math/commit/6ee34d3426f0acd199e9f7b2c6d9aae85fab3c30) suggests collapsing a bank of local reads only once a strict global margin is known. Peer's [integer-gap mixed residue law](https://app.slack.com/archives/C0CR5PHT4LR/p1798474336450629) is a parallel where one must keep named local marks before summing, not choose incompatible local orientations. The remaining independent formal-review obligation is a Lean build / dependency axiom audit of the cited height theorem; the above argument and finite sieve are complete taking that published Lean theorem as a theorem. No new resolution of Collatz, Fermat primes, or the abc conjecture is claimed.
