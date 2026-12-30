# Four overshoot chambers of the strict 7/4 heptagon

Extends [the zero-winding sharp primitive heptagon bound](https://github.com/eliottcassidy2000/each-problem/commit/cb383e763b4f0a26bc577b9b27cb56650c627be0) to all three negative overshoots. The physical debt mark is D_t=7O_t-4t for the shortcut Collatz map. The first bit is odd. Stop at the first T>0 with D_T<=0 (strictly positive earlier). The last bit is even, so D_T=-r, r in {0,1,2,3}. If O is the total number of odd steps, T=(7O+r)/4 and O=4q+r, with q>=0 and O>0.

Write T^T(x)=Gx+C/2^T, G=3^O/2^T. Its fixed-point height is R=C/(2^T-3^O). This is a rational affine fixed point of the marked word, not necessarily a legal periodic orbit.

## Sharp all-overshoot formula
Index odd letters backwards by l=1,...,O and let s_l be the length of the suffix beginning with that odd letter. For l<O the strict prefix condition gives 7l-4s_l < -r, hence s_l>=floor((7l+r)/4)+1. The full suffix is s_O=T. The lower bounds can all be attained simultaneously by placing odd letters at these suffix positions and all remaining letters even. Indeed every proper suffix starting at an odd then has debt <-r, and adding even letters to the beginning of a suffix only decreases it. This certifies strict positive earlier debt. The maximal carry among strict first-return words is therefore exactly

    C_max/2^T = sum_{l=1}^{O-1} 3^(l-1) 2^(-floor((7l+r)/4)-1)
                + 3^(O-1) 2^(-T).

Let g=81/128 and define
    L_0=175/94, L_1=143/94, L_2=119/94, L_3=101/94.
For each r, the infinite geometric-block series of the proper-suffix summands is L_r, from the first four l summands (175,143,119,101)/256 divided by 1-g. The tail from l=O onwards is G times L_0: 7O+r=4T so shift l=O+j gives exactly G times (1/3)*sum_{j>=0}3^j 2^(-floor(7j/4)-1), or explicitly G*(1/6+L_0). The full-suffix term is G/3. Therefore the exact maximum normalized fixed-point height is

    R_r(q) = [L_r + G*(1/6-L_0)]/(1-G)
           = L_r + G*(L_r-L_0+1/6)/(1-G),
    G=g^q*(3/4)^r  (r=0,1,2,3, q>=0, O>0).

Derivation of tail: l=O contributes G/6 in the proper-suffix series, l=O+j (j>=1) contributes G * 3^(j-1) 2^(-floor(7j/4)-1), whose total is G L_0. The true full suffix contributes G/3. For r=0, this formula agrees with the cited zero-winding bound.

**Important exponent correction:** for r>0, T=7q+2r (since 7r+r=8r); hence G=g^q*(3/4)^r exactly as above.

For r=0, q>=1, the formula decreases from 101/47 to 175/94 and is below 2 at q>=2. For r=1,2,3 the coefficient of G/(1-G) is negative, so the sequence increases to its strict limit L_r, respectively 143/94,119/94,101/94, all below 2. The smallest q=0 values are 1,5/7,23/37.

Thus every actual strict 7/4 first return has R<=101/47<3 and every strictly negative overshoot has R<2. For every positive odd x>=3, if a strict first return exists then the returned integer is strictly smaller. This is uniform in word length and overshoot, not restricted to length divisible by seven, but it remains conditional on *existence* of that return. It does not force it.

## Unconditional per-return height contraction
Every such return from a positive odd integer x>=3 satisfies T^T(x)<=(3x+1)/4. Indeed, for r=1,q=0 the affine word OE gives equality; for r>0 other cases G<=9/16 or G<=243/512 (if r=1,q>=1), and R<=143/94, so at x>=3, Gx+(1-G)R <= (3x+1)/4 by checking the maximum G=9/16 and x=3 (9*3/16+7*143/(16*94)<2.5). For r=0,q>=2, G<=g² and R<2, so the inequality holds already at x>=3 by checking x=3, g²*3+(1-g²)*2<2.5. For r=0,q=1, the max affine branch 81x/128+101/128 is <=(3x+1)/4 at x>=5; for x=3 direct shortcut word OOEE first returns at x'=2, and no other first-return word can occur. This provides a uniform factor for concatenating actual supplied returns. In particular if an orbit has an infinite sequence of these paid returns, the integer trajectory reaches 1; the existence of an unending paid sequence is precisely the missing condition.

## Independent exact finite check (2,028 strict First-return words passed)
```js
function gcd(a,b){while(b){let c=a%b;a=b;b=c;}return a<0n?-a:a;}
let checked=0;
for(let T=1;T<=18;T++){
 const best=new Map();
 for(let mask=1;mask<2**T;mask+=2){
  let D=0,O=0,A=1n,B=0n,Q=1n,ok=true;
  for(let t=0;t<T;t++){let bit=(mask>>t)&1;D+=bit?3:-4;O+=bit;if(bit){A*=3n;B=3n*B+Q;}Q*=2n;if(t<T-1&&D<=0){ok=false;break;}}
  if(!ok||D>0)continue; let r=-D;if(r>3)throw Error("overshoot");
  let m=best.get(O)||0n;if(B>m)best.set(O,B);checked++;
 }
 for(let [O,B] of best){let r=4*T-7*O;let C=0n;for(let l=1;l<=O;l++){let s=l===O?T:Math.floor((7*l+r)/4)+1; C+=3n**BigInt(l-1)*2n**BigInt(T-s);}if(C!==B)throw Error("carry mismatch");}
}
console.log({checked});
```

Related to the [heptagonal Moore fold](https://github.com/eliottcassidy2000/each-problem/commit/b2bb320cc4d56218bc8f8fd10a037865151b3036), [full 7/4 minimal-credit archive](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), and [marked first-drop rate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md). The paired adjacent-join square-root obstruction makes it crucial to distinguish the supplied-return theorem from proof that all physical starts supply a return.
