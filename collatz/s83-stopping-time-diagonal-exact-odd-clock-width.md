# S83 standard Collatz stopping-time diagonal

AI-assisted deduction from actual [S83 Collatz source section](https://github.com/eliottcassidy2000/math/blob/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a/04-computation/sporadic_tropical_langlands.py#L365-L439), which notes that 5 has total stopping time 5. This is the ordinary unshortened map C, odd x->3x+1, even x->x/2, stopped at first 1. The source's capped trace length is not by itself a proof of hitting 1. No global convergence or uniqueness theorem asserted.

For any starting n actually hitting 1 in τ steps with a>=1 odd steps and b=τ−a even steps, let x_i be the successive odd starting values of those odd steps. Exactly
    1=n 3^a 2^(−b) P,   P=product_i(1+1/(3x_i)),
    τ=log2 n + a log2 6 + log2 P.
Crucial uniform correction: before the first 1 all visits are distinct (a repetition would prevent first hit), x_i>=3. After the first odd step, 3x+1 is coprime to 3 and halving preserves that, so all later odd values are odd 3-units >=5. Their j-th smallest possible value is >=3j+1. Hence
    log P <= (1/3) sum_i 1/x_i <= (1+H_(a−1))/9 <= (2+log a)/9.
This sharper 1/9 logarithmic tariff uses the actual ternary exclusion and no independence. Equivalently given τ,a, the starting size is in
    [e^(−2/9) a^(−1/9) 2^τ/6^a, 2^τ/6^a].
Thus if τ(n)=n, a must lie in the explicit interval
    [(n−(10/9)log2 n−2/(9 log 2))/log2 6, (n−log2 n)/log2 6].
For a fixed n<=2^20, this interval has width <1 (since (20/(9 log2 6))+2/(9 log 6)<1): at most one integer odd count can realize a diagonal solution. The actual a is asymptotic to n/log2 6 along a hypothetical unbounded sequence. The a=0 case (powers of two) has τ=log2 n, no positive fixed points. On any doubling ray 2^j u with fixed odd u that reaches 1, τ(2^j u)=j+τ(u); the equation 2^j u=j+τ(u) has at most one solution for u>1 because 2^j u−j increases strictly. These are necessary marked clock/size constraints, not exclusion of unbounded diagonals.

**Finite exact replay.** 1<=n<=2^23=8,388,608, all trajectories verified to reach smaller previously certified start, maximum encountered integer 60,342,610,919,632 (all exactly representable), largest total stopping time 664. Only diagonal is n=5, a=1. Algorithm with integer safety and typed-array overflow checks:

```js
const N=2**23,age=new Uint16Array(N+1),odd=new Uint16Array(N+1);
let fixed=[],mx=1,longest=0;
for(let n=2;n<=N;n++){
 let x=n,t=0,o=0;
 while(x>=n){
  if(x%2===0)x/=2;else{x=3*x+1;o++}
  if(!Number.isSafeInteger(x))throw Error("unsafe");
  mx=Math.max(mx,x);t++;if(t>10000)throw Error("unresolved")
 }
 let h=t+age[x],a=o+odd[x];if(h>65535||a>65535)throw Error("overflow");
 age[n]=h;odd[n]=a;if(h===n)fixed.push({n,a});longest=Math.max(longest,h)
}
console.log({N,mx,longest,fixed})
```

The finite bound is not a full proof that 5 is globally unique; its purpose is to keep the S83 numerical observation and its exact odd-step tariff carefully separate from the ordinary convergence question.