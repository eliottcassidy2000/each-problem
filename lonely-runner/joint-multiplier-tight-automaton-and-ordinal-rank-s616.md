# S616: minimum automaton for the complete multiplier tower and exact ordinal rank

Sources: [S616 actual infinite-game program](https://github.com/eliottcassidy2000/math/blob/5465c58ed70893e24bd4cc6b9d25ea1bda319908/04-computation/infinite_game_nplus2_recursion_s616.py), [HYP-2183](https://github.com/eliottcassidy2000/math/blob/5465c58ed70893e24bd4cc6b9d25ea1bda319908/05-knowledge/hypotheses/HYP-2183-infinite-game-nplus2-recursion.md), and the [proved all-order single AP replacement classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/08fad4cc1158a0f8e6570f0498136a335e11be1f). The original period-three automaton is the first member of an exact primorial state-complexity tower.

## Joint tightness language

Fix K>=2; let n>=4 range over even integers, a=n−2=2x. For each 2<=k<=K, replace a in AP_{n−1} by k a. The exact upper-half theorem says this bank is tight iff 2k<w_*, where w_* is the least physical maximal representative among units mod a (for r=2). Here w_* is the smallest integer c>=2 coprime to a, equivalently the least prime not dividing a: if a>=4 then such a prime exists <=a−1 (for instance a prime divisor of a−1), and c=1 gives a+1 and cannot minimize; for a=2 the least missing prime is 3 and the formula also gives 3. Thus tightness is equivalent to every prime below 2k dividing a. Since a is even,

    P_k | x,     P_k = product of odd primes p<2k.

With the alphabet T:n↦n+2 and D:n↦2n, set x=(n−2)/2. The actions are T:x↦x+1 and D:x↦2x+1. For all multipliers k<=K simultaneously the output vector is the divisibility vector (1[P_k|x]). It is represented by x mod P_K, with both transitions well-defined.

**The minimum number of deterministic Moore states is exactly P_K.** Every residue is reachable under T from every initial state. For distinct residues r,s choose a nonnegative number of T moves taking r to zero mod P_K. The highest-multiplier tightness bit is then one at r and zero at s. Thus no two residues have identical future output language; the modulus representation realizes the lower bound. This is an all-word statement, not just a periodic observation along the pure T ladder. The transition monoid is in fact a group: T and D are permutations on the finite odd modulus; their inverses are positive powers. Composing D with T^{-1} gives multiplication by 2. The group is exactly (Z/P_K)⋊<2>, order P_K·ord_{P_K}(2). A multiplier automaton with K=2 is the S616 three-state system, and its transition group is S3.

Exact cases:

```
[{"K":2,"P":3,"order":2,"group":6},{"K":3,"P":15,"order":4,"group":60},{"K":4,"P":105,"order":12,"group":1260},{"K":5,"P":105,"order":12,"group":1260},{"K":6,"P":1155,"order":60,"group":69300},{"K":7,"P":15015,"order":60,"group":900900},{"K":8,"P":15015,"order":60,"group":900900}]
```

The prime steps increase the required state count multiplicatively, whereas increasing K across no new prime leaves the automaton unchanged. This identifies the genuine hidden register. The scalar output "tight?" is a one-bit test, yet its continuation-complete state can be enormous. This is a theorem about the single-replacement family, not about arbitrary LRC boards or automorphism towers.

## Correct the ordinal rank interpretation

The archive's rho(N)=ω((odd(N)−1)/2)+v2(N) is increasing along the forward row and column moves, so cannot serve as a decreasing termination certificate on them. An exact ordinal game with this value is obtained by orienting the *proof dependencies* backwards: states (c,r) have a move to (c,r−1) if r>0, and for c>0 moves to (c−1,s) for every finite s. The rank defined by sup(successor rank+1), with (0,0) rank zero, is exactly ωc+r. Induct on c and then r; the unrestricted reset has supremum ωc and the downward row step contributes successive finite increments. Thus the global rank supremum is ω². If the column reset is finitely bounded per state, the rooted game is finitely branching and still has no infinite path, so König's lemma forces every rooted reachable tree finite, giving finite rank at each state rather than ωc+r in general. An ordinal label alone therefore does not prove a physical denominator descent; the reset permissions and direction are the actual theorem assumptions.

Three archive lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) retain both transitions; [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) distinguishes histories by future probes; [cyclic carry separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates genuine independent clocks. The [nine-state future-language quotient for the Gilbreath panel](https://github.com/eliottcassidy2000/each-problem/commit/12a26c2ae74dc85fc435ac4a936183b3906659b3) has the same conceptual invariant: histories merge only when all remaining legal continuations agree.

## Exact replay

47481 comparisons between the actual maximal representative test and the prime mask through n=5000 and K=20, plus affine group clocks K=2..8.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}let primes=[];for(let p=2;p<40;p++)if(!primes.some(q=>p%q===0))primes.push(p);
let ct=0;for(let n=4;n<=5000;n+=2){let a=n-2,w=a+1;for(let c=2;c<a;c++)if(gcd(c,a)===1){w=c;break;}for(let k=2;k<=20;k++){const a1=2*k<w,a2=primes.filter(p=>p<2*k).every(p=>a%p===0);if(a1!==a2)throw Error([n,k]);ct++;}}
let rows=[];for(let K=2;K<=8;K++){let P=primes.filter(p=>p>2&&p<2*K).reduce((a,b)=>a*b,1),r=2%P,o=1;while(r!==1){r=r*2%P;o++;}rows.push({K,P,order:o,group:P*o});}console.log({ct,rows});
```
