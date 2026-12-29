# A five-step subeigenfunction improves the excess radius upper bound

For the [minus-rail stabilized excess series](https://github.com/eliottcassidy2000/each-problem/commit/bb4835ef6bb70d404c91c34c4ea3813a96293ff0), its radius is at most **679/1000**, improving 2^(−.51). With the [four-trit upper coefficient bound](https://github.com/eliottcassidy2000/each-problem/commit/8f2130addff658f3743b59d6beef2f6fd054b263), the new bracket is 2^(−.646) ≤ R ≤ .679. Equivalently the coefficient limsup exponent is at least log₂(1000/679)> .558. This does not assert a matching lower bound on every coefficient.

Set z=679/1000 and use actual inverse unit steps y↦(2^k y+1)/3, retaining only k≤50. Let L be the corresponding positive operator weighted by z^(k−1). The integer vector w on unit residues modulo 81 below satisfies L^5 w ≥ 1.01 w on every positive odd unit. The check reads y modulo 3^9, exact for five such steps; it ignores the omitted positive tail and rounds every term and weight downward. The vector is positive on every unit, so iteration gives (L^(5j)1)(11)≥w(11)·1.01^j/max w. Start at root 1 and leave by exponent 5, reaching 11 with excess 4. No continuation from 11 in the backward direction can return to 1, since its prescribed forward chain already reaches 1 from 11. Thus the full stabilized series at z includes z^4 times these growing block sums, and diverges. This gives the claimed radius without extrapolating the finite state optimizer or treating distinct residues as independent. The exact certificate determines the conclusion; how the trial w was found is immaterial.

```js
function verify(){
const w=[0,1000000,260418,0,383531,861568,0,1088956,564847,0,1268877,340894,0,407239,546583,0,831881,724326,0,726909,294339,0,502054,431711,0,1092693,599763,0,804982,271693,0,388021,695167,0,1066755,589304,0,1123209,396942,0,433488,679000,0,841620,739401,0,635804,276515,0,491818,493571,0,883303,741938,0,1203610,263467,0,400137,762659,0,1267997,571460,0,1023811,333944,0,503776,817251,0,867900,860970,0,739426,342064,0,584599,502070,0,940238,638422];
const D=10n**12n,U=50, B=1000n,Z=679n, pow=[D];
for(let k=1;k<U;k++)pow.push(Z*pow[k-1]/B);
let m=81, a=w.map(x=>BigInt(x)*10n**6n);
for(let j=0;j<5;j++){
 const n=m*3,b=Array(n).fill(0n), p=[1];
 for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
 for(let y=1;y<n;y++)if(y%3){let s=0n;for(let k=1;k<=U;k++){const x=(p[k]*y+1)%n;if(x%3===0&&(x/3)%3)s+=pow[k-1]*a[x/3];}b[y]=s/D;}
 a=b;m=n;
}
for(let y=1;y<m;y++)if(y%3 && a[y]*100n<=101n*BigInt(w[y%81])*10n**6n)throw Error("state "+y);
return m;
}
console.log(verify());
```

Three links: [depth-width tradeoff](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e) motivates short blocks and a marked potential; [local Kraft identity](https://github.com/eliottcassidy2000/each-problem/commit/85cd8434d147405d998192ed31f014922ab472af) motivates exact legal weights; [adaptive unit guards](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e) distinguish preserving unit states from averaging over them. The ordinary positive-rail convergence question is separate.
