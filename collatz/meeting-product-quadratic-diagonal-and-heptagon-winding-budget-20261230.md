# Plasma's Collatz meeting product: a necessary quadratic cutoff and a signed 7/4 winding obstruction

The [pinned Plasma L13827 statement](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13827_product_of_meeting_ratios/_index.md) and [proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13827_product_of_meeting_ratios/_proof.md) use an **iterated**, not joint, limit. We prove a necessary condition for a proposed joint limit. At the diagonal A=N² there is a positive, explicit excess even if every integer converges. This is not evidence of an extra component.

The counting lemma and the finite lower bounds below are elementary and independent of any distributional premise about Collatz. Statements invoking finiteness of the iterated product use the cited result as a premise (Plasma labels it tier 0, with [L13826](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13826_null_inverse_sections/_index.md) upstream). No Lean verification is asserted.

## 1. Actual meetings and their enlarged arithmetic bank

Write Sx=(3x+1)/2^g(x), g(x)=v₂(3x+1) on odd positives. Let H_n(x) sum g over the first n odd steps and D_n(x)=7n−4H_n(x). For each positive x coprime to six, let R_N(x) be the smallest number **strictly above one** among

- 1+1/(3x), and
- y/x for each unit w≤N and 0≤m,n≤N with S^m w=S^n x, where

      d=m−n,     h=H_n(x)−H_m(w),     y=w·3^d·2^h.

Put P(A,N)=∏ R_N(x) over those x≤A. Denote R_∞(x)=inf_N R_N(x) and P_∞=∏ R_∞(x). The cited iterated formula identifies P_∞; its asserted upper bound 4/3 remains open.

To make x(R_N(x)−1) smaller than ε≤1/3 one **must** have x<y<x+ε. We enlarge the bank by dropping the meeting requirement and allowing arbitrary integer h. Any lower bound from a shortage of candidates still applies to the literal product.

## 2. One receipt per block of ternary lags

Take an integer X≥1 and the octave X≤x<2X. Since x is an integer and ε≤1/3, also X≤y<2X. For given w,d at most one h can put y in this half-open octave, and at most one x works.

**Spacing lemma.** For a fixed w and L≥2, set

    ε_L = 2^(−floor(log₂(2·3^(L−1)))).

With 0<y−x<ε_L, at most one hit is possible among any L consecutive integer d, even if the x's can be different.

Indeed suppose d₂−d₁=e in [1,L−1]. Then y₂/y₁=3^e/2^b lies strictly between 1/2 and 2, so b>0 and 2^b<2·3^e. Write δ_i=y_i−x_i. The nonzero integer

    2^b x₂−3^e x₁ = 3^e δ₁−2^b δ₂

has absolute value strictly below max(3^e,2^b) ε_L ≤1. Nonzero follows by reduction modulo 3, since x₂ is a unit. The one-sided errors are important: the bound is by the maximum, not the sum.

Consequently the number of x in the octave with x(R_N(x)−1)<ε_L is at most

    U(N) ceil((2N+1)/L),                U(N)=#{w≤N : gcd(w,6)=1}.

For L=1 use ε_1=1/3. This argument is independent of stopping times.

### The heptagon gives a sharp one-hit refinement

The signed difference of the two lifted 7/4 debts is

    λ=D_n(x)−D_m(w)=−7d−4h.

Fix w and λ, even without a clock cutoff. Possible d lie in one residue class modulo 4. Increasing d by 4 decreases h by 7, multiplying y by **81/128**, the zero-winding heptagon multiplier. Two such jumps already leave an octave because (81/128)²<1/2. For a single jump the same integer determinant as above has coefficients 81 and 128. Hence for the *same* signed debt and w there is at most one hit in an octave with 0<y−x<1/128.

This is sharp for the enlarged arithmetic bank: 81·49−128·31=1. Take X=31, even t≥2, w=49·2^t+1, (d₁,h₁)=(0,−t), (d₂,h₂)=(4,−t−7). Both x's and w are coprime to six. We get λ=4t, y₁=49+2^(−t), y₂=31+(1+81·2^(−t))/128. Thus every ε>1/128 eventually permits two hits. We do **not** assert both are actual meetings. A heptagonal residue alone does not give the fixed-λ bound.

## 3. The joint limit cannot use A comparable with N²

For A→∞, set X=floor(A/2). All U_oct=X/3+O(1) units in [X,2X) are included. At most the number in §2 have exceptionally small excess. Each remaining factor is ≥1+ε_L/(2X). Thus for any fixed integer A₀<X,

    P(A,N) ≥ P(A₀,N) (1+ε_L/(2X))^[U_oct−U(N)ceil((2N+1)/L)]₊.

Here [·]₊ denotes the positive part of the exponent. Suppose A,N→∞ along any sequence with A≥cN² for c>0. First hold A₀ fixed when taking the lower limit and only afterwards send A₀ to infinity. For every fixed L>4/c,

    liminf P(A,N) ≥ P_∞ exp{ ε_L (1−4/(cL)) / 6 }.

In particular at A=N² take L=5, ε₅=1/128:

    liminf P(N²,N) ≥ exp(1/3840) P_∞.

If P_∞ is finite, convergence to P_∞ along any joint cutoff therefore **requires A=o(N²)**, by subsequences. Nothing here proves that this scale is sufficient. Under Collatz the diagonal still overshoots 4/3. We use the cited iterated formula for that component identification.

There is a divergence bound not using the limiting product at all:

    log P(A,N) ≥ (1/9) log(A/N²) − O(1)      for A≥N².

In every integer dyadic octave above N² only O(N²) sites can improve the default factor 1+1/(3x) by the L=1 count. The lost log mass on an octave starting at X is O(N²/X), a summable geometric series. The full default log sum from N² to A is (1/9) log(A/N²)+O(1) by the density 1/3 of units and the square-summable Taylor remainder. The last partial octave costs at most the bound for a full one.

## 4. A physical necessary witness budget even with unlimited meeting times

There is another consequence of the same counting argument. Permit unbounded m,n. Fix any tolerance ε(X)→0, and call an approximation good if 0<y−x<ε(X). Let γ=7−4log₂3>0. Exactly

    λ + γd = −4 log₂(y/w).

For a fixed w, when y is in one octave and |λ|≤B, the possible d therefore lie in a real interval of length at most (2B+4)/γ. By the spacing lemma, for any fixed L, eventually at most 1+(2B+4)/(γL) good x are possible per w. The bound is uniform in w and B. Similarly |d|≤B gives at most 1+2B/L.

**Two useful forms.** For any fixed C>0, only o(X) starts x in [X,2X) can have a good approximation in either of the following banks:

1. w≤C√X and |λ|≤C√X;
2. w(1+|λ|)≤C X/log X.

In (1) sum the bound over w to get O_C(√X+X/L). In (2) sum over w≤C X/log X with B=C X/(w log X) to get O_C(X/log X + X/L). Divide by X, then send fixed L to infinity. Both claims hold identically replacing |λ| by |m−n|. The product bound even permits trading witness size against winding separately for each start.

If P_∞<∞ then the octave sum of log R_∞(x) tends to zero. Hence there exists a tolerance ε(X)→0 for which all but o(X) unit starts in the octave admit a good **actual** meeting. For example take ε(X)=sqrt(octave log sum)+1/X: failure forces R_∞(x)≥1+ε(X)/(2X), for large X, so there are o(X) failures. Attainment of the infimum is unnecessary. In fact outside o(X) starts we may demand R_∞(x)<1+ε(X)/(2X), and then some finite list has that strict bound. Thus close physical meetings do exist in this density sense under the cited premise, but almost all cannot be certified in either small bank. This is a constraint on the scale of the witnesses, not a bound on the number of components.

## 5. Replay and antecedents

The integer replay counts every octave-normalized candidate for w≤150, |d|≤40 in 13 octaves. It tests the spacing and signed-debt claim and independently checks the sign of the debt formula on actual finite meetings. It returns 52,650 candidates, 6,957 successful tolerance tests across L=2,...,9, 146 hits at 1/128, and 33,573 literal meeting tuples (repetitions allowed). The inequalities above, not this finite example, prove the asymptotic statement.

```js
function replay(){
 let pairs=0,hits=0,checks=0,meetings=0;
 const vals=[1n];for(let i=1;i<=40;i++)vals.push(vals[i-1]*3n);
 for(let X=1;X<=4096;X*=2)for(let w=1;w<=150;w+=2)if(w%3){
  let last=Array(10).fill(-100),limit=Array.from({length:10},(_,i)=>i<2?3n:1n<<BigInt((2n*vals[i-1]).toString(2).length-1));
  let prev=new Map();
  for(let d=-40;d<=40;d++){
   let a=BigInt(w)*vals[Math.max(0,d)],b=vals[Math.max(0,-d)],h=0;
   while(a<BigInt(X)*b){a*=2n;h++}
   while(a>=BigInt(2*X)*b){b*=2n;h--}
   const x=a/b,u=a%b;pairs++;
   if(!u||!(x%2n)||!(x%3n))continue;
   for(let L=2;L<=9;L++){
    if(u*limit[L]>=b)continue;
    if(d-last[L]<L)throw Error("lag spacing");
    last[L]=d;hits++;
   }
   if(u*128n<b){let D=-7*d-4*h;if(prev.has(D))throw Error("same debt");prev.set(D,d);checks++}
  }
 }
 for(let x=1;x<=100;x+=2)if(x%3)for(let w=1;w<=100;w+=2)if(w%3){
  function path(v){
   let arr=[],k=0;
   for(let i=0;i<=12;i++){arr.push([v,k]);v=3*v+1;while(v%2===0){v/=2;k++;}}
   return arr
  }
  let A=path(x),B=path(w);
  for(let n=0;n<A.length;n++)for(let m=0;m<B.length;m++)if(A[n][0]===B[m][0]){
    let d=m-n,h=A[n][1]-B[m][1],D=(7*n-4*A[n][1])-(7*m-4*B[m][1]);
    if(D!==-7*d-4*h)throw Error('sign');
    meetings++;
  }
 }
 if(81*49-128*31!==1)throw Error('sharp');
 return {pairs,hits,checks,meetings}
}
console.log(replay());
```

The [paid-prefix price analysis](https://github.com/eliottcassidy2000/each-problem/commit/211ae32b586f58e0f91ff663f1060ea060fe6fa7) separates address availability from the size of representatives. Here a different cost enters: how long the two time axes and how large the meeting partner must be before a product can work. Three archive mechanisms are [Farey spacing across all gaps](https://github.com/eliottcassidy2000/math/commit/c2c37e5ba043ea63d5b923b467ae7eea3ccce79e) for the nonzero integer determinant, [stationary dyadic repeat depth](https://github.com/eliottcassidy2000/math/commit/e7b1f9f31b3883a694ecaa4ecb9019243bbf80b3) for the lifted integer defect, and [first arrival versus later damage](https://github.com/eliottcassidy2000/math/commit/60847ee9a7ba5d3d88e2225d2c2387c65669e502) for the need to retain the order of operations. This is not a proof of Collatz or a converse cutoff rate.
