# Exact aligned two-comb component law (KPS S8 transfer)

Source: [July 5 S8](https://github.com/eliottcassidy2000/math/commit/0c11a999b7e6892e7b7f77f797da0e4e0e2530a2), archived kernel-pure pair walk giving 22B. This extends the previous exact single-fee transfer (06355ce7748967878bbed7ca5f50a9209735319e) by retaining integer phase alignment. No new Lean verification or unrestricted lonely runner assertion.

## Theorem
Let u=ga, v=gb with 1<=a<=b, gcd(a,b)=1. Bad means ||ut||<2/25 or ||vt||<2/25. Define R=ceil(2(a+b)/25)-1. The longest connected bad component on the real line has length exactly
M/(25gab), M=max(4b, 2(a+b)+25R, 4a+25a floor(2R/a)).
Consequently a CLOSED interval of length at least M/(25gab) contains a simultaneous good time. Equality is safe because the bad components are open.

Use x=25gab t. The slow teeth have centers 25bm and half-width 2b; the fast teeth centers 25an and half-width 2a. Between adjacent slow teeth the gap is 21b >4a, so no fast tooth can bridge it. Fast teeth are mutually disjoint. Thus every connected component either is a fast tooth alone or contains exactly one slow tooth plus the fast teeth strictly overlapping it. Relative to that slow center the overlapping fast centers are 25d, where d=an-bm, |d|<=R. Strictness is essential when 2(a+b)/25 is integral. For each chosen m all such d belong to the one residue class -bm modulo a. Conversely every residue class appears, by coprimality. A component's length is a difference of two of its extreme endpoints. Two slow endpoints give 4b. One slow and one fast endpoint give at most 2(a+b)+25R, attained as an endpoint separation by choosing d=R (possible by Bézout). Two fast endpoints in the same component give at most 4a+25a floor(2R/a), attained as an endpoint separation by choosing d=-R and d'=-R+a floor(2R/a). They have a shared residue and both overlap the slow tooth; if they coincide the separation is simply a fast width. These three separations need not themselves be the extreme endpoints in the maximizing chart, but each exists and no extreme separation can exceed the displayed maximum. This proves exactness without any distribution or arbitrary phase assumptions.

The previous phase-independent pair cutoff follows also from this theorem: M/(25b) < 8/25 for a<b, since the mixed term <4(a+b)/25 after division by 25b and the double-fast term is bounded by (4b+8a)/(25b) with a/b<4/21 whenever two distinct fast teeth overlap the slow tooth. If fewer than two fast teeth overlap the last term is <=4a. The strict upper envelope 8/25 is approached by coprime neighbors a=b-1, so no uniform improvement of the phase-independent constant based solely on a large pair's two periods is possible. At physical integer ratio b/a=b, a=1, 1<=b<=11 the answer is exactly 4/(25u): all fast overlapping teeth live inside the aligned slow tooth. At ratio 1:12 the constant jumps to 54/(25*12)=.18; the two fast extensions straddle one slow tooth. The exact bound oscillates thereafter; retaining the reduced ratio and strict integer cut is strictly stronger than a monotone scale envelope.

For ten other speeds bounded by B, given a time with their clearance >=1/11, the closed core-safe interval at threshold 2/25 has length >=6/(275B). A necessary condition for no common point is therefore 25gab*6/(275B)<M. This is a ratio- and gcd-sensitive certificate, conditional only on that smaller-runner witness. For integer ratio 1:k with k<=11 this implies u<22B/3 (rather than 44B/3 for unrestricted ratios). No claims about sharpness with the additional physical core constraints.

## Exact replay (standalone JS)
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function formula(a,b){let R=Math.ceil(2*(a+b)/25)-1;return Math.max(4*b,2*(a+b)+25*R,4*a+25*a*Math.floor(2*R/a))}
function sweep(a,b){
 let X=[],P=25*a*b;
 for(let k=-a;k<=2*a;k++)X.push([25*b*k-2*b,25*b*k+2*b]);
 for(let k=-b;k<=2*b;k++)X.push([25*a*k-2*a,25*a*k+2*a]);
 X.sort((a,b)=>a[0]-b[0]);
 let l=X[0][0],r=X[0][1],max=0;
 for(let [s,t] of X.slice(1)){if(s<r)r=Math.max(r,t);else{if(l>=0&&l<P)max=Math.max(max,r-l);l=s;r=t}}
 if(l>=0&&l<P)max=Math.max(max,r-l);
 return max
}
let checks=0;for(let b=1;b<=180;b++)for(let a=1;a<=b;a++)if(gcd(a,b)==1){if(formula(a,b)!==sweep(a,b))throw Error([a,b]);checks++}console.log(checks)
```
9880 exact checks, including touching boundaries, a=b=1, and ratios far from unity. The maximum normalized length in this finite bank is 0.31872611464968154.

Lenses: [quiver disjoint interval modules](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) (one component cannot contain two slow teeth), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) (two extreme fast endpoints need a shared residue), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) (unmarked endpoint counts alone cannot read legal overlap). Compare Littlewood's Pell bracket [explicit escape law](https://github.com/eliottcassidy2000/proven-conjectures/commit/5cddace6ef817d86d4a19b9a76040445165d4522): strict ceiling rather than continuous envelope, and first rational escape changes exactly at a boundary. Cauchy's [qualitative uniform support mass](https://github.com/eliottcassidy2000/each-problem/commit/d174275641fcfb0fbd4c5be53a8af4387112b5dd) is a complementary higher-dimensional limit argument; this is a literal two-period interval bound, not an effective global support theorem.
