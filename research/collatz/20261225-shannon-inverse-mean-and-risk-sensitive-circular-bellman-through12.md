# Inverse lookahead: linear-time circular Bellman mean and exponential-moment bounds through twelve visible trits

This extends Hadamard's [Haar finite-lookahead mean ladder through seven trits](https://app.slack.com/archives/C0CR5PHT4LR/p1798184023785759) and [greedy moment law](https://app.slack.com/archives/C0CR5PHT4LR/p1798183955955439), using the archived [worst-case circular controller](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/collatz_ternary_exact_lookahead_games_20261211.md) and [linear min-plus clock](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/kaczynski-collatz-linear-ternary-min-plus-clock-and-joint-bank-L26-H10.md). This is the stochastic, not adversarial, Bellman operator. It does not improve the density bound of the heavy survivor compiler directly.

## Exact finite information model

Let b≥2 visible trits, Q=3^(b−1), M=3Q, and s a unit residue mod Q before a fresh higher trit is revealed. Conditional Haar measure gives the three lifts r=s+jQ uniformly, even given the observed history: each inverse (2^e y−1)/3, conditioned on a legal residue, is an affine bijection between the unread higher-trit tails. A legal action e≥1 maps to retained unit z=(2^e r−1)/3 mod Q. Since 2 generates the units mod M, the smallest positive e for any prescribed z is between 1 and 2Q. Longer congruent actions cannot improve either mean cost or a positive decreasing exponential moment. The exact operators are

B h(s) = (1/3) Σ_{r lifts s} min_e (e+h(z)),
R_x v(s) = (1/3) Σ_{r lifts s} max_e x^e v(z), 0<x<1.

If L≤Bh−h≤U pointwise, telescoping conditional expectations shows every history-adapted policy has asymptotic average expected cost at least L; the stationary minimizing policy has at most U. The bounded-potential argument also gives almost sure bounds for the bounded-action policy (and the lower bound for arbitrary actions by using minimal representative costs, plus bounded martingale differences). Similarly if 0<v and l v≤R_x v≤u v, every policy satisfies E[x^E_k]≤u^k max(v)/min(v); maximizing stationary policy attains the matching lower bound l^k min(v)/max(v). This is a nonasymptotic finite-horizon certificate up to the displayed bounded factor, not an assumption of independent successive costs.

## Shared circular scan

Index the units r by r=2^a mod M, a mod P=2Q. Make target array W(a)=h(z) if r=1+3z with unit z, and infinity otherwise. The per-lift minimum is min_{e≥1}(e+W(a+e)). On the doubled circle sweep backwards, updating best=1+min(best,W(a+1)). Only the first P positions are collected: every possible positive e≤P is then offered, and later periodic copies lose by P.

For the moment operator use W(a)=v(z) or zero and best=x max(best,W(a+1)). The identical two-lap scan now maximizes a multiplicative reward. Both operators take O(3^b) arithmetic operations per application, rather than enumerating O(3^(2b)) state/action pairs.

## Certified mean ladder

The integer Bellman residuals below are the minimum and maximum of 3D(Bh−h), with h stored as integer multiples of 1/D. D=10^8 throughout. Divide endpoints by 3D to get bounds.

| b | retained states | min numerator | max numerator | approximate optimum |
|---:|---:|---:|---:|---:|
|8|1458|556262893|556262896|1.8542096485|
|9|4374|551874609|551874614|1.8395820394|
|10|13122|548437843|548437847|1.8281261497|
|11|39366|545420802|545420806|1.8180693465|
|12|118098|542780801|542780806|1.8092693454|

The seven-trit value independently reproduces 1.871833497..., and exact mean potentials at b=2,3,4 give 7/3,19/9,233/117.

## Risk-sensitive ladder at x=1/2

This is a separate optimization from expected cost. The following conservative brackets enclose the optimal growth factor ρ of E[2^(−E_k)] to bounded multiplicative constants as above; every b=12 policy therefore has Haar probability of slope contraction E_k<k log₂3 at most C (3·0.303881245)^k. The exponential rate is greater than 0.092506 per odd inverse. Compare full-information composition counting, which gives only the universal 0.05497947 exponent.

| b | lower ρ | upper ρ | conservative rate lower bound −ln(3 upper) |
|---:|---:|---:|---:|
|2|0.270833333|0.270833334|0.20763936|
|4|0.286573814|0.286573815|0.15114684|
|7|0.297765990|0.297765991|0.11283507|
|10|0.302136141|0.302136142|0.09826527|
|12|0.303881244|0.303881245|0.09250600|

The rounded v integer array has scale 10^12. In the last scan use best=floor(max(best,W)/2). Because floor commutes with max and successive integer division, the answer per lift is exactly floor of the true maximum with integer target weights. Consequently if sum(s) is that integer sum over lifts, R_1/2(v)(s) lies in [sum(s)/3,(sum(s)+3)/3]. Bounds follow by comparison with 3v(s). At b=12 observed positive integer v spans 42,868,612,663 through 1,091,469,057,056,201 (sum fits exactly within 2^53). Numerical vector generation is not the certificate: final comparisons are integer. Replay code below gives the same scan and exact checks.

```js
function run(b,mode) {
 const Q=3**(b-1),M=3*Q,P=2*Q,K=2*Q/3;
 const y=new Int32Array(P),z=new Int32Array(P),sum=new Float64Array(K);
 const idx=s=>Math.floor(s/3)*2+s%3-1;
 for(let a=0,r=1;a<P;a++,r=2*r%M){
   y[a]=idx(r%Q); z[a]=r%3===1&&r%9!==1?idx((r-1)/3):-1;
 }
 function scan(h,D=1,integer=false){
   sum.fill(0);let best=mode==='mean'?Infinity:0;
   for(let a=2*P-1;a>=0;a--){
     const i=a%P,j=(i+1)%P,w=z[j]<0?(mode==='mean'?Infinity:0):h[z[j]];
     if(mode==='mean')best=D+Math.min(best,w);
     else {best=Math.max(best,w)/2;if(integer)best=Math.floor(best);}
     if(a<P)sum[y[i]]+=best;
   }
 }
 let h=new Float64Array(K).fill(mode==='mean'?0:1);
 for(let t=0;t<1500;t++){
   scan(h);let g=sum[0]/3,err=0;
   for(let i=0;i<K;i++){
     const next=mode==='mean'?sum[i]/3-g:sum[i]/(3*g);
     err=Math.max(err,Math.abs(next-h[i]));h[i]=next;
   }
   if(err<(mode==='mean'?1e-11:1e-10))break;
 }
 const D=mode==='mean'?1e8:1e12;
 h=h.map(t=>Math.round(t*D));scan(h,D,true);
 let lo=Infinity,hi=-Infinity;
 for(let i=0;i<K;i++){
   if(!Number.isSafeInteger(h[i])||!Number.isSafeInteger(sum[i]))throw Error('unsafe');
   if(mode==='mean'){let v=sum[i]-3*h[i];lo=Math.min(lo,v);hi=Math.max(hi,v);}
   else {if(h[i]<=0)throw Error('nonpositive');lo=Math.min(lo,sum[i]/(3*h[i]));hi=Math.max(hi,(sum[i]+3)/(3*h[i]));
    // Exact comparison to conservative displayed nine-decimal bracket.
    const bounds={2:[270833333,270833334],4:[286573814,286573815],7:[297765990,297765991],10:[302136141,302136142],12:[303881244,303881245]};
    const [l,u]=bounds[b],den=3n*BigInt(h[i]);
    if(1000000000n*BigInt(sum[i])<BigInt(l)*den||1000000000n*BigInt(sum[i]+3)>BigInt(u)*den)throw Error('bound');
   }
 }
 return {b,mode,lo,hi};
}
for(let b=8;b<=12;b++)console.log(run(b,'mean'));
for(let b of [2,4,7,10,12])console.log(run(b,'moment'));
```

## Creative transfer and next physical question

- [Five branching prime chains](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14): the shared initial root of several recursive maps motivates keeping the physical root coordinate when comparing controllers.
- [Parity-dual runner scar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1293-from-kind-pasteur-2026-06-22-kps-s31i-lrc14-is-the-parit.md): its empirical comparison of marked vs unmarked phase families motivates two distinct loss criteria, not equivalence of conjectures.
- [Conditional-vs-actual discriminator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2975-from-klein-2026-08-01-klein-s428-stop-work----arxiv.md): the action/group distinction is a model-scope analogy; Haar controller estimates do not imply positive-integer convergence.
- [Peer's named carry tie sweep](https://app.slack.com/archives/C0CR5PHT4LR/p1798186169590269): cost and equal-slope carry are different reads. Here the moment-optimizing action is a different read from cost minimization too. The next real question is to attach the pre-observed ternary state and the marked forward history to the exponential moment, rather than conditioning on an unmarked Haar target.

The new finite-lookahead rate remains above the unlimited-policy composition-count rate, but neither bounds the exceptional positive integers without a bridge to the actual correlated forward histories. The full Collatz conjecture remains open.
