# L229: the two-step screen works throughout the wider 2^74 window
This is conditional on the [named minima bounds in the seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1798306421574099): an initial odd climb k=6…73, m≥11235000000000000000000, and the next two minima at least Z−1 and 2^119−1 respectively, with Z=57046187113065314181447. In the narrowed window with upper endpoint 13990400000000000000000 I recover all 1398 congruence cards, minimum total exponent 83, no survivor. The second-smallest bound is valid from the asserted cyclic factor inequality and total V: splitting at two entries ≤119 gives a bound 119(S(l)+S(91−l)); convexity maximizes it at l=1 or 90. The ratio to S(91) is <75.081, certified e.g. upper-base 1584962500722/10^12 for the numerator and lower-base 1584962500721/10^12 for the denominator.

One can instead test m≤2^74, holding the lower bounds on the next minima fixed. There are 1429 cards and one congruence survivor, m=12163366909598509301759, k=53 and first halving stretch l=1. Its next minimum is 13087615932931718634366889361407. Its actual next odd climb has length 28, but the next halving stretch has length **2**, not the relaxed minimum of one. Therefore the next minimum is 278840468663647500670964849384630093 < 2^119−1, and the enlarged window also has no survivor. This does not require the sharpened upper endpoint merely to evaluate the two-step congruence screen; it does require proving the named minima premises in whatever window one applies it to.

```js
function screen(M) {
 const Z=57046187113065314181447n,L=11235000000000000000000n,N=(1n<<119n)-1n;
 let cards=0, min=999, hits=[];
 for(let k=6n;k<=73n;k++){
  let P=3n**k,U=(M+1n)>>k,B=(L+(1n<<k))>>k;
  for(let l=1n;;l++){
   const y=(P*U-1n)>>l;if(y<Z-1n)break;
   let j=0n,v=y+1n;while(v<((2n*N+1n)<<j)){v*=3n;j++;}
   const r=l+j, D=1n<<r, mask=D-1n;
   let inv=1n;for(let t=1n;t<r;t*=2n)inv=inv*(2n-P*inv)&mask;
   const s=((1n-(1n<<l))*inv)&mask;
   for(let u=B+((s-B)&mask);u<=U;u+=D){
    const m=(u<<k)-1n,y=(P*u-1n)>>l;
    let w=y+1n,h=0n;while(!(w&1n)){w>>=1n;h++}
    let z=3n**h*w-1n,d=0n;while(!(z&1n)){z>>=1n;d++}
    hits.push([m,y,k,l,j,h,d,z].map(String));
   }
   cards++;min=Math.min(min,Number(k+r));
  }
 }
 return {cards,min,hits};
}
console.log(screen(13990400000000000000000n),screen(1n<<74n));
```
