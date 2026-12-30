# The fresh ratio-meeting gain gate has no exceptional clocks

In the [physical ratio-crossing compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca), suppose two distinct sources have the same terminal y, shortcut length N and odd count n, and their first actual meeting is at the terminal. Then necessarily
```
3^n/2^N >= 3/2 .
```
There are no near-neutral exceptions on the lower-gain side. This does not exclude fresh meetings above the gate or give a sufficient condition.

The [physical guard](https://github.com/eliottcassidy2000/each-problem/commit/80e16b53443e7a242ac3cf16eebb2e803251b668) gives the strict exceptional condition for a violation: 0<3·2^N−2·3^n<3n−2. Indeed the two distinct last parents are 2y and (2y−1)/3, the smaller cannot be below its own no-drop source, each source exceeds (2^N/3^n)y−n/2, and 3^n<2y. Also N≤2n by the compiler cap, for all n≥1. We eliminate the exceptional clocks using only two *fixed* logarithms.

Let Delta=2^(N−1)3^(-(n−1))−1. The exceptional inequality gives 0<Delta<2n·3^(-n). The [Matveev explicit logarithmic-form bound](https://doi.org/10.1070/IM2000v064n06ABEH000314) in its usual real multiplicative form gives log Delta>−10^10(1+log(2n)): use t=2, field degree 1, height arguments log 2 and log 3, coefficient bound 2n (zero coefficients can be handled directly). Indeed 1.4·30^5·2^4.5·log 2·log 3<10^10. The two bounds are incompatible at n≥10^12: at threshold log(2n)<30 and n log3>10^12, and the difference n log3−(10^10+1)log(2n)−10^10 is increasing thereafter. This reduces to n<10^12.

To cover all those clocks without enumerating a trillion cases, use p/q=8573543875303/5409303924479 in lowest terms, with |log_2 3−p/q|<1/q² (exact interval checked below). For 1<n<10^12, the rational (N−1)/(n−1) cannot equal p/q. Hence |N−1−(n−1)log_2 3|≥1/q−(n−1)/q²>1/(2q). On the positive side Delta>1/(4q), by exp(u)−1≥u and log 2>1/2, so the physical gap is >3^n/(2q). This exceeds 3n for n≥60, by the exact cutoff comparison and monotonicity of 3^n/n. The small n are directly checked.

Exact replay. Each logarithm interval uses 140 positive terms of 2atanh(1/k), k=2 or 3, rounding each term down at scale 10^70. The omitted tail is below one unit at this scale, so the upper addition of 141 units is sufficient. The Euclidean recurrence returns a reduced convergent of the rational lower-log ratio; the cross multiplication then certifies the approximation to the real ratio without assuming agreement of continued fractions.
```js

const S=10n**70n;
const logr=k=>{let s=0n; for(let i=0;i<140;i++)s+=(2n*S)/(BigInt(2*i+1)*BigInt(k)**BigInt(2*i+1));return [s,s+141n];};
const [l2,u2]=logr(3),[l3,u3]=logr(2);
let v=l3,w=l2,p0=0n,p1=1n,q0=1n,q1=0n;
while(q1<=2n*10n**12n){const c=v/w;[v,w]=[w,v%w];[p0,p1]=[p1,c*p1+p0];[q0,q1]=[q1,c*q1+q0];}
if((p1*q1-1n)*u2 >= l3*q1*q1 || u3*q1*q1 >=(p1*q1+1n)*l2)throw Error("approximation");
if(6n*60n*q1>=3n**60n)throw Error("cutoff");
for(let n=1n;n<60n;n++) for(let N=1n;N<=2n*n;N++){
 const d=3n*2n**N-2n*3n**n;
 if(d>0n&&d<3n*n-2n)throw Error("small gap");
}
text([String(p1),String(q1)]);
```

Three archive lenses: the [odd-position ceiling](https://github.com/eliottcassidy2000/math/commit/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b) confines a candidate to a side of a named inequality; [continued-fraction rung residuals](https://github.com/eliottcassidy2000/math/commit/1b14f2ac6bec40693b51d2244daad99c02313671) retain the signed approximation; [mixed-radix height gaps](https://github.com/eliottcassidy2000/math/commit/f9e1eb7196fa46491c50b79ce3539b57d1753c5c) distinguish real-height bounds from the actual modular lift. This is a clock separation in Collatz dynamics, not a claim about global convergence.