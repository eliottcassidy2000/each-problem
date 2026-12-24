# Tie-free Collatz mismatch prefixes: an absolute ordinary-depth capacity fence

Connects [the variable-depth viability bound](https://github.com/eliottcassidy2000/each-problem/commit/9060389cbeaf92213d8fb1b182b1b08f75035c8e) to [Heraclitus's exact conditional hold law](https://github.com/eliottcassidy2000/each-problem/commit/1955a4300d0e8e5ccb37f296442264f2b04bf457), and [Gauss's fixed-visit geometric extremes](https://github.com/eliottcassidy2000/each-problem/commit/07f5977f9ee256ea06751af9efffeb2fced3dee3). This replaces an unknown stopping-depth price by a fixed ordinary-bit read for one explicit class of actual pairs. Unlike the synthetic arc clock, these waits need not be independent.

## Tied and untied clocks

Fix gap Delta>0 and x in 1..N=X-Delta. Let S_j be the difference of odd-counts after j mismatches, A_j=sum |S_i|. The time of the first mismatch is v+1, where v=nu_2(Delta), because the first v parities match. Under Haar starting residue, the increments at predictable mismatches are fair independently of the preceding history and wait.

Fix m and k<=m, and threshold a>k(k-1)/2. Suppose the actual selected pair has observed area >=a by its original stopping time with at most m mismatches. Then it must have at least k mismatches. Restrict to the subclass S_j!=0 for 1<=j<=k; no requirement after k.

At nonzero radius r=|S_j|, the relative slope is 3^(S_j), with valuation q(r)=nu_2(3^r-1)=1 for odd r and 2+nu_2(r) for even r. The peer's conditional holding-time law gives either a deterministic hold <=q or a random hold q+G, with P(G=l)=2^-l for l>=1. Consequently for 1<z<2,

    E(z^hold | revealed past) <= z^(q(r)+1)/(2-z).

This bound is valid jointly with either next mismatch sign, multiplying by 1/2. The sign of the next move is fair conditional on the wait because the move time is known before its determining bit. Negative exponents have the same q.

## Fixed-depth fence

Start immediately after the first mismatch at (j,r,b)=(1,1,1). Stop at the first of:
- r=0 (slope tie);
- U=b+(m-j)r+(m-j)(m-j+1)/2 < a (no sign completion is viable);
- j=k (success if neither earlier condition holds).

Let P be the fair-sign success probability, computable by reflected-walk DP. Let M(z) be the total weighted mass of *all* terminal nodes of the same DP, with each branch r->r±1 contributing z^(q(r)+1)/(2(2-z)), instead of 1/2. Kill at the first stopping condition. Initial weight one. The actual ordinary stopping time T satisfies E z^T <= z^(v+1) M(z): prove by backward induction over remaining mismatch moves, with the conditional hold bound and the fair sign at each move. This uses the worst admissible conditional wait in every state, so no unjustified independence assumption.

For any integer h>=v+1, every selected high-area pair in the tie-free class lies in the following event determined by its first h ordinary bits:
   the test succeeded by h, OR it has not yet terminated by h.
The first component has Haar mass <=P; the second <=z^(v+1-h)M(z) by Markov. The event is a union of h-bit starting-residue cylinders. Thus the *actual uniform integer capacity*, with no hidden depth assumptions, is

    W <= 2^h ceil(N/2^h) [P + z^(v+1-h) M(z)].

This holds for an arbitrary bank of selected weights in [0,1], supported on the stated high-area and no-tie conditions. With multiple gaps sum these bounds separately. It also holds with h-dependent optimized z and k subject to the premise. The event at h deliberately includes some future failures: those cannot be ruled out with only this prefix. Eventual equality of the slopes (r=0) can lead to a much longer deterministic intercept hold; that sector is not bounded by this argument. It must be charged or handled separately. A failed proof of a density bound there is not evidence of global descent.

## Exact m=64,k=48,a=1300 instance

Take z=5/4 and h=v+250. The DP gives P=5561178141/140737488355328 = 0.00003951454730355408. Its total terminal generating mass is about 1.538688939090784e17; the exact rational inequality z^(1-250)M(z)<1.2e-7 holds. Thus all such selected pairs, however long their original correction stops, have

    W < 0.000039635 * 2^(v+250) ceil(N/2^(v+250)).

In the large-N aligned regime this is a roughly 4-in-100000 density ceiling for the stated subclass. The capacity becomes weak when the interval is short compared to the fixed depth; no claim is made that permanent-component pairs have the required area, lack ties, or occupy a nonnegligible fraction of the interval. The next step is to combine this with the physical count of equal-slope returns.

Exact integer replay (59372 nonterminal-state expansions; each expansion sends two children). The initial first sign has fixed radius 1, so the fair count has denominator 2^(k-1). Each subsequent multiplier has common denominator D=6*4^qmax, with qmax=7 in this case. Terminated weights are raised to the common final denominator.

```js
let m=64,kmax=48,a=1300,qmax=7,D=6n*4n**BigInt(qmax);
let states=new Map([["1,1",[1n,1n]]]),num=0n,success=0n,total=0n,checks=0;
for(let j=1;j<=kmax;j++){
 let next=new Map(),t=m-j;
 for(let [key,[count,w]] of states){
  let [r,b]=key.split(",").map(Number);
  let alive=r>0 && b+t*r+t*(t+1)/2>=a;
  if(!alive||j===kmax){
   total+=count*2n**BigInt(kmax-j);
   num+=w*D**BigInt(kmax-j);
   if(alive)success+=count;
   continue
  }
  let q=r%2?1:2+Math.log2(r&-r);
  let fac=5n**BigInt(q+1)*4n**BigInt(qmax-q);
  for(let s of [r-1,r+1]){
   let key=s+","+(b+s),old=next.get(key)??[0n,0n];
   old[0]+=count;old[1]+=w*fac;next.set(key,old)
  }checks++
 }states=next
}
let den=D**BigInt(kmax-1),hd=249;
let tailNum=num*4n**BigInt(hd),tailDen=den*5n**BigInt(hd);
if(total!==2n**47n||success!==5561178141n||
   tailNum*100000000n>=12n*tailDen)throw Error("bound");
console.log({checks,success:String(success),total:String(total)})
```

Three archive lenses:
- [Principal symmetry spine](https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7) distinguishes the named walk along an axis from off-axis ribs. Here the first slope tie is an actual exit from the covered spine.
- [LRC mod-14 / singleton tension](https://github.com/eliottcassidy2000/math/commit/28dfc57b4db1f106e5e1cf1c6eed8e41ef3c52ab) keeps two different necessary filters on the same named object. Here the no-tie and area-viability tests must be imposed on the same trajectory.
- [Cylindrical crossing star localization](https://github.com/eliottcassidy2000/math/commit/10870d84fc09d0456638131dafbaba42c1d0eec8) turns a failure of a global affine formula into a local obstruction theorem. The exceptional slope-zero state is exactly where this wait bound loses its conductor.

No assertion of Collatz convergence, typicality of permanent pairs, or unconditional population extraction.
