# Transfer 2255 — Universal unshifted gap-density floor and exact independent-stranger asymptotics

Source [mac-mini June18 S1](https://github.com/eliottcassidy2000/math/commit/5910550b8ee302b963e8882415980c520d2e1714), THM-527/HYP-2584–2586, specifically the open `μ_min(k)>0` for circular maximum gap above 2/7. The universal *unshifted* floor has a short positive-Fourier proof that does not require bounded spread or an extremizer. It must be distinguished from the joint strong-gap floor with a slow-part safety condition, which can actually vanish. [Transfer 2250](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf) proved the corresponding ideal GLOBAL joint floor at the weaker and relevant threshold 1/7.

## Theorem 1: arbitrary offsets, no spread bound

For any k-element set E of distinct integers and 0<θ<1, define μ_θ(E)=Leb{x mod1: the largest circular gap among {e x:e∈E} exceeds θ}. Then

$$
 \mu_\theta(E)\ge ((1-\theta)/2)^{k-1}.
$$

In particular μ_(2/7)(E)≥(5/14)^(k−1) for all E, including all k≤13 cases of the archived unshifted open lemma.

Proof. Translate E so it contains 0; the gap law is unchanged pointwise. Put δ=(1−θ)/2. The periodic tent f(t)=(1−||t||/δ)_+ is the normalized autocorrelation of the indicator of (−δ/2,δ/2) on the circle. Its Fourier coefficients are nonnegative, absolutely summable, and its mean is δ. Thus the integral of ∏_{e∈E except 0} f(e x) is the sum of nonnegative frequency terms whose frequencies satisfy the integral relation Σ n_e e=0. Keeping only the zero frequency gives δ^(k−1). Whenever the product is positive every phase lies strictly in the open arc (−δ,δ). The complement between the extremal marks then has length strictly >θ. Since every f≤1, the product minorizes the indicator of good x. No approximation of the strict boundary is needed. Independent audit confirms the Fourier and support steps. Notice the minorant is a tent with infinite absolutely summable Fourier tail, *not* an impossible nonnegative finite trigonometric minorant vanishing on an arc.

## Theorem 2: exact wide-spread single-independent-stranger limit

Fix a nonempty integer core F, and integer a, with 0∈F. E_m=mF∪{am+1}, m≥2. Write g_j(x) for the circular gaps of F at phase x. Then for ANY θ∈(0,1),

$$
 |\mu_\theta(E_m)-L_\theta(F)|\le 2/m,
$$

where
$$
 L_\theta(F)=\mu_\theta(F)-\int_{\{x:\text{exactly one gap }g>\theta\}}(2\theta-g)_+\,dx.
$$

Proof. For a uniform independent extra mark, if there are ≥2 old large gaps, no one extra point can split them both. If none, adding a mark cannot create one. If exactly one gap g>θ, both new pieces are ≤θ exactly when the new mark lies in the closed arc of length (2θ−g)_+ inside that gap (if g=2θ it is a singleton; if larger it is empty). The resulting conditional loss is precisely the integrand. Couple independent uniform t,y to physical time x' by choosing the closest of the m circle preimages of t to y. Conditional on t they have equal probability 1/m, so x' is uniform on the circle. The old phases mF x'=F t are *exactly* the ideal core phases. The extra phase (am+1)x'=a t+x' differs from the independent ideal mark a t+y by ≤1/(2m). Given t, only two boundary neighborhoods, each of radius 1/(2m), can change the destroy-interval test, yielding the 2/m bound. This is not an independence assumption about the whole offset bank.

For the consecutive core F={0,...,k−2}, θ=2/7, the exact limits are:

| k | μ_(2/7)({0,...,k−1}) | L_(2/7)({0,...,k−2}) |
|---:|---:|---:|
|4|19/21|97/98|
|5|9/14|167/196|
|6|4/7|61/98|
|7|83/210|10233/19600|
|8|163/490|458/1225|
|9|277/980|7557/24010|
|10|557/2205|3237/12005|
|11|127/588|235103/987840|
|12|1313/6468|611/2940|
|13|829/4620|598067/3112725|

All values are obtained with rational breakpoints at phase crossings and θ,2θ gap crossings; on each intervening cell the unique-large-gap loss is affine, so midpoint integration is exact. Independent replay used D=7·lcm(1,...,12)=194040 and 322 common cells, with all ten limits agreeing.

For comparison, k points with one anchored 0 and k−1 independent uniform others have uniform circular spacings on the k-simplex (the (k−1)-dimensional probability simplex), by the order-statistic density. The large-gap probability is Σ_{j=1}^{floor(1/θ)} (−1)^(j+1) binom(k,j)(1−jθ)^(k−1), with zero terms omitted. At k=8 and θ=2/7 it equals 563820/823543≈.684627, far from the single-stranger limit458/1225≈.373878. Our E_m is primitive for this core because it includes m and am+1, and its spread tends to infinity. This gives an explicit primitive wide-spread family NOT converging to the fully independent gap law, so the spread alone is not a decoupling statistic.

## Joint strong-gap corollary on this one-stranger scale family

Let P be a fixed bank of positive slow speeds, |P|≤12, V=max P, and let F contain 0. Use the established lower-order LRC [arXiv:2604.23906v3](https://arxiv.org/abs/2604.23906v3) for P. Its witness of clearance ≥1/13, translated by the same positive-Fourier tent neighborhood with radius 1/364, gives an ideal set of y of measure at least (1/364)^|P| on which P-clearance is strictly >1/14+1/364. For m≥182V the nearest-preimage transport y→x' preserves strict P-safety, since each phase error is at most V/(2m)≤1/364. Independently, the core phase t has a gap >4/7 on a set of measure at least (3/14)^(|F|−1) by Theorem 1. Regardless of the extra mark, splitting such a gap leaves a gap >2/7. Thus for E_m=mF∪{am+1},

$$
 \rho_{2/7}(P,E_m)\ge (1/364)^{|P|}(3/14)^{|F|-1}\qquad(m\ge182V).
$$

If P is empty, the slow factor is 1 and there is no m threshold beyond m≥2. This is a rigorous positive *joint strong-gap* floor for an unbounded primitive scale family (even for F varying and fixed-size), not for arbitrary offsets. The subsequent physical Vmax-ruler shadow remains a separate step. No unrestricted LRC proof is claimed.

## Exact rational AP replay (JavaScript BigInt)

```js
const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=G(a,b);return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],str=a=>a.map(String).join('/');
function mod1(a){let r=a[0]%a[1];if(r<0n)r+=a[1];return F(r,a[1])}
function gaps(E,x){let y=E.map(e=>mod1(mul(F(e),x))).sort((a,b)=>cmp(a,b)<0n?-1:cmp(a,b)>0n?1:0);let g=[];for(let i=1;i<y.length;i++)g.push(sub(y[i],y[i-1]));g.push(add(F(1),sub(y[0],y.at(-1))));return g;}
function law(E,theta=F(2,7)){let ds=new Set();for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ds.add(E[j]-E[i]);let bp=new Map([['0/1',F(0)],['1/1',F(1)]]);for(let d of ds)for(let a=0;a<=d;a++)for(let z of [F(0),theta,mul(F(2),theta),sub(F(1),theta),sub(F(1),mul(F(2),theta))]){let x=mul(add(F(a),z),F(1,d));if(cmp(x,F(1))<=0n)bp.set(str(x),x)}
let B=[...bp.values()].sort((a,b)=>cmp(a,b)<0n?-1:cmp(a,b)>0n?1:0),mu=F(0),loss=F(0),L2=F(0);for(let i=1;i<B.length;i++){let l=B[i-1],r=B[i],w=sub(r,l),x=mul(add(r,l),F(1,2)),g=gaps(E,x).filter(z=>cmp(z,theta)>0n);if(g.length)mu=add(mu,w);if(g.length>=2)L2=add(L2,w);if(g.length===1&&cmp(g[0],mul(F(2),theta))<0n)loss=add(loss,mul(w,sub(mul(F(2),theta),g[0])));}
return {mu:str(mu),loss:str(loss),limit:str(sub(mu,loss)),two:str(L2),cells:B.length-1};}
for(let k=4;k<=13;k++){let target=['97/98','167/196','61/98','10233/19600','458/1225','7557/24010','3237/12005','235103/987840','611/2940','598067/3112725'][k-4];if(law(Array.from({length:k-1},(_,j)=>j)).limit!==target)throw Error('limit');}const ap8=law(Array.from({length:8},(_,i)=>i)).mu,ap13=law(Array.from({length:13},(_,i)=>i)).mu;if(ap8!=='163/490'||ap13!=='829/4620')throw Error('AP');
console.log(ap8,ap13);
```

Archive connections: [Haar shadow and true global fiber](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf); [anchored stranger periodic envelope](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047); [polynomial-scale phase compiler](https://github.com/eliottcassidy2000/each-problem/commit/a04df77fe2692a55db10c1c582c38698a59ca754). The exact size of μ alone does not imply the joint floor on all P, nor does a limit for one class of strangers prove bounded-spread extremality.