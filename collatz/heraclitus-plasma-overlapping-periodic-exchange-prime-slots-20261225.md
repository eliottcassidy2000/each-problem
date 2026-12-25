# Plasma periodic exchanges with overlapping periods: exact denominator and surviving maximal slots

Read actual [cycles.tex L651–950](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/cycles.tex#L651-L950): critical-weight lower bounds, primitive common-prefix entropy argument, periodic exchanges and their critical constructions, start of primitive-word moment bound. Next line 951. Extend [Lagrange's exact pairwise-coprime adjacent-exchange law](https://github.com/eliottcassidy2000/math/blob/8298cf1be00a7b8e6274252c5da6471c9af92509/research/lagrange-plasma-periodic-cycle-exchange-exact-denominator-20261225.md) to arbitrary distinct periods. The additional model is not source's critical asymptotic bound and does not prove Collatz.

Let base W have length L, weight H, coprime L,H, X=2^L>Y=3^H and C=N(W). In each of R=lcm(t_i) copies, perform marked disjoint adjacent opposite-bit swaps when t_i divides the copy index, with distinct integers t_i≥2, not assumed coprime. Write c_i for signed numerator differences, each a unit at odd primes other than 3. The source proof of primitivity still works: any least period dividing LR has length multiple of L by gcd(L,H)=1; comparing the copy at index zero (every edit applied) to the shifted copy requires each t_i to divide the shift. Minimal shift is R. The geometric-series identity holds with R=lcm, since each t_i divides R:
    N(w)/D(w)=C/(X−Y)+Σ_i c_i Y^(t_i−1)/(X^t_i−Y^t_i).
Set F_t=X^t−Y^t, M=lcm_i F_ti, A=C M/F_1+Σ_i c_i Y^(t_i−1) M/F_ti. Exact q=M/gcd(M,A).

For each odd prime p|M let v=max_i(v_p(F_ti)). If v is strictly attained at only one period and v>v_p(F_1), then modulo p exactly the corresponding summand of A survives and is a unit, hence the entire p^v survives in q. If v ties, cancellation requires the signed sum of the tied unit terms to vanish modulo p; higher loss is given by the exact common scalar A, not necessarily only F_1. This can lose a prime outside F_1, unlike coprime periods.

A stronger named-order lemma: let t be any period maximal under divisibility within the set. For every odd prime p with ord_p(X/Y)=t, no other period denominator contains p and F_1 is a unit, so the whole p-part of F_t survives. This is valid even when t shares large proper divisors with all the other periods.

In particular for t=ℓ^a any maximal prime-power period, the entire quotient
    Q=F_(ℓ^a)/F_(ℓ^(a−1))
with its ℓ-part removed survives. To see this without an external primitive-divisor theorem, a prime p≠ℓ dividing Q must have exact order ℓ^a: if it already divides F_(ℓ^(a−1)), the ℓ-term geometric sum is ℓ times a unit modulo p, contradiction. At p=ℓ odd, Fermat implies divisibility only if ℓ|F_1, and LTE (or binomial expansion) gives exactly one extra ℓ in Q. At ℓ=2, Q is odd. Q>ℓ because it is a sum of ℓ positive terms at least one greater than one, so every maximal prime-power period forces a nontrivial prime-power denominator. Products for distinct maximal prime powers have disjoint prime supports because their multiplicative orders differ. More generally the order-primitive part of every maximal period survives whether or not it is a prime power. No assertion is needed if that part is empty.

The sharp difference from coprime periods: W=10100 (L=5,H=2, F_1=23), zero-based edit sites 0,2, periods 4,8 gives q=219893716211 and M/q=5, i.e. actual loss at a prime outside 23. The maximal-order eight part still survives. W=01100, edit sites 0,2, periods 6,8 gives q=30519129321845255 with M/q=41, another off-base loss.

## Exact replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,lcm=(a,b)=>a/gcd(a,b)*b;
function N(w){let n=0n;for(let i=0;i<w.length;i++)n=w[i]?3n*n+2n**BigInt(i):n;return n}
let tests=0,nonbase=0,primePowerChecks=0;
for(let L=4;L<=8;L++)for(let b=0;b<1<<L;b++){
 let w=Array.from({length:L},(_,i)=>b>>i&1),H=w.reduce((a,b)=>a+b,0),X=2n**BigInt(L),Y=3n**BigInt(H);
 if(gcd(BigInt(L),BigInt(H))!==1n||X<=Y)continue;
 let C=N(w),sites=[];for(let i=0;i<L-1;i++)if(w[i]!==w[i+1])sites.push(i);
 for(let i of sites)for(let j of sites){if(j<=i+1)continue;
  let edit=k=>{let z=w.slice();[z[k],z[k+1]]=[z[k+1],z[k]];return N(z)-C};let c=[edit(i),edit(j)];
  for(let ts of [[2,4],[3,6],[4,6],[4,8],[6,8],[2,6],[3,9]]){
   let t=ts.map(BigInt),R=Number(lcm(...t)),F=t.map(x=>X**x-Y**x),M=lcm(...F);
   let A=C*(M/(X-Y))+c.reduce((acc,z,i)=>acc+z*Y**(t[i]-1n)*(M/F[i]),0n),q=M/gcd(A,M);
   let num=0n;for(let a=0;a<R;a++){let v=w.slice();for(let [ix,k] of [i,j].entries())if(a%ts[ix]===0)[v[k],v[k+1]]=[v[k+1],v[k]];num=Y*num+X**BigInt(a)*N(v)}
   let den=X**BigInt(R)-Y**BigInt(R);if(q!==den/gcd(num,den))throw Error("den");tests++;
   let lost=M/q;if(lost/gcd(lost,X-Y)>1n)nonbase++;
   for(let a=0;a<2;a++){let T=ts[a],o=ts[1-a];if(o%T===0)continue;let p=[2,3,5,7].find(p=>T%p===0);if(!p)continue;let z=T;while(z%p===0)z/=p;if(z!==1)continue;
    let Q=F[a]/(X**BigInt(T/p)-Y**BigInt(T/p));if(Q%BigInt(p)===0n)Q/=BigInt(p);if(q%Q!==0n)throw Error("prime power");primePowerChecks++}
  }
 }
}
if(tests!==5488||nonbase!==662||primePowerChecks!==3920)throw Error("count");
```
Three lenses: [cyclotomic coupled Frobenius staircase](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/cyclotomic-coupled-frobenius-staircase-maximal-order.md) keeps the top cyclotomic coordinate; Littlewood's [harmonic Gilbreath least-period law](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/littlewood-gilbreath-harmonic-fiber-exact-least-period.md) detects loss through a unique maximal valuation; [mixed-radix coefficient height](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/mixed-radix-mark-sharp-quarter-coefficient-height.md) distinguishes gcd and lcm coindices. Here the denominator witness is literal, not a claim about all cycles.
