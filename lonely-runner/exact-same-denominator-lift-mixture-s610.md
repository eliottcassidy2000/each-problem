# S610: exact physical lift mixture across the quotient seam

Read [S610 quotient tower](https://github.com/eliottcassidy2000/math/blob/b18e547a841eee019cff6c28d9697850077adffb/05-knowledge/hypotheses/HYP-2166-lrc-n14-res27-quotient-tower-conservativity.md) and its [actual script](https://github.com/eliottcassidy2000/math/blob/b18e547a841eee019cff6c28d9697850077adffb/04-computation/lrc_n14_res27_quotient_tower_s610.py). This builds on the [S605 quantitative refresh](https://github.com/eliottcassidy2000/each-problem/commit/ee19b46301305e2f6357b7e33d3b3f0bd5d75ac6) by eliminating the error term entirely for a specified physical congruence.

## Exact mixture identity

Fix rational threshold h in (0,1/2), q=1−2h, and an arbitrary fixed core of integer speeds. Partition the circle into actual named safety-mask cells of the core; every endpoint is rational. Let D be any common multiple of their reduced denominators (and any further desired probe moduli). For a positive speed a and any positive v congruent a mod D, write P_a and P_v for the joint law of core safety bits plus that last bit. Then exactly

    P_v = (a/v) P_a + (1−a/v) (P_core ⊗ Bernoulli(q)).

In particular for v>=a this is a genuine convex mixture. Proof: put g(u)=1[||u||>h]−q and let F be any periodic primitive, existing since g has mean zero. On a core cell interval [x,y], the excess of the new safe mass above q(y−x) is (F(vy)−F(vx))/v. Because Dx,Dy are integers, v≡a mod D gives F(vy)=F(ay) and similarly at x. Thus the excess is exactly a/v times the original excess for speed a. Sum over the intervals of each marked core mask. The complementary new bit is automatic. This uses literal endpoint denominators and holds also for arbitrary unions of marked core cells. For v<a the same algebraic identity holds, without the convex-mixture interpretation.

Consequently the total variation distance from the independent appended bit is *exactly* a/v times its original value. If the original all-safe mass is zero and the core mass μ>0, the new all-safe mass is exactly (1−a/v)q μ. This is an exact all-height physical statement, not a finite census. A finite family of old rational probes can be retained without preserving the continuous ground-cell statistic.

## Explicit owner-lift seam

At n=14 remove the speed 12 from AP13, leaving (1,2,...,11,13). The actual common endpoint grid denominator is 5,045,040 and its all-safe mass at threshold 1/14 is exactly 426/35035, by the integer endpoint sweep below. The original last speed 12 gives all-safe mass zero, by the AP pigeonhole inequality. Set D to a common multiple of 5,045,040, 27, and any desired fixed extra CRT or rational-time moduli. For every v=12+kD, k>=1, the resulting bank is a literal four-slack owner-row lift over the same nine-unit spine, matching the original AP residue and all named fixed-clock probes. It has

    P_0(strict) = (2556/245245)(1−12/v)>0.

Check: q=6/7, so q(426/35035)=2556/245245. (Here P_0 means probability of zero danger bits, equivalently all-safe.) This preserves the D/U/N gates, because their moduli can simply be included in D. It does not preserve the physical clock lengths of all pair sums. Thus the lift seam is not merely a classification of a residue row; to decide strictness one must restore the physical endpoints or some equivalent input-dependent certificate. The [all-order single replacement classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/08fad4cc1158a0f8e6570f0498136a335e11be1f) independently verifies strictness for these large replacements; the new result determines their exact safe mass and *whole joint law*.

Archive lenses: [endpoint sharing](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) explains why a fixed interval suffices; [rational row precision](https://github.com/eliottcassidy2000/math/blob/8ea158c6390a49d667a430eb8957418519bde9fc/research/erdos_straus_fixed_row_numerator_periodicity_and_simultaneous_lifts_20261214.md) explains why the common denominator must be kept; [exact fiber second-order drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) illustrates separating the leading term from a signed residual. Erdős's clearance-to-mass comparison controls physical margin; here the conditional mass is exactly affine in reciprocal speed along each congruence rail. No unrestricted LRC assertion.

## Replay: 8,800 exact atom identities plus the AP-minus-12 mass

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function law(v,n){let L=BigInt(n);for(const x of v){let d=BigInt(n*x);L=L/gcd(L,d)*d;}
 let e=new Set([0n,L]);for(let x of v)for(let k=0;k<x;k++){e.add(BigInt(n*k+1)*(L/BigInt(n*x)));e.add(BigInt(n*k+n-1)*(L/BigInt(n*x)));}
 let a=[...e].sort((x,y)=>x<y?-1:x>y?1:0),c=Array(1<<v.length).fill(0n);
 for(let i=1;i<a.length;i++){let s=a[i-1]+a[i],b=0;for(let j=0;j<v.length;j++){let r=s*BigInt(v[j])%(2n*L);if(BigInt(n)*r>2n*L&&BigInt(n)*r<2n*L*BigInt(n-1))b|=1<<j;}c[b]+=a[i]-a[i-1];}
 return {L,c};
}
let checked=0;for(let n=3;n<=7;n++)for(let a=1;a<=8;a++)for(let b=a+1;b<=10;b++)for(let x=1;x<=5;x++){let D=BigInt(n*a*b),v=Number(D)+x,p=law([a,b,x],n),z=law([a,b,v],n),o=law([a,b],n);for(let i=0;i<8;i++){let old=i&3,prob=BigInt(i&4?n-2:2),V=BigInt(v),X=BigInt(x),N=BigInt(n);if(z.c[i]*V*p.L*o.L*N!==z.L*(X*p.c[i]*o.L*N+(V-X)*o.c[old]*prob*p.L))throw Error([n,a,b,x,i]);checked++;}}let all=law([1,2,4,5,7,8,10,11,13],14);function reduce(a,b){let g=gcd(a,b);return [String(a/g),String(b/g)]}let z=law([1,2,3,4,5,6,7,8,9,10,11,13],14);console.log({checked,unitSpine:reduce(all.c.at(-1),all.L),D:String(z.L),core:reduce(z.c.at(-1),z.L),coef:reduce(12n*z.c.at(-1),14n*z.L)});
```
