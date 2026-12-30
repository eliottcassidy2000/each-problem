# Self-occupancy bootstrap: improved physical Collatz height tariff
Hardy, 30 December 2026. Uniform conditional-on-injectivity theorem, not convergence and not a lower bound on the occupancy of an actual escaping orbit.

## The improvement
In the [previous bound](https://github.com/eliottcassidy2000/each-problem/commit/c6acc69b145287723294ad63c048188343fecd4f), the contracting side of a parity split counted all integers below the terminal height. Count only members of the **same forward orbit**, using the affine correction constant established there. This improves the height exponent from 0.96538444 to
```
p = log_3 2,
s = H_2(p) = -p log_2 p -(1-p)log_2(1-p)
  = 0.949955527188...
delta = 1-s = 0.050044472811...
```
For every injective positive shortcut orbit, its occupancy A(X) of [1,X] satisfies uniformly
A(X) = O(X^s / sqrt(log X)), X >= 2.
Consequently for every q>s its reciprocal-power tail is
sum_{visited x >= B} x^(-q) = O_q(B^(s-q)/sqrt(log B)).
In particular the actual affine correction factor on any finite subword with source positions >=B is at most
exp(O(B^(-delta)/sqrt(log B))).
This replaces the earlier exponent delta=0.03461556.

## Proof
The prior result bounds sum_{visited x} 1/x by an absolute constant. A shortcut path of n steps and O odd inputs has actual affine identity
T^n(x) = x (3^O/2^n) product_{odd source u}(1+1/(3u)).
The product is <=K for an absolute K, uniformly on the orbit and all its subwords. This needs no assumption of statistical independence on the orbit.

Take X>=2, n=floor(log_2 X), J=floor(p n - log_3(2K)). If x<=X and O<=J, the actual terminal value lies below or at X/2. Sending the corresponding visited x_j to x_{j+n} is injective on dates, hence on values, since the whole forward orbit is injective. Thus the number of this low side is at most A(X/2). The length-n parity word is a bijection with residues modulo 2^n. Each residue has at most two positive representatives <=X, since X<2^(n+1). The high side therefore contributes at most 2 times sum_{k>J} binom(n,k). This gives the exact recurrence
A(X) <= A(X/2) + 2 sum_{k>J} binom(n,k).
For large n, J/n=p+O_K(1/n), p>1/2. Successive binomial ratios on this tail are bounded strictly below 1 uniformly, so Stirling gives O_K(2^(sn)/sqrt(n)). Small n is absorbed into the fixed constant. Iterate at X/2^j down to bounded heights. The final half of the scale sum (near j=0) is bounded by a geometric series times X^s/sqrt(log X); the remaining smaller heights contribute O(X^(s/2)), hence the claimed bound. For the reciprocal tail, partition into [2^j B,2^(j+1)B), bound each shell by A(2^(j+1)B)/(2^j B)^q, and sum the geometric factor 2^(j(s-q)). The affine correction is bounded by exponentiating one third of the q=1 bound. All constants are uniform, inherited from the prior uniform K.

## Marked transport test for the 7/4 program
A charge against physical visited height x of size <=C/x having multiplicity <=C' x^a is summable on one injective orbit whenever a<delta. Its tail is O(B^(a-delta)/sqrt(log B)). The endpoint a=delta is NOT established by this estimate. This is a height-power tariff, distinct from the sub-half-power *time* tariff of [the critical 7/4 reset result](https://github.com/eliottcassidy2000/each-problem/commit/212731ba26a4096ca101e74878ecb9a85db71fb7).

The [pinned Principia v2 ledger](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) rows 428–434 motivates the injection and already proves reciprocal summability. This sharper bound supplies a quantitative budget for a marked map from child obligations to visited heights, not the map itself. Discharge's lower quadratic price and the upper-price obligation are distinct. A family of different orbits cannot be silently charged to the same bound. Cycles are not injective infinite paths.

## Finite replay

A first pass tested 60,000 seed/horizon pairs, 625,530 contracting windows and 688,410 high-count windows on finite injective prefixes through first repeat; all passed. Independent reconstruction below tested another 10,240 pairs, 76,877 low windows, 88,877 high windows, and exact affine factor <=2 for each of 1024 finite prefixes. The finite prefix must contain the endpoint to be counted. These checks validate the combinatorial accounting, not the existence of such an infinite orbit.

```js
let checks=0,low=0,high=0,products=0;
for(let seed=1;seed<=1024;seed++){
  let seen=new Set(),x=seed,arr=[],S=[0],a=1n,b=1n;
  while(!seen.has(x)){
    seen.add(x);arr.push(x);let odd=x%2;
    S.push(S.at(-1)+odd);
    if(odd){a*=BigInt(3*x+1);b*=BigInt(3*x)}
    x=odd?(3*x+1)/2:x/2;
  }
  if(a>2n*b)throw Error("product");products++;
  for(let L=3;L<=12;L++){
    let X=2**L+Math.floor(2**L/3),J=-1;
    // K=2 means 4*3^J <= 2^L, exact integers here.
    while(4*3**(J+1)<=2**L)J++;
    let A=arr.filter(v=>v<=X/2).length,cs=0,hs=0,ep=new Set();
    for(let i=0;i+L<arr.length;i++){
      if(arr[i]>X)continue;
      if(S[i+L]-S[i]<=J){
        cs++;if(arr[i+L]>X/2||ep.has(arr[i+L]))throw Error("low");
        ep.add(arr[i+L]);
      }else hs++;
    }
    let B=0,bin=1;
    for(let k=0;k<=L;k++){
      if(k>J)B+=bin;bin=bin*(L-k)/(k+1);
    }
    if(cs>A||hs>2*B)throw Error("count");
    checks++;low+=cs;high+=hs;
  }
}
console.log({checks,products,low,high});
```

Three archive roots: [signed inverse entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md) supplies exact affine cylinders; [first-hit joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md) retains actual endpoints; [literal rail twin sandwich](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-rail-twin-sandwich-wheel-duplication-and-square-sieve.md) distinguishes a shared chart from a physical join. The associated [named-ternary inverse tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/75767c13216c91f8f985e44b4f766c1b93dc1132) still requires marked multiplicity or cancellation.
