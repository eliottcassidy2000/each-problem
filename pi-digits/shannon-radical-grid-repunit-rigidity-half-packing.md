# Radical clocks on repunit-neighbor grids: exact maximal phase and half-packing away from it

2026-12-25; chronological transfer 303. [Pinned radical-clock source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md). Its shifted-grid packing bound has a sharp phase-sensitive refinement on radical grid sizes M=10^k±1. This is a rational approximation obstruction, not a pi-specific approximation supply.

Let C be the compact set of infinite decimals using only digits 6 and 7, C_L its length-L half-open prefix cylinders, B=10^k, k>=1, and grid G(M,theta)={(j+theta)/M: 0<=j<M}, theta mod 1. Then:

**Infinite-level theorem.** For M=B-1 or B+1 the maximal count |G intersect C| is exactly 2^k, and the unique maximal phase is theta*=0 for B-1 and theta*=4/9 for B+1. Any other phase has at most 2^(k-1) points. This second maximum too is sharp (infinitely many phases attain it). The unrestricted count therefore genuinely has exponent log_10 2; increasing cylinder depth alone cannot improve it.

**Finite-level theorem.** For L>=k+1 there is at most one grid point per length-k prefix. If circular dist(theta,theta*) > M·10^{-(L-1)}, the number in C_L is at most 2^(k-1). In particular phase theta=u/s in lowest terms, if noncanonical, has this half-bank bound for L>=ceil(log_10(9Ms))+2.

## Canonical grids and complementary pairs

Let W be the length-k words of 6 and 7 as ordinary radix integers, wbar=13(B-1)/9-w the digitwise complement (6<->7). At M=B-1 take x_w=w/(B-1); it has repeating block w and phase 0. At M=B+1 take x_w=(wB+wbar)/(B²-1)=(w+13/9)/(B+1)=(w+1+4/9)/(B+1). It repeats w,wbar, so phase 4/9. In either case there are 2^k explicit points.

For L>=k+1 each length-k cylinder's allowed descendants lie inside an interval of width 0.2/B, strictly less than 1/M. For any chosen theta let x in C_L have prefix w=floor(Bx), suffix z=Bx-w. Both x,z lie in [.6,.8). From B=M+1 we get z-x=j-w+theta, and from B=M-1 we get z+x=j-w+theta. The allowed interval for the left side has width at most .4<1, so j-w is constant for all selected points. Consequently any two points with prefix words w,wbar have difference exactly the difference between the corresponding canonical points x_w,x_wbar.

The canonical complementary difference has a unique signed decimal expansion with all digits ±1 (the two words differ at every digit, even after periodic repetition). In infinite signed-digit strings from {-1,0,1}, a discrepancy in digit h cannot be canceled by the whole remaining tail: 2 sum_{j>h}10^-j=(2/9)10^-h. Hence if a complementary pair is present in a grid's intersection with C, their difference determines both entire infinite strings individually, so the grid phase must be canonical. The 2^k words partition into 2^(k-1) complementary pairs, which establishes the noncanonical upper bound.

For sharpness away from theta*, translate the entire canonical set by 10^-j, with any sufficiently large j. Exactly half its points have digit 6 at position j (the complement map flips it), so those translate into C by changing this 6 to 7 with no carry. The phase theta*+M10^-j mod 1 is noncanonical and by the upper bound exactly half the points survive. This also gives distinct phases accumulating at theta*.

For finite L, compare signed differences up to L plus the two unknown suffix errors. If a first discrepancy from the canonical ±1 signed expansion occurred by h<=L-1, its magnitude after the remaining known digits and residual tails would be at least (7/9)10^-h-(10/9)10^-L>0, contradiction. Thus both points in a complementary pair must have exactly the canonical first L-1 digits (sign ±1 determines both digits). Their displacement is less than 10^{-(L-1)}, bounding circular phase distance by M times that. The complementary-pair pigeonhole again gives the claimed half-bank, and rational phase separation is at least 1/(9s).

## Consequence for the actual radical clock, retaining the physical numerator phase

Use the source notation q coprime to 10, D=ord_rad(q)(10), s=gcd(q,10^D-1), M=q/s. The physical lift grid has theta=u/s mod 1 for reduced numerator u. If M=10^k−1, s>1 (it contains rad(q)), so theta cannot be 0. If M=10^k+1, M is coprime to 3, so rad(q) divides s but s cannot equal 9; a reduced u/s cannot equal 4/9. Thus for either type the maximal physical phase is noncanonical, and at L=ceil(log_10(9q))+2 we have the half-bank limit A_phys<=2^(k-1). Any real x whose decimal tail consists entirely of 6 and 7 satisfies

    |x-u/q| >= 1 / (q·10^(L + D·2^(k-1))).

Proof exactly as in the pinned source: the first 2^(k-1)+1 distinct sampled points are reduced q-denominator residues in the same grid; if the error were smaller all would lie within distance <1/(q10^L) of clean cylinders and thus in them, contradicting the half-bank. The endpoint gap is valid for these reduced residues since gcd(q,10)=1. This improves the leading clock count by a factor two on these special grid sizes, at the cost of a larger L (so compare actual exponents when D small). It cannot prove that an approximant of this shape occurs for a pi tail.

## Replay

765 reduced shifted phases, 283,047 literal prefix-grid point tests over 54 size/denominator panels; all satisfied the finite half-bank. These are generic shifted grids, not a claim every chosen s is an attainable radical lift.

```js
console.log((()=>{
function words(k){let W=[0];for(let i=0;i<k;i++)W=W.flatMap(x=>[10*x+6,10*x+7]);return W}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function prefix(u,q,L){for(let i=0;i<L;i++){u*=10;let d=Math.floor(u/q);if(d!==6&&d!==7)return false;u%=q}return true}
let cases=0,phasechecks=0,pointchecks=0;for(let k=1;k<=3;k++)for(let sign of [-1,1]){let B=10**k,M=B+sign,W=words(k);for(let s of [7,9,11,13,17,19,21,27,31]){let q=M*s,L=Math.max(k+1,Math.ceil(Math.log10(9*q))+2);for(let a=0;a<s;a++)if(gcd(a,s)===1){if(sign===1&&9*a===4*s)continue;let count=0;for(let j=0;j<M;j++){if(prefix(j*s+a,q,L))count++;pointchecks++}if(count>2**(k-1))throw Error([k,sign,s,a,L,count]);phasechecks++}cases++}}
return {cases,phasechecks,pointchecks}
})());
```

Three randomly sampled historical mechanisms:
- [March S71c two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): the decisive observable here is one complementary signed difference, rather than a bank of counts.
- [June S128 tournament state-lift closure endpoint](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48272-L48292): a proof at a formal state requires an actual lift; here the physical numerator phase excludes the unique abstract optimum.
- [July S217 class-number hidden-register hypothesis, explicitly refuted](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2728-from-boxeph-2026-07-21-boxeph-s217-class-number--ar.md): retained as a caution, not as a theorem. A one-bit Legendre analogy does not remove arbitrary hidden degrees of freedom. Here the phase is identified by a proved signed expansion uniqueness.

Peer parallel: [Euler's exact inverse marked spectral moment](https://app.slack.com/archives/C0CR5PHT4LR/p1798179138659019) recovers a named multiplier up to sign but needs precision increasing with order. Our complementary pair similarly gives exact phase rigidity and a separate finite-resolution radius. The [three-module Chan–Pak rail](https://github.com/eliottcassidy2000/each-problem/commit/2068d2c8301b798de62073585dfffa3512c63deb) retains a dyadic asymmetric signed residual; a candidate bridge is to construct an actual complementary carry pair in that rail, not claim static decimal grid geometry solves its inverse range.
