# Anti-aligned return matching: triple-core coverage and direct signed certificate

Companion to [Transfer 161–163](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331) and [Transfer 164–166](https://github.com/eliottcassidy2000/each-problem/commit/b95ee99b7abbe89fb7a2e5c57ae4586134848826). This gives a non-elimination **verification** of primitive survival of all 25 cross-shore double deletions. The finite chains were discovered by kernel elimination; they are now explicit and verify by signed cancellation and a common cocycle alone. It is not yet a conceptual five-return relation.

Use labels A=0..4, B=5..9, each cyclic tournament has steps +1,+2; returns b_{-i}->a_i (subscripts modulo 5). Independent opposite shifts preserve the board, so normalize the A deletion to 0. If the deleted B vertex corresponds to A-label k, and k=0 or +/-2, some directed triple C in A avoids both 0,k. Its matched B triple is directed with opposite cyclic order. Thus the six-vertex anti-aligned paired-triangle core embeds. Two copies (listed below) cover phases B5,B7,B8. For the other two phases B6,B9, use the same seven-vertex core: the A quadruple 1,2,3,4 and B directed triangle 5,7,8. This has two return arcs, and avoids both B6 and B9. The three templates below cover all five phases, with supports of size six, six and seven respectively. The first two are the same template under directed-triple relabeling.

In path strings, each digit is a physical vertex. The three signed cycles are:
```
+4967 -4917 -4173 -4136 -4167 -1679 +1649 -1349 -3967 +3917 -3417 -3491 +1796 -1396 -1736 +4736 -4796 +3679 -3649 -3479 -1364
+4968 -4918 -4182 -4126 -4168 -1689 +1649 -1249 -2968 +2918 -2418 -2491 +1896 -1296 -1826 +4826 -4896 +2689 -2649 -2489 -1264
+4185 +1278 +2478 +2485 -2385 -1238 +1235 +2457 +1257 +1385 +4157 +4178
```
Their signed boundaries are literally zero in the full regular 2-path module, so no forbidden-face issue remains.

Here is a common integer cochain on regular 3-path words (including forbidden words). Unlisted words have value zero.
+1:
```
0120 0125 0126 0127 0128 0130 0135 0136 0137 0140 0145 0160 0165 0170 0175 0176 0180 0185 0186 0187 0195 0196 0209 0253 0254 0259 0260 0261 0262 0263 0264 0265 0269 0270 0271 0272 0273 0274 0275 0276 0279 0282 0285 0289 0294 0308 0309 0364 0368 0407 0408 0409 0417 0418 0457 0607 0608 0609 0617 0618 0627 0657 0687 0708 0709 0718 0764 0768 0794 0798 0809 0853 0854 0859 0864 0873 0879 0894 0925 0926 0927 0930 0935 0936 0945 0965 0985 2135 2136 2185 2935 2936 2945 2965 2985 3125 3126 3127 3185 3264 3273 3279 3809 3853 3854 3859 3864 3873 3879 3894 3925 3926 3927 3945 3965 3985 4120 4125 4126 4127 4128 4135 4136 4137 4140 4160 4175 4176 4180 4185 4186 4187 4195 4196 4264 4273 4279 4340 4350 4364 4368 4685 4718 4740 4750 4764 4768 4780 4790 4794 4798 4809 4853 4854 4859 4864 4873 4879 4894 4925 4926 4927 4935 4936 4985 5125 5126 5127 5130 5135 5136 5185 5264 5273 5279 6125 6126 6127 6135 6136 6185
```
-1:
```
0101 0102 0151 0152 0238 0247 0248 0347 0747 0838 0847 0848 2025 2026 2027 2325 2326 2327 2425 2426 2427 2525 2526 2527 2625 2626 2627 2725 2726 2727 2825 2826 2827 3030 3035 3036 3070 3230 3235 3236 3238 3247 3248 3435 3436 3535 3536 3635 3636 3735 3736 3830 3835 3836 3838 3847 3848 4030 4045 4065 4070 4230 4238 4245 4247 4248 4306 4307 4345 4347 4545 4565 4706 4707 4745 4747 4830 4838 4845 4847 4848 5238 5247 5248
```
It vanishes on the raw boundary of **every** allowed regular 4-path of the full anti-aligned board, hence certainly on B3. Its evaluations on the three cycles are -1,-1,+1 respectively. As each cycle lies in the relevant deletion and evaluates to a unit, its image is a primitive nonzero class in the parent lattice over Z and survives over every field. Together with the existing independent rank-one theorem this yields the claimed isomorphism on each card, but this certificate alone does not assert the upper bound on each card's H3 rank.

## Direct verification (no row reduction, ranks or division)
```js
const plus="0120 0125 0126 0127 0128 0130 0135 0136 0137 0140 0145 0160 0165 0170 0175 0176 0180 0185 0186 0187 0195 0196 0209 0253 0254 0259 0260 0261 0262 0263 0264 0265 0269 0270 0271 0272 0273 0274 0275 0276 0279 0282 0285 0289 0294 0308 0309 0364 0368 0407 0408 0409 0417 0418 0457 0607 0608 0609 0617 0618 0627 0657 0687 0708 0709 0718 0764 0768 0794 0798 0809 0853 0854 0859 0864 0873 0879 0894 0925 0926 0927 0930 0935 0936 0945 0965 0985 2135 2136 2185 2935 2936 2945 2965 2985 3125 3126 3127 3185 3264 3273 3279 3809 3853 3854 3859 3864 3873 3879 3894 3925 3926 3927 3945 3965 3985 4120 4125 4126 4127 4128 4135 4136 4137 4140 4160 4175 4176 4180 4185 4186 4187 4195 4196 4264 4273 4279 4340 4350 4364 4368 4685 4718 4740 4750 4764 4768 4780 4790 4794 4798 4809 4853 4854 4859 4864 4873 4879 4894 4925 4926 4927 4935 4936 4985 5125 5126 5127 5130 5135 5136 5185 5264 5273 5279 6125 6126 6127 6135 6136 6185".split(" "), minus="0101 0102 0151 0152 0238 0247 0248 0347 0747 0838 0847 0848 2025 2026 2027 2325 2326 2327 2425 2426 2427 2525 2526 2527 2625 2626 2627 2725 2726 2727 2825 2826 2827 3030 3035 3036 3070 3230 3235 3236 3238 3247 3248 3435 3436 3535 3536 3635 3636 3735 3736 3830 3835 3836 3838 3847 3848 4030 4045 4065 4070 4230 4238 4245 4247 4248 4306 4307 4345 4347 4545 4565 4706 4707 4745 4747 4830 4838 4845 4847 4848 5238 5247 5248".split(" ");
const f=new Map([...plus.map(w=>[w,1]),...minus.map(w=>[w,-1])]);
const chains=["+4967 -4917 -4173 -4136 -4167 -1679 +1649 -1349 -3967 +3917 -3417 -3491 +1796 -1396 -1736 +4736 -4796 +3679 -3649 -3479 -1364","+4968 -4918 -4182 -4126 -4168 -1689 +1649 -1249 -2968 +2918 -2418 -2491 +1896 -1296 -1826 +4826 -4896 +2689 -2649 -2489 -1264","+4185 +1278 +2478 +2485 -2385 -1238 +1235 +2457 +1257 +1385 +4157 +4178"];
const E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==((Math.min(i,j)+Math.max(i,j)-5)%5===0));
function bd(w){let m=new Map();for(let j=0;j<w.length;j++){let q=w.filter((_,k)=>k!==j);if(q.some((x,k)=>k&&q[k-1]===x))continue;let k=q.join("");m.set(k,(m.get(k)||0)+(j%2?-1:1))}return m}
let n=0;function gen(w){if(w.length===5){n++;if([...bd(w)].reduce((s,[k,v])=>s+v*(f.get(k)||0),0)!==0)throw Error("cochain");return}for(let i=0;i<10;i++)if(!w.length||E(w.at(-1),i))gen([...w,i])}gen([]);
const evals=[];for(const s of chains){let d=new Map(),e=0;for(const t of s.split(" ")){let a=t[0]==="+"?1:-1,w=t.slice(1),v=[...w].map(Number);if(!v.slice(1).every((x,i)=>E(v[i],x)))throw Error("path");for(let [k,b] of bd(v))d.set(k,(d.get(k)||0)+a*b);e+=a*(f.get(w)||0)}if([...d.values()].some(Boolean)||Math.abs(e)!==1)throw Error("cycle");evals.push(e)}
console.log(n,evals); // 2880, [-1,-1,1]
```
The 21-term six-core and 12-term seven-core explicitly break the forbidden pure-product limitation: one need not solve the full 8-vertex card or retain every return pair. Next: compress the 265 signed cochain entries via the cyclic matched-pair differences, or derive the alternating path equations directly.

Archive bridges: S51b bad-edge projection loses rank, S51c normalized flipped-board cocycle, S51d hidden lift dimension. The proof uses the full raw face rows as in the live signed replay. Scope is the reversed perfect matching.
