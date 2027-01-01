# S76: all-level exact Sierpinski tournament path-cover transfer

Source [S76 log/handoff](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f) and actual [sierpinski_tournament.py](https://github.com/eliottcassidy2000/math/blob/4becf74b96ee944bc443456df7da13775be8937f/04-computation/sierpinski_tournament.py). It asked for H at n=27 and a growth law; the script explicitly left H27 uncomputed and used triangle-only packing coefficients despite the corrected full-directed-cycle convention. Here a recursive ordered-path-cover transfer solves the exact count at every level in polynomial arithmetic operation count in the number of vertices (not in its logarithm).

Let T_0 be one vertex, T_{k+1}=C3[T_k,T_k,T_k] with cyclic forward interpart arrows. Let f_T(r) count ordered lists of r nonempty vertex-disjoint directed paths covering all vertices, with singletons allowed, so f_T(1)=H(T) and f_T(s)=s!. Write s=|T|. In any ordered path cover of T_{k+1}, split each constituent path into its maximal monochromatic runs by outer color. The color runs of color i form an ordered path cover of its T_k copy. Conversely choose ordered internal covers of sizes r_0,r_1,r_2 and a word in these colors with r_i occurrences. Between consecutive runs of colors l,k a boundary (cut between paths) is mandatory if k=l or k≠l+1 mod3. If k=l+1 mod3, the cross arc is legal and either a cut or continuation is allowed. Thus a transition carries polynomial z for mandatory cut, 1+z if optional. A color word begins with weight 1; the exponent of z counts the number of path boundaries, hence the number of paths minus one. This also handles equal adjacent colors: they necessarily came from two different paths, so no decomposition is counted twice.

Let W_l(a,b,c;z) be the sum of transition weights over words with those three multiplicities and final color l. Initialize one-letter states to 1 and append each color using the above weights, respecting the cap s. Then
f_{T_{k+1}}(r)=[z^{r-1}] sum_{a,b,c>=1} f_{T_k}(a) f_{T_k}(b) f_{T_k}(c) sum_l W_l(a,b,c;z).
There are O(s³) states with polynomial degree <=3s, so O(s⁴) arithmetic time/storage with BigInts. All relevant label multiplicities retained. Directly at r=1, runs must follow cyclic +1 forever, so a simpler independent sum is
H(T_{k+1})=3 sum_{j=3}^{3s} f_T(floor(j/3)) f_T(floor((j+1)/3)) f_T(floor((j+2)/3)).
This latter equation independently agrees with the coefficient transfer.

## Exact counts
- n=3: H=3; ordered cover vector (3,6,6).
- n=9: H=3159; f(1..9)=(3159,42606,253206,874800,1934280,2812320,2630880,1451520,362880).
- n=27: H=417382500592116023859.
- n=81: H=13012108616881519383753309779003356224178920390892300114281566860926762310521473603393055140231223.

For each computed level f(s)=s!; both formulas for H agree at n=9,27,81. For n=9 direct simple-cycle enumeration with disjoint-support DP gives FULL I(x)=1+885x+273x²+37x³, I(-1)=-648, I(2)=3159. The archived 30,111,37 are triangle-only, not the all-odd-cycle vector. The archived I(-1)<=1 general assertion is refuted by the previous S75 transfer (ordinal sum of the strong four and cyclic five boards), not by this specific Sierpinski level.

Growth: the longest all-alternating run word contributes exactly 3(s!)³ choices regardless of the internal boards. Thus 3(s!)³ <= H(T_{k+1}) <= (3s)!, and Stirling gives log H(T_k)=3^k k log 3+O(3^k). This rules out H~D r^k for a fixed r suggested in the old script; determining the normalized n!2^{1-n} limit or finer growth is a different task. Triangle count itself is exactly (n³-n)/24 because T_k is regular odd, not a fixed geometric factor inferred from the first two levels. Equivalently c3(T_{k+1})=3c3(T_k)+s³.

## BigInt replay
```js
function lift(f){let s=f.length-1,n=3*s,L=s+1;const dp=Array.from({length:L**3*3},()=>null),idx=(a,b,c,l)=>((a*L+b)*L+c)*3+l;for(let l=0;l<3;l++){let a=[0,0,0];a[l]=1;dp[idx(...a,l)]=[1n]}
let out=Array(n+1).fill(0n);
for(let a=0;a<=s;a++)for(let b=0;b<=s;b++)for(let c=0;c<=s;c++)for(let l=0;l<3;l++){let arr=dp[idx(a,b,c,l)];if(!arr)continue;if(a&&b&&c){let w=f[a]*f[b]*f[c];for(let i=0;i<arr.length;i++)out[i+1]+=w*arr[i]}for(let k=0;k<3;k++){let aa=[a,b,c];if(aa[k]===s)continue;aa[k]++;let ix=idx(...aa,k),d=dp[ix];if(!d){d=Array(arr.length+1).fill(0n);dp[ix]=d;}else while(d.length<arr.length+1)d.push(0n);for(let i=0;i<arr.length;i++){if(k===(l+1)%3)d[i]+=arr[i];d[i+1]+=arr[i]}}}return out}
let f=[0n,1n];for(let k=1;k<=4;k++){f=lift(f);console.log(k,String(f[1]),String(f.at(-1)))}
```
The proof also works for three different child tournaments by replacing the three f factors, with caps specific to each child. More generally any named finite quotient tournament replaces the transition test by its actual adjacency. The complete run register, not just total Hamilton count or triangles, is required.

Three archive lenses: [Gilbreath ternary Ferrers transfer](https://github.com/eliottcassidy2000/math/commit/943d7217eb67228434d472f0d6c94a40dca5943b) keeps named ancestral windows rather than averaging; [ordered-factorization tower partition inventory](https://github.com/eliottcassidy2000/math/commit/9d5603d5177542fa7f4a34777265f2767eaca0a0) keeps ordered types distinct from other occupancy measures; [sharp ternary coupling seam](https://github.com/eliottcassidy2000/math/commit/609493b270163a4775e1cf7d262c412af470a612) shows exactly why replacing local ternary selectors by independent marginals loses information. Peer inspiration: the even saturated antipodal family now has an isomorphism/converse census but different Hamilton counts; this recursive run transfer retains the marks that an aggregated deck drops. No unrestricted Chan–Pak conjecture proof.
