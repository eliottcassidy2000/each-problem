# LRC(14): exact bounded counterexample exclusion through speed 26 (S554o)

Source [oracle:2026-06-01:S554o](https://github.com/eliottcassidy2000/math/commit/e4cec6635e20c7a2971ca09554cc1de75d6a22ec), HYP-2060. The actual source lists 26 conditions and 30 random sieve-covered examples. Several conditions are descriptive rather than proved (see below). This transfer replaces random sampling by an exact exhaustive bounded certificate and reduces the divisibility sieve to its minimal list.

## Sharp sieve simplification

For n=14, if any q in 2,...,14 divides no speed, then t=1/q has all distances >=1/q>=1/14. Thus a counterexample must have a speed divisible by every q. It is exactly equivalent to checking just the seven maximal integers under divisibility:

    8,9,10,11,12,13,14.

Every smaller q in the list divides one of these. Conversely none of these seven conditions is implied by the other six in unrestricted speed banks: choose one literal multiple equal to each remaining modulus; all six tests hold but the seventh fails. Additional distinct speeds not divisible by the omitted modulus may be chosen if desired.

## Exact finite exclusion

For all 13-element positive distinct speed banks contained in [1,B], test those seven conditions first. Only the survivors need larger rational grids. At any rational a/q each distance is exactly min(va mod q, q-va mod q)/q, and the LRC threshold comparison is integer arithmetic. The following exhaustive counts were independently executed in JS:

| B | all banks | sieve-covered | certified by a grid q>14 | greatest first successful q |
|---:|---:|---:|---:|---:|
|20|77,520|6,084|6,084|25|
|22|497,420|31,471|31,471|26|
|24|2,496,144|184,757|184,757|27|
|25|5,200,300|303,810|303,810|32|
|26|10,400,600|786,553|786,553|32|

At B=26 the complete first-success denominator histogram over sieve survivors is:
15:108102; 16:168610; 17:169581; 18:46979; 19:134097; 20:37569; 21:49517; 22:25276; 23:27496; 24:3421; 25:10388; 26:2940; 27:2224; 28:316; 31:35; 32:2. Missing bins are zero.

The two banks first requiring denominator 32 are

    {1,2,5,7,9,10,11,13,14,19,23,24,25}
    {1,4,5,7,9,10,11,13,14,19,23,24,25}.

Both admit t=11/32, with first bank exactly two safe 32-grid numerators (11,21), second four (11,15,17,21). No denominator <=31 works for either because the exact smaller grids were exhausted. These two are a sharp obstruction to limiting this particular universal bounded certificate to denominator 31.

## Reproducible exact verifier

```js
const n=14, B=26, req=[8,9,10,11,12,13,14];
let total=0,sieve=0,cert=0,remaining=0,dist={},late=[];
function visit(v,start){
 if(v.length===13){
   total++;
   if(!req.every(q=>v.some(x=>x%q===0)))return;
   sieve++;
   let best=null;
   for(let q=15;q<=2*B;q++){
     for(let a=1;a<q;a++){
       if(v.every(x=>n*Math.min(x*a%q,q-x*a%q)>=q)){best=[a,q];break}
     }
     if(best)break
   }
   if(!best){remaining++;return}
   cert++;dist[best[1]]=(dist[best[1]]||0)+1;
   if(best[1]===32)late.push(v);
   return
 }
 for(let x=start;x<=B-(12-v.length);x++)visit([...v,x],x+1)
}
visit([],1);
console.log({total,sieve,cert,remaining,dist,late});
```

The actual B=26 replay also used reflection to stop after half the numerators plus one; this only removes equivalent reflected tests, and all comparisons are integers. The two late banks were recovered independently by enumerating subsets of the 32-grid safe speed masks and eliminating every prior denominator mask.

Conclusion: every distinct positive 13-speed bank with maximum <=26 is certified. A primitive counterexample must have maximum >=27. No global speed bound has been shown here, and no claim of improving the published global computational record is made.

## Audit of the condition list

The full absolute resonance necessary condition is now rigorous by [S550o](https://github.com/eliottcassidy2000/each-problem/commit/2692fe089f46b7273c65ffb06c77c2277eadf0c9). But pairwise energy is not full energy, 'short pairwise resonance <=6' is not implied by high full energy, and the script's pair-energy proxy cannot be labeled necessary without a separate proof. The CRT condition is that at least one class blocks each time, not that all classes do. Ordinary proximity does not imply a half-turn tie. Commensurability is automatic for integer speeds; primitive normalization is WLOG; none supplies a new independent restriction by itself. The actual first moment at n=14 is 13/7, not 12/7. The bounded-speed exclusion above does not require any of the unproved conditions.

Archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [literal bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [first-return isolated regime](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's [marked high-threshold multi-apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/45ce529d0259f658bff20562dae75fc6083c937d) supplies a structural shortcut for a different family; the present census is a literal finite certificate, not a general LRC proof.
