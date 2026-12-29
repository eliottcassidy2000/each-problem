# The remaining lower-half nonunit single-skip branch closes at every multiple

Transfer 365, index 2647, [mac-mini S42](https://github.com/eliottcassidy2000/math/commit/7a2f3d43ff0ddf86b826b75b47710d9fe3269a92). The source observes small-drop examples and a finite n=14 drop-2 scan. Its bounded search is not a global covering-min proof. We close the exact unresolved branch of the [single-LCM skip theorem](https://github.com/eliottcassidy2000/each-problem/commit/1d1cf7a350def966ecaa8ac198a81e32177a5b4e).

## Statement
Let n>=4, 2<=i<=n/2, g=gcd(i,n)>=2, L=m ni/g with m>=1, S={1,...,n−1} minus i plus L. Then
M(S)>h=n/(n²−n+1)
except exactly (n,i,m)=(4,2,1),(6,2,3), where M=2/7,2/11 respectively, both strictly below h. This is uniform in n and m. In combination with the earlier unit and upper-half minimum-L theorem it gives the full comparison for every minimal single-LCM replacement: greedy i=n−1 is optimal except n=4 and n=8 (i=2 and i=6 respectively). It does NOT cover every arbitrary multiple of n when that multiple is not divisible by the missing i.

## One named interval handles the infinite tail

Write D=n²−n+1, h=n/D, r=1+i floor((n−2)/i), the largest retained speed congruent to 1 mod i. At t=(i−1)/i+δ, take
a=h/(2i),  b=(1/i−h)/r.
For a<δ<b the retained speeds all have clearance >h. Indeed every retained multiple of i is at least 2i, and (n−1)b<1/i: the latter is equivalent to ih>(n−1−r)/(n−1), true because n−1−r<=i−1 and h>1/n. Residue −1 in the phase has physical indices congruent to 1 and its decreasing distance is at least 1/i−rδ>h. Residue +1 increases to below 2/i<=1−h for i>=3, and the other residues start at distance >=2/i and lose less than 1/i. For i=2 the two endpoint residues coincide, and the decreasing half-integer distance is the correct formula. Thus it suffices to find δ in this open interval with ||Lδ||>h, since i|L.

Scale by L: x=La=mnh/(2g), and interval length
W=L(b−a)=mn[2−h(2i+r)]/(2gr).
A length strictly greater than 2h always meets a strictly safe phase. If m<=2g−2, then h<=x<1−h (using g<=n/2), so a small move into the open interval works whenever it is nonempty.

## All branches
* If n even and i<=n/2−2, or n odd and i<=(n−3)/2 is nonunit, then 2i+r<=2n−5. (For the odd top case i=(n−3)/2, r=n−2.) Thus 2−h(2i+r)>=(3n+2)/D. For m>=2g−1, W>=(3/4)n(3n+2)/((n−1)D)>2h. All m handled.
* If n even and i=n/2, then r=n/2+1, g=i. For n>=10, m>=2g−1 implies W>2h since (n−1)(n²/2−3n+2)>n(n+2); after subtraction this is n²(n−9)/2+3n−2>0. The lower m criterion handles the rest. For n=6,i=3, W=m/62; m>=25 suffices. At m=24 the starting phase 20/31 is strictly safe. Exact scans m=1..23 all exceed h. For n=8,i=4, W=2m/57; m>=9 suffices; at m=8 the interval starts at phase 7/57 and crosses the safe band. All m=1..7 exceed h. For n=4,i=2 use t=1/2−1/[2(L+3)] giving height L/[2(L+3)]>4/13 at L>=8; L=4 gives 2/7 by exact replay.
* The only remaining case is n even, i=n/2−1, g=2 (n=2 mod4). Here r=n−1 and W=m h(n+2)/(4(n−1)). If m>=8 then W>2h. For n>=10 and m=1,2,3,5,6, the starting x=(m/4)(1+(n−1)/D) is strictly in a safe phase (the worst m=3 ends below 1−h by n²−8n+4>0). At m=4 its fractional part is (n−1)/D=h−1/D, and W>h, so it crosses into the open safe band. At m=7 the same starting-phase check works n>=14 by n²−12n+8>0; n=10 has W>2h. For n=6,i=2, m>=5 satisfies W>=2h, equality only m=5 where the starting phase 14/31 is safe. At m=1,2,4 exact peak is 2/9>6/31; m=3 gives 2/11<6/31.

All intervals in these cases except n=4,i=2 have positive length by the displayed margins. Thus the strict comparison and exception list hold at all heights in this branch. In particular the archival drop-two family at every even n>=8, including n=14, cannot beat the greedy construction, regardless of the tail multiplier.

## Exact replay
The only finite exceptions to the interval criterion in a 109,750-case BigInt test over n=6..150, every lower-half nonunit skip, m=1..50 were (6,2,3) and (6,3,m) with m=5,10,15,20. The latter four are safe by exact folded-tent peak checks. At n=6,i=3, the exact finite peak table for m=1..23 is:
```
1/5,1/4,3/11,2/7,5/17,3/10,7/23,4/13,9/29,5/16,
11/35,6/19,13/41,7/22,15/47,8/25,17/53,9/28,19/59,
10/31,21/65,11/34,23/71
```
At n=8,i=4, m=1..7: 2/13,4/21,6/29,8/37,2/9,12/53,14/61.
For finite exact peaks, scan all t=j/(v+w) with v,w in S and 0<=j<=(v+w)/2. A positive peak is a tent apex (v=w) or balances opposing slopes, which have denominator v+w. Compare rational distances by integer cross multiplication. For the interval test compare scaled rational endpoints La,Lb against the open intervals (k+h,k+1−h).

## Three archive lenses
- [Chang versus Specker finite verifier](https://github.com/eliottcassidy2000/math/commit/3ca44e56d4f74a7625111ef7513698c4f08eb9fa) distinguishes exact finite certificates from the harder unbounded ambient; here the interval length removes the tail before the small bank is used.
- [Height-two coimage wall classes](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd) warns that a nominal residue can have repeated physical rows. The controlling runner is r=1+i floor((n−2)/i), not simply 1.
- [One-dimensional reduction tiling](https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74) separates recursive unit steps from physical long steps. Our scaled interval distinguishes the m/n multiplier clock from actual clearance.
The [nine-offset weighted triple bound](https://github.com/eliottcassidy2000/each-problem/commit/7a788b4728989993ebf1c98bd71a9b3aa1c5bd4f) similarly preserves the physical phase geometry before taking a scalar bound. The current theorem completes the minimal-L single-skip comparison, and the all-multiple lower nonunit branch only; no unrestricted LRC or covering-min claim.
