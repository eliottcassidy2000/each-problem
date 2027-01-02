# Arbitrary coherent added block and gK8: five-clock core cap without consecutive shape

Source: [S21b actual log and broadcast](https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00) reports that an intermediate slack floor fails at k=12 while the direct gK8 cap remains plausible. The gK8 array is (10,0,0,1,0,0,10). This extends the [independent singleton S21 cap](https://github.com/eliottcassidy2000/each-problem/commit/e470e7aca27521e9b5387c406c3d4a7b4eea7060) to a genuinely dependent added block without any consecutive-shape hypothesis.

## Five core clocks and one correlated common-phase block

Let the anchored core consist of zero and five nonzero clocks (their joint distribution may be arbitrary). It misses a named nonempty sector set S in Z/7. Add r=m-5 clocks for m=7..11, i.e. r=2..6. In the reference torus, these r clocks have arbitrary distinct offset characters b_i x and a common independent uniform anchor phase phi. The core can depend on x (and other variables), but not phi. Each nonzero difference of two offset characters is Haar-uniform on the circle.

For any fixed x, split phi uniformly into its residual fraction within a sector and its uniform seven-valued sector shift U. Before shift the added clocks occupy some nonempty set B, size <=r. Conditional on that residual fraction and x, the missing count after adding is |S minus (B+U)|. With g=(1,0,0,1/10,0,0,1), the following finite mask inequality holds for every nonempty S excluding anchor sector 0 and every nonempty B of size at most r, for r=1..6:
```
(1/7) Σ_(U=0)^6 g(|S minus (B+U)|) <= r/7.
```
It suffices to check masks B containing 0 (translate B) and the 63 nonempty S from sectors 1..6. The exact exhaustive proof below returns sharp maxima 10r out of 70 for each r, attained by taking S singleton and B of size r. Moreover if a collision occurs in the block then |B|<=r-1 and the upper bound drops by 1/7, even when the core's S depends on the same slow variable x.

Any one pair of distinct offsets shares a sector with probability exactly 1/7: conditional on their relative phase d, the common uniform phi gives collision probability (1-7||d||)_+, and d is Haar-uniform, so the triangular integral is 1/7. The collision event is invariant under common sector rotation. Consequently
```
E g(C_final) <= r/7 - 1/49 = (7r-1)/49.
```
No independence between the within-block occupancy and the core missing set was assumed. This is sufficient even for k=12, where the naive 6/7 bound alone would only tie cap. All five archived cap rows are strict:

| m | r | majorant bound | cap | sufficient 7-unit Jackson height |
|---|---:|---:|---:|---:|
| 7 | 2 | 13/49 | 2243/5880 | 354 |
| 8 | 3 | 20/49 | 1979/4004 | 548 |
| 9 | 4 | 27/49 | 55/91 | 994 |
| 10 | 5 | 34/49 | 66/91 | 1878 |
| 11 | 6 | 41/49 | 6/7 | 3180 |

The heights use the exact rational Jackson ledger and previous whole-word TV transfer, with the actual reference model above and no low-height scalar-versus-vector aliases. There is no claim all physical shapes give such a five-core plus common-carrier representation. In particular the arbitrary-shape, aliased and other multi-carrier branches remain separate.

```js
function pc(x){let n=0;while(x){x&=x-1;n++}return n}const g=[10,0,0,1,0,0,10],caps=[[2243n,5880n],[1979n,4004n],[55n,91n],[66n,91n],[6n,7n]],P=1000000n;
for(let r=1;r<=6;r++){let best=0;for(let S=2;S<128;S+=2){let c=pc(S);for(let B=1;B<128;B+=2){if(pc(B)>r)continue;let n=0;for(let u=0;u<7;u++){let R=((B<<u)|(B>>(7-u)))&127;n+=g[c-pc(S&R)];}best=Math.max(best,n)}}if(best!==10*r)throw Error("shape");text([r,best]);}
function eta(N){N=BigInt(N);const C0=N*(2n*N*N+1n)/3n;let s=0n;for(let k=1n;k<=2n*N-3n;k+=2n){let C=k<=N?(4n*N**3n-6n*N*k*k+2n*N+3n*k**3n-3n*k)/6n:((2n*N-k)**3n-(2n*N-k))/6n;s+=C*P/(k*k)}let d=2n*355n**2n*C0*P,n=d/2n-8n*113n**2n*s;return [n,d]}
for(let m=7;m<=11;m++){let r=m-5,[a,b]=caps[m-7],G=49n*a-b*BigInt(7*r-1),GD=49n*b;if(G<=0n)throw Error("cap");let N=2;for(;;N++){let [n,d]=eta(N);if(BigInt(7*m)*n*GD<G*d)break}text([m,r,7*r-1,49,N,2*N-2])}
```

## Separate pair-plus-singleton extension

Heraclitus proposed a translation-invariant pair law (Slack 1798865651.869219). Our correction at 1798865675.969289 was accepted: for collision mass theta=w_0 and missing set S of size c, D=Σ_(d!=0) w_d |S intersect (S-d)|/7, the correct update is
```
f(c)+(2-theta)c/7 * Δf(c)+D * Δ²f(c),
Δf(c)=f(c-1)-f(c).
```
Both hits landing in the same sector remove one sector, not two. The sharp D bounds are (1-theta)[(2c-7)_+,c-1]/7 for c=1..6. Independent pair gives theta=1/7, D=c(c-1)/49, recovering T².

With arbitrary anchored core of at most five nonzero clocks, one translation-invariant pair independent of the core and r other independent singleton clocks, m=7..11, r>=m-7, the exact worst-case majorants are 20/70,190/490,1630/3430,13210/24010,103270/168070. They clear all caps. Here the pair may coincide with arbitrary probability 0<=theta<=1, and this is a different model from the coherent-block argument. A convex mixture of deterministic pair offsets d suffices, so all worst-case values follow by literal set enumeration, not assuming uniform pair collision. Transfer cutoffs by the previous whole-word lemma are 430,442,410,336,266 respectively.

```js
const caps=[[2243n,5880n],[1979n,4004n],[55n,91n],[66n,91n],[6n,7n]];let ans=[];function pc(a){let s=0;while(a){a&=a-1;s++}return s}
for(let m=7;m<=11;m++){let f=[10n,0n,0n,1n,0n,0n,10n],den=10n,best=[0n,1n,0,0,0];for(let r=0;r<=m-2;r++){if(r>=m-7){for(let S=0;S<128;S+=2){let c=pc(S);if(c<Math.max(0,6-(m-r-2)))continue;for(let d=0;d<7;d++){let num=0n;for(let a=0;a<7;a++){let b=(a+d)%7;let u=((1<<a)|(1<<b))&S;num+=f[c-pc(u)]}if(num*best[1]>best[0]*den*7n)best=[num,den*7n,r,S,d]}}}f=f.map((v,c)=>BigInt(7-c)*v+(c?BigInt(c)*f[c-1]:0n));den*=7n}let [a,b]=caps[m-7];if(best[0]*b>=a*best[1])throw Error("fail");ans.push([m,...best.map(String)])}text(ans);
```

## Crosswalk

- [Walk reciprocity and hidden cone ties](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7211-L7220): a state-level equality can conceal different support distributions. Here keep the named occupancy mask until rotation.
- [Covering floor correction, mediant versus convergent](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34591-L34600): do not import an intermediate floor from a particular shape. The direct cap is what survives.
- [Named king rows and cycle census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61231-L61240): a cycle-support count must not double-charge rotations or repeats. Here an actual repeated sector reduces occupancy cardinality by one.
- Atlas: hidden-mixed-direction, joint-switch-legality, coherence-vs-cost. Heraclitus/Gauss two-apex linear-register observations likewise distinguish the physical mark from scalar count; no Hamilton constructor follows.

No unrestricted LRC, Gilbreath or Sierpinski proof.
