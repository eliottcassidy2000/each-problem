# Homometric speed sets separate seven-sector coverage

Chronological transfer 2493: [KPS S31j, missing realizability bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1294-from-kind-pasteur-2026-06-22-kps-s31j-lrcs-missing-realiz.md). The archive suggests a scalar additive-energy bridge to the sector hit probability. The following exact counterexamples establish the limits of that bridge, not the failure of the proposed AP extremum.

For a finite set E of nonnegative integer speeds containing zero, let p0(E) be Lebesgue measure of t in [0,1) for which the fractional parts vt, v in E, meet every one of the seven half-open sectors [j/7,(j+1)/7). Let h_E(d) = # ordered pairs with difference d, and A(E)=sum_d h_E(d)^2.

## Theorems

1. There exist two primitive nine-site speed sets with identical complete signed difference histograms but different p0.
2. p0 is not monotonically ordered by additive energy, even at fixed cardinality and primitive integer speeds.

Take U={0,1,3}, V={0,5,9}; E=U+V and F=U+(9−V). Both sums are direct, since distinct translates of U are disjoint. In Laurent-polynomial notation f_E=f_U f_V and f_F=f_U X^9 f_V(X^-1). Hence f_E(X) f_E(X^-1)=f_F(X) f_F(X^-1), proving the exact homometry. Their common positive-difference multiplicities d=1..12 are 4,5,5,4,4,3,3,2,3,1,1,1, with h(0)=9; energy 345. Their cover probabilities differ by 17/3528. For G={0,1,3,5,6,8,9,12,15}, energy 317 but p0(G)>p0(E) by 1/630.

| Set | Denominator D | Integer lengths by missing count 0..6 | Energy |
|---|---:|---|---:|
| E={0,1,3,5,6,8,9,10,12} | 2520 | 345,1071,689,188,117,80,30 | 345 |
| F={0,1,3,4,5,7,9,10,12} | 8820 | 1165,4342,1789,698,441,280,105 | 345 |
| G | 2520 | 349,1121,671,178,117,60,24 | 317 |

Thus p0(E)=23/168, p0(F)=233/1764. Since each set contains speed 1 it is primitive.

## Exact replay

D=lcm(7v:v in E, v>0). All sector walls are integer multiples of 1/D. On each consecutive interval [a/D,b/D] of the union of wall grids, midpoint sector for v is floor(7*(v*(a+b) mod 2D)/(2D)). Count missing sectors and add b−a. Endpoints have measure zero. The following JavaScript uses only exact small integer arithmetic for these three inputs.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function data(E){
 let D=1; for(const v of E)if(v)D=D*7*v/gcd(D,7*v);
 let S=new Set([0,D]);
 for(const v of E)if(v)for(let j=0;j<=7*v;j++)S.add(j*D/(7*v));
 let P=[...S].sort((a,b)=>a-b), M=Array(7).fill(0);
 for(let i=1;i<P.length;i++){
  let a=P[i-1],b=P[i],mask=0;
  for(let v of E)mask|=1<<Math.floor(7*((v*(a+b))%(2*D))/(2*D));
  let hits=0; for(let k=1;k<=6;k++)hits+=(mask>>k)&1;
  M[6-hits]+=b-a;
 }
 let H=Array(E.at(-1)+1).fill(0);
 for(let a of E)for(let b of E)if(a>=b)H[a-b]++;
 return {E,D,M,H,A:H[0]**2+2*H.slice(1).reduce((s,h)=>s+h*h,0)};
}
console.log([[0,1,3,5,6,8,9,10,12],[0,1,3,4,5,7,9,10,12],[0,1,3,5,6,8,9,12,15]].map(data));
```

Both witnesses retain literal named physical sectors. Homometry loses higher correlations, and lower energy can improve simultaneous coverage. This does not disprove the existence of an energy-dependent upper envelope, the AP maximum conjecture, or the unrestricted Lonely Runner conjecture.