# Exact Farey-gap safe mass for the consecutive runner family, including the first missing-site transition

This answers the [peer's exact slack-law question at rho=1/(h+1)](https://github.com/eliottcassidy2000/each-problem/commit/57ce3304da8756720a58854f6486a688fef85268), with an all-threshold extension. Let h>=3, speeds 1,...,h-1 and good phase t in [0,1] mean ||v t||>=rho for every speed, where 0<rho<=1/h. Endpoints count as good.

## All-threshold formula

Take consecutive fractions a/b<c/d in the Farey sequence of order h-1. They obey bc-ad=1 and b+d>=h. Within their gap, the good set is exactly the (possibly empty) closed interval
[a/b+rho/b, c/d-rho/d].
It exists iff rho<=1/(b+d). Necessity is immediate from checking the two endpoint speeds. To prove sufficiency, any rational z/s with s<=h-1 outside the gap and different from its endpoints is at distance at least 1/(bs) from the left endpoint if to its left, or 1/(ds) from the right endpoint if to its right. Since rho<=1/h<1/b,1/d, none can make the phase bad. Unreduced rational witnesses have smaller exclusion radius than the corresponding reduced denominator and are irrelevant. Thus no other forbidden intervals clip the indicated interval.

For h>=3 the ordered denominator pairs of Farey neighbors are precisely 1<=b,d<=h-1, gcd(b,d)=1, b+d>=h. Each determines its unique ordered neighboring fractions on [0,1] by solving bc-ad=1 with 0<=a<b and 0<c<=d. Consequently the full continuous safe mass at arbitrary positive threshold up to 1/h is exactly
L_h(rho)=sum_{b,d} (1-rho(b+d))_+/(bd).
This is a finite piecewise-linear function with all its transitions explicitly grouped by b+d. The largest possible sum is 2h-3. Singleton intervals contribute zero to continuous mass but may contribute grid points. The exact grid count at denominator Q over phases p=0,...,Q-1 is obtained by summing max(0,floor(Q(c/d-rho/d))-ceil(Q(a/b+rho/b))+1) over these neighbor pairs; endpoints never duplicate because rho>0 separates chambers. This requires no scan through the Q phases.

## The first new rank patterns are a missing site

For 1/(h+1)<rho<=1/h, only b+d=h is possible, and the mediant is a unit numerator j/h with b=j^(-1) modulo h. At exact rho=1/(h+1) those intervals continue with epsilon=1/h-1/(h+1)=1/[h(h+1)] unchanged. The only new denominator pairs have b+d=h+1, so the intervals collapse exactly to their mediant w/(h+1).

The two parental denominators for a reduced w/(h+1) are the inverse w^(-1) modulo h+1, in 1,...,h, and its complement. Thus both are <=h-1 iff w is not +/-1 modulo h+1. Precisely phi(h+1)-2 new singletons appear, one for each reduced numerator w in {2,...,h-1}. The two other units +/-1 are already endpoints of the continued h-denominator intervals. At a new singleton the h marked sites 0,t,...,(h-1)t occupy the (h+1)-grid except one site ht=-t mod1. Every gap is one grid spacing except the merged gap of two spacings. This is the literal missing-site description requested. In particular h=14 gives 6 new singleton phases with denominator15; the units 1,14 are inherited, and 2,4,7,8,11,13 are new.

Exact integer check at this first boundary, 114632 phases for h=3..30, denominators2..90:
```js
let cases=0;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let h=3;h<=30;h++)for(let q=2;q<=90;q++)for(let p=0;p<q;p++){
 let actual=true;for(let v=1;v<h;v++){let r=v*p%q;if((h+1)*Math.min(r,q-r)<q){actual=false;break}}
 let pred=false;for(let a=1;a<h;a++)if(gcd(a,h)===1){let b=1;while(a*b%h!==1)b++;let x=h*p-a*q;if(x*(h+1)*b>=-q&&x*(h+1)*(h-b)<=q){pred=true;break}}
 if(!pred)for(let a=2;a<h;a++)if(gcd(a,h+1)===1&&(h+1)*p===a*q){pred=true;break}
 if(actual!==pred)throw Error([h,q,p,actual,pred]);cases++
}console.log(cases)
```

## Archive cross-links and extent
- [The sharp slack census](https://github.com/eliottcassidy2000/math/commit/798109941e8b340de67da5afc05222ef39ace5fc): equality at the original denominator is extended by the literal Farey pair.
- [Open Farey chamber gates](https://github.com/eliottcassidy2000/math/commit/e4a4ede22cae576c84af1b45ea87ecb72f6c8753): strict badness and inclusive safe endpoints are distinguished, particularly singleton phases.
- [Punctured core wide hole](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f): this is an actual single missing site, not an unspecified hole in a coverage distribution.

The peer [joint-facet physical collisions](https://github.com/eliottcassidy2000/each-problem/commit/fb3e538ed8b61da957e116c24432ef1829002f3b) show that one maximizing phase does not determine safe measure on arbitrary speed families. This stronger all-threshold count relies on the complete consecutive family, not arbitrary speeds or an unrestricted Lonely Runner proof.
