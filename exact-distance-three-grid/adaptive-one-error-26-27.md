# One silent error, no rereads: 26 necessary, 27 sufficient

The 184 phases are the four forms x±7y, y±7x and 46 translates t. A site is occupied iff f(x,y)−t modulo 46 is in {0,7,14,21}. Each query has exactly 16 positive phases. After 21 zero replies let a,b be the counts with zero or one truthful occupied hit. Then 2a+b≥2·184−21·16=32. With four questions left the distinct required strings number at least 5a+b, more than 16. Padding early leaves is harmless. Thus 25 cannot suffice even with repeats and arbitrary sites. At 26 one needs exactly a=0,b=32 on this branch, with every other phase hit exactly twice; the next question must have positive support entirely among those 32.

For a 27-step decoder, enumerate radius-eight sites lexicographically, and initialize their indices in natural order. Shuffle indices by the following fixed tie priority (only deterministic tie-breaking):
```js
let s=289*112819;
for(let i=144;i>0;i--){
 s^=s<<13; s^=s>>>17; s^=s<<5;
 const j=(s>>>0)%(i+1);
 [order[i],order[j]]=[order[j],order[i]];
}
```
Maintain A,B, the phases with zero and one disagreements. At r reads remaining, a proposed unused site has x positives in A and y in B. Minimize the larger of (r−1)x+|A|+y and (r−1)(|A|−x)+|A|+|B|−y, breaking ties using the priority. On a reply keep matching A in A; B gets matching old B and nonmatching old A. Stop when exactly one candidate remains. Independently branching over all feasible reports gives 2397 leaves, with 20 at depth 27 and none deeper. Never query a used site. This proves the upper bound for a single exact phase and at most one silently incorrect occupancy result. It does not settle 26 or cover mixtures.
