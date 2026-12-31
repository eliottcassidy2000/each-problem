# S618: exact future-language cauldron quotient, and finite-sums last boil 25

Read [actual S618 script](https://github.com/eliottcassidy2000/math/blob/f9009fc7a7f3b000639350002b5fefb0a70018ca/04-computation/cauldron_game_s618.py), [HYP-2189](https://github.com/eliottcassidy2000/math/blob/f9009fc7a7f3b000639350002b5fefb0a70018ca/05-knowledge/hypotheses/HYP-2189-cauldron-schur-removal-game.md), and the [actual output](https://github.com/eliottcassidy2000/math/blob/f9009fc7a7f3b000639350002b5fefb0a70018ca/05-knowledge/results/cauldron_game_s618.out). The prior all-boiled removal results were 27 for the distinct two-term rule and 20 for repeated summands with 3 cauldrons. Here is an exact finite-horizon compression and a new optimum for the unlimited distinct finite-sums rule.

Fix horizon H, and at the next integer t let C be an unboiled cauldron. For two-term sums retain only two bitsets:

- A = C ∩ [1,H−t].
- F = {possible sums of two admissible elements of C} ∩ [t,H].

A current placement boils iff t is in F. Otherwise, for the next state, update F to (F union (t+A)) ∩ [t+1,H], including 2t if repeated summands are allowed. Update A to (A union {t}) ∩ [1,H−t−1]. Other cauldrons simply truncate their two sets; a boiled cauldron is removed. This is exact: a past value greater than H−t cannot participate in a new sum with any future value, whereas all still-relevant sums of two old values have been retained in F. Consequently two equal signatures accept the same entire future placement language through H. Sort the active signatures to quotient permuting labels.

For the rule allowing ANY finite distinct subset of size>=2, replace A by the set of all nonempty subset sums of C up to H−t. Use A'=(A union {t} union (t+A))∩[1,H−t−1] and exactly the same F update without repeated 2t. Every newly formed subset of size>=2 must include t once and a nonempty old subset; all possible future target values are thus retained. Positivity of all values justifies deletion of any large subset sum. This generalizes to fixed arity bounds by keeping the small subset-sum sets indexed by arity, instead of one aggregate bitset.

## Exact horizon decisions

| rule | horizon | 3 cauldrons alive after horizon? | visited states |
|---|---:|---|---:|
| two distinct |26|yes|115027|
| two distinct |27|no|148889|
| repeated two |19|yes|1048|
| repeated two |20|no|4937|
| any distinct finite subset |24|yes|50578|
| any distinct finite subset |25|no|53781|

The independently computed two-term optima therefore match S618. For the unlimited distinct-subset rule the optimal final boil is exactly **25**. An explicit schedule ending at 25 is the three classes (each class is allocated its listed values in natural chronological order):

- {1,2,4,8,21,23}, boil 23=21+2.
- {3,5,6,7,20,22,24,25}, boil 25=22+3.
- {9,10,11,12,13,14,15,16,17,18,19}, boil 19=9+10.

Every proper prefix of each class is free of all distinct-subset-sum relations (direct subset checks). The exact horizon-25 failure proves no strategy keeps a pot alive after 25, and the displayed strategy keeps one alive after 24. This differs from the first-boil threshold 22 in the source, and from both two-term removal thresholds.

Three archive lenses: [subset support audit](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) emphasizes literal rows, [fixed-spare-slot polynomial](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes horizon-sensitive detection, and [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) separates active labels from past removed ones. The [Gilbreath future residual quotient](https://github.com/eliottcassidy2000/each-problem/commit/12a26c2ae74dc85fc435ac4a936183b3906659b3) uses the same exact continuation equivalence rather than a mere state count.

## Replay

The bitwise implementation below is valid for H<=30; the symbolic set formulation has no horizon restriction.

```js
function survives(H,k,repeats,unbounded=false){const mask=(1<<(H+1))-1,memo=new Map;let visited=0,peak=0;
 function rec(t,A){if(A.length===0)return false;if(t>H)return true;let key=t+"|"+A.map(([a,f])=>a+":"+f).join("/");if(memo.has(key))return memo.get(key);visited++;
 let lowMask=(1<<Math.max(0,H-t))-1, futureMask=mask&~((1<<(t+1))-1);
 let prev="";for(let i=0;i<A.length;i++){let [a,f]=A[i],mark=a+":"+f;if(mark===prev)continue;prev=mark;let C=A.slice();if(f&(1<<t))C.splice(i,1);else{let g=(f|(a<<t)|(repeats&&2*t<=H?1<<(2*t):0))&futureMask;C[i]=[(a|(1<<t)|(unbounded?a<<t:0))&lowMask,g];}C=C.map(([a,f])=>[a&lowMask,f&futureMask]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);if(rec(t+1,C)){memo.set(key,true);return true;}}
 memo.set(key,false);return false;
 }let val=rec(1,Array.from({length:k},()=>[0,0]));return {H,k,repeats,val,visited};}
console.log([survives(26,3,false),survives(27,3,false),survives(19,3,true),survives(20,3,true),survives(24,3,false,true),survives(25,3,false,true)]);
```
