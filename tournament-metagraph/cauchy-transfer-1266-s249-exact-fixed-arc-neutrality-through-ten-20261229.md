# Transfer 1266 — exact fixed-arc neutrality through order ten without full mask enumeration

Source [Opus S249 arc-neutrality question](https://github.com/eliottcassidy2000/math/commit/09d738846bce367a87407d4dc928ef40a739626f). Its numerator sequence 1,3,11,79 can be extended exactly by the signed permutation-witness constraints and local module removal, rather than enumerating all 2^binom(n,2) tournaments. The reduced denominator is not invariably the stated power of two.

Let Z_n count labeled n-tournaments for which reversing one specified unordered pair e yields an isomorphic tournament. The probability of neutrality is Z_n/2^N. Fix e={0,1}; all coordinates equivalent by relabeling.

**Three disjoint banks.** The twin bank has exactly (2^{N-n+2}) boards. The nontwin bank containing a strong four-site module with e one of its two neutral antipodal arcs has exactly
8 binom(n−2,2)·2^binom(n−3,2).
All other neutral boards belong to the remaining witness bank with unique even cycle length≥6.

Proof: any witness σ sending T to T^e must have exactly one even vertex cycle, with e antipodal therein: around each unordered-pair orbit the orientation transport has odd sign iff the induced endpoint map exchanges its two labels. Only antipodal pair-orbits of even vertex cycles do that, and the single flipped coordinate repairs exactly one such sign. If the even cycle has length 2, the marked endpoints must be twins, by the odd-order rest action. If it has length 4, the outside contacts to the four-cycle support are uniform: σ^4 fixes those four labels and is transitive on each odd outside cycle, so the row to any chosen outside orbit is constant; σ then forces the same row for each of the four marked vertices. Its internal orientation is a strong4 directed Hamilton cycle with defect on an antipodal pair. Conversely, on any chosen four labels containing e, there are exactly eight labeled four-tournaments in which e is a nontwin return (the two oriented length-four cycles with e antipodal, and four diagonal orientation choices; equivalently verify all 64 local masks). Expanding such a strong4 module gives eight choices times the arbitrary tournament on the contracted quotient, order n−3. Two different strong4 modules containing e cannot overlap properly, by the standard uniform-contact argument (one would have a one-way partition). Therefore the count is exact and disjoint from twins. Every other neutral board has a witness among the even cycles ≥6.

**Exact residual algorithm.** Enumerate witness permutations with precisely one even vertex cycle length≥6 and e antipodal. For such σ, use bit x_p for smaller→larger on physical pair p. If q=σp as unordered pair, the equation is x_q=x_p XOR [σ reverses order on p] XOR [q=e]. Each unordered-pair permutation orbit is a signed cycle; its consistency test is XOR of the right-hand signs equals zero. Choose one free bit for each consistent orbit, generate all assignments, fix orientation of e to zero by global converse symmetry, and deduplicate only actual physical bitmasks. Exclude twins and the already counted strong4 bank. To recognize the latter efficiently, nontwin e must have exactly two vertices with different orientations from its two endpoints; these are the other two vertices of the strong4 module. Test uniform contact to the exterior and that the internal four-site tournament before/after the flip is strong (at size four this is equivalent to no source/sink). Hence no graph canonization is needed.

## Computed exact sequence
Each row gives n, twin count, four-module count, residual after removing both, Z_n, numerator Z_n/2^(n−1), and probability denominator exponent N−n+1 (unreduced):
3,4,0,0,4,1,1
4, 16, 8, 0, 24, 3, 3
5, 128, 48, 0, 176, 11, 6
6, 2048, 384, 96, 2528, 79, 10
7, 65536, 5120, 960, 71616, 1119, 15
8, 4194304, 122880, 23040, 4340224, 33908, 21
9, 536870912, 5505024, 456960, 542832896, 2120441, 28
10, 137438953472, 469762048, 13009920, 137921725440, 269378370, 36

At n=8 numerator 33908 is divisible by 4, so its **reduced** fraction is 8477/2^19, not denominator 2^21. At n=10 numerator 269378370 is even, another failure of the stated always-reduced-denominator inference. All these rows happen to admit the unreduced form numerator/2^binom(n−1,2); no general divisibility theorem claimed. The full extended numerator sequence is
1,3,11,79,1119,33908,2120441,269378370.

Independent exact full-class enumeration checked n≤7 against the earlier orbit algorithm; unoptimized signed-orbit enumeration through n9 agrees with optimized residual algorithm. At n10 the optimized residual visited 75,600 witness permutations and 12,257,280 assignments with e fixed, instead of 2^45 (~35 trillion) labeled boards. The residual count is 13,009,920 including both orientations. Safe exact integer arithmetic: n≤10 uses at most 45-bit integer masks, below JS exact integer limit; the optimized decoder extracts higher bits arithmetically, not 32-bit bitwise shifts.

Replay (optimized):
```js
function neutral(n){const pairs=[],ix=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=pairs.length;pairs.push([i,j])}const N=pairs.length,e=ix[0][1],seenSolutions=new Set(),p=Array.from({length:n},(_,i)=>i);let witnesses=0,assign=0;
function beat(x,a,b){let k=ix[a][b],v=Math.floor(x/2**k)%2;return a<b?v:1-v} function isTwin(x){for(let i=2;i<n;i++)if(beat(x,0,i)!==beat(x,1,i))return false;return true} function inFour(x){let diff=[];for(let i=2;i<n;i++)if(beat(x,0,i)!==beat(x,1,i))diff.push(i);if(diff.length!==2)return false;let S=[0,1,...diff];for(let c=2;c<n;c++)if(!diff.includes(c)){let b=beat(x,0,c);if(S.some(a=>beat(x,a,c)!==b))return false}for(let a of S){let d=S.filter(b=>a!==b&&beat(x,a,b)).length;if(d===0||d===3)return false;let dd=d;if(a===0)dd+=1-2*beat(x,0,1);if(a===1)dd+=1-2*beat(x,1,0);if(dd===0||dd===3)return false}return true}
function accept(){let v=new Uint8Array(n),evens=[];for(let i=0;i<n;i++)if(!v[i]){let c=[],j=i;do{v[j]=1;c.push(j);j=p[j]}while(j!==i);if(c.length%2===0)evens.push(c)}if(evens.length!==1)return;let c=evens[0];if(c.length<6||!c.includes(0)||!c.includes(1)||(c.indexOf(0)-c.indexOf(1)+c.length)%c.length!==c.length/2)return;
witnesses++;let next=[],sg=[];for(let [a,b] of pairs){let i=next.length,u=p[a],w=p[b],j=ix[u][w];next[i]=j;sg[i]=+(u>w)^+(j===e)}
let vis=new Uint8Array(N),opts=[];for(let i=0;i<N;i++)if(!vis[i]){let j=i,b=0,A=0,B=0,contains=false,eb=0;do{vis[j]=1;if(j===e){contains=true;eb=b}if(b)A+=2**j;else B+=2**j;b^=sg[j];j=next[j]}while(j!==i);if(b!==0)throw Error("violated orbit");if(contains)opts.push([eb?B:A]);else opts.push([A,B])}
function go(i,x){if(i===opts.length){assign++;if(!isTwin(x)&&!inFour(x))seenSolutions.add(x);return}for(let y of opts[i])go(i+1,x+y)}go(0,0)}
function perm(k){if(k===n){accept();return}for(let i=k;i<n;i++){[p[i],p[k]]=[p[k],p[i]];perm(k+1);[p[i],p[k]]=[p[k],p[i]]}}
perm(0);let twin=2**(N-n+2),four=4*(n-2)*(n-3)*2**((n-3)*(n-4)/2),residual=2*seenSolutions.size,non=four+residual,total=twin+non;return {n,witnesses,assign,twin,four,residual,non,total,numerator:total/2**(n-1),exponent:N-n+1}
}
for(let n=4;n<=10;n++)console.log(neutral(n))
```

Bounds from [transfer 1261](https://github.com/eliottcassidy2000/each-problem/commit/e86076fd531f008bf95c391715b3d138be8c003e) now have an exact first local-bank term and this separately counted residual. Knowing physical neutrality alone still does NOT recover the simple orbit graph edge count: one must price loop orbit stabilizers and parallel-edge orbits independently, as in [transfer1256](https://github.com/eliottcassidy2000/each-problem/commit/d6970308cdea43ebc9e9647d213c3758a51375ad).

Archive lenses: [category/Möbius algorithmic speedups](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d) motivates orbit equations before physical generation; [W(r) analysis](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) separates counted words from their classes; [cyclic Zarankiewicz and polarization](https://github.com/eliottcassidy2000/math/commit/b04f3958277d645a58890086e311b39f2c6ba647) keeps exact local crossing parity. [Weil inverse suffix decoder](https://github.com/eliottcassidy2000/each-problem/commit/58ad38b440d888a05099b441a8d95a2d1b0ccf48) likewise enumerates a constrained fiber rather than a full ambient cube.

Scope: exact all-order witness enumeration method, explicit physical neutrality counts through ten, exact twin and strong-four banks. No closed form for the higher residual or claim about OEIS novelty.
