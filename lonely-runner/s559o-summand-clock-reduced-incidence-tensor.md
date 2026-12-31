# S559o transfer: the summand-to-clock incidence tensor

The [actual S559o reflection](https://github.com/eliottcassidy2000/math/commit/5e6fe612dc5c7dcef74ff92b35b6058e3d62c629) connects the additive fan at D to rational pinch times. Its pair-count is not a time-count, and its missing midpoint PAIR does not remove the midpoint TIME. Here is the exact two-denominator incidence law.

Let D>=3 be the physical pair sum, with unordered distinct positive summands {a,D-a}. Mark the reduced pair sum s=D/gcd(a,D), so s|D, s>=3. There are phi(s)/2 such pairs: write a=g u, g=D/s, u a unit mod s, mod the free involution u->-u. At a primitive clock t=p/q with q|D and gcd(p,q)=1, set e=q/gcd(q,g), necessarily a divisor of s. Define R_e(h) as the number of units r mod e with min(r,e-r)>=h e (R_1(h)=0 for h>0; phi(1)=1). Then the exact number of named pairs of type s whose two distances are >=h at this clock is

    I_h(D;s,q) = phi(s) R_e(h)/(2 phi(e)).

Proof: since (a+b)t is integral the pair distances coincide. Its first phase is u*(g/gcd(q,g))*p/e, with the multiplier a unit mod e. Reduction of units modulo s onto units modulo e is surjective with constant fiber size phi(s)/phi(e), by prime-power CRT. Count unit phases then divide by the free sign involution (free at s>=3, not necessarily at e=2). This count is independent of p. The incidence count with ALL primitive q ticks is phi(q) times the displayed number.

The stronger exact law, for each unit phase distance r/e with 0<r<e/2, has phi(s)/phi(e) pairs, and the central phase e=2 has phi(s)/2 pairs. This recovers the full pair-radius histogram. Summing over q|D recovers the D-clock counts for each s; each nonzero s-residue appears D/s times. Summing over s gives the full summand fan degree at a named rational clock.

## Actual transport and lost marks
For different unit numerators p,p' mod q, lift p'/p to a unit modulo D (choose a unit at each additional prime by CRT). Multiplication on the summands modulo D permutes the unordered pair fan, preserving reduced sum s and transporting the entire pinch eligibility relation between clocks (use the inverse multiplier if mapping the first clock to the second). This symmetry is a bijection of the COMPLETE fan, not of a given physical speed subset. A restricted family can distinguish the numerators.

- D=14 has three s=14 pairs and three s=7 pairs. The midpoint time 1/2 is eligible for all three s=14 pairs, even though the midpoint summand {7,7} is excluded. The source's pair-count/time-count identification is false.
- For q<=n and level 1/n, the rational unit-clock sieve is equivalent to absence of a speed divisible by q. For q>n the numerator matters: at n=4, V={1,4,6}, q=7, the numerators 1 and 2 fail but 3 succeeds with clearance 2/7>1/4. The physical pair {1,6} has this sum denominator; it is not the limiting speed pair at 3/7. No speed divisible by 7 suffices for the coarse sieve but does not specify which of the fine ticks work.
- Thus the additive pair type and multiplicative clock type are coupled through e, not literally equal. Pair-count, time-count, and radius-count are separate projections of the tensor.

## Exact replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){if(n===1)return 1;let r=0;for(let i=1;i<n;i++)r+=gcd(i,n)===1;return r}
let checks=0;
for(let D=3;D<=80;D++)for(let s=3;s<=D;s++)if(D%s===0)
for(let q=2;q<=D;q++)if(D%q===0)for(let n=3;n<=16;n++){
 let g=D/s,e=q/gcd(q,g),R=0;
 for(let k=1;k<e;k++)if(gcd(k,e)===1&&n*Math.min(k,e-k)>=e)R++;
 let f=phi(s)*R/(2*phi(e)),obs=0;
 for(let a=1;a<D-a;a++)if(gcd(a,D)===g){
  let r=a%q;if(n*Math.min(r,q-r)>=q)obs++;
 }
 if(f!==obs)throw Error("bad");checks++;
}
console.log(checks);
```
All 18620 comparisons pass. This is the complete fan, not a count of full-speed-set lonely witnesses. Compare the [square-sum endpoint atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md) and [S569 literal pair-blocker load](https://github.com/eliottcassidy2000/each-problem/commit/c100f619faaa21411310ecfe2ce19ce1c8e6ff56). The remaining LRC obligation is to retain the physical pair and other-speed marks, not merely average across all summands.
