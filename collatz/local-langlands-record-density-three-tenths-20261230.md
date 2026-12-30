# Harmonic record tariff at k=1 density 3/10 via a finite ternary potential

2026-12-30. This improves the uniform all-depth [low-k1 harmonic stratum at density 1/28](https://github.com/eliottcassidy2000/each-problem/commit/c92fc19236efe5a1134d77eecf9eabfb30a4fa6e), using the [whole-record offset bound](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08) and the [cyclic doubling residue verifier](https://github.com/eliottcassidy2000/each-problem/commit/c4696d7513566a055b627d4965d47991ce7c6a89). The new tariff is a harmonic gain tariff with a discount only on k=1. No higher-power reciprocal is substituted for a harmonic bound.

For a legal inverse exponent k≥1 from positive odd target v, the predecessor is u=(2^k v−1)/3. The gain is G_k=3/2^k. Give k=1 the additional factor z=9/20 and all other exponents factor1.

**Theorem.** For every odd target v≥3, the sum of 1/u over all distinct physical record sources whose record word of length d has at most 3d/10 exponents equal to1 is bounded by a universal constant times 1/v. There is a geometric tail in depth. Consequently this stratum, at arbitrary depth, has summable reciprocals over the harmonically summable no-return seeds, and the corresponding bad-endpoint odd-normalized boundary failure stratum is summable by the prior prehalving bound. This is not a proof for the complementary record words.

## 1. Why pricing slope rather than each physical edge helps

For an entire record word the suffix-offset theorem gives v/u=G/(1−O/v) with O≤c₀=λ/[3(1−λ)]<3. Thus for all v≥3, v/u≤G/(1−c₀/3), a single universal factor for the whole word. It need not be charged at each step. In particular all earlier states of a record source exceed v and distinct record words into v represent distinct sources, as proved in that theorem.

The earlier 1/28 result is still useful for discounted physical edge prices even off the record bank. On the record bank slope pricing gains a sharper six-residue elementary test: at z=23/63, deleting the modulo9 dead lane gives exact live slope rows

    v≡7,4,1 mod9: 5/21, 17/21, 20/21;
    v≡5,2,8 mod9: 10/21, 17/42+3z/2, 5/42+3z/2.

Their maximum is20/21; full rows are ≤22/21. Since 63·20^21<23·21^21, this alone gives all-depth harmonic record summability at k=1 density1/21. The following named residue potential goes much further.

## 2. Finite lift-max operator and exact cyclic verifier

Let N=3^10, M=3N and C=2N. For a positive potential F(i) on units modulo N, zero on nonunits, define the operator

    QF(i) = max_{b=0,1,2} sum_{k≥1: 2^k(i+bN)≡1 mod3}
             (3/2^k) z^[k=1] F(((2^k(i+bN)−1)/3) mod N).

These three next-digit lifts include the actual target residue, so Q is an upper bound for the physical one-step operator without any independence assumptions. Nonunit targets have no inverse. Put h(x)=F((x−1)/3) when x≡1 mod3 and h(x)=0 otherwise, on representatives mod M. The unrestricted half-geometric sum

    H(x)=sum_{k≥1} 2^(−k) h(2^k x)

satisfies H(x/2)=(H(x)+h(x))/2, where all arguments lie on the unit doubling orbit mod M. Start with upper H(1)=max F and update by upward integer ceiling on the reversed orbit. After the first traversal, a second traversal visits all C units (2 is a primitive root mod3^j by LTE). For the new state x/2 the discounted row upper value is exactly

    3 H_upper(x/2) − (3/2)(1−z) h(x)
      = (120 H_upper(x/2) − 33 h(x))/40.

This subtraction is legitimate because h(x) is the first-step term at the new state, with exact known integer value, and the remainder approximation is upward. Taking the max of the three lift rows produces QF(i). We verify the stronger inequality separately on **every** unit lift.

## 3. Reproducible candidate and integer certificate

Floating-point iteration only proposes weights; the decisive checks below are all exact BigInt comparisons. The three levels warm-lift the candidate by reducing the previous level residue. This is a small finite computation, not a claim of optimal spectral radius.

```js
const z=9/20,S=2**30;
let prev=null,NP=1;
for(let L=8;L<=10;L++){
  let N=3**L,M=3*N,C=2*N;
  let f=Float64Array.from({length:N},(_,i)=>i%3?(prev?prev[i%NP]:1):0);
  for(let it=0;it<100;it++){
    let Q=new Float64Array(N),v=1,H=1;
    for(let j=0;j<2*C;j++){
      let h=v%3===1?f[(v-1)/3]:0;
      v=(v%2===0?v:v+M)/2;
      H=.5*(H+h);
      if(j>=C){let w=3*H-1.5*(1-z)*h;if(w>Q[v%N])Q[v%N]=w;}
    }
    let mx=0;
    for(let i=1;i<N;i++)if(i%3){f[i]=Math.sqrt(Q[i]*f[i]);mx=Math.max(mx,f[i]);}
    for(let i=1;i<N;i++)if(i%3)f[i]/=mx;
  }
  prev=f;NP=N;
}
let N=NP,M=3*N,C=2*N,F=Int32Array.from(prev,x=>Math.round(x*S));
let min=S,max=0;
for(let i=0;i<N;i++){
  if(i%3){if(F[i]<=0)throw Error("zero unit");
    min=Math.min(min,F[i]);max=Math.max(max,F[i]);}
  else if(F[i])throw Error("nonunit");
}
if(min!==24991405||max!==1073741824)throw Error("weight bank");
let H=BigInt(max),v=1,vis=new Uint8Array(M),checks=0;
for(let j=0;j<2*C;j++){
  let h=BigInt(v%3===1?F[(v-1)/3]:0);
  v=(v%2===0?v:v+M)/2;
  H=(H+h+1n)/2n;
  if(j>=C){
    if(vis[v])throw Error("repeat");
    vis[v]=1;
    let Q=120n*H-33n*h,Fv=BigInt(F[v%N]);
    if(200n*Q>6280n*Fv)throw Error("row");
    checks++;
  }
}
if(v!==1||checks!==118098)throw Error("orbit");
if(!(157n**10n*20n**3n<200n**10n*9n**3n))
  throw Error("density contraction");
```

Exact replay gives 39,366 positive unit weights at N=59049, minimum24991405 and maximum1073741824, and all 118,098 distinct unit lifts verified. The largest observed rounded ratio was .784220212869564, below the certified q=157/200. The exact comparison is 200·(40 Q_upper)≤6280 F, i.e. Q_upper≤(157/200)F. The candidate dependence on floating-point output is harmless: a failed integer check supplies no certificate.

## 4. Geometric harmonic tail at 30% k=1

Let W_d(v) be the sum of G_w z^e over all legal d-step inverse words, where e is the number of k=1 exponents. The final inverse source is allowed to be a nonunit. At depth one the unrestricted discounted slope row is at most 47/40 (even exponent row 1; odd row1/2+(3/2)z=47/40). Consequently W_1(v)≤A F(v mod N), where A=47/(40 min F). At any nonunit target W_1=0. For d≥2, condition on the first reverse exponent. A nonunit predecessor cannot continue, so the inductive upper bound is zero there; at a unit predecessor apply the exact QF bound. Thus

    W_d(v) ≤ A q^(d−1) F(v mod N),  q=157/200.

This argument concerns actual legal inverse words, without a 3-adic Haar assumption. Positivity restrictions can only remove words from the upper bound.

For a record word with e≤3d/10, undoing the discount costs at most z^(−3d/10). The exact last integer comparison in the verifier gives β=q z^(−3/10)<1. Using the whole-word reciprocal comparison of §1,

    sum_{record depth d, e≤3d/10} 1/u
      ≤ [A maxF/(q(1−c₀/3))] β^d / v.

Sum this geometric series, including the root separately. The actual no-return seed bank has finite harmonic mass, and the previously verified prehalving transport to bad endpoints costs at most1462 per odd-normalized source. This transfers the estimate to the declared boundary stratum.

The remaining obstruction, if Collatz fails, requires genuinely high-density k=1 record words (more than 30% of their accelerated steps) outside the previously proved near-logarithmic depth budget. The density 3/10 is a certified available cutoff, not its optimal value. No implication to unrestricted harmonic birth summability has been asserted.
