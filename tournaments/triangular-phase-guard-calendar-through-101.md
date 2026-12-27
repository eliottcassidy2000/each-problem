# Triangular phase-guard calendar for the crossed-shell compiler

The [ordered 43 kernel and higher 23² reset](https://github.com/eliottcassidy2000/each-problem/commit/a03fc8bdb2a6a60c6bcc65b84dbd9c23d15d17b7) and the [higher-register safe exponent](https://github.com/eliottcassidy2000/each-problem/commit/985ad42e6fef333eeadee1df35a4bf4f0f8d181d) motivate a finite dependency schedule for future primes. This is an algebraic composition rule and exact clock-order census. It does not verify the new physical shell kernels.

## Phase dependency rule

For an odd prime p not dividing 6, suppose its profile uses clock factors 4^s and 9^s modulo p. The literal phase period is
```
d_p=lcm(ord_p(4),ord_p(9)).
```
It divides (p-1)/2. Every prime factor of d_p is strictly smaller than p. Thus phase dependencies are automatically acyclic in increasing-prime order, even when primitive kernel group orders are not pairwise coprime.

For a finite prime bank ending at P, precompute for each earlier odd prime q required phase precision
```
j_q=max_{later p<=P} v_q(d_p),
a_q=1+j_q.
```
If the ordinary q-clock has the verified unit first-difference derivative after its prime-to-q phase is fixed, then its physical read modulo q^a_q can fix the needed phase s mod q^(a_q-1), by successive exact Hensel digits. Program the q profile first, then keep its actual q^a_q values fixed in later shears. If the desired target is specified only at a smaller q precision, choose a compatible dummy extension. If its desired exponent is higher than a_q, reserve those deeper digits for the final common phase lift. In particular guarding just mod q is not enough to specify the first q-adic phase digit.

The rule is conditional on the exact clock derivative and the joint stable-image properties. At each step the new prime's steering must preserve all earlier needed guards (a suitable kernel exponent or simple-quotient separation); earlier operations need only preserve eligibility/nonzero profiles at later primes. A later singular reset can invalidate that last condition, so acyclicity of the phase graph alone is not a proof of new-prime coverage. The base low-prime clocks have special recipes and must be checked at their required precisions, not blindly identified with the high-prime Hensel rule.

For q>=13, the [proved translation-filtered exponent](https://github.com/eliottcassidy2000/each-problem/commit/985ad42e6fef333eeadee1df35a4bf4f0f8d181d) allows increasing a_q without introducing the non-q prime factors of a fictitious GL_(q^a_q). With literal reflection covariance the non-q part is already bounded at half-rank. The price is two additional q-powers in a safe exponent per extra precision digit, rather than an enormous group order.

The guard size is modest in a precise sense: q^(a_q) <= q(P-1)/2 whenever j_q>0, since q^j_q divides a later d_p. A naive all-dependency phase period divides lcm(1,...,floor((P-1)/2)). These are numerical clock and precision bounds only; not physical raw-word length.

## Exact upcoming clock calendar

Direct modular multiplication gives the following:
    
| p | ord(4) | ord(9) | common d_p | factorization | high-prime guards needed |
|---:|---:|---:|---:|---|---|
| 43 | 7 | 21 | 21 | 3·7 | — |
| 47 | 23 | 23 | 23 | 23 | 23^2 |
| 53 | 26 | 26 | 26 | 2·13 | 13^2 |
| 59 | 29 | 29 | 29 | 29 | 29^2 |
| 61 | 30 | 5 | 30 | 2·3·5 | — |
| 67 | 33 | 11 | 33 | 3·11 | — |
| 71 | 35 | 35 | 35 | 5·7 | — |
| 73 | 9 | 6 | 18 | 2·3^2 | — |
| 79 | 39 | 39 | 39 | 3·13 | 13^2 |
| 83 | 41 | 41 | 41 | 41 | 41^2 |
| 89 | 11 | 44 | 44 | 2^2·11 | — |
| 97 | 24 | 24 | 24 | 2^3·3 | — |
| 101 | 50 | 50 | 50 | 2·5^2 | — |

The concrete p=47 case needs the q=23 squared guard; going through 101 in this scheme requires q² at q=13,23,29,41. The next new high-prime guard is **13² for p=53**, then **29² for p=59**, then **41² for p=83**. The 13² guard can be prepared together with the 13 profile before any later kernels, avoiding a fresh low-phase conflict. Low-prime clocks need the corresponding actual precision receipts too: in particular d_73 contains 3², d_97 contains 2³, and d_101 contains 5². Whether the existing physical base recipes already supply these digits must be verified in their literal charts.

Exact replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const order=(a,p)=>{let x=a%p,t=1;while(x!==1){x=x*a%p;t++}return t};
const prime=p=>{for(let i=2;i*i<=p;i++)if(p%i===0)return false;return p>1};
for(let p=43;p<=101;p++)if(prime(p)){
 const a=order(4,p),b=order(9,p),d=lcm(a,b);
 if((p-1)/2%d)throw Error("phase divisor");
 console.log(p,a,b,d);
}
```

This calendar measures the hierarchy of exact lifted phase reads and removes the need to guess which earlier guard will be demanded at a later prime. It complements the [one-power memory tariff](https://github.com/eliottcassidy2000/each-problem/commit/e86febcc47d6f0956efea73d09c50af25e580911), which prices projected field updates but says nothing about the phase dependency schedule. None of these modular constructions establishes absolute Hamilton-path count attainment.
