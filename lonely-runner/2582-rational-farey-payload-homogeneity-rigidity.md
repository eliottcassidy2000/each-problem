# Transfer 2582 — Exact rational Farey-payload rigidity and the normalized product repair

S130 source: [actual script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_mutated_farey_tournament_codex_s130.py), [actual output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_mutated_farey_tournament_codex_s130.out), [session entry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48215). The optimum routine S124 was read and independently implemented. The proof concerns order observers, not the unrestricted Lonely Runner conjecture.

## Source correction: the additive proxy is exact, not approximate

Let x=p/q>1/14 in lowest terms, e=14p−q. The source's true risk is e/(14q). Its sum proxy is
    e/(p+q)=(14x−1)/(x+1).
This is strictly increasing in x, with derivative 15/(1+x)^2. It follows that it preserves every strict order and every tie **on the entire positive range above 1/14**, not just the finite 749-row bank. At x=1/14 both proxies vanish. The source's q and sum rank scores below one come entirely from counting *correct ties* at half weight, not from imperfect order fidelity.

More generally any linear weight W=ap+bq positive on the interval has proxy
    (14x−1)/(ax+b),
and strict order is preserved precisely when a+14b>0. Its derivative has numerator a+14b.

The quadratic product p*q is fixable: the homogeneous rational weight
    W=pq/(p+q)
gives e/W=(14x−1)(x+1)/x=14x+13−1/x, derivative 14+1/x²>0. The geometric mean sqrt(pq) also preserves the order, since the proxy is (14x−1)/sqrt(x), derivative (14x+1)/(2x^(3/2))>0. Thus the raw product loses the binding scale because of its excess homogeneity degree, not because a multiplicative observation is inherently unsuitable.

## Rational rigidity theorem

Let I be a nonempty open interval contained in (1/14,1), and let W(p,q)=P(p,q)/Q(p,q) be a real rational function in two variables, positive and defined at every primitive positive integral pair with p/q in I. Suppose e/W strictly preserves the order of all those reduced fractions. Then W is a homogeneous rational function of degree one: more precisely, if P_d and Q_f are its highest homogeneous parts, d−f=1 and W=P_d/Q_f as a rational function. Conversely a positive degree-one homogeneous rational W preserves order exactly when its one-variable transform (14x−1)/W(x,1) is strictly increasing on rational x in I. In particular among all **polynomial** payloads, the only possible ones are homogeneous linear weights above. No nonzero additive constant or higher degree polynomial can give exact global order.

Proof: Except at finitely many x where P_d(x,1) or Q_f(x,1) is zero, choose primitive rational approximants to x from either side with denominators tending to infinity. For instance prime denominators and nearest integer numerators work throughout I. Along such approximants W~q^(d−f) h(x), h(x)=P_d(x,1)/Q_f(x,1), and h(x)>0 by positivity. The proxy is asymptotic to q^(1−d+f)(14x−1)/h(x). If d−f>1 or <1 this tends to zero or infinity, contradicting the fixed positive finite lower and upper proxy bounds for two rational fractions strictly surrounding an interior x. Thus d−f=1. For every rational x avoiding the finite excluded directions, order preservation sandwiches its proxy between approximants from below and above, both tending to (14x−1)/h(x). Hence at each primitive representative W(p,q)=P_d(p,q)/Q_f(p,q). If polynomial P Q_f−Q P_d were not identically zero, its highest homogeneous part would vanish on every nonexcluded direction x by taking those same primitive approximants, dividing by the appropriate power of q, and passing to the limit. A nonzero univariate polynomial cannot vanish on an interval; contradiction. The converse follows directly from homogeneity. This is a rigidity result on the literal rational address, not an inference from unlabelled finite rankings.

## A sharp degree-2 to degree-3 transition on the actual physical bank

For real exponent θ, set Wθ=p^θ q^(1−θ) (positive degree-one homogeneous). The proxy is Fθ(x)=(14x−1)/x^θ. Its derivative has the sign of 14(1−θ)x+θ. For an interval [1/14,U], U>1/14, strict order holds if and only if
    θ ≤ 14U/(14U−1).
Equality gives a zero derivative only at the right endpoint. Thus the narrow Farey interval [1/14,1/13] permits θ up to 14, whereas the full S130 physical range [1/14,1/7] permits θ up to **2**. The monomial W=p²/q preserves order, but W=p³/q² need not. This is an actual 2→3 observer transition, not a claim about Moore graph degree.

Independently generated all 749 exact speed sets, including the 12m tail, and computed M by evaluating all pairwise tent intersection denominators a+b,b−a and peaks 2a on half a turn. All M≥1/14, exactly two tight, 63 distinct optima, maximum 1/7. The exact row-pair census (280126 unordered row pairs):

- q: strict agreements 258329, correct ties 21797, false ties 0, strict flips 0
- sum: strict agreements 258329, correct ties 21797, false ties 0, strict flips 0
- product: strict agreements 213778, correct ties 21797, false ties 648, strict flips 43903
- harmonic: strict agreements 258329, correct ties 21797, false ties 0, strict flips 0
- sqrt: strict agreements 258329, correct ties 21797, false ties 0, strict flips 0
- affine_shift: strict agreements 257808, correct ties 21797, false ties 0, strict flips 521
- normalized power θ=2: 258329 strict agreements, 21797 correct ties, no errors.
- normalized power θ=3: 163959 strict agreements, 21797 correct ties, 94370 flips. Literal inversion: AP minus 1 plus 14 (M=1/8) vs AP minus 1 plus 15 (M=2/17).

The finite-bank sharp threshold is slightly above 2, not exactly 2. For 1/14<x<y, Fθ(x)<Fθ(y) iff
    θ < log((14y−1)/(14x−1)) / log(y/x).
As a function of log x, log(14x−1) is strictly concave: its derivative 14x/(14x−1) is strictly decreasing. Therefore the smallest such secant slope over a finite sorted set is the slope between its two greatest distinct values. They are 2/15 and 1/7 (e.g. AP−1+70 and AP−7+69). The exact threshold is
    θ* = log(15/13)/log(15/14) ≈ 2.0741395532107663.
Strict pair order is preserved iff θ<θ* on the finite bank, and at θ* the top two values tie. Tight zero-risk rows remain zero for every finite θ. On the continuum up to 1/7, the boundary θ=2 itself is included. The old unit-excess chain e=1 is especially safe: q,p+q,pq and the two positive powers all increase with p there; false global inversions require crossing excess levels.

## Exact JS replay of the physical bank

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function M(S){let bp=0,bq=1;const D=new Set([2]);for(let i=0;i<S.length;i++){D.add(2*S[i]);for(let j=i+1;j<S.length;j++){D.add(S[i]+S[j]);D.add(S[j]-S[i])}}
 for(let q of D)for(let p=1;p*2<=q;p++){let v=q;for(let s of S){let z=s*p%q;v=Math.min(v,z,q-z)}if(v*bq>bp*q){bp=v;bq=q}}
 let g=gcd(bp,bq);return [bp/g,bq/g]
}
let AP=Array.from({length:13},(_,i)=>i+1),rows=[],seen=new Set;
function add(label,S){S=[...new Set(S)].sort((a,b)=>a-b);if(S.length!==13||seen.has(S.join(",")))return;seen.add(S.join(","));rows.push({label,S,M:M(S)})}
add("AP",AP);for(let v of [24,26,36])add("12->"+v,AP.filter(x=>x!==12).concat(v));
for(let r=1;r<=13;r++)for(let v=14;v<=70;v++)add(r+"->"+v,AP.filter(x=>x!==r).concat(v));
for(let m=2;m<=12;m++)add("12m "+m,AP.filter(x=>x!==12).concat(12*m));
let vals=rows.map(({M:[p,q]})=>[BigInt(p),BigInt(q),BigInt(14*p-q)]);
const fns={
 q:(p,q,e)=>[e,q],sum:(p,q,e)=>[e,p+q],product:(p,q,e)=>[e,p*q],
 harmonic:(p,q,e)=>[e*(p+q),p*q],sqrt:(p,q,e)=>[e*e,p*q],
 affine_shift:(p,q,e)=>[e,p+q+1n],theta2:(p,q,e)=>[e*q,p*p],theta3:(p,q,e)=>[e*q*q,p*p*p]
};
let tab={};
for(let k of Object.keys(fns)){let a=0,f=0,t=0,dt=0;for(let i=0;i<vals.length;i++)for(let j=i+1;j<vals.length;j++){
 let [p,q,e]=vals[i],[r,s,h]=vals[j],x=p*s-r*q,[u,v]=fns[k](p,q,e),[w,z]=fns[k](r,s,h),y=u*z-w*v;
 if(x===0n&&y===0n)t++;else if(x*y>0n)a++;else if(x*y===0n)dt++;else f++;
 }tab[k]=[a,t,dt,f];
}
const expected={"q":[258329,21797,0,0],"sum":[258329,21797,0,0],"product":[213778,21797,648,43903],"harmonic":[258329,21797,0,0],"sqrt":[258329,21797,0,0],"affine_shift":[257808,21797,0,521],"theta2":[258329,21797,0,0],"theta3":[163959,21797,0,94370]};
if(JSON.stringify(tab)!==JSON.stringify(expected)||rows.length!==749||vals.some(v=>v[2]<0n))throw Error("replay");
let distinct=[...new Map(rows.map(r=>[r.M.join("/"),r.M])).values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
if(distinct.length!==63||JSON.stringify(distinct.slice(-2))!=="[[2,15],[1,7]]")throw Error("threshold");
console.log(tab);
```

## Relation to the archive

- [Prior phase correction at S128](https://github.com/eliottcassidy2000/each-problem/commit/befacbf92044f6656dced5c2c7629d3f94b986c5): the ratio address must be correct before applying any proxy.
- [Shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the invariant belongs to the common physical address, not a scalar recorded after forgetting support.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): homogeneity removes scale multiplicity while retaining the actual ratio.
- [Exact independence by reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md): algebraic necessity is stronger than a finite empirical zero.

No such ordering result proves that every physical row has M≥1/14, or that the row bank covers all speeds. It only classifies admissible risk reparametrizations and repairs a proven false source extrapolation.
