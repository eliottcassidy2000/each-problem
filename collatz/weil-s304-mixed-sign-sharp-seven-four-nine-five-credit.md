# S304: sharp mixed-sign 7/4 and 9/5 credit, and any average strictly below two

2026-12-30, extending [S304 arithmetic macro proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/ARITHMETIC.md) and the [Principia 7/4 paired-debt criterion](https://github.com/eliottcassidy2000/each-problem/commit/ac0ff649297479e063435458d82b2dd1f63bb96a). This is a **mixed-sign** controlled system, not a claim about ordinary positive Collatz.

Let S be positive odd integers other than 7 and 21. A step may choose either sign s in oddpart(3u+s); k is its number of halvings. Use the archived deterministic policy: take the sign s congruent to u modulo4 (so k>=2) unless it would land at 7. In that case use the archived at-most-three-step bypass, then return to the direct rule. Stop on 1 (or repeat k=2 there). The archived macro strictly decreases, with contraction at most 253/299, so every path reaches1.

Write K_m for total halvings through the first m actual mixed-sign odd steps.

**Exact theorem.** On every prefix from every allowed u,
```
9m−5K_m <= 4,    7m−4K_m <= 3.
```
These are sharp uniform *integer-credit* bounds, including intermediate heights and not just macro endpoints. For u=9 the k>=2 sign lands at forbidden 7; the only allowed first move has k=1 and hence debts 4 and 3. The stronger 9/5 rate is not claimed optimal among possible slopes.

Proof: direct moves have 9−5k<=−1. Consider a bypass at u=(7·2^a+ε)/3, ε=±1. For a>=6 the archived signs give three consecutive moves with k=(1,2,2), endpoint w=63·2^(a−5)+ε. Their 9/5 debts have increments (+4,−1,−1), maximum4, residual2. The low cases a=2,3 use (1,3), already nonpositive at the end; a=4 is 37→55→41→31 with (1,2,2), followed by 31→23→17 with (2,2). For a=5 the last move goes to1 with k>=3, enough to pay. For a=6,7 the endpoints w=125,253 have direct k=3, so the residual is paid immediately. For a>=8, h=a−5>=3, w=63·2^h+ε has first direct sign ε and k=2, giving 189·2^(h−2)+ε. It is congruent to ε modulo7, and therefore is not a bypass entry: any entry (7·2^b±1)/3 is congruent to 2 or 5 modulo7. The first direct move from w is also not a bypass since w≡ε modulo7. So there are two consecutive direct moves k>=2 after the three-step bypass; they pay the residual2. Group these at most five steps, or stop if1 was reached. Each group's total debt is nonpositive and prefix maximum<=4; singleton direct steps have nonpositive debt. This proves the first inequality. For m>=1, 7m−4K_m <= (16−m)/5<=3 using the first, and m=0 is trivial. The bound4 is attainable on a legal first move from9.

## Any slope λ<2 has a uniform finite credit, constructive in λ
For 1<λ<2 let q=max(0,ceil((3λ−5)/(2−λ))). Use the same archived policy for every u; it does not depend on λ. If a>=6+2q, the three-step bypass is followed by q direct moves, each exact k=2, no new bypass: after j such moves the value is 63·3^j·2^(a−5−2j)+ε, with starting power of 2 at each move >=3. Its value stays ε modulo7. These groups of length 3+q have K>=5+2q>=λ(3+q), and intermediate real debt λm−K_m is at most λ−1<1 above its value at the group entrance.

Between groups ordinary direct moves decrease debt. A first small bypass (a<6+2q) has macro-start height <=N=7·2^(5+2q)+1. From that input all future macro-start heights decrease at rate at most253/299; five macros at most halve because (253/299)^5<1/2. There are at most 5 bitlength(N)+1 subsequent macros and at most three steps per macro. Every step contributes at most λ−1<1 to real debt. Thus a coarse all-seed uniform bound is
```
sup_m(λm−K_m) <= 1+3(5 bitlength(N)+1) = O(1/(2−λ)).
```
This is a literal per-seed bound and does not assume Haar typicality. A slope>2 cannot hold after continuing the path with the usual 1→1 acceleration, which consumes exactly two halves each time. The endpoint λ=2 is not established by this argument. Here the sign freedom itself supplies the physical payment which is missing from Principia's ordinary one-sign induction.

## Finite independent replay
For all allowed odd seeds 3<=u<100000, replay the full macro policy down to1, checking each individual step avoids both holes, each completed macro decreases, and computing debts at every actual prefix. 561440 total transitions; maxima exactly 7m−4K=3 and 9m−5K=4. Code:
```js
function odd(n){let k=0;while(!(n&1n)){n>>=1n;k++}return[n,k]}
function macro(n){
 let s=n%4n===1n?1n:-1n,[m,k]=odd(3n*n+s);
 if(m!==7n)return [[m,k]];
 if(k===2)return [[13n,1],[5n,3]];
 if(k===3)return [[29n,1],[11n,3]];
 if(k===4)return [[55n,1],[41n,2],[31n,2]];
 let e=-s,[y,k1]=odd(3n*n+e),[z,k2]=odd(3n*y+e),[w,k3]=odd(3n*z+e);
 return [[y,k1],[z,k2],[w,k3]];
}
let mx4=0,mx5=0,c=0;
for(let n=3n;n<100000n;n+=2n){
 if(n===7n||n===21n)continue;let u=n,d4=0,d5=0;
 while(u!==1n){
  let last=u;
  for(let[v,k] of macro(u)){
   if(v===7n||v===21n||v<1n)throw Error("hole");
   d4+=7-4*k;d5+=9-5*k;mx4=Math.max(mx4,d4);mx5=Math.max(mx5,d5);c++;last=v;
  }
  if(last>=u)throw Error("descent");u=last;
 }
}
if(mx4!==3||mx5!==4||c!==561440)throw Error("replay");
```
The earlier two-run tournament peel cannot implement this, since it preserves the 3-free component. A marked signed-rail physical realization (or a comparison of the minus steps to actual plus trajectories with uniformly bounded incoming harmonic cost) would be new. Nothing here implies the ordinary Collatz conjecture, Chan–Pak, or exact sign-free cycle isolation.
