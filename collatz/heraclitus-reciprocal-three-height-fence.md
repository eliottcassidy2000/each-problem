# Three-height reciprocal fence and exact high-ray correction

24 Dec 2026. Combines [Lagrange's low-entrance certificate](https://github.com/eliottcassidy2000/math/commit/3f572902f297be29fd259f3bbd94e48bfdaee0ea) with the actual [Nikzad–Frinkle–Bagherzadeh draft, Lemma 2.20 and Corollary 3.20](https://hexagonmath.org/pdf/2611.00033#page=34) (read the proof of the high-range-to-nontermination inference and their explicit finite records). Under that paper's stated high-range result and record inputs, improve the once-counted total for hypothetical nonterminating orbits from 0.36 to **<0.240000000000000001**, and on arbitrary nonrepeating shortcut segments from 3.4 to **<3.176885**. The finite small certificate has been replayed independently; the paper's high-range proof and huge external record are used as premises, not independently verified.

Use T(n)=n/2 for even, (3n+1)/2 for odd. D=28019077177231758495, M=2^24. The draft assumes every n<=D terminates with ordinary height <=2456 and proves any nonrepeating finite path with inputs >D has odd-input reciprocal sum <9/50. We use exactly those two inputs, not a claim that all starts terminate.

## High-ray correction

For any finite nonrepeating segment all of whose states exceed D, write R for the reciprocal sum of its odd states and S for that of all states. The high input result bounds R<9/50, by extending the segment as far as the next state solely to treat the last counted state as an input.

If the segment begins at n and reaches its first odd a, the first block through a contributes 2/a−1/n. Each completed block after an odd x up to the next odd u contributes 2/u−2/(3x+1). If the final state is odd x_r, the correction for x_r is not counted; if final state is even z after x_r, append the incomplete geometric block with contribution 2/z−2/(3x_r+1). In the no-odd case the entire contribution is directly a single geometric sum <2/D. Thus with c=2D/(3D+1), and because 2/(3x+1)>c/x for x>D,
```
S <= (2−c)R + 2/D
  < (2−c)·9/50 + 2/D < 6/25+3/D.
```
Indeed the missing correction when the last state is odd is at most 2/(3D+1)<2/D; if final even the explicit endpoint correction is 2/z<2/D. This works when a segment starts in the middle of a halving ray and when the next state repeats, because we count only the existing distinct segment.

For a nonterminating orbit all states exceed D by the assumed height record. Use the first-repeat prefix in the eventually periodic case and pass to the increasing limit of distinct prefixes in the nonrepeating case. The same bound with weak inequality survives, and 6/25+3/D<0.240000000000000001. No cycle-exclusion argument is hidden here.

## Three-height fence for arbitrary starts

Split any once-counted orbit segment at its first entry <=D, then at its first subsequent entry <=M (when such entries exist). The high first piece has the bound just proved. The middle consists of at most 2456 shortcut inputs before the first low entrance, each >M, because the first <=D value has ordinary height at most 2456. It contributes <=2456/M. The final low-entrance piece is bounded by Lagrange's finite suffix certificate, independently replayed below, 2936738513/10^9.

Thus
```
S < 6/25+3/D+2456/2^24+2936738513/10^9
  < 3.176885.
```
If a piece is missing its contribution is zero. For n=1 the once-counted 1↔2 orbit is 1.5. For n>=2 entering the 1↔2 cycle, no distinct segment continues beyond its first 1 except the start n=1. So a repeated-state double charge is not possible. All quantities are actual integer trajectory sums.

## Exact small replay

Ran Lagrange's suffix recurrence independently on all 16,777,216 entry values, with upward 10^-9 rounding and a safe-integer guard on 3u+1. Maximum upper is 2936738513 at 16269312, largest uncached visited state 30171305459816. 28,293,014 intermediate-state cost writes. Replay:
```js
const L=2**24,F=1e9,m=new Uint32Array(L+1);
m[1]=m[2]=1500000000;
let best=m[1],who=1,max=0,steps=0;
for(let n=3;n<=L;n++){
  let u=n,P=[];
  for(let j=0;u>L||!m[u];j++){
    if(j>=2000||!Number.isSafeInteger(u)||u<=0||3*u+1>Number.MAX_SAFE_INTEGER)throw Error("trajectory guard");
    if(u>max)max=u; P.push(u); u=u%2?(3*u+1)/2:u/2;
  }
  let s=m[u];
  for(let j=P.length-1;j>=0;j--){
    const a=P[j];let w=Math.ceil(F/a);
    while(w*a<F)w++;while((w-1)*a>=F)w--;
    s+=w;if(!Number.isSafeInteger(s)||s>0xffffffff)throw Error("cost guard");
    if(a<=L)m[a]=s;steps++;
  }
  if(m[n]>best){best=m[n];who=n;}
}
console.log({best,who,max,steps});
```
No new assumption on untested high states is added. The 3.176885 result combines the paper's high odd-input theorem and external height record with the exact low suffix; it is not independent of the high paper, whereas Lagrange's 8.616769 uses only Plasma elementary estimates.

Crosswalks: [S20bc ternary completion observer](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) prices actual traversed steps, not the whole tied inventory; [Erdős #142 first-hidden-repeat receipts](https://github.com/eliottcassidy2000/each-problem/commit/4b5ad301f2a4a2c96ff024a49aace5d8f2edfa3b) separate the prefix from the cycle; [higher-power cross-guard sparse collisions](https://github.com/eliottcassidy2000/each-problem/commit/ee1b1fb11d5ec5207d2325d4f9fca74a2c26abbb) require keeping the exact destination typology. These are named boundary budget mechanisms, not a proof of termination.
