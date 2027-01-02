# S81 rhoGlob: genuine uniform Lipschitz continuity, but fixed-P spread monotonicity is false

Source [codex June 22 S81](https://github.com/eliottcassidy2000/math/commit/513b549ad479c5e21ffd15da4056fb81355f088c), actual [compactness script](https://github.com/eliottcassidy2000/math/blob/513b549ad479c5e21ffd15da4056fb81355f088c/04-computation/lrc_rhoglob_compactness_kpswf10.py) read. It samples a real interpolation and 300 merge examples, and from three spread-grown examples concludes fixed-spectator monotonicity and compactness of minimizers. A sampled monotonicity check is not a general compactness proof. The focused/aggregate stored Lean build receipts do not establish the missing witness floor.

Let G_P be times in [0,1] with ||pt||>=1/14 for all p in P. Write W(P,E)=measure(G_P ∩ {t: maxgap({e_i t mod1})>1/7}). 

## Uniform Lipschitz in real offsets
For two matched k-tuples E,F, set eps=max_i |e_i-f_i|. The circular Hausdorff distance between their phase sets at time t is <=eps t. The largest circular gap is twice the circle covering radius, which is 1-Lipschitz in Hausdorff distance. Hence the gap values differ by <=2eps. If the two strict-threshold indicators differ then the E gap is in [1/7-2eps,1/7+2eps]. Assume eps<=1/28. This band lies strictly between 0 and 1 (except an irrelevant zero-length endpoint). Such a gap is realized as the forward circular difference of two distinct phases, so one of the k(k-1) ordered differences d=e_i-e_j obeys frac(dt) in that band. For any such d we must have |d|>=1/14. The band has length 4eps, and [0,1] intersects at most |d|+2 translated periods of dt; its preimage thus has measure <=4eps(1+2/|d|)<=116eps. Union bound proves
```
|W(P,E)-W(P,F)| <= 116 k(k-1) eps.
```
It holds uniformly for every fixed measurable G_P, even for real E or repeated entries, and for larger eps follows from total mass <=1. This is a direct proof of continuity, not numerical interpolation. Merging a point with an existing one cannot decrease W: the physical phase set only shrinks, hence covering radius cannot shrink. Neither fact implies that a far, distinct clock monotonically raises W.

## Exact fixed-P counterexamples to spread monotonicity
In every row compare E with the consecutive k-set C={0,...,k-1}, holding P fixed. All displayed E are primitive, have larger span and even stay within the original bounded interval [0,14].
| k | E | P | W(P,C) | W(P,E) |
|---|---|---|---:|---:|
|8|0,1,3,5,7,9,11,13|2,3,4,7,8|587/1176|7463/15288|
|9|0,2,4,5,7,9,10,12,14|2,7,8,9|151/294|199/420|
|10|0,2,4,5,6,7,8,10,12,14|7,8,10|1097/1960|11/21|

These decreases are respectively 1/91, 39/980 and 211/5880. Independent literal BigInt interval replay verifies each. The [S5 all-joint bounded census](https://github.com/eliottcassidy2000/each-problem/commit/2cfe93d19632fb93223bc1271b8272bf74333a13) still gives strictly positive minima and consecutive global extremizers when P is also minimized. The present counterexamples contradict the stronger fixed-P monotonicity and the inference from sampled examples; they do not contradict those global finite minima or establish zero witnesses.

For k=11,12, find primitive larger-span counterexamples too:
- k=11, E={0,9,...,81,91}, P={9,11}, W=25239454995149/47768232231720 <13861/24255 for consecutive;
- k=12, E={0,11,...,110,122}, P={11}, W=7343179/15387372 <1497/2695 for consecutive.
No assertion for k=13 with no spectators.

Exact replay for any given integer E,P (k arbitrary in the examples):
```javascript

function gcd(a,b){return b?gcd(b,a%b):a}function g(a,b){return b?g(b,a%b):a}function meas(E,P){let diff=[...new Set(E.flatMap((x,i)=>E.slice(i+1).map(y=>y-x)))];let L=1n;for(let d of diff.concat(P))L=L/ g(L,BigInt(d))*BigInt(d);let D=14n*L,bp=new Set([0n,D]);for(let p of P)for(let j=1;j<14*p;j+=2)bp.add(BigInt(j)*L/BigInt(p));for(let d of diff)for(let j=0;j<=7*d;j++)bp.add(BigInt(2*j)*L/BigInt(d));let b=[...bp].sort((a,b)=>a<b?-1:a>b?1:0),A=0n;for(let i=1;i<b.length;i++){let x=b[i]+b[i-1];if(P.some(p=>{let y=BigInt(p)*x%(2n*D);return (y<2n*D-y?y:2n*D-y)<2n*L}))continue;let ph=E.map(e=>BigInt(e)*x%(2n*D)).sort((a,b)=>a<b?-1:a>b?1:0),gap=2n*D+ph[0]-ph.at(-1);for(let j=1;j<ph.length;j++)if(ph[j]-ph[j-1]>gap)gap=ph[j]-ph[j-1];if(gap>4n*L)A+=b[i]-b[i-1];};let z=g(A,D);return [String(A/z),String(D/z)]}

```

In summary the continuity and merge claims are theorems; spread monotonicity of the marked witness is false. A compactness proof must separately handle unbounded sequences (or use a genuinely uniform torus argument), not rely on a monotone span reduction. The [compactness and exit atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) explains the same structural issue. Three archival lenses: [separating a formal modular transfer socket](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19257-L19265), [covering bound on the critical path](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44623-L44631), [same-order designs vs actual local structure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61931-L61939). This is not a general LRC proof.
