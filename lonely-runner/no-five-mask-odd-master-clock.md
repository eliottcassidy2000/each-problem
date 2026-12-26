# No odd master beat clock can be covered by five nontrivial masks

Extend the [prime-power classification](https://github.com/eliottcassidy2000/each-problem/commit/6684cb26db77ca1bcd3b8059fe0407bb988172b1). Let the odd master L be the lcm of the periods Q>=2. Each strict mask is {x mod L : 14 dist_Q(ux,0)<Q}, with u a unit modulo Q. **Every full odd-master bank has at least six masks.** This is sharp at L=15: periods 3 and 5 cover all nonunits, and the four signed period-15 unit masks cover the units. This is a discrete beat-point result, not a continuous Lonely Runner cover theorem.

## Universal odd-period unit caps

For any odd Q, put m=floor((Q-1)/14). Its unit fraction F(Q) is 2 times the count of units in [1,m] divided by phi(Q). If Q has k different prime factors, inclusion-exclusion gives
```
F(Q) < 1/7 + 2^k/phi(Q).
```
Indeed there are 2^(k-1) positive possible floor errors in the upper direction, each strictly below one, and the main contribution is m phi(Q)/Q. Thus F(Q)<=1/6 whenever phi(Q)>=42*2^k. For k=1,2,3,4 the minimum possible phi(Q)/Q is respectively 2/3,8/15,16/35,32/77, so all remaining exceptions have Q<1617. If k>=5 the minimum phi over the first five odd primes is 5760>42*2^5, and every additional prime factor more than doubles phi. Exact checking below gives
```
F(15)=1/4, F(33)=1/5, F(Q)<=1/6 otherwise.
```
For pure powers of 3 we may use F(Q)<=2/13 from the prime-power note, or reproduce it with the same finite check (beyond this bank the one-prime bound is less than 2/13).

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
let above=[];
for(let Q=3;Q<1617;Q+=2){
 let t=0,m=0;const K=Math.floor((Q-1)/14);
 for(let j=1;j<Q;j++)if(gcd(j,Q)===1){t++;if(j<=K)m++;}
 if(12*m>t)above.push([Q,2*m,t]);
 let p=Q;while(p%3===0)p/=3;
 if(p===1&&26*m>2*t)throw Error("pure 3 cap");
}
if(JSON.stringify(above)!=="[[15,2,8],[33,4,20]]")throw Error("unit exceptions");
```

## Two valuation slices force the two expensive exceptions to share their budget

Pad a putative bank to five masks by repetitions if needed. At least two of its periods are 15 or 33, by the unit caps (even one 15 plus four ordinary masks pays at most 11/12). In particular 3 divides L. Write L=3^e R with 3 coprime to R. The period-15 and period-33 masks miss both of these slices:

- x=0 mod 3^e, with x a unit modulo R. Their reduced periods on this slice are respectively 5 and 11.
- x=0 mod R, with x a unit modulo 3^e. Both reduce to period 3.

In each case the reduced period is at most 14 and the reduced residue is nonzero. More generally on the first slice, any Q not a pure power of 3 reduces to an odd period Q/gcd(Q,3^e)>1 on uniform units, so covers at most 1/4 of that slice. With at most three non-exceptional masks, one of them must therefore be a pure power of 3. On the second slice, any Q divisible by 3 similarly sees uniform units on its nontrivial 3-part and covers at most 1/4. Thus another mask must have period not divisible by 3. These two slice obligations are distinct. There can consequently be at most three exceptional masks. Exactly two exceptional masks pay at most 2*(1/4)+2/13+2*(1/6)<1 on units. With three exceptional masks, fewer than two 15s pays at most 1/4+2/5+2/13+1/6<1. Only (15,15,15) and (15,15,33) remain, plus the pure-3 mask and the mask coprime to 3.

## Conditional CRT units close both surviving banks

Fix any nonzero residue modulo 3. Each period-15 mask forbids at most one of the four unit residues modulo 5 in this fixed slice (each signed pair has exactly one choice with the fixed 3-residue). Each period-33 mask forbids at most two of the ten unit residues modulo 11. Thus the proportion of R-units avoiding the three exceptional masks, conditional on that 3-residue, is at least (1-a/4)(1-b/5) for a copies of 15 and b of 33, with the absent-prime factor taken as one. The two possibilities leave at least 1/4 and 2/5 respectively. The sole mask whose period is coprime to 3 covers at most 1/6 of the R-units, so choose an R-unit avoiding it and all exceptions. In the fixed nonzero residue class modulo 3 the pure-3 mask covers at most 2*(2/13)<1, so choose a lift modulo 3^e outside it. CRT combines the two choices to an uncovered unit modulo L.

The proof never expands the full master CRT period and covers any number of odd prime factors. Mixed even masters are not treated here.
