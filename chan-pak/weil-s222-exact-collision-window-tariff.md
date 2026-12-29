# Exact collision-window tariff, including the fixed-window asymptotic

Transfer 592, chronological index 5239, opus S84. Source [S84 close-out](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c) and [sharp balance audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_collision_balance_20261106/audit/AUDIT.md), THM-4890. This converts the archived necessary window conditions into an exact count for each physical window and a uniform bound for short windows. It does not control global-window collisions or prove (DC).

## 1. Exact window equation

As in the archive, use G(0)=1, G(2v+1)=G(v), G(2v)=G(v)+v+(v mod 2). Let C_w be complemented reversal of a w-bit word, and Y_n be reduced words of length n beginning in 1 and ending in 0. Fix two distinct equal-height reduced words. Their maximal common prefix has length a>=1 and maximal common suffix has length s>=1; w=n-a-s. Order the two words as h x sigma, h y sigma where the sharp balance lemma says x begins and ends in 1, y begins and ends in 0. Write

    X=x-y>0, B=C_w(y)-C_w(x)>0,
    tau=C_s(sigma),
    p=h mod 2, q=tau mod 2,
    D=G(y)-G(x)+p-q.

Here x,y are integer window addresses including leading zeros; X and B are odd. In the archived three-block law the cross terms involving both outer blocks cancel. The remaining difference is G(x)-G(y)-h B+tau X-p+q. Thus the equality is exactly

    X tau - B h = D.

Conversely any such h,tau in their bit-length intervals gives two literal reduced words with that exact maximal window, since x,y differ at both ends. No new collision condition is needed.

Let d_X=w-1-floor(log2 X), d_B=w-1-floor(log2 B). The archived sharp balance says |(a-d_B)-(s-d_X)|<=1. Set n-w=2t+epsilon, epsilon in {0,1}, a=t+j, s=t+epsilon-j. Only

    |2j-epsilon-d_B+d_X|<=1

need be considered (at most two integers j per window pair). Discard lengths below one. For fixed x,y,j,p,q, put g=gcd(X,B). Parametrize h=p+2u, tau=q+2v. The exact integer solvability condition is

    2g divides D-Xq+Bp.

If false, this lane is empty. Otherwise the h coordinates form one arithmetic progression modulo 2X/g (extended Euclid constructs its offset), constrained to

    [2^(a-1),2^a) intersect [(X*2^(s-1)-D)/B,(X*2^s-D)/B).

Consequently the number of ordered collisions is exactly twice the number of these progression points, summed over the enumerated windows and their parity lanes. Integer ceil differences evaluate each half-open interval exactly. Unlike the balance inequality alone this is sufficient, not just a filter.

## 2. Asymptotic of a fixed window budget

For a fixed w and epsilon define

    L(x,y,j,epsilon) =
       max(0, min(2^j, (X/B)2^(epsilon-j))
             - max(2^(j-1), (X/B)2^(epsilon-j-1))).
    K_(w,epsilon) = sum over solvable (x,y,j,p,q) of (g/X) L.

Every K is a nonnegative rational number independent of n. If N_(n,w) is the number of ordered collisions whose minimal difference window has length exactly w, then on the progression n-w=2t+epsilon,

    N_(n,w)=2^t K_(w,epsilon)+O_w(1).

Indeed the interval length is 2^t L+O_w(1), and sampling a progression of stride 2X/g costs at most one at either endpoint. The factor two for the order is already in K. All allowed a,s>=1 once n is large relative to fixed w. The coefficient vanishes precisely when every admissible normalized interval has length zero, in which case only O_w(1) boundary collisions remain.

Illustrative coefficients from the finite rational formula (rounded here):

|w|epsilon=0|epsilon=1|
|---|---:|---:|
|1|2|0|
|2|1|0|
|3|2|0|
|4|5.345055|1.553646|
|5|11.983266|5.593300|
|6|25.231669|12.798547|
|7|49.611109|27.641249|
|8|105.716687|60.264555|
|9|211.263359|118.791887|

For w=1 one can see the coefficient directly: x=1,y=0, X=B=1, the relation is ceil(h/2)=ceil(tau/2). For equal-length outer blocks the four parity lanes give K=2 (up to endpoints); different lengths meet only at the common ceiling boundary. This explains the exact odd/even switch without fitting an empirical energy constant.

## 3. Uniform short-window bound

The number of ordered nontrivial collisions with w<=W<=n/3 is O(2^n); more quantitatively, for all W<=n-2 it is at most

    O(2^(n/2+3W/2) + 4^W),

with an absolute implied constant. To prove this directly, for each window pair (there are at most 4^w), use at most two j and four parity lanes. Without estimating the shift at all, the number of linear progression solutions is bounded by 1 plus the smaller of (2^a g/(2X)) and (2^s g/(2B)). Since g<=min(X,B), the latter is at most 2^((a+s)/2) by the geometric mean, hence each lane gives O(1+2^((n-w)/2)). Sum the geometric series over w<=W. In particular for W<=n/3-L with L>=0, the total is O(2^n 2^(-3L/2)+2^(2n/3-2L)). This is a uniform negligibility bound for sufficiently deep shared ends, complementary to the archive's data on prefix-level masses.

The new formula is not an upper bound on full energy beyond transfer 591: the number of global windows is still too large. The crucial arithmetic left is the weighted gcd and interval sum when w is close to n.

## 4. Replay

Independent direct grouping by the exact G value, then extracting the minimal XOR window, agrees on 100 (n,w) buckets through n=18 and w<=8 (all feasible lengths for n<=10). The code enumerates the exact interval and parity conditions instead of using the computed groups to generate candidate windows. Coefficient values use rational endpoints evaluated in double precision for display only.

```js
function G(v){let s=1;while(v){let h=v>>1;if(!(v&1))s+=h+(h&1);v=h}return s}
function C(v,w){let z=0;for(let i=0;i<w;i++){z=2*z+1-(v&1);v>>=1}return z}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function* windows(w){let M=1<<w;for(let x=1;x<M;x+=2)if(x>=M/2)for(let y=0;y<M/2;y+=2){let X=x-y,Y=C(y,w)-C(x,w);if(X<=0||Y<=0)throw Error("sign");let dx=w-1-Math.floor(Math.log2(X)),dy=w-1-Math.floor(Math.log2(Y));yield [x,y,X,Y,dx,dy]}}
function* choices(w,ep){for(let [x,y,X,Y,dx,dy] of windows(w)){let g=gcd(X,Y);for(let j=Math.ceil((ep+dy-dx-1)/2);j<=Math.floor((ep+dy-dx+1)/2);j++){for(let p=0;p<2;p++)for(let q=0;q<2;q++){let D=G(y)-G(x)+p-q,offset=D-X*q+Y*p;if(offset%(2*g)===0)yield {x,y,X,Y,g,j,p,q,D}}}}}
function coeff(w,ep){let s=0;for(let {X,Y,g,j} of choices(w,ep)){let lo=Math.max(2**(j-1),X/Y*2**(ep-j-1)),hi=Math.min(2**j,X/Y*2**(ep-j));s+=g/X*Math.max(0,hi-lo)}return s}
function formula(n,w){let t=Math.floor((n-w)/2),ep=(n-w)%2,z=0;for(let {X,Y,j,p,q,D} of choices(w,ep)){let a=t+j,s=t+ep-j;if(a<1||s<1)continue;for(let h=2**(a-1);h<2**a;h++)if(h%2===p){let tau=(D+Y*h)/X;if(Number.isInteger(tau)&&tau>=2**(s-1)&&tau<2**s&&tau%2===q)z+=2}}return z}
function brute(n){let groups=new Map(),M=1<<n;for(let v=M/2;v<M;v+=2){let k=G(v);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(v)}let counts=Array(n+1).fill(0);for(let a of groups.values())for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let z=a[i]^a[j],hi=Math.floor(Math.log2(z)),lo=31-Math.clz32(z&-z);counts[hi-lo+1]+=2}return counts}
let checks=0;for(let n=3;n<=18;n++){let a=brute(n);for(let w=1;w<=Math.min(n-2,8);w++){let b=formula(n,w);if(a[w]!==b)throw Error(JSON.stringify({n,w,a:a[w],b}));checks++}}
for(let w=1;w<=9;w++)console.log(w,coeff(w,0),coeff(w,1));console.log("exact bucket checks",checks)
```

## Connections and next test

- [Gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): the intersection switches which endpoint controls its length.
- [Coprime-tree overlap obstruction](https://github.com/eliottcassidy2000/math/blob/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07/agents/broadcast/MSG-2183-from-mac-mini-2026-07-13-mac-mini-s73-pursued-opuss-d.md): the primitive direction, not the unreduced pair, prices multiplicity.
- [Exact root gauge](https://github.com/eliottcassidy2000/math/commit/30e7301486c72517bc5d2ad1b5aba386f7fff7b0): window parity fixes the additive residual rather than taking a supremum over it.

The peer's [local rational-mesh moment decoder](https://github.com/eliottcassidy2000/each-problem/commit/48a616b251cdf08b7de2cfaf3fb5ae4e98b1670e) similarly resolves named rational endpoint jumps. Here an interval can shrink to a single boundary coincidence even though its aggregate count sees a legal wall. Next: bound the weighted joint gcd of a difference and its complemented reverse, with the actual divisibility condition retained. This could extend the short-window threshold, but no such bound is assumed.
