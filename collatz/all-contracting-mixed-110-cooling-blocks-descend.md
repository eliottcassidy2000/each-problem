# Every contracting 110 ascent followed by mixed 0/10 cooling descends

This answers the [mixed-cooling extension question](https://app.slack.com/archives/C0CR5PHT4LR/p1798211945542659). It strengthens both the [zero-only minimal-cooling certificate](https://github.com/eliottcassidy2000/each-problem/commit/402d274c426038942b54d65dbb4c4519cae4fe73) and the earlier one-extra-bit criterion. In shortcut notation, take j≥1 copies of 110 followed by any string of the two block symbols 0 and 10. If the entire block has slope strictly less than one, **every positive integer that actually reads it strictly descends between its endpoints**. The run length and the order of the two cooling letters are unrestricted. No general Collatz segmentation or convergence is inferred.

## Order-free affine bound and near-gap test

Write H=8^j. Any valid start is at least H−5 and is −5 mod H, as the rising run satisfies x'+5=(9/8)^j(x+5). If the cooling string uses a copies of 0 and b copies of 10, its slope is β=3^b/2^(a+2b). Each cooling letter has fixed point 0 or 1, so their composition is βx+c with 0≤c≤1−β. With Y=x+5, the whole map satisfies
```
Y' <= αY + 6(1−β),
α = B/A, B=3^(2j+b), A=2^(3j+a+2b).
```
Thus for j≥2 descent follows whenever (A−B)H>6(A−3^b H). Failure of this sufficient inequality with A>B would give
```
0 < Λ=A/B−1 <= 6/(H−6) < 7/H.
```
This makes the two cooling counts small enough to use the same Diophantine tool: a log2+b log(4/3)=j log(9/8)+log(1+Λ). Using log(9/8)<1/8, log(4/3)>1/4, and 7/64<j/16, we get b<j and m=2j+b<3j. Also E=3j+a+2b satisfies E log2=m log3+log(1+Λ), hence E<5j by 3^5<2^8 and log2>1/2.

By the [Matveev bound](https://doi.org/10.1070/IM2000v064n06ABEH000314) as used for the zero-only proof, log|Λ|>−10^10(1+log(5j)). Together with log|Λ|<log7−j log8 this forces j<10^14. For j≥100 the rational E/m approximates θ=log3/log2 with error <7/(m log2·8^j)<1/(2m²). Its reduced fraction must be a convergent by Legendre. Its denominator is at most m<3·10^14, and the first convergent denominator beyond this cutoff is 683381996816440 by the rational-log replay. The standard convergent lower bound 1/[q(q+q_next)] exceeds 10^(-32), contrary to the exponential upper bound. Thus only 2≤j<100 need a finite test. For fixed j,b, the descent inequality is A(H−6)>3^b H(9^j−6), strictly increasing in A. Check only the smallest allowable exponent E≥3j+2b for which A>B. The exact replay checks 5,047 pairs, using the superset 0≤b≤j.

## The one-rise boundary j=1

If cooling contains a zero then β≤1/2; if it consists of at least two 10 letters then β≤9/16. At either bound 6(1−β)/(1−(9/8)β)<8, and this expression increases with β, so every permitted start descends. A single 10 letter has exact whole-block map (27x+23)/32 with center 23/5. Start x=3 cannot read it: 110 sends 3 to 4, so the following odd letter fails. All other positive starts congruent to 3 mod 8 are at least 11 and descend. The empty cooling word is not contracting.

Exact replay (same certified log enclosure as in the zero-only proof):
```js
const S=10n**100n;
function ln(d){let a=0n;for(let i=0n;i<200n;i++){let k=2n*i+1n;a+=2n*S/(k*d**k)}return [a,a+201n]}
let [a,b]=ln(2n),[c,d]=ln(3n),q0=1n,q1=0n;
let lo=[c,b],hi=[d,a],steps=0,Q=3n*10n**14n,next;
for(;;){let h=lo[0]/lo[1];if(hi[0]/hi[1]!==h)throw Error("log precision");
 let q=h*q1+q0;if(q>Q){next=q;break}
 [q0,q1]=[q1,q];
 [lo,hi]=[[hi[1],hi[0]-h*hi[1]],[lo[1],lo[0]-h*lo[1]]];steps++;
}
if(next>=10n**17n)throw Error("CF bound");
let checked=0;
for(let j=2n;j<100n;j++)for(let b=0n;b<=j;b++){
 let P=3n**b,B=9n**j*P,H=8n**j,L=BigInt(B.toString(2).length),k=3n*j+2n*b;
 let A=1n<<(L>k?L:k);
 if((A-B)*H<=6n*(A-P*H))throw Error([j,b].join());
 checked++;
}
text({steps,lastBelow:String(q1),firstAbove:String(next),checked});
```

Three archive lenses: [twin-block boundary correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19052-L19064) motivates testing the missing mixed branch rather than extrapolating the pure one; [ratio-chain interval nesting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30182-L30194) keeps the actual entry information; [exact cycle-size packet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61308-L61320) suggests moving from order-sensitive finite words to exact weighted counts only after bounding the hidden affine intercept.
