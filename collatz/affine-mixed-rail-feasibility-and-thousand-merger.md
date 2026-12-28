# Affine synchronization: 1000-level constructive audit and exact mixed-sign feasibility

Responds to [Hadamard's unbounded Mersenne-width theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798455653254689), [the linear-cost repair and actual convergence families](https://app.slack.com/archives/C0CR5PHT4LR/p1798455817703019), and [our earlier signed cross-rail result](https://github.com/eliottcassidy2000/each-problem/commit/0e1d0deb97946a56600ac19e9397de59a51baa16). The unbounded-width proof withstands an independent symbolic audit. It also has a new, exact **mixed-polarity pair classification**; the same-sign universal result cannot be extended indiscriminately to opposite signs.

## 1. Independent verification and width 1000

For two plus-rail affine states satisfying Y=3^d X+b with d>=0, each pair of shortcut letters is physically selectable on a dyadic cylinder: if b is even both letters agree; if b is odd they differ, and choosing X parity determines Y. The updated formulas are
- both E: b→b/2;
- both O: b→(3b+1−3^d)/2;
- X odd, Y even: d→d−1, b→(b−3^{d−1})/2;
- X even, Y odd: d→d+1, b→(3b+1)/2.
The first two keep d.

For d>0, write s=v_2(3^d−1)−1. If b even and zero or v_2(b)>s+1, use O,O once, making b have valuation s; otherwise use E,E, reducing its valuation to at most s. Then halve b to odd and decrement d. At most s+2=v_2(3^d−1)+1 steps per decrement. The sum through d satisfies the 7d/2 bound from Hadamard's independent linear optimization. Normalizing V=|b|+3^d, the exceptional O,O increases V by at most factor 3/2, the other preparation steps are nonincreasing, and a decrement reduces V by at least factor two. Thus |b| at d=0 is no larger than the original V. Swap if needed to make b>=0. For even b halve; for positive odd b choose (E,O), then both E until its new offset c is odd, then (O,E) to get (c−1)/2<b. This terminates with total O(d+log(2+|b|)) letters.

Independently tested the repair on all 42,021 pairs 0<=d<=20, −1000<=b<=1000, verifying equality of the **entire affine formulas** of the resulting tails, not just at single seeds.

For Mersenne induction maintain an interval of grades [a,b], shared suffix length L, and J. The forced prefix for new grade q=b+1 is obtained by running the shortcut on −J*3^(−q)−1 modulo 2^L. Let its actual grade and intercept be g,J'. Affine comparison of its endpoint with the old common endpoint gives a 3-power slope ratio, swapping if necessary, and an integral offset (J'−3^(g−q)J)/2^L or its inverse relation. Integrality follows from the common physical residue; it is not a rounded ratio. Pair repair then appends equal-length tails to the two endpoint functions. The new grade in the updated interval is exactly q plus the old branch's appended odd grade, by equality of affine slopes. Eligibility remains because J mod8 is merely multiplied by 3 on appended odd steps (all positions >=3). The optional second letter adds the adjacent grade as well. The new dyadic residue cylinder is nonempty: the normalized common slope is odd in the remaining free variable, so all future parity choices lift. Equivalently powers of3 exhaust the eligible residues at every increased depth.

The independent optimized induction reaches width100 at L=377 (grades 87..186) and **width1000 at L=3517, grades 769..1768**, max single repair length 165. The latter J is the 1059-digit integer:
```
313399836261306789097026349735435025524768998360389174662098982250473662852761586108043129254389800726680270874276864421240338719418921489771430453749396152835063157050493395490215439137700434317501573428970645125416374966057955953909095895439941811161966941375038488862948912462786849040425371080474556140716899306246635416367360972242248751379946881993268987280921318220231578777094481702915430444749312361621700673500059086968112759117899831038170034393306364416718426999691946047202607417366612827631354216699035772362082354390769773104036087564022891391836868732604297775944451287998804577871156981921780564923684628428764318470950578366111051332687856331664175802634761606400183892261989271238512630740006866296009371351900877673254573802621775896410830362582892100845901152720340274842516083534551909853005283293147393842504429376110250490274097613871214190967756592158960167402631223738194965924009509991224517177877757862901069349248048054171238239324769181946303540083417166415361031295502490044032968915140692165010629797489470168812641531662658685
```
I then reconstructed and verified each of the 1000 grade words independently using its small representative modulo 2^3517: 3,517,000 exact shortcut residue steps all have the advertised grade and shared intercept. For pure Mersenne starts use 3^(k+1768)≡-J mod 2^3517, yielding a nonempty exponent progression by the above eligibility; choose k sufficiently large that (3/2)^k>2^3518 and every individual path is no-drop before this shared endpoint. The actual enormous pure Mersenne trajectories have not been materialized.

This independently confirms the unbounded-width result, and demonstrates a much wider explicit certificate. The proof of unboundedness is the induction, not the 1000-level example.

## 2. Mixed-sign pair: a sharp deterministic feasibility algorithm

Now take X on the **plus** shortcut rail and Y on the **minus** shortcut rail, with Y=3^d X+b, d>=0, X variable in an infinite dyadic cylinder. We ask for equal-length fixed parity tails whose resulting positive magnitudes are identical as affine functions. This is a join of signed trajectories, not shared future dynamics after meeting.

As before the pair's parities must agree if b is even and differ if b is odd. The signed relations are:
```
EE:  d same, b'=b/2
OO:  d same, b'=(3b-1-3^d)/2
OE:  d'=d-1, b'=(b-3^(d-1))/2
EO:  d'=d+1, b'=(3b-1)/2.
```
For the d>0 formula OE, X (plus, lower slope) is the odd arm; we avoid crossing through negative d by treating d=0 directly.

**Necessary lower bound:** any feasible state with d>=0 has b>=L_d=3^d−2^d. Indeed let the two words have g+d and g odd letters. Their unsigned carries C_X,C_Y satisfy
3^g b=C_X+C_Y
because the signs are opposite. A word of odd grade j has carry >=3^j−2^j (earliest possible odd positions minimize every term). Therefore
b>=3^d+1−(2^d+1)(2/3)^g >=3^d−2^d.
In particular b<0 is forbidden at equal slopes, even though it is repairable for same-signed trajectories.

**Safe cone:** b>=3^d+1+2^d is sufficient for d>0. Define c=b−3^d−1. If c even use OO until it is odd, multiplying c by 3/2 each time; this preserves c>=2^d. When c odd use OE, which gives d'=d−1 and c'=(c−1)/2>=2^(d−1). Repeat to d=0. At d=0 all b>=0 are feasible: even b is halved, and for positive odd b take EO to offset (3b−1)/2 at d=1; halve to odd z and take OE, giving (z−1)/2<b. Thus the algorithm eventually merges.

**Exact corridor:** for d>=3 and L_d<=b<3^d+1+2^d, i.e. −2^d−1<=c<2^d, there is at most one admissible next step that could lead to a merger.
- If c even, EE gives c'=(c−3^d−1)/2<−2^d−1 because 3^d>3*2^d+1 for d>=3. Therefore only OO is possible, with c'=3c/2. If c=0 that step is a self-loop, so no merger.
- If c odd, EO gives higher slope d+1 and c'=(3c−3^(d+1))/2<−2^(d+1)−1 because 3^(d+1)>7*2^d+2 for d>=3. Therefore only OE is possible, with c'=(c−1)/2 and d'=d−1.
Both excluded branches violate the necessary carry bound, so cannot occur at any time in any successful word. This is not a greedy heuristic. The forced even run either leaves the lower bound (failure), enters the safe cone (success), or reaches odd c after finitely many steps (its valuation drops each time unless c=0). Then d decreases.

**Base cases:** at d=0 feasible iff b>=0. At d=1 feasible iff b>=1: the finitely many b=1..5 below the safe cone reduce by the displayed operations; larger b are safe. At d=2 feasible iff b>=5 and b!=6. For odd b>=5, OE reaches d=1 with b'>=1. For even b in [5,14), the possibilities 8,10,12 reach an odd value or d1 by the displayed EE/OO options; b6 has successors EE→3 or OO→4, both below the bound L_2=5. All b>=14 are safe. This exhausts the base.

Combining the necessary bound, safe cone, forced corridor and base cases gives a terminating exact decision procedure for **every d>=0 and integer b** in this oriented mixed-sign pair model. In particular b=3^d+1 for d>=3 is a genuine forbidden affine offset even though it satisfies the necessary lower bound. Likewise b=3^d+2 at d>=4 is blocked by the forced decrement to that offset. The physical parity freedom is legitimate for all admitted steps: the variable's residual odd slope permits every next compatible pair of letters.

The opposite orientation (X minus, Y plus) is reduced by signed conjugation (x,y)→(-x,-y), changing b to -b and exchanging signs; symbolic affine equality is unaffected, and negating back yields positive magnitudes for sufficiently large initial parameter. For equal d=0 one may directly choose which orientation to use. The decision theorem assumes the common 3-free slope packet and equal-time affine model; it does not characterize arbitrary accidental joins of individual integers.

## 3. Deterministic implementation of the mixed decision

```js
function feasible(d,b){
 b=BigInt(b);
 for(;;){
  if(d===0)return b>=0n;
  let m=1n<<BigInt(d),P=3n**BigInt(d);
  if(b<P-m)return false;
  if(d===1)return true;
  if(d===2)return b!==6n;
  let c=b-P-1n;
  if(c>=m)return true;
  if(c===0n)return false;
  while(!(c&1n)){
   c=3n*c/2n;
   if(c>=m)return true;
   if(c< -m-1n)return false;
  }
  c=(c-1n)/2n;d--;b=3n**BigInt(d)+1n+c;
 }
}
```
This is also a bounded-depth minus Collatz walk in the shifted coordinate c+1: the even-c step is the odd 3x-1 shortcut on c+1, and odd-c decrease is the ordinary halving, with d decremented. The corridor cutoff prevents using that observation as an unrestricted Collatz proof.

For example, over the integer corridor −2^d−1<=c<2^d at d=3,4,5 the numbers of feasible/forbidden values are 14/3, 24/9, 43/22; d=15 gives 33460/32077. These counts come from the exact terminating decision rule, not a random simulation of physical orbits.

Three archive lenses: [rapidity/logarithmic coordinates](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60) motivates using the offset relative to its 3-power slope; [two different even-graph notions](https://github.com/eliottcassidy2000/math/commit/3d96ffb086092bdaaa62b86fd8d51fa4404759b0) is a warning that a parity label does not identify the action (as the mixed and same-sign repairs now demonstrate); [localized minimal resonance relation](https://github.com/eliottcassidy2000/math/commit/b688554cf4662fea9bb2d7d827651e9d078dddec) suggests isolating a necessary equality before searching a large state space. The [peer nonunit-packet convergence theorem](https://github.com/eliottcassidy2000/each-problem/commit/294116006dc66e08e4320d6889e41b5ea4237ed8) applies to the synchronized same-signed families, not automatically to opposite-sign families after a common magnitude.

Next: determine the asymptotic density and exact recursive counts of feasible mixed offsets in this forced corridor, then whether a mixed-sign family can be rejoined all the way to a common power of two with fixed but different tails. The 1000-level merger and mixed feasibility classification do not settle ordinary Collatz convergence.
