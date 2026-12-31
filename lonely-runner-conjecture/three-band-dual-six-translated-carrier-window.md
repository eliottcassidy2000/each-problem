# Opus S400: a three-band density closes the SIX-carrier translated window

Historical [THM-1375](https://github.com/eliottcassidy2000/math/blob/bd6a4f814e812ac6051979ab9f0a27aa675d8316/01-canon/theorems/THM-1375-five-carrier-atlas.md) found the crude uniform fragmentation budget stops at four carriers. Read its actual code and output and the earlier [THM-1155](https://github.com/eliottcassidy2000/math/blob/4c860c01c13e7e9149c55066dcc7ce158eae2ce5/01-canon/theorems/THM-1155-threespeed-exhaustive-and-ceiling.md). Later [Weil exact five-carrier closure](https://github.com/eliottcassidy2000/each-problem/commit/f3546919d71c63418fc3da2f50f09b30f10662bc) and [sharp centered/translated envelope, uniform five margin](https://github.com/eliottcassidy2000/each-problem/commit/e5496e4a11d6b864003e952c479b1e6d74d2c22c) sharpen the exact fractional-period mass. The new result closes one more *translated* carrier using a common nonuniform test measure; centered combs were already stronger.

## The density certificate

On the first carrier's safe owner window [1/(14x),13/(14x)] (length 6/(7x)), use coordinate t in [0,1] rescaled affinely. A later translated danger comb has period frequency z=(6/7)(w/x)≥6/7, arbitrary phase, duty p=1/7. Give the outer two sixths of the window density 7/10 and the central two-thirds density 23/20. This is a probability measure:
```
(1/3)(7/10)+(2/3)(23/20)=1.
```
For EVERY real z≥6/7 and EVERY phase, its bad mass is at most **37/192**. This exact cap is attained at z=48/35 (e.g. the phase with right tooth endpoint b=1/7 in the zt coordinate). Thus for any FIVE later combs (including repeated frequencies) the weighted uncovered set has mass ≥1−5(37/192)=7/192. Since the density never exceeds 23/20, the **ordinary safe length is at least 5/(184x)** in the original window. This closes six translated carriers uniformly in x, with no integer distinctness, no cap on speeds, and no sampling assumption. It does not imply a bound for seven translated carriers, or unrestricted Lonely Runner.

## Exact finite knot proof

For a fixed z, express the bad teeth in zt coordinates as intervals [j+b−p,j+b] with j integer. The weighted measure of the intersection with each of the three bands is piecewise affine in b, so a maximum occurs when a tooth endpoint coincides with any band endpoint x_i∈{0,1/6,5/6,1}. Hence it suffices to take b≡zx_i or zx_i+p mod 1.

On each such branch in z, the mass multiplied by z is piecewise affine, with possible breaks exactly at
```
z(x_i−x_j)=integer, integer+p, or integer−p.
```
Dividing an affine function by positive z is monotone (or constant) between breaks. Restrict first to [6/7,3]. Enumerate the boundary points and all these breaks: exactly 18 rational knots. At each knot all eight phase endpoints give the maximum 37/192 over the full range. The replay below uses integer arithmetic: for z=a/b, multiply the zt coordinate by D=42b; band endpoints become 7a·{0,1,5,6}, tooth width is 6b, and the weighted normalized mass denominator is 840a using numerators {14,23,14} over 20. Thus all 144 comparisons are exact and cover the continuous rectangle of frequencies and phases.

For z≥3, write the density as (7/10) times the whole interval plus (9/20) times the middle interval. A comb meets any interval of length L in measure ≤pL+p(1−p)/z by the exact fractional-period envelope. Therefore the weighted mass is ≤p+(23/20)p(1−p)/z≤93/490<37/192. This includes arbitrarily large frequencies. No extrapolation of the finite knot checks is necessary.

## Replay

```js
const points=[0,1,5,6],gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const Z=new Map;
function add(a,b){if(7*a<6*b||a>3*b)return;let g=gcd(a,b);Z.set(a/g+"/"+b/g,[a/g,b/g]);}
add(6,7);add(3,1);
for(let i=0;i<4;i++)for(let j=0;j<i;j++)for(let k=0;k<=4;k++)for(let s=-1;s<=1;s++)add(6*(7*k+s),7*(points[i]-points[j]));
let best=[0,1],witness=[],checks=0;
for(let [a,b] of Z.values()){
 let D=42*b,P=6*b;
 for(let x of points)for(let sh of [0,P]){
 let B=(7*a*x+sh)%D,t=0;
 for(let l=0;l<3;l++)for(let j=-1;j<=4;j++){
 let v=Math.max(0,Math.min(7*a*points[l+1],D*j+B)-Math.max(7*a*points[l],D*j+B-P));t+=[14,23,14][l]*v;
 }
 let den=840*a;checks++;
 if(t*best[1]>best[0]*den){best=[t,den];witness=[[a,b,B,D]];}
 else if(t*best[1]===best[0]*den)witness.push([a,b,B,D]);
 }
}
let g=gcd(...best);
if(Z.size!==18||checks!==144||best[0]/g!==37||best[1]/g!==192)throw Error("certificate");
console.log({knots:Z.size,checks,best:best.map(v=>v/g),witness});
```

Three structural connections: [short-window comb bound](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335), [order-sensitive capacity](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Cauchy's [exact local two-comb Euclidean overlap compiler](https://github.com/eliottcassidy2000/each-problem/commit/4700b753c16920e552f941951fda0a56134defc1) is complementary: both improve local cover budgets without inventing new independence. This is a weighted single-observer certificate; optimizing the density itself (or showing no density can close seven translated combs) is a separate linear-program duality question. The S400 revision of the earlier fixed-locus determinant argument was also read and agrees with the product-of-units proof credited in pass785.


## Hardy's sharp seven-carrier obstruction (independently checked)

[Hardy's concurrent construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798732018199239) supplies six later distinct rational frequencies which cover the entire scaled window strictly. First z=10/9, with teeth centered 1/20 and19/20, period9/10, width9/70. The corresponding clipped intervals extend to 4/35 from the left and begin at31/35 on the right. For i=1,…,5 use z_i=6/7+i/1000, centering a tooth at (1+8i)/50. Each full tooth width p/z_i>8/49>4/25; successive centers differ by4/25, so these teeth overlap strictly. The first starts below 9/50−4/49<4/35; the last ends above41/50+4/49>31/35. The endpoint teeth extend strictly past 0 and1. Thus the entire [0,1] is covered by six open danger combs and seven translated carriers are impossible to certify by any probability density whatsoever. All normalized frequencies are rational >6/7 and distinct, hence one common scaling realizes distinct integer later speeds w_i>x, with arbitrary phases. This makes the six-carrier theorem exact as a threshold for the translated problem. Centered physical runners have no such independent phases. Credit Hardy for the construction; checked all inequalities by exact rational comparisons.
