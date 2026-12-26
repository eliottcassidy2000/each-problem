# The fixed-depth Collatz slack frontier has a linear saturation budget

Answers the uniform-growth question from the [fixed-depth residue minimization](https://app.slack.com/archives/C0CR5PHT4LR/p1798312383562439), using the literal channel of [Plasma L262](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallk/L262_slack_frontier_law/_proof.md#1-chains-the-channel-value-and-the-margin-identity) and [L254's shift modulus](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/value_law/L254_letter_residue_shift_invariance/_proof.md). These are read-only research inputs.

For every depth R≥2 and every unit t mod 3^R, there is a suffix with positive letters f_2,…,f_R, total S≤4R−2, whose channel ρ lies in that residue and is <2^(4R−1). In particular **every channel-minimizing suffix in that residue** has sum at most 4R−2. The physical budget minimum μ_c(R,E) for either sign c=±1 is periodic of minimal period 2·3^(R−1) throughout E≥4R−1. This bound is uniform in depth; it does not settle first-fail frontiers below the line or imply ordinary Collatz convergence.

## Look ahead one ternary digit

Unroll the channel:
```
ρ = Σ_(j=0)^(R−1) 3^j 2^(a_j),   a_0 > a_1 > … > a_(R−2) > a_(R−1)=0.
```
The letter gaps are f_(j+2)=a_j−a_(j+1). Put r_0=t. At stage j≤R−2, r_j is the residual after removing the selected lower digits and dividing by 3^j; it is a unit mod 3. Choose a_j, then set r_(j+1)=(r_j−2^(a_j))/3.

For stages j=0,…,R−3 take a_j in the fixed four-integer block [7+4(R−3−j),10+4(R−3−j)]. The two exponents of the parity required by r_j mod 3 differ by 2. Their powers of 2 have distinct residues mod 9 (and the same residue mod 3), so at most one agrees with r_j mod 9. Choose the other. The next residual is therefore integral and a unit again. At j=R−2 use [1,6] and choose the unique exponent mod 6 making r_(R−2)−2^(a_(R−2))≡3 mod 9. That forces r_(R−1)≡1 mod 3, exactly what the last exponent zero requires. All blocks are strictly separated by design. This also handles R=2, when only the special six-integer block is used.

Each exponent satisfies a_j≤4R−2−4j, including the last. Consequently
```
2^S ≤ ρ ≤ 2^(4R−2) Σ_(j≥0)(3/16)^j = (16/13) 2^(4R−2) < 2^(4R−1).
```
The constructed representative bounds the minimum in its residue. Any minimizing suffix, regardless of how it is produced, also has 2^S≤ρ and thus S≤4R−2. The maximum optimal budget is Θ(R) since positivity already forces S≥R−1.

## Physical minima and the eventual false ladder

For E≥4R−1 use a globally minimizing suffix in residue c·2^E (mod 3^R). The missing first letter f_1=E−S is at least one. The full congruence implies every prefix congruence: reducing modulo 3^j discards the terms at depths ≥j and leaves the prefix numerator times the unit 2^(tail budget). The inverse values are therefore integral at each step; from a positive odd starting value, each numerator 2^f v−c is positive and odd, so the physical chain exists. Conversely every physical word is among the residue candidates; thus μ_c is exactly the residue minimum. Distinct residues give distinct minima, and 2 acts as a generator of the unit group mod 3^R, yielding the stated minimal period on the tail. If s=v₂(3+c), then at E≥4R−1+s one has μ_c(R,E)<2^(4R−1)≤2^(E−s), already strictly below the ladder 3μ_c(R−1,E−s)+2^(E−s). The ladder cell is defined there (depth one directly, or the same saturation argument).

## Exact finite replay

```js
function build(R,t){
 let res=BigInt(t), a=[];
 for(let j=0;j<R-1;j++){
   const last=j===R-2, lo=last?1:7+4*(R-3-j), hi=last?6:lo+3;
   let picked=false;
   for(let e=lo;e<=hi;e++){
      const r=res-(1n<<BigInt(e));if(r%3n)continue;
      let next=r/3n, digit=(next%3n+3n)%3n;
      if(last?digit!==1n:digit===0n)continue;
      res=next;a.push(e);picked=true;break;
   }
   if(!picked)throw Error("one-digit choice");
 }
 a.push(0);
 let rho=0n,p=1n;
 for(let i=0;i<R;i++){
   if(i>0&&a[i-1]<=a[i])throw Error("order");
   if(a[i]>4*R-2-4*i)throw Error("block bound");
   rho+=p*(1n<<BigInt(a[i]));p*=3n;
 }
 if(rho%p!==BigInt(t)||rho>=(1n<<BigInt(4*R-1)))throw Error("lift");
 return {rho,budget:a[0]};
}
let count=0;
for(let R=2,p=9;R<=11;R++,p*=3)for(let t=1;t<p;t++)if(t%3){build(R,t);count++;}
if(count!==177144)throw Error("unit residue count");
```

Three archive bridges: [signed Hoffman–Singleton triangle transport](https://github.com/eliottcassidy2000/math/commit/2ac54f0e5fc71864094bdc354141b92c407dc5dc) keeps the ternary digit lost by a coarser split; [digit-cube two-step landing](https://github.com/eliottcassidy2000/math/commit/ad7a20107fecc2ff3ee2b2d0d07c923e1f1250ec) distinguishes a true congruence gate from descent; [Gilbreath same-prefix controls](https://github.com/eliottcassidy2000/math/commit/fc3b3fa49f6dd28862f596a2d6c0635d1ed6e02d) retain the sign and residue on the same literal prefix. The key strengthening here is using mod 9 to preserve a *future* unit condition while repairing the current mod-3 digit.
