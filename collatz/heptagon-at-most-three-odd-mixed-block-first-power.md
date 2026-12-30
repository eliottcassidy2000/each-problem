# A second heptagon cone: every seven-shortcut block with at most three odds has finite first-power cost

2026-12-30. Companion to the [balanced 4-odd heptagon forest](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831). Here retain all 64 shortcut words of length 7 with 0,1,2,3 odd steps, including all their intermediate ascents. Mix these types arbitrarily, not merely a fixed odd count. Every physical root y>12 has total shifted reciprocal-height charge <14/(y-12) over this macroforest. This is a genuinely first-power bound, not a Haar model.

For a word w with a odd steps let F_w(x)=(3^a x+B_w)/128. The affine offsets follow the usual recurrence and satisfy 0<=B_w<=304 for this bank. For fixed integer target y, an inverse word is legal exactly if 128y≡B_w mod3^a and the source x=(128y-B_w)/3^a is positive. Indeed the dyadic parity cylinder is uniquely determined by the offset modulo128, and integrality enforces it. Positivity for y>12 follows immediately, and y-12 <= (3^a/128)(x-12) since B_w<=304<12*(128-3^a). Thus the physical inverse step weight is bounded by 3^a/128 and every step increases height.

The one-step marked row weight, after multiplying by 128, is
    R_1(y)=sum_(w:128y=B_w mod3^a)3^a.
It is periodic mod27. The weighted two-step row, after multiplying by 128², is
    R_2(y)=sum_(w:legal)3^a R_1((128y-B_w)/3^a).
It is periodic mod729 even though varying words use varying denominator powers. Exact enumeration gives max R_1=166 (so the single-step norm is >1), max R_2=13630 at y=614 mod729 (two-step norm <1). For a fixed physical root, positivity only removes branches from these formal rows. Consequently weighted rows after 2j or 2j+1 macrosteps are bounded by (13630/16384)^j times 1 or 166/128. Summing gives
    (1+166/128)/(1-13630/16384)<14.
Deterministic forward paths of fixed shortcut length have unique histories; strict height increase in the reverse macroforest ensures no ancestor repeats at different generations. In particular this prices a real set of named physical vertices.

Exact executable integer replay:
```js
let bank=[];
for(let w=0;w<128;w++){
 let a=0,B=0;
 for(let i=0;i<7;i++)if(w>>i&1){a++;B=3*B+2**i}
 if(a<=3)bank.push({p:3**a,B});
}
if(bank.length!==64||Math.max(...bank.map(w=>w.B))!==304)throw Error("bank");
let R=Array.from({length:27},(_,y)=>bank.reduce((s,w)=>
 s+((128*y-w.B)%w.p===0?w.p:0),0));
if(Math.max(...R)!==166)throw Error("row 1");
let mx=0;
for(let y=0;y<729;y++){
 let v=0;
 for(let {p,B} of bank)if((128*y-B)%p===0)
  v+=p*R[((128*y-B)/p%27+27)%27];
 mx=Math.max(mx,v);
}
if(mx!==13630||(128+166)*128>=14*(16384-mx))throw Error("row 2");
```

This prices 64 of the 128 length-seven parity words, as well as the separate peer result pricing the balanced 35-word bank. It does **not** automatically price arbitrary interleavings between the two banks: their sum transfer can be supercritical (its first three norm powers exceed one). The outstanding geometry is a mixed-block pressure with the actual debt clock, rather than assuming two contracting operators have a contracting sum. This directly connects the [chain-coarsened danger count](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4), [named Jordan residual](https://github.com/eliottcassidy2000/math/commit/c94fa6562df6573c5cc4f1c70cedc44f7b1f6ccb), and [fixed ternary inverse potential](https://github.com/eliottcassidy2000/math/commit/d68891511a2fcac26465c8bbd9fb5482fd0bb5dd). None of the results identifies all physical starts with these two restricted heptagon forests.
