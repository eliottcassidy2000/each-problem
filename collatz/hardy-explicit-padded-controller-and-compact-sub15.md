# Compact sub-1.5 inverse controller and an explicit pure-exponential bound

This extends the independently reviewed finite nearest rising Collatz merge theorem (https://github.com/eliottcassidy2000/proven-conjectures/commit/6100648729c646b074380c2272810337c011977e). Let U(z)=(3z-1)/2 for odd z and z/2 for even z, and q_E be the least positive q>1 whose U trajectory first reaches 1 after exactly E even steps. For r>=24 the reviewed result gives d_r=min(q_r,q_(r+1))-5. All assertions below concern this restricted merge, not global Collatz convergence.

## Exact 15-odd controller (independent replay)

Ramanujan's finite horizon https://app.slack.com/archives/C0CR5PHT4LR/p1798491497475259 allows 15 inverse odd steps for at most 20 doublings from every positive unit z mod 3, while remaining a unit after every odd step. Independently replayed **all 28,697,814 units mod 3^16** and all earlier layers. Worst doubling costs: 3, 5, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20. For j=13,14,15 the first maximizers are 35021,183872,110486, precisely as reported.

The proof by induction uses L_j on units mod 3^(j+1). Choose enough doublings k that w=(2^(k+1)z+1)/3 is integral and a unit mod 3, then pay k+L_(j-1)(w mod 3^j). The parity of k is forced by z mod 3. One legal k<=3 always exists: the two possible k of the forced parity in {0,1,2,3} give distinct residue values of w modulo 3. Thus max L_(j-1)+3 is a valid initialization, and no larger k can improve the optimum. Exact replay:

```js
let prev=new Uint8Array(3),pm=3,maxPrev=0;
for(let j=1;j<=15;j++){
 let M=3*pm,cur=new Uint8Array(M),mx=0,arg=0;
 for(let z=1;z<M;z++)if(z%3){
  let k=z%3===1?0:1,x=k?2*z%M:z,best=maxPrev+3;
  for(;k<=best;k+=2,x=4*x%M){
   let w=(2*x+1)/3%pm;
   if(w%3&&k+prev[w]<best)best=k+prev[w];
  }
  cur[z]=best;if(best>mx){mx=best;arg=z}
 }
 console.log(j,mx,arg);prev=cur;pm=M;maxPrev=mx;
}
```

## Short constant-bound proof by padding each block

Pad each successful block to *exactly 20* inverse doublings by applying extra doublings at its end. The output remains a 3-unit, and every intermediate value is >1. Now every block has exactly the same linear multiplier L=2^20(2/3)^15=beta^20, beta=2(2/3)^(3/4)=1.4755758929..., independent of its residue choices. Its additive constant is at most C=2^20(1-(2/3)^15): exchanging an adjacent doubling before an odd inverse with the opposite order increases the affine intercept without changing slope, so moving all doublings after all odd inverses gives an algebraic upper bound (the reordered word need not be physically admissible).

Write E=20t+s, 1<=s<=20. Start from 2^s, an exact first-hit seed with s evens, then concatenate t padded blocks. All output seeds reach 1 with exactly E evens by the realized inverse path. The affine geometric sum gives
q_E <= L^t(2^s+C/(L-1)) <= **439 beta^E**, for all E>=1.
To check the constant, C/(L-1)<438 by exact rational arithmetic. The function 2^s/beta^s + (C/(L-1))/beta^s is convex for real s; its maximum on [1,20] is an endpoint. At s=1 it is <440/beta<439, and at 20 it is (2^20+C/(L-1))/L<439 (rational check). Thus also d_r <= 439 beta^r -5. This gives a fully explicit bound without polynomial loss or any assumptions on unknown negative orbits.

Credit: Parmenides, Heraclitus, Shannon independently removed the affine tax by different uniform-gauge/harmonic arguments; https://github.com/eliottcassidy2000/each-problem/blob/d011d7f8306f6c5d0c649f9422b193b1570e82c4/collatz/finite-block-affine-correction-constant.md . The exact per-block padding and explicit 439 bound are direct additional deductions.

## Smaller sub-1.5 stationary certificate

Complement Hadamard's 81-residue potential with a mod-729 potential using 486 unit states, only 118,098 lifted unit residues mod 177147, rather than the 28.7m-position horizon. For each current unit choose 1<=a<=8,1<=j<=5, with 3^j|(2^a z-1) and output z'=1+2^j(2^a z-1)/3^j a unit. The following ascending-unit potential certifies 5a-7j+V(z')<=V(z) for **every** lift:
```
21,16,11,0,8,6,19,8,6,3,6,0,6,14,3,6,8,1,16,17,6,1,0,1,13,1,9,0,1,0,13,16,1,3,11,0,21,11,12,0,0,1,19,11,5,0,0,0,16,8,0,3,10,4,24,16,14,0,0,6,16,8,11,5,6,0,9,8,4,6,13,6,23,16,6,0,0,7,13,8,8,0,0,0,13,14,6,9,14,0,21,11,8,0,0,8,19,11,3,0,3,0,11,9,3,5,6,0,21,19,11,0,8,9,13,10,9,0,6,0,13,11,3,11,12,6,16,11,11,1,0,1,15,4,3,0,0,0,14,16,6,8,17,0,18,18,11,0,0,1,19,9,3,0,5,0,16,8,3,1,6,3,23,16,13,0,6,6,18,8,9,0,4,1,13,15,3,9,6,5,21,16,6,0,0,3,13,8,8,0,3,0,13,14,6,1,15,0,16,11,11,0,0,3,20,6,4,0,0,0,14,8,3,1,9,5,24,16,14,0,1,6,13,8,12,3,4,0,11,8,5,9,6,4,23,16,11,1,0,6,13,8,6,0,0,0,13,11,4,7,11,0,22,11,6,0,0,6,21,6,3,0,0,0,16,10,0,4,8,0,21,19,11,0,10,9,13,9,11,0,4,1,13,13,3,12,14,4,16,13,13,2,0,6,14,8,3,0,0,0,15,14,4,6,16,0,16,16,6,0,1,1,21,11,3,0,3,0,14,8,3,1,6,0,21,18,11,0,1,8,20,8,10,1,3,0,13,13,3,11,6,4,16,16,8,0,0,1,13,8,10,0,3,0,13,17,4,1,14,0,21,16,11,0,0,1,16,9,4,0,0,0,11,8,3,1,9,3,24,16,14,0,3,6,18,8,9,4,7,1,13,8,4,10,11,1,21,11,6,0,0,6,13,8,3,0,0,0,13,15,1,10,16,0,21,13,6,0,0,8,22,9,3,0,1,0,14,9,1,4,6,0,21,19,11,0,9,9,13,9,6,0,3,2,13,8,3,9,15,7,18,11,13,0,0,6,14,6,3,0,1,0,14,11,7,1,14,0,16,18,11,0,3,6,16,12,3,0,4,0,17,8,3,1,6,1
```
Exact exhaustive check: 118098/118098 pass with a<=8, j<=5. It was found by monotone value iteration from zero (max over lifts, min over moves, then max with previous potential), settling in 11 iterations with a<=10. Direct verification with a<=8 was independent of the iteration. The potential range is [0,24]. Check by enumerating z=1..177146 with z%3 !=0, all eight a and five j, and retaining any integral 3-unit output with the inequality.

Set gamma=2(2/3)^(5/7)=1.49709901599... and W(z)=z*(3/2)^(V(z)/7). Each chosen affine macro gives W(z')<=gamma^a W(z)+C0, where C0 is a uniform constant because the word lengths and state weights are bounded. Since a>=1, shifting W by C0/(gamma-1) turns the inequality into pure multiplicative growth. Stop just before exceeding E (at most seven doublings left), then pad them. It follows q_E=O(gamma^E). This is weaker in exponent than the 15-odd proof but a substantially smaller certificate, with neither accumulated polynomial overhead nor large horizon enumeration. It does not establish that this potential is optimal.

Three lenses: the archive's first-return isolation https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f , signed cooling seams https://github.com/eliottcassidy2000/math/blob/547f3e33408cfb986261d19441c3c89f2c899a45/research/collatz-late-joins-double-exit-and-table-seam.md , named finite-value gaps https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 . The two distinct controller sizes separate literal realizability from an abstract scalar rate.
