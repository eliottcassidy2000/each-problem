# Zero-Regiment true seam: reserve parity gives a second actual smaller-orbit handoff

2026-12-25; chronological transfer 307, last chronological row before wrapping to the start of the pinned manifest (not completion of the circular lap). [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md), building on the user's [Zero-Regiment Calculus](https://github.com/jackyreaps/zero-regiment-calculus/tree/main/collatz). The source distinguishes modified enforced descent from ordinary Collatz. We retain that distinction and extend the *actual* plus-rail common-future induction gates.

Let S(n)=oddpart(3n+1) on positive odd n. Use n=2^(m+1)q−1 with m>=1 and q odd, a=3^m q, v=v2(a−1). The immediate contractive, good seam v=1, smaller-preimage n=2 mod3, and high-reserve descent gates in the source are unchanged. On a bad seam v>=2, z=oddpart(a−1) and u=S^(m+1)(n)=3·2^(v−1)z+1. Put j=floor((v−2)/2), w=3^(j+1) z. Exact quartering identity gives

    S^j(u) = 4w+1 if v odd,
    S^j(u) = 2w+1 if v even.

**Odd reserve:** S(4w+1)=oddpart(12w+4)=S(w), so n literally joins the true orbit of w without any additional congruence. The first new handoff is at step m+j+2. Thus whenever w<n this excludes n as the smallest hypothetical positive nonconvergent seed.

**Even reserve:** y=2w+1 is a new ascending root. Its projection (y−1)/2=w is the same named candidate. Let h=v2(w+1) and q'=(w+1)/2^h, so y=2^(h+1)q'−1. The already proved good seam applies precisely when 3^h q'≡3 mod4, and then S^(h+1)(y)=S^(h+1)(w). Thus when w<n, half the dyadic refinements in each exact (m,v) class have a genuine second smaller-orbit handoff.

Proof of the half: for exact v, write q=q0+2^(v+1)k, q0=(3^m)^(-1)(1+2^v) mod 2^(v+1), least positive representative. Then z varies over an odd arithmetic progression with odd-step increment after division by two: z=z0+2·3^m k, and w=3^(j+1)z likewise ranges uniformly over odd residues modulo every power of two. Conditional on any h>=1, (w+1)/2^h is uniformly odd mod4. Thus exactly half of those q choose the good second seam. This is a periodic/limiting density statement on actual arithmetic progressions, not a probabilistic model of an ordinary orbit.

## Exact all-lift smaller-witness test

For either parity,

    w<n iff J q > K, where
    J=2^(m+v+1)−3^(m+j+1), K=2^v−3^(j+1).

For J>0 and J q0>K, the entire exact-v progressions satisfy w<n. No approximation of endpoint ratio is used. The original high-reserve gate sometimes excludes yet more q, but this test brings in lower reserves missed by the direct height test. In particular m=1,v=2 and m=2,v=2 now have the second-seam half; m=2,v=3 and m=3,v=3 have full odd-reserve handoffs. m=3,v=2 remains unresolved by these gates; repeat of a bad even seam need not be a physical contraction.

## Rigorous upper density of undispatched local profiles

Among odd starts m has mass 2^(-m-1), conditional on m the exact v has mass 2^-v. The filter q≠0 mod3 retains 2/3 of each finite dyadic cylinder (and of each second-seam parity class by CRT and the countable h split). For each m choose the first j0 passing the source's high-reserve condition

    J0=2^(m+2+2j0)−3^(m+1+j0)>0,
    J0*[(3^m)^(-1) mod 2^(2j0+1)] > 2^(2j0+2)−3^(j0+1).

Then all v>=V_m=2j0+1 are already discharged. For v=2,...,V_m−1 retain contribution 2^(-m-v)/3 unless the all-lift w<n test passes: then retain zero for odd v and half for even v. Sum m=1,...,30 and bound the remaining m>30 using only v>=2 and q nonzero mod3, giving tail <=2^-31/3. Exact BigInt summation yields upper bound

    7869891994214169303713598155014197 /
    124615124604835863084731911901282304
    = 0.06315358604479353... < 0.063154 (odd starts).

Consequently these explicit induction gates leave less than 6.3154% of odd-start profiles undispatched (3.1577% of all integers). The source's two selected high-reserve classes gave 23/192 (~11.98%) of odd starts. The new bound is not a density of divergent integers and neither statement proves unconditional convergence on the complementary density: the gate is conditional on minimality, which only guarantees smaller seeds converge if a counterexample exists. The purpose is to isolate actual candidate classes for a least counterexample.

## Exact replay

12,288 bad-seam cases m=1..24 and odd q<=2047: 4,100 odd-reserve joins, 8,188 even-reserve cases, 4,095 successful second good seams. All endpoint identities replayed, including 1,084 smaller-witness joins. Exact high-reserve test and rational upper density:

```js
console.log((()=>{
function v2(a){let n=0;while(a!==0n&&a%2n===0n){a/=2n;n++}return n}
function odd(a){return a>>BigInt(v2(a))}
function S(a){return odd(3n*a+1n)}
function step(a,k){while(k--)a=S(a);return a}
let checks=0,oddjoins=0,evenjoins=0,goodSecond=0,lower=0;for(let m=1;m<=24;m++)for(let q=1n;q<=2047n;q+=2n){let n=2n**BigInt(m+1)*q-1n,a=3n**BigInt(m)*q,v=v2(a-1n);if(v<2)continue;let z=odd(a-1n),u=step(n,m+1),j=Math.floor((v-2)/2),w=3n**BigInt(j+1)*z,y=step(u,j);if(v%2){if(y!==4n*w+1n||S(y)!==S(w))throw Error("odd");oddjoins++;if(w<n)lower++}else{if(y!==2n*w+1n)throw Error("even");let h=v2(w+1n),r=(w+1n)>>BigInt(h);if((3n**BigInt(h)*r-1n)%4n===2n){if(step(y,h+1)!==step(w,h+1))throw Error("second");goodSecond++;if(w<n)lower++}evenjoins++}checks++}
return {checks,oddjoins,evenjoins,goodSecond,lower}
})());
```
```js
console.log((()=>{
function inv(a,m){let x=1n,y=0n,b=m;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inverse");return (x%m+m)%m}
function gate(m){for(let j=1;j<1000;j++){let M=2n**BigInt(2*j+1),q0=inv(3n**BigInt(m)%M,M),J=2n**BigInt(m+2+2*j)-3n**BigInt(m+1+j),K=2n**BigInt(2*j+2)-3n**BigInt(j+1);if(J>0n&&J*q0>K)return {j,V:2*j+1,q0:String(q0)}}throw Error("gate")}
function lower(m,v){let j=Math.floor((v-2)/2),X=2n**BigInt(v),J=2n**BigInt(m+v+1)-3n**BigInt(m+j+1),K=X-3n**BigInt(j+1),q0=(inv(3n**BigInt(m)%(2n*X),2n*X)*(1n+X))%(2n*X);return J>0n&&J*q0>K}
let terms=[];for(let m=1;m<=30;m++){let g=gate(m);for(let v=2;v<g.V;v++){if(lower(m,v)&&v%2)continue;terms.push(m+v+(lower(m,v)?1:0))}}terms.push(31);let e=Math.max(...terms),num=terms.reduce((s,j)=>s+(1n<<BigInt(e-j)),0n),den=3n*(1n<<BigInt(e));if(num*1000000n>=63154n*den)throw Error("bound");return {num:String(num),den:String(den),bound:Number(num)/Number(den),terms:terms.length,e}
})());
```

Three independently sampled archive roots:
- [May S6 literal odd-cycle multiplicity in H=P(2)](https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152): a named cycle/support must not be identified with all paths that touch it; analogously the shared endpoint is an actual orbit join, not a matching scalar decay.
- [June S62 AP skip-and-patch unification](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba): two different healing modes can follow from one exact marked defect; reserve parity here separates literal odd join from even second-seam gate.
- [July S419 tight threshold and bounded defect census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2812-from-klein-2026-07-24-klein-s419-two-self-containe.md): test the actual target threshold w<n instead of a relaxed asymptotic ratio.

Peer parallel: [repeated maximal-phase cancellation](https://github.com/eliottcassidy2000/each-problem/commit/795decba1c07c707b151bc649d5a3b3d48db70f2) similarly retains the actual dyadic position and separates broad-phase exceptions from closed same-phase families. [Translated-window excursion obstruction](https://github.com/eliottcassidy2000/math/commit/7aa30000ec3a63d8d12fb98db31db4e087f42962) shows that finite charts alone cannot price unrestricted long excursions. The next actual test is a second bad even seam with low reserve, not another formal filtered density. No proof of universal ordinary Collatz.
