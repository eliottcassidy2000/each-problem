# Four integer unit fugacities of the carousel spectral product

Source https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9 . Its finite reciprocal L-product is a rational spectral observer, not an arithmetic L-function or RH. The claimed product ∏(Q_k−1)=(-1)^m is incorrect; the sign is periodic and may vanish at composite n divisible by3. Here is an all-integer classification.

For odd n=2m+1≥3, take the carousel's paired nontrivial squared magnitudes Q_j. The spectral polynomial P_n(x)=∏(1+x Q_j)=B_m(x), where the Morgan–Voyce recurrence is
B_0=1, B_1=1+x, B_m=(2+x)B_(m−1)−B_(m−2).
This is the earlier tridiagonal determinant identity (inverse of the min(i,j) Gram matrix, diagonal 2 except terminal 1 and neighbor entries −1). Expanding its leading principal determinants proves the recurrence from the endpoint with diagonal1. Define the reciprocal product f_n(t)=∏(1−t Q_j)=B_m(−t) (note this is not ∏(Q_j−t); the distinction matters).

Then for any integer t,
|f_n(t)|=1 iff t is one of:
0 (always),
1 (iff 3∤n),
2 (always),
3 (iff 3∤n).
Proof:
t=0 recurrence trace2 yields constant1.
t=1 recurrence trace1 with seed 1,0 gives 1,0,−1,−1,0,1 repeating period6.
t=2 trace0 seeds 1,−1, giving 1,−1,−1,1 repeating period4.
t=3 trace−1 seeds1,−2, giving1,−2,1 repeating period3.
t=4 trace−2 seeds1,−3, giving B_m(−4)=(-1)^m(2m+1).
t≥5: (-1)^m B_m(−t) grows strictly from seeds1,t−1≥4 by recurrence C_m=(t−2)C_(m−1)−C_(m−2), since consecutive differences are positive by induction. Thus magnitude>1. t<0 each factor 1−tQ_j>1. This proves the classification. In particular for primes p≥5 exactly the four listed **integer reciprocal fugacities** are units. At t=1, ∏(Q_j−1)=(-1)^m f_n(1) follows the sign above rather than the archived formula. At t=4 the determinant is an exact conductor n, linking the critical double root to the ordinary odd clock without invoking arithmetic zeros.

Exact recurrence replay m=1..200 and t=−10..20:
```js
function B(m,x){let a=1n,b=1n+x;if(!m)return a;for(let i=2;i<=m;i++)[a,b]=[b,(2n+x)*b-a];return b}
for(let m=1;m<=200;m++)for(let t=-10;t<=20;t++){let f=B(m,-BigInt(t)),unit=f===1n||f===-1n,expect=t===0||t===2||(t===1||t===3)&&(2*m+1)%3!==0;if(unit!==expect)throw Error("unit");}
```
The finite check is independent of the proof and does not search Hamilton counts.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 fractional-base fibers, https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13 Jacobsthal recurrence, https://github.com/eliottcassidy2000/math/commit/83059af07a85c68df8e53623a20a662485ecd695 Lucas 987 doubling chain. Littlewood's strong divisibility of the whole carousel polynomial https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda describes the moving conductor; this is a fixed-fugacity integer classification. No spectral norm-one converse or physical H claim.
