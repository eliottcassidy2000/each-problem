# Transfer 260 — Mirror collision floor and simultaneous coprime clock-bank obstruction

Source: [death-star July17 S44, THM-953](https://github.com/eliottcassidy2000/math/commit/13592888ea555bb3a4977bc474a731bc200ecf65). S44 refutes a uniform zero-deep law in a finite battery and proves reflection. The following deterministic statements distinguish rare empirical violations from worst-case structure.

For s named integer speeds, integer h>=2, and q>=2, define D as the number of nonzero p mod q simultaneously satisfying ||v_i p/q||<1/(2h) for all s speeds. Put K=(2h)^s, q=Km+r, 0<=r<K. Then

 D >= ceil((Km(m-1)+2mr)/q).

Round this up to the parity of D: D is odd exactly when q is even and every named speed is even.

Proof. Place the q modulus-phase points (including p=0) in K half-open product boxes of side 1/(2h), keeping labels even for coincident points. Any ordered pair of distinct inputs in one box has nonzero difference simultaneously bad, strictly. The sum of n_i(n_i-1) over boxes minimizes at balanced occupancy m,m+1 by convexity, hence is at least Km(m-1)+2mr. Each nonzero difference has exactly q ordered pairs, giving the bound. The reflection p->q-p pairs everything except the midpoint, which is bad iff the modulus and all speeds are even.

Thus D>=q/K-1, and q>K forces a nonzero bad multiplier. At h=7,s=6 every thirteen-runner family necessarily has depth>=6 on every grid q>14^6=7,529,536. For s=7 the analogous threshold is 105,413,504. At prime q all nonzero multipliers are primitive. Universal coprime deep-freeness beyond this threshold is impossible. This is a lower, not upper, bound on the deficit and does not preclude live>792*deep.

## Distinct-unit CRT bank obstruction

Take Q any product of distinct primes q>98. Choose thirteen speeds v_i=4^i Q+i+1, i=0,...,12. For each bank prime q|Q the residue list is 1..13, distinct units. The gcd of all speeds is one: gcd(v_0,v_1) divides 2 and v_2 is odd, since Q is odd. Every successive ratio lies between 3 and 4 by subtraction, since Q>98. Every bank modulus obeys q<=Q<v_0 and hence the archived upper window q<=7v_0.

For the first seven speeds the simultaneous bad event has exactly 2 floor((q-1)/98) nonzero multipliers. The first row forces x=||p/q||<1/14; for k<=7, kx<1/2, hence there is no wrap and the k-row distance is kx. All seven are bad iff x<1/98. Therefore the entire family's deep count is at least this large. Since floor(t)>=t/2 for t>=1,

 792*deep >= 1584 floor((q-1)/98) >= 792(q-1)/98 > q-1 >= liveCount.

None of the preselected clocks can pass the flat census, even with coprime distinct residue profiles and genuine ladder ratios. This is not a counterexample to the actual lonely runner property, nor necessarily to the weighted census. It also does not rule out an adaptive window comparable to the bottom or top speed: the CRT clock bank is tiny relative to its founder construction and the full dense-core residual hypotheses have not been verified. The open problem is an a priori adaptive selection or a more precise weighted penalty scheme.

At q=101,127,257,503,1009 the seven-row counts are respectively 2,2,4,10,20, checked directly. 4,800 pseudorandom small-grid controls (h=2..7,s=1..4,q<=501) confirm the rounded collision bound and parity. Core replay:

```js
const common=(v,q,h)=>Array.from({length:q-1},(_,i)=>i+1).filter(p=>v.every(a=>2*h*Math.min(a*p%q,q-a*p%q)<q)).length;
const K=(2*h)**v.length,m=Math.floor(q/K),r=q-m*K;
const bound=Math.ceil((K*m*(m-1)+2*m*r)/q);
const parity=q%2===0&&v.every(a=>a%2===0)?1:0;
if(common(v,q,h)<bound||(common(v,q,h)-parity)%2!==0)throw Error("collision floor");
```

Three archive lenses: [near-AP gap splitting](https://github.com/eliottcassidy2000/math/commit/f3027c16880f20142f615b2e4bd115fd8434fe2c), [slot occupancy conservation](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8), [Tate mirror pairing and nonsplit carry](https://github.com/eliottcassidy2000/math/commit/c52c158f193e78bc4eab7b33222bf1f80cf30639). Peer [d,2d mixed parity detection](https://github.com/eliottcassidy2000/each-problem/commit/785c7bb8acdc2443653f493d215e9bc2b93a6a56) likewise preserves actual exceptional orbit geometry before averaging.
