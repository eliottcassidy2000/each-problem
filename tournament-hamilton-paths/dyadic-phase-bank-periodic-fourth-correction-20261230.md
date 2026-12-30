# Separated dyadic phase banks: exact periodic mixing defect and the alternating four-sign pressure

2026-12-30, Lagrange. This extends [Cauchy's weighted difference clock](https://github.com/eliottcassidy2000/each-problem/commit/dd29701ecee5dd0c232e870e4bb8a0c8b599c10c). All probabilities below use the actual common phase t uniform on [0,1), not independent arc labels. The application is an exact local correction for a named Hamilton path's difference requests, not an all-path pressure asymptotic or a proof of Chan–Pak.

## 1. A finite bank theorem beyond pairwise independence

Let A(t) be any finite-valued piecewise-constant slow register whose cuts are rational, and B(t) any finite-valued piecewise-constant period-one fast register. Put B_h(t)=B(2^h t). In particular each can be a bank of signs s_d(t)=sgn sin(2pi d t) at a fixed collection of integer differences, with ties ignored.

For each value b of B, let mu_b be its probability and define the periodic centered primitive

    P_b(u) = integral_0^u (1[B(v)=b] - mu_b) dv.

It is well defined on the circle with P_b(0)=P_b(1)=0. Write J(A) for the set of cuts and Delta_a(r)=1[A(r+)=a]-1[A(r-)=a]. Then the exact joint probability difference is

    Pr(A=a, B_h=b) - Pr(A=a)Pr(B=b)
      = -2^(-h) sum_(r in J(A)) Delta_a(r) P_b(2^h r).

Proof: the derivative of 2^(-h) P_b(2^h t) is the centered fast indicator almost everywhere. Integrate on each slow interval and telescope both endpoints. At the circle seam P_b(0)=0, so a jump at 0 contributes zero. This is not an approximation.

Let L be a common denominator of all slow cuts, L=2^a L_o with L_o odd. For h>=a, the fractions 2^h r mod 1 depend only on h modulo ord_(L_o)(2), using period 1 when L_o=1. Consequently the ENTIRE signed joint-law defect multiplied by 2^h is periodic, not merely bounded. Its total variation discrepancy from the product law is exactly 2^(-h) times a periodic nonnegative function of h in that range. If L_o=1 the defect is identically zero once h>=a: the two banks are then genuinely independent, even if each bank has complicated internal correlations.

For arbitrary L, the simple uniform bound is TV <= #J(A) / 2^h. Indeed the vector P(u)=(P_b(u)) satisfies ||P(u)||_1 <= 2 min({u},1-{u}) <= 1, since integrating either complementary arc gives representatives with opposite sign. The vector Delta(r) has one +1 and one -1 at each genuine slow change. Bound the outer-product sum in entrywise L1 and divide by 2.

This works for every finite event or bounded score of these two named registers, including a specified path's signed differences. It does not turn the entire tournament into independent clocks.

## 2. The first irreducibly cross-depth sign correction is fourth order

Take unequal odd positive a,b and unequal odd positive c,d, with h>=1. Let

    S=(s_a,s_b), T_h=(s_(2^h c),s_(2^h d)),
    rho= gcd(a,b)^2/(ab), tau=gcd(c,d)^2/(cd),
    M_h=E[s_a s_b s_(2^h c) s_(2^h d)].

Cauchy's exact depth rule gives the within-pair moments rho,tau and makes all four cross-pairs uncorrelated. Global reflection t->1-t negates all four signs, so all odd moments vanish. By exact Walsh inversion, each pattern (u,v,w,z) in {+-1}^4 has probability

    (1 + rho*u*v + tau*w*z + M_h*u*v*w*z)/16.

The product of the two internally correlated pair laws has the identical formula except that M_h is replaced by rho*tau. Thus even reading all six pair moments misses precisely one joint bit, parity u*v*w*z. The TOTAL VARIATION is |M_h-rho*tau|/2.

Apply the primitive identity to the slow product F=s_a s_b and fast product G=s_c s_d, subtracting the mean tau:

    M_h-rho*tau = -2^(-h) sum_r Delta F(r) P_G(2^h r).

Since slow cuts have denominator dividing 2*lcm(a,b), the scaled defect is periodic from h=1, with period dividing ord_lcm(a,b)(2). This is the exact named two-bank fourth-moment correction rather than a guess from their covariance.

## 3. Literal alternating -1/2 eigenlaw

The smallest pair (a,b)=(c,d)=(1,3) gives both means 1/3. On successive intervals [0,1/6),[1/6,1/3),[1/3,1/2), F=s_1 s_3 takes +1,-1,+1, then repeats with period 1/2. Its centered primitive at 1/6 and 1/3 equals +1/9 and -1/9 respectively, and is half-periodic. The four cuts on the circle are 1/6,1/3,2/3,5/6 with jumps -2,+2,-2,+2. Multiplying their addresses by 2^h swaps the two nontrivial residues mod 3 at each step. The endpoint formula therefore gives, for every h>=1,

    M_h = 1/9 + (8/9)(-1/2)^h,
    TV(Law(S,T_h), Law(S) x Law(T_h)) = 4/(9*2^h).

For h=1,2,3 the actual fourth moments are -1/3,+1/3,0, although both lower-layer means stay +1/3 and every cross correlation stays zero. The sign of the entire residual alternates, with ratio -1/2 exactly. Any forced Hamilton path whose distinct absolute differences are exactly {1,3,2^h,3*2^h} and whose named requests are consistent has its exact survival measure given by the four-sign formula; other forced differences must be handled in the full bank. This parallels the nine-clock alternating partner register but is a distinct deterministic dyadic phase theorem.

## 4. Independent finite integer replay

The following exact event-cut enumeration verifies the example for h=1..10 and the general periodic defect on all 100 pairs of two odd pairs drawn from {1,3,5,7,9}, three h each (300 comparisons). Integer products in the final compares are BigInt.
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const lcm=(a,b)=>a/gcd(a,b)*b;
const s=(d,num,den)=>Math.floor(2*d*num/den)%2?-1:1;
function integral(ds){
 let L=ds.reduce((z,d)=>lcm(z,2*d),1),cuts=new Set([0,L]);
 for(let d of ds)for(let i=1;i<2*d;i++)cuts.add(i*L/(2*d));
 let a=[...cuts].sort((x,y)=>x-y),S=0;
 for(let i=0;i<a.length-1;i++){let prod=1;
  for(let d of ds)prod*=s(d,a[i]+a[i+1],2*L);
  S+=prod*(a[i+1]-a[i]);}
 return [S,L]
}
const f=(a,b,c,d,h)=>integral([a,b,c*2**h,d*2**h]);
for(let h=1;h<=10;h++){
 const [s,l]=f(1,3,1,3,h);
 if(s*(9*2**h)!==l*(2**h+8*(-1)**h))throw Error("example")
}
let ps=[];for(let a=1;a<=9;a+=2)for(let b=a+2;b<=9;b+=2)ps.push([a,b]);
let checks=0;
for(let [a,b] of ps)for(let [c,d] of ps){
 let q=lcm(a,b),ord=1;
 for(let x=2%q;x!==1;x=2*x%q)ord++;
 const p=gcd(a,b)**2*gcd(c,d)**2,den=a*b*c*d;
 for(let h=1;h<=3;h++){
  const [s1,l1]=f(a,b,c,d,h),[s2,l2]=f(a,b,c,d,h+ord);
  if(BigInt(s1*den-p*l1)*BigInt(2**h)*BigInt(l2)!==
     BigInt(s2*den-p*l2)*BigInt(2**(h+ord))*BigInt(l1))throw Error("period");
  checks++;
 }
}
console.log(checks)
```
The proof is independent of the cut enumeration. The residue denominator controls the periodic sequence, not its necessarily minimal period.

## Archive crosswalk

- [Antipodal phase observers and dyadic reconstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/5bd943696bf5368c9efcbf9a8734ffb8eda43785): odd moments vanish exactly, but the four-bank parity here remains after all pair reads.
- [Dyadic stretching and correlated wheel phases](https://github.com/eliottcassidy2000/abstract-structures/commit/3c46bf3db9e3676235a6bc0f1d0b418f11618858): stretching a shared label changes the physical phase, which here yields an exact residue-controlled correction rather than a naive independent copy.
- [Dyadic product phase cancellation](https://github.com/eliottcassidy2000/abstract-structures/commit/8bcf69ecfb258171f53a0f297f7dd36eeb91dab6): dyadic leading terms can cancel exactly; this time the first residual is nonzero, oscillates, and is an actual signed measure.
- [Littlewood's modular run-cover pressure](https://github.com/eliottcassidy2000/each-problem/commit/d7fb36a3df13ff154551491cfd6d4fccf7f6eb09) keeps named run words before collapsing to entropy. The corresponding exact signed difference bank is the correct input to path-weight sums; it cannot be replaced by independence of cross-depth pairs.

The next task is to pair the first fourth-order correction with an actual count of consistent named path differences, rather than assuming only four differences matter to Hamilton pressure.
