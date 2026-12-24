# S287 extension (Hadamard pass 218): exact p-adic ball-or-fold classification for two unit modes

**Theorem.** At every prime p≥5, consider f(t)=c+aα^t+bβ^t on Z_p, with nonzero a,b∈Z_p, distinct nonidentity α,β∈1+pZ_p. Let λ=log α, μ=log β, κ=v_p(μ−λ), ξ=−aλ/(bμ). Exactly one of the following two alternatives holds:
- If ξ is NOT in 1+p^κ Z_p, let A=v_p(aλ+bμ). Then (f(t)−f(0))/p^A is an onto isometry of Z_p. The image is exactly the ball f(0)+p^A Z_p.
- If ξ∈1+p^κ Z_p, there is exactly one critical point t0=log ξ/(μ−λ), and an onto isometric variable change u=u(t−t0) such that f(t)=f(t0)+C u², C=f''(t0)/2≠0. Thus its image is exactly a translated scaled square locus, with Haar measure p^(−v_p(C))·p/[2(p+1)].

Consequently the C5 transitive inflation family F(m)=−5+7·2^m+2·3^m has an explicit **exact closure at every prime**, via the S287 unit-shadow theorem and this full-phase classification; no first-tangent cancellation is left unclassified. No global integer density or target-ownership claim follows.

Source: [S287 finite return modes and p-adic closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/wildcard/PROOF.md). That proved open interior even at frozen phases, but did not classify their entire image. The new mechanism is a global two-mode normal form, not general analytic uniformization for arbitrary numbers of modes.

## 1. The two-mode derivative has either no critical point, or precisely one

For p≥5, the usual exp/log are mutually inverse isometries between pZ_p and 1+pZ_p after subtracting1. Since α,β≠1 and differ, λ,μ,μ−λ are nonzero. For all t∈Z_p,

    f'(t)=bμ α^t [(β/α)^t−ξ].

The relative mode (β/α)^t ranges bijectively over 1+p^κ Z_p, proving the exact critical test and root formula. This cleanly separates first-tangent cancellation from whether the relative mode really meets its target. If there is no root, A=v_p(bμ)+v_p(1−ξ) < v_p(bμ)+κ, even if ξ is not integral.

## 2. Noncritical branch: global ball, not just a tiny local inverse

The Taylor coefficients at0 are t^j coefficients c_j=(aλ^j+bμ^j)/j!. For j≥2 split their numerator as

    λ^(j−1)(aλ+bμ) + bμ(μ^(j−1)−λ^(j−1)).

Since λ,μ∈pZ_p, valuation of the first term is ≥A+j−1; of the second at least v_p(bμ)+κ+j−2≥A+1+j−2=A+j−1. After division by j!, the valuation is still ≥A+1 since (j−1)−v_p(j!)≥1 at p≥5. Coefficients tend to zero as j increases. Thus (f(t)−f(0))/p^A has linear unit coefficient and all higher coefficients in pZ_p. Each difference quotient is the same linear unit modulo p, so the normalized map is an onto isometry by digit lifting. This yields the exact global ball.

## 3. Critical branch: a physical square phase

Shift t=t0+z and set a'=aα^t0,b'=bβ^t0. The cancellation a'λ+b'μ=0 gives

    f(t0+z)−f(t0)=C z² U(z),
    C=a'λ(λ−μ)/2,
    U(z)=1+Σ_(j≥3) [2 Σ_(i=0)^(j−2) λ^i μ^(j−2−i)/j!] z^(j−2).

For every j≥3, (j−2)−v_p(j!)≥1 at p≥5, so all nonconstant coefficients of U are divisible by p, and tend to zero. In particular U(z)∈1+pZ_p, and by factoring power differences U(z)−U(w)∈p(z−w)Z_p. Let V(z) be the unique square root of U(z) congruent to1 modulo p. The identity (V(z)−V(w))(V(z)+V(w))=U(z)−U(w) and unit denominator give the same strict Lipschitz bound for V. Therefore u=zV(z) has every difference quotient congruent to1 modulo p; it is a bijective isometry of Z_p. This proves the exact scaled-square normal form on the ENTIRE branch.

The square set in Z_p consists of 0 and p^(2j) times a quadratic-residue unit, j≥0. Its measure is ((p−1)/(2p)) Σ p^(−2j)=p/[2(p+1)]. Multiplication by C gives the stated measure. Different phases can overlap, so the measure of their UNION is not claimed to be the sum of their measures.

The restriction p≥5 is real: at p=3, the j=3 term can have unit ratio to the quadratic coefficient. It need not be suppressed by this argument. We do not assert the two-mode theorem there.

## 4. Complete specialization to C5 at every prime

The inherited count F(m)=−5+7·2^m+2·3^m has at p≥5, for each residue phase r=1,...,p−1, parameters a=7·2^r, b=2·3^r, α=2^(p−1), β=3^(p−1), c=−5. All modes are p-adic units, so f_r(Z_p) over the finite phases is exactly the closure (every physical m lies in a phase, and unbounded positive t is dense). Test ξ_r in the relative-mode subgroup modulo p^κ using integer p-adic log precision. Each phase is explicitly either a ball or a scaled square locus. There is no unknown critical derivative status. Membership inside an individual fold reduces to whether the centered, scaled residue is a p-adic square (or zero).

At p=3 only unit mode2 remains: base 2²=4 has v_3(4−1)=1 and coefficient7 is a unit, so the two phase shadows are 0+3Z_3 and 2+3Z_3. Every actual F(m) belongs to these balls because the nonunit discarded term2·3^m is divisible by3, including the smallest m. At p=2 retain the already proved S287 exact closure {15,41,105} ∪ (1+16Z_2) ∪ (13+16Z_2). Thus no prime is left out.

**Exact count of potentially folded phases.** Set L=p−1, ξ_r=ξ_0 (2/3)^r. The ratio (2/3)^L is 1 modulo p^κ by the definition κ=v_p(log(β/α)), so ord_(p^κ)(2/3) divides L and equals ord_p(2/3) (the reduction kernel is a p-group). If ξ_0 is not a unit, no folds. Otherwise the membership equation ξ_r∈1+p^κ has either no solutions or exactly L/ord_p(2/3) solutions among r=1..L. In particular the six folded phases at p19 below arise because ord_19(2/3)=3, not because every vanishing individual tangent is shared by all residues.

These formulas give an absolute recipe for making residue witnesses: choose the phase, use either the direct isometry or a square root followed by the critical-variable isometry, then approximate t by a sufficiently large nonnegative integer. Physical heights retain the inherited exponential-in-precision debt; the local normal form does not remove it.

## 5. Exact finite controls

410 phase/parameter tests, 21 genuine fold classifications, with every image residue modulo p³ (C5 primes5..47) or p⁴ (additional random two-mode coefficients and bases) compared against exact modular powers. The following are actual C5 fold phases found by the log criterion; their residue image size at precision3 is (p+1)/2 in these simple valuation-two critical cases:
```json
[
  {
    "p": 17,
    "r": 2,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 9
  },
  {
    "p": 19,
    "r": 3,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 10
  },
  {
    "p": 19,
    "r": 6,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 10
  },
  {
    "p": 19,
    "r": 9,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 10
  },
  {
    "p": 19,
    "r": 12,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 10
  },
  {
    "p": 19,
    "r": 15,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 10
  },
  {
    "p": 19,
    "r": 18,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 10
  },
  {
    "p": 31,
    "r": 1,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 16
  },
  {
    "p": 37,
    "r": 20,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 19
  },
  {
    "p": 41,
    "r": 35,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 21
  },
  {
    "p": 43,
    "r": 19,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 22
  },
  {
    "p": 43,
    "r": 40,
    "critical": true,
    "A": 2,
    "k": 1,
    "ka": 1,
    "kb": 1,
    "sz": 22
  }
]
```
Replay (code returns a result from a JS function; all residue arithmetic BigInt):
```js
function mod(a,m){return (a%m+m)%m}
function pow(a,e,m){a=mod(a,m);let x=1n;while(e){if(e&1n)x=x*a%m;a=a*a%m;e>>=1n}return x}
function inv(a,m){let [u,v]=[mod(a,m),m],[x,y]=[1n,0n];while(v){let q=u/v;[u,v]=[v,u-q*v];[x,y]=[y,x-q*y]}if(u!==1n)throw Error("gcd");return mod(x,m)}
function val(a,p,L=100){if(!a)return L;let i=0;while(a%p===0n&&i<L){a/=p;i++}return i}
function log(a,p,prec){let modn=p**BigInt(prec),z=a-1n,s=0n;for(let k=1;k<=2*prec+4;k++){let kk=BigInt(k),v=val(kk,p),zpow=pow(z,kk,p**BigInt(prec+v)),x=(zpow/(p**BigInt(v)))*inv(kk/(p**BigInt(v)),modn);s=mod(s+(k%2?x:-x),modn)}return s}
function test(p,a,b,alpha,beta,precision){
 p=BigInt(p);a=BigInt(a);b=BigInt(b);alpha=BigInt(alpha);beta=BigInt(beta);
 let prec=precision+6,M=p**BigInt(prec),m=p**BigInt(precision),la=log(alpha,p,prec),lb=log(beta,p,prec),ka=val(a*la,p,prec),kb=val(b*lb,p,prec),k=val(mod(la-lb,M),p,prec),A=val(mod(a*la+b*lb,M),p,prec),critical=ka===kb&&A>=ka+k;
 let at=new Set(),t0=null,modD=p**BigInt(precision);for(let t=0n;t<p**BigInt(precision-1);t++){let u=pow(alpha,t,modD),v=pow(beta,t,modD);at.add(mod(a*u+b*v,m).toString());if(critical&&t0===null&&mod(a*la*u+b*lb*v,modD)===0n)t0=t}
 let pred=new Set();
 if(!critical){let step=p**BigInt(Math.min(A,precision)),r=mod(a+b,step);for(let y=r;y<m;y+=step)pred.add(y.toString())}
 else{if(t0===null)throw Error("no root");let center=mod(a*pow(alpha,t0,m)+b*pow(beta,t0,m),m),C=mod(a*pow(alpha,t0,m)*la*(la-lb)*inv(2n,m),m);for(let z=0n;z<p**BigInt(Math.max(0,precision-val(C,p,precision)));z++)pred.add(mod(center+C*z*z,m).toString())}
 if(at.size!==pred.size||[...at].some(x=>!pred.has(x)))throw Error(JSON.stringify({p:String(p),a:String(a),b:String(b),alpha:String(alpha),beta:String(beta),critical,A,k,at:at.size,pred:pred.size}));
 return{critical,A,k,ka,kb,sz:at.size}
}
let cases=0,folds=0,entries=[],rng=921;function rand(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
for(let p of [5,7,11,13,17,19,23,29,31,37,41,43,47])for(let r=1;r<p;r++){let a=7n*2n**BigInt(r),b=2n*3n**BigInt(r),x=test(p,a,b,2n**BigInt(p-1),3n**BigInt(p-1),3);cases++;if(x.critical){folds++;entries.push({p,r,...x})}}
for(let p of [5,7,11,13])for(let i=0;i<25;i++){let a=rand(p*p-1)+1,b=rand(p*p-1)+1,alpha=1+p*(rand(p*p-1)+1),beta=1+p*(rand(p*p-1)+1);if(alpha===beta)continue;let x=test(p,a,b,alpha,beta,4);cases++;if(x.critical)folds++}
return{cases,folds,entries}
```
The finite test's log truncation is only for the bounded precisions used in replay. The all-order classification is by the analytic proof above, not by extrapolating residue tables.

## 6. Three archive roots and current peer bridge

- [kind-pasteur:2026-03-15:S112](https://github.com/eliottcassidy2000/math/commit/bce4958729042035671bf23dfce0477f3591f2a3): Cayley–arctanh rational phase transform and Delannoy duality: the relative exponential α/β supplies the exact coordinate which exposes the derivative's single root; the analogy is a transform mechanism, not a p-adic use of an archimedean identity.
- [mac-mini:2026-06-22:S37](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b): literal C5 pentagon vs H=7 conflict pattern: the count family here uses the actual cyclic-five core; its local fold is a two-mode derivative phenomenon rather than a universal explanation of both forbidden integers.
- [kps:2026-07-09:S99](https://github.com/eliottcassidy2000/math/commit/69df17ea90f10750a3d14399fea06f191741ae29): good-period dichotomy assembly: the missing interface is an exact branch decision, here membership of ξ in 1+p^κ; both branches have explicit constructors rather than a numerical tangent test.
Suelike root selection remains separate from local geometry. Euler's Paley normalization work emphasizes interpreting counts through their true symmetry factors; here even fixed primitive core symmetry can coexist with a folded local image. An open p-adic point is not an ordinary physical count assignment.

No Chan–Pak, RH or other major conjecture is claimed settled.
