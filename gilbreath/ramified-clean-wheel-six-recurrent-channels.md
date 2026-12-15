# A second ternary digit splits the clean reset into six channels

Let D=3^a with a≥2, phase c modulo 2D, and gap/label (g,y) modulo D. At absolute step i from phase zero set g←g+ε_i i and then y←y+g, with ε_i∈{−1,1}; retain only paths on which every label is a unit. Use the [two-channel mod-3 lift](https://github.com/eliottcassidy2000/math/blob/19479f1467dd27d2bc01bef6c42dc36fdb5579a0/research/ramanujan_gilbreath_mod_three_two_channel_collar.md) as the base. Its mod-3 projection has one clean directed cycle before the phase is doubled, with phase-zero vertices (0,1) and (0,2).

**Result.** At phase zero in the doubled clock, the periodically recurrent unit-clean states are exactly g≡0 mod 3, y≠0 mod 3. There are **six** recurrent clean components, indexed by the unit r=y−g mod 9. Each has exactly D²/27 states at phase zero. Every ordered pair of such states within one component can be joined by a clean path of length **2D**. No such path of any length divisible by 2D joins distinct components. In the original phase-D clock, the six channels pair into three components of period exactly 2D. No further ternary digit divides these recurrent channels.

## The invariant and its full converse

A recurrent clean route projects to a recurrent mod-3 route, so it must stay on the unique base cycle. From the phase-zero state (0,1) the forced sign sequence is +,+,*,−,−,* repeated, where * can independently be either sign on steps divisible by 3. From (0,2) negate these signs. Conversely these are all the sign choices that project to that cycle.

Use any such sign word on the first D steps and negate it at corresponding steps of the second D. Because D is an odd multiple of 3, this is consistent with the forced signs and returns to the starting lifted (g,y): gap contributions cancel modulo D and label contributions at paired steps have weights differing by D. Now compare any other clean 2D-step word from the same prescribed recurrent starting state with this reference. Free step i=3j changes (g,y) by a signed multiple of (6j, 6j(2D−3j+1)). The change of y−g is divisible by 9, proving the invariant. Applying this to successive 2D-step blocks proves necessity for all multiples.

For sufficiency, choose the reference word so that every free sign in the first D steps is minus. Flip only selected free steps there, with j ranging from 1 to D/3. Then
```
Δg / 3             = 2 Σ j        mod D/3,
(Δy − Δg) / 9      = −2 Σ j²      mod D/9.
```
These congruences suffice to recover the two requested endpoint differences, because matching y−g modulo 9 permits its difference to be divided by 9. For D=9 the second congruence is void and one free phase suffices for the first. For D=27 all 81 ordered moment pairs modulo 9 occur among subsets of 0,…,8 (replay below). For D≥81, use the [four-phase sum and square-sum theorem](https://github.com/eliottcassidy2000/each-problem/blob/798182b4386329ce31d676a7c78a1dc8d8a11ec3/gilbreath/odd-wheel-one-period-four-sign-reset.md) on D/3≥27: prescribe the first moment, and lift the prescribed second-moment residue arbitrarily to D/3. This reaches every target in the channel. The count D²/27 follows by choosing any of D/3 gaps and then any of D/9 labels satisfying the invariant.

Every recurrent component contains a phase-zero vertex, so the classification at phase zero suffices for the whole doubled graph. In the original phase-D graph, an odd number of periods swaps the two phase-zero mod-3 labels and cannot be a return. Any D-step base-cycle path has a D-step reverse *return in state*, obtained by opposite signs at the corresponding later steps. Hence passing one period pairs the six channels, never in a fixed point. Every state in a recurrent component returns in 2D steps and no return length not divisible by 2D is possible.

## Independent finite replay

```js
const moments=new Set();
for(let w=0;w<512;w++){
 let s=0,q=0;
 for(let j=0;j<9;j++)if(w>>j&1){s+=j;q+=j*j;}
 moments.add([s%9,q%9].join(","));
}
if(moments.size!==81)throw Error("mod 9 moments");
for(const D of [9,27,81,243]){
 const mod=x=>(x%D+D)%D;
 for(const y of [1,2,4,5,7,8]){
  let X=new Set([y]);
  for(let i=1;i<=2*D;i++){
   const Y=new Set(),e=(i%6<=2?1:-1)*(y%3===1?1:-1);
   for(const r of X)for(const s of i%3===0?[-1,1]:[e]){
    const h=mod(Math.floor(r/D)+s*i),v=mod(r%D+h);
    if(v%3===0)throw Error("base clean");
    Y.add(D*h+v);
   }
   X=Y;
  }
  if(X.size!==D*D/27||[...X].some(r=>
    Math.floor(r/D)%3||((r%D)-Math.floor(r/D)-y)%9))throw Error(D);
 }
}
```

Only the zero-charge core is classified. The length at which it gives the exact weighted entrance/exit formula at every state, or the effect of simultaneous unit conditions at other primes with the same sign word, is a separate question. Nothing here supplies an actual consecutive-prime run.
