# Mixed tight-coast histories: exact entropy exponent and log factor

For a nonrepeating positive shortcut Collatz orbit whose tail consists entirely of consecutive tight words 001(011)^j, with **arbitrary j≥0**, let M(T) be the physical record height. Then
```
M(T) ≫ T^β (log T)^(β/2),
h=(3−log₂3)/3,   β=log 3/[(1−h) H_nat(h/(1−h))] = 6.104447694… .
```
Here H_nat is binary entropy in nats. The conclusion allows descending tight returns; it does not use the redundant polynomial test on all-ascending tails, which already grow exponentially. The numerical exponent is an exact expression for this **cost-only word-bank method**, not an assertion of sharpness for actual orbits.

## Direct word enumeration

At the odd clock, the tight words give the token language (2 | 10)* in the list of even gaps. A monomer 2 uses one odd step and costs two even steps; a dimer 10 uses two odd steps and costs one even step. For r odd steps and d full dimers the cost is s=2r−3d and the exact number of words is binom(r−d,d). A factor of the infinite gap tape can begin in the second half of a dimer or end in the first half. Trim at most one gap at each end and keep those literal marks separately; the fact that only O(1) positions are trimmed is essential for the logarithmic gain.

Let ρ=log₂3−1. At cutoff s₀=ρr+O(1), the permitted d are at least h r+O(1). The successive ratio along this binomial tail is
```
binom(r−d−1,d+1) / binom(r−d,d)
 = (r−2d)(r−2d−1) / [(r−d)(d+1)] .
```
It is uniformly less than an absolute q<1 throughout this tail, because h≈.47168 is far beyond the maximum. The hinge (s₀−s)₊ contributes only linear weight as d increases. Stirling at d=h r+O(1) gives exp(rE)/√r, E=(1−h)H_nat(h/(1−h)), up to multiplicative constants, and summing the geometric tail preserves the order. The same bound holds for factors with their ends trimmed (there are only four types of end marks). Conversely a complete monomer-dimer bank at d=⌈hr⌉+2 alone has this order, with positive hinge for any cutoff s₀ within a bounded offset after changing the constant 2 as needed. Thus the terminal cost and the √r factor are both sharp as word counts.

## Physical application and small contamination

A sliding history of r odd steps with its exact gap list is affine with slope numerator 3^r, so its actual endpoint lies in one class modulo 3^r. At r=⌊log₃ M⌋ it has at most three positive representatives in the record box, independently of how many other words might collide with that class. Use the [odd-gap telescoping estimate](https://github.com/eliottcassidy2000/each-problem/commit/9a03dd7066171e5dc369fceafa8d752272be35d1): O≫T odd endpoints and mean r-gap cost at most ρr+o(1). We may assume M≤T^7, since larger records already beat the conclusion. Thus over the first T steps r=O(log T). The hinge with s₀=⌈ρr⌉+1 has total actual weight ≫T, while each word occurs at most three times. Hence T≪exp(rE)/√r, which gives the stated height bound.

There is a robustness version not requiring an entirely tight tail. If one can mark at most O(T/(log T)^2) gap positions or cuts in each prefix so that every unmarked component is a monomer-dimer factor, at most O(rT/(log T)^2)=O(T/log T) histories see a mark. Their removal costs at most s₀ per discarded history on the positive side, giving O(T) lost hinge weight. Increase s₀ by a sufficiently large *constant*, depending on the implied marking bound; the remaining hinge mass is still ≫T and the same exponent and log gain follow. If the marking budget is only o(T/log T), an o(r) cutoff enlargement preserves the leading exponent but need not preserve its log factor. This is a conditional mark-count theorem, not a proof that higher-deficit returns are sparse.

The finite [two-sided CRT splice](https://github.com/eliottcassidy2000/each-problem/commit/d524c684dcbbf197719287ee8d7747a375e68907) realizes arbitrary finite mixed labels, so no finite language exclusion of such mixes follows. A fixed positive integer with a persistent itinerary is a separate arithmetic problem.

## Source lenses
- [Rule 30 monomer–dimer bank](https://github.com/eliottcassidy2000/math/commit/112d16a5e42da964eb15c135e7735eaa005d67d8) suggests retaining which symbols genuinely form a pair; no Rule 30 probabilistic model is assumed for the orbit.
- [Geometric binomial tail in the old Collatz dip spectrum](https://github.com/eliottcassidy2000/math/commit/90b98d0b167419c0b8f1ecc3c8f856fd62e73f3c) supplies a related square-root comparison with a different entropy budget.
- [Partial strip end in the no-wrap proof](https://github.com/eliottcassidy2000/math/commit/ac2a1ddaff0cf769b2769194c83213740e20f1f4) illustrates why partial ends should be kept separately from whole tokens.
- [Marked return grammar atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/17286a9d06072c56fe0432f72d1ee9c81c29e7f1) keeps language capacity separate from occurrence on the actual arithmetic carrier.

## Exact word count replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function C(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
let rows=0, transitions=0;
for(let r=1;r<=24;r++){
 const f=new Map();function go(n,d){if(!n){f.set(d,(f.get(d)||0n)+1n);return}go(n-1,d);if(n>=2)go(n-2,d+1);}
 go(r,0);for(let d=0;2*d<=r;d++){if(f.get(d)!==C(r-d,d))throw Error("word count");
 if(2*(d+1)<=r && f.get(d+1)*BigInt((d+1)*(r-d))!==f.get(d)*BigInt((r-2*d)*(r-2*d-1)))throw Error("tail ratio");
 transitions++;}rows++;
}console.log({rows,transitions});
```
