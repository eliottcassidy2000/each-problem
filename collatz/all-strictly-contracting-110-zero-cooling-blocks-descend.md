# Every strictly contracting 110 / zero-cooling block descends

This closes the odd-length minimum-cooling exception in the [variable-length entry fence](https://github.com/eliottcassidy2000/each-problem/commit/8ae7eb77c71d7c95419fbb9eb50a512b626f2a23). In shortcut Collatz, let j≥1 and consider the block (110)^j 0^k with k just large enough, or larger, to make its slope strictly less than one. **Every positive integer which actually reads that block is smaller at its end than at its start.** The ascent j is unbounded and no extra cooling factor beyond strict slope contraction is required for this zero-only code. Consequently no positive integer orbit can be an infinite concatenation of such blocks. This does not say that actual parity tapes admit that segmentation or extend to arbitrary runs of 10 cooling.

## Reduction and absolute bound

Write E=3j+k, B=9^j, A=2^E, H=8^j. The entry is at least H−5, and the block center is 5(B−H)/(A−B), by the earlier exact affine formula. It suffices to prove
```
(H−5)(A−B) > 5(B−H).
```
For each j the left side increases with E, so only the least E with A>B needs checking. If the strict inequality failed at j≥2, then
```
0 < Λ = 2^E 3^(−2j) − 1 <= 5(1−H/B)/(H−5) < 6·8^(−j).
```
In particular E<4j (2^(4j)/9^j≥(16/9)^2). By [Matveev's explicit linear-forms bound](https://doi.org/10.1070/IM2000v064n06ABEH000314), in its positive-real rational specialization (e.g. [the stated form in Theorem 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7319295/#Sec2)), log|Λ|>−10^10(1+log(4j)): take t=2, field degree 1, height caps 1 and 2 for the bases 2 and 3. The numerical constant 1.4·30^5·2^(9/2)·2 is below 10^10. The upper bound on Λ then gives j log 8 < 10^10(1+log(4j))+log 6, which fails for j≥10^14 (the ratio j/(1+log(4j)) increases). Thus such a j must be below 10^14.

## Continued-fraction finish with a certified rational interval

Put α=2log 3/log 2. If there is a failure and j≥2 then
```
0 < E/j−α < 6/(j log 2·8^j) < 1/(2j²).
```
The last inequality holds at j=2 and strengthens thereafter. By Legendre's criterion the reduced fraction p/q=E/j is a convergent of α with q≤j. Computing common continued-fraction digits of rational lower and upper bounds for α gives first convergent denominator exceeding 10^14 equal to 341690998408220. The standard convergent error lower bound 1/[q(q+q_next)] is therefore >10^(-32) for every candidate q<10^14. For j≥100 the displayed upper bound is <10^(-32), contradiction. The 99 smaller j pass direct integer checks at the least E. No decimal approximation to α or exponentiation at the huge bound is used.

Exact replay (JavaScript; substitute console.log for text locally). For log 2 and log 3 it uses 200 terms of 2atanh(1/d) with d=3 and d=2, respectively. At scale 10^100 the omitted tail is below one, and flooring the 200 terms loses less than 200; this justifies both rational interval endpoints.
```js
const S=10n**100n;
function logInterval(d){let u=0n;for(let i=0n;i<200n;i++){let k=2n*i+1n;u+=2n*S/(k*d**k)}return [u,u+201n]}
let [a,b]=logInterval(3n),[c,d]=logInterval(2n);
let lo=[2n*a,d],hi=[2n*b,c],p0=0n,p1=1n,q0=1n,q1=0n,steps=0,Q=10n**14n,next;
for(;;){let h=lo[0]/lo[1];if(hi[0]/hi[1]!==h)throw Error("insufficient CF precision");
 let p=h*p1+p0,q=h*q1+q0;
 if(q>Q){next=q;break}
 [p0,p1,q0,q1]=[p1,p,q1,q];
 [lo,hi]=[[hi[1],hi[0]-h*hi[1]],[lo[1],lo[0]-h*lo[1]]];steps++;
}
if(next>=10n**17n)throw Error("convergent cap");
for(let j=1n;j<100n;j++){let B=9n**j,A=1n<<BigInt(B.toString(2).length),H=8n**j;
 if((H-5n)*(A-B)<=5n*(B-H))throw Error(String(j));
}
text({convergents:steps,lastBelow:String(q1),firstAbove:String(next),direct:99});
```

Three fresh archive lenses: [the sharp twin-block boundary correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19052-L19064) warns against checking only one branch of a cutoff; [ratio-chain interval nesting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30182-L30194) motivates separating the sharp entry interval from its next use; [the exact cycle-size packet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61308-L61320) suggests keeping the finite check underneath the theorem rather than extrapolating its last cases.
