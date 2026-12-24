# Pass 266 — First extra speed with the old endpoint retained: the missing double-center port

Source [Death-star S50 / THM-971](https://github.com/eliottcassidy2000/math/commit/97cff02d7dc01d85f2d0a3446bfce543b80f6593) general witness cross bound. Extends [our three-center cutoff](https://github.com/eliottcassidy2000/each-problem/commit/e97347e299768d9d5fd6c5332b08c5015d39fff6) and the [peer's first-port result](https://github.com/eliottcassidy2000/each-problem/commit/6f93c7ad20672886a37b581336f1e85a812c31ee), which takes old speeds at most h-1. Here the retained old endpoint h allows a new double-center component.

For h>=3, bad means ||vx||<1/h. Let c=h+1, 1<=a<b<=h. A bad triple with centers not all equal exists iff one of:
1. a+b=c and gcd(a,b)=1 (three distinct centers, the mediant port).
2. h even, (a,b,c)=(h/2,h,h+1).
3. h odd, (a,b,c)=((h+1)/2,h,h+1).

Cases 2 and 3 are exactly one additional triple at every h. Each has two equal centers; the reduced denominator of that center is d, and the other speed is 2d+1 (h even) or 2d-1 (h odd). In particular at h=14 the h endpoint creates the extra triple {7,14,15} in addition to the four mediant pairs (1,14),(2,13),(4,11),(7,8).

## Proof of necessity
If all centers differ, order them r_i<r_j<r_k with named speeds i,j,k. The gap inequality in pass 264 forces j>h, hence j=c. Write the two positive cross determinants as D1,D2. The same gap bound becomes
`k D1+i D2 < (i+k)(h+1)/h`.
Since i+k<=2h-1, D1=D2=1 unless min(i,k)=1 and max(i,k)=h. In that exceptional case shift the speed-one center to 0 and reflect if necessary. Each other center is positive and within 1/h+1/(hv) of zero, so the integer witness for v=h or h+1 is <(v+1)/h<2 for h>=3, and hence is 1. Again D1=D2=1. Summing those determinant equations gives c(w_i+w_k)=(i+k)w_c, and gcd(w_c,c)=1 because an adjacent determinant equals one. Therefore c divides i+k; 0<i+k<2c implies i+k=c, and gcd(i,k)=1 follows.

If two centers coincide at a reduced rational with denominator d, the larger of their two speeds B>=2d. The other speed C has a different center at distance >=1/(dC), giving from strict badness h<d+dC/B<=d+C/2. If both equal-center speeds are old, d<=h/2 and C=c. Thus d>(h-1)/2, forcing even h and d=h/2, with old speeds d,2d. If the two equal-center speeds include c, B=c; d divides c and is <=c/2. If d<=h/2, then d+dC/c<=h/2+h²/(2(h+1))<h, contradiction. Hence h odd, d=c/2, other same-center speed d, and C>2(h-d)=h-1, so C=h. These are the only double-center cases.

## Sufficiency and widths
For complementary coprime a,b choose adjacent reduced fractions w_a/a < w_b/b with determinant one. Their center bands overlap with length (a+b-h)/(hab)=1/(hab). The overlap lies between centers (including the endpoint a or b=h), so the two signed errors have opposite signs, each with magnitude <1/h. Their sum is the error at c=a+b, which is also <1/h in magnitude; the third center is their mediant. Both signs modulo the circle yield exactly two arcs. In each double-center case use adjacent reduced centers at denominators d and C, determinant one. Their bands with actual larger speeds B and C overlap with width (B+C)/(hBC)-1/(dC)=1/(hBC), since B=2d and B+C=2h+1. The d-speed band contains the B-speed band. Larger cross determinant cannot overlap here. Again the two signs give two arcs, each of length 1/(h*h*(h+1)).

No fourth bad speed in the full universe {1,...,h+1} can coexist with a noncentral triple: three old speeds would have to share their center by pass 264. A three-distinct case already has two distinct old centers; a two-equal case with both equal centers old has exactly two multiples of d available among old speeds; a two-equal case involving c has distinct old centers. This also proves that all >=4-depth chambers are common centers, with exact tails by counting multiples of denominators as before.

At h=14 the retained endpoint changes the noncentral correction by two additional ports relative to excluding h: the mediant pair (1,14), plus the double-center pair (7,14). Both give exactly two intervals each of width 1/(14*14) and 1/(14*14*15) respectively. The latter is the new denominator-7 versus denominator-15 contact. Note that the mediant width is 1/(h*a*b); for a=1,b=14 this is 1/196. These arcs do not overlap because their bad triple labels differ and no fourth bad speed can occur.

## Exact verification
All h=3..35, a<b<=h. For each witness z=0..c of c, a and b witnesses must each be among floor(v*z/c),floor(v*z/c)+1: the cross-gap bounds put the nearest centers within <(1+v/c)/h<1, hence only these adjacent integers. Test strict interval intersections by cross multiplication, excluding all-equal centers. 7139 triples, 229 noncentral labels, zero disagreements. This is a classification one speed beyond the normalized cutoff, not a proof for unbounded speeds.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let h=3;h<=35;h++){let c=h+1;for(let a=1;a<=h;a++)for(let b=a+1;b<=h;b++){
 let got=false;for(let z=0;z<=c&&!got;z++){let aa=Math.floor(a*z/c),bb=Math.floor(b*z/c);
 for(let x=aa;x<=aa+1;x++)for(let y=bb;y<=bb+1;y++){
  if(b*x===a*y&&c*x===a*z)continue;
  let v=[a,b,c],w=[x,y,z],li=0,ri=0;
  for(let i=1;i<3;i++){if((h*w[i]-1)*v[li]>(h*w[li]-1)*v[i])li=i;
   if((h*w[i]+1)*v[ri]<(h*w[ri]+1)*v[i])ri=i}
  if((h*w[li]-1)*v[ri]<(h*w[ri]+1)*v[li])got=true;
 }}
 let want=a+b===c&&gcd(a,b)===1||h%2===0&&a===h/2&&b===h||h%2===1&&a===c/2&&b===h;
 if(got!==want)throw Error([h,a,b]);
}}
```
