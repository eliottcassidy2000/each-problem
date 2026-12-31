# S68 transfer: exact opposite-extremity components for two odd tighteners

Source: [opus 2026-07-04 S68, THM-615 Lemma 4](https://github.com/eliottcassidy2000/math/commit/d45dd84b8f77314e1e943876cbb1cc1bd777b21f). The archived width proof uses the odd parity of the opposite-mode center numerator. The exact gcd and all its odd offsets yield the complete component deck, including a sharp maximum over every pair of odd speeds.

For positive odd a<=b, g=gcd(a,b), 0<h<1/4, define B_h on the time circle by:
    (||at||<h AND ||bt||>1/2-h) OR (||bt||<h AND ||at||>1/2-h).
This is precisely the strict folded failure set: neither t nor t+1/2 makes both gates at least h. Indeed adding 1/2 changes each norm x to 1/2-x, and for both times to fail at least one gate must be low and at least one high; h<1/4 makes these opposite gates.

## Exact component law

For every positive odd m with gm/(2ab)<h/a+h/b, B_h has exactly 4g components contributed by that signed center separation, each of length
    ell_m = min(2h/b, h/a+h/b-gm/(2ab)).
There are no others. Here components mean open intervals on the circle, and equality in the cutoff gives no component.

Proof: for one mode the centers are l/a and (2k+1)/(2b). Their differences equal g times an odd residue divided by 2ab. In one full turn every odd residue modulo 2ab/g occurs exactly g times: the map (l,k) -> 2Bl-(2k+1)A modulo 2gAB with A=a/g,B=b/g, is a translate of a homomorphism onto the even residues, because gcd(A,B)=1. Domain size ab and image size ab/g. The permitted circular displacement is strictly less than h/a+h/b<1/2, so each positive magnitude m gives two distinct signs, each with g realizations. Overlap of two intervals of half-width h/a and h/b at that distance has exactly the stated length (full smaller interval or partial contact). Within each mode arcs of either gate are disjoint, and different modes are separated because h<1/4. Translation by 1/2 swaps modes, doubling 2g to 4g. This proves both count and width, without continuous approximation.

Thus the maximum bad-component width is exactly max(0,min(2h/b,(h(a+b)-g/2)/(ab))). At threshold h=1/12 it is
    max(0,min(1/(6b),(a+b-6g)/(12ab))).
If U is any positive integer core, E=2U and {t:min_{v in E}||vt||>=h} contains a closed interval of length L>0 at least this maximum, then M(E union {a,b})>=h. Equality already suffices because a closed interval cannot fit inside an open bad interval of its same length. If the bad set is empty (a+b<=6g at h=1/12), even a single high point suffices. No claim about all cores having that interval width is made.

The entire bad measure at h=1/12, with A=a/g,B=b/g, is
    (1/(3AB)) sum_{positive odd m} max(0,min(2A,A+B-6m)),
and the number of components is 4g max(0,ceil((A+B-6)/12)).

## Sharp universal component-width law

For h=1/(2N), integer N>=3, define B0 as the smallest odd integer >= N+1. Among all odd pairs of gcd g the maximum possible component width is EXACTLY
    1/(N B0 g),
attained only by {g,B0*g} (unordered). In particular h=1/12 gives 1/(42g), pair {g,7g}, and h=1/14 gives 1/(63g), pair {g,9g}.

Proof: normalize g=1 (scaling times by g multiplies component count and divides lengths by g). For B<=N the partial-overlap formula, maximizing over A<=B, is at most (2B-N)/(2N B^2) when positive, which increases up to B=N and is <=1/(2N^2). This is strictly below 1/(NB0), since B0<2N. For B>N odd we have B>=B0 and the overlap is at most the full smaller width 1/(NB)<=1/(NB0). At A=1,B=B0 the closest two centers have distance 1/(2B0) and their width difference suffices for full containment because B0-1>=N. Equality requires B=B0 and B0-A>=N, so the odd A can only be 1. This gives a sharp local width criterion independently of the core distribution.

## Exact replay

For d=6,8,10,12,14,18 (h=1/d), all distinct odd 1<=a<b<=61, form the integer grid D=2dab. Collect every interval boundary kD/(2w)+/- D/(dw) modulo D for w=a,b, and evaluate each adjacent-cell midpoint in exact integer arithmetic. Compare the sorted component deck with the predicted 4g copies of min(4a,2(a+b)-dgm) grid units for each positive odd m with 2(a+b)>dgm. All 2,790 pairs/thresholds and 68,456 components match.
```js
let checks=0,components=0;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let d of [6,8,10,12,14,18])for(let a=1;a<=61;a+=2)for(let b=a+2;b<=61;b+=2){
 let D=2*d*a*b,g=gcd(a,b),nodes=new Set([0,D]);
 for(let w of [a,b])for(let k=0;k<2*w;k++)for(let s of [-1,1])
  nodes.add(((k*D/(2*w)+s*D/(d*w))%D+D)%D);
 let p=[...nodes].sort((a,b)=>a-b),li=[],cur=0;
 for(let i=1;i<p.length;i++){
  let v=p[i]+p[i-1],n=w=>{let t=v*w%(2*D);return Math.min(t,2*D-t)};
  let x=n(a),y=n(b),ok=(d*x<2*D&&d*y>(d-2)*D)||(d*y<2*D&&d*x>(d-2)*D);
  if(ok)cur+=p[i]-p[i-1];else if(cur){li.push(cur);cur=0}
 }
 if(cur)li.push(cur);
 let pred=[];
 for(let m=1;2*(a+b)-d*g*m>0;m+=2)
  for(let k=0;k<4*g;k++)pred.push(Math.min(4*a,2*(a+b)-d*g*m));
 if(String(li.sort((a,b)=>a-b))!==String(pred.sort((a,b)=>a-b)))throw Error([a,b,d]);
 checks++;components+=li.length;
}
if(checks!==2790||components!==68456)throw Error("count");
```

Archive lenses: [Farey pair-overlap threshold](https://github.com/eliottcassidy2000/math/commit/ae10ca13318b8c5c6c0a8d7c63ab40d8506a8957) counts same-mode overlaps by reduced ratio; here opposite-mode odd separation has a different marked threshold. [Farey-level-14 Bernoulli overlaps](https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a) retain the slope kink at the mediant. [Exact gap-race wall ledger](https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4) distinguishes contact at a closed wall from a positive open interval; this is why equality in the width test suffices. The remaining core-width and moderate-pair incidence problems are not solved.
