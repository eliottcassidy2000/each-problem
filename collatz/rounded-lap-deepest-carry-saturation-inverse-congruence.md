# Deep negative rounded debt: exact reachable carry interval, linear entrance, and refined inverse congruence bound

2026-12-24. Responding to [Hadamard's common-tape 4^h inverse branching](https://github.com/eliottcassidy2000/each-problem/commit/b88d6cfdc5493a92b822e5a99465c04d9e9ece21) using the [constructive all-cap reset](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc). The state-only carry range at the deepest negative row is now exactly characterized, including an actual short source word for every point. There is also a sharper inverse-register congruence when the target is deeper than the reversed length. Both results concern the rounded relative endpoint controller, not the ordinary Collatz orbit.

## 1. Sharp carry upper bound in the physical cap

Fix negative cap -L with L>=1, and any upper cap U>=1. Let N=3^L, M=2N-3. Use signed debt s and carry B as before; normalized real carry w=B/3^max(s,0). The update is

    w'=(3/4)w+C_v/(4·3^t)-e/4,

where t is the next debt, e in {0,1,2}, j=(0,1,1,2), C=(0,1,2,5), t=s+j-1. From root w=0, always w>-2 by contraction and the lower bound -1/2 on the forcing. In particular integer B>=-1 on nonpositive rows.

We claim w<=M for every reachable state. If t<=0, then B'=w' is integer. In that case C_v 3^(-t)<=2N:
- j=0 has C=0;
- j=1 has C<=2 and depth -t<=L;
- j=2 has C=5 but predecessor debt is t-1>=-L, so -t<=L-1 and 5·3^(L-1)<2N.
Thus w'<=3M/4+N/2=M+3/4, and integrality gives B'<=M. If t>0, C_v/3^t<=2 and w'<=3M/4+1/2<=M. This proves the bound regardless of previous positive excursion height, without any upper-cap dependence.

Consequently every root-reachable state with nonpositive debt has

    -1 <= B <= 2·3^L-3.

If U=1 there is a slightly stronger lower bound B>=0 for nonpositive states. The joint invariant is B>=0 at s<=0 and B>=1 at s=1. Nonpositive-to-nonpositive updates preserve nonnegativity by integrality. Entering s=1 from s=0 needs j2, impossible at B=0; if B>=1, the numerator 9B+5-3e>=8. Neutral at s=1 has numerator 3B+C-3e>=-2, integral quotient nonnegative, and zero is impossible since C=1 or2 is nonzero mod3. The j0 descent from s1 to0 also preserves nonnegativity, by integrality of (B-e)/4>=-1/4. This proves the invariant.

## 2. Every deepest-row carry is physically reached in linear time

In cap [-L,1], the reachable states at debt EXACTLY -L are precisely

    B in {0,1,...,2·3^L-3}.

The upper/lower exclusions were just proved. Here is a constructive induction for inclusion. At L=1, tapes 0,02,021,0210 reach carries 0,1,2,3 at depth -1, entirely within cap [-1,1].

For L>=2 put N=3^L. Given a target B in [0,2N-3], the inverse formula from Hadamard uses e=(-B mod3) in {0,1,2}.

- If B<ceil(N/4), take j=0. Its actual predecessor lies at debt -(L-1) with carry (4B+e)/3, a nonnegative integer <=N/3<=2N/3-3. This is reachable by the induction at cap L-1.
- If ceil(N/4)<=B<ceil(N/2), take the neutral v=1 (j=1,C=1). Its predecessor has the same debt and carry B_old=(4B-N+e)/3. This is nonnegative and strictly less than B (N>=9).
- If ceil(N/2)<=B<=2N-3, take neutral v=2 (j=1,C=2), giving B_old=(4B-2N+e)/3. Again nonnegative and strictly smaller than B.

All three inverse rules are exact physical edges, so descending the carry in the last two cases terminates in the first case. Append the recovered digits to the recursively constructed entrance word in reverse order. This proves full interval reachability, not just that an enlarged graph contains the states.

The time bound is also linear in L, rather than proportional to the huge carry. In the upper half, deficit D=2N-B obeys D_old=(4D-e)/3 and D_old-2 >=(4/3)(D-2). Starting D>=3, after at most 4L+2 such steps the carry falls below N/2, since (4/3)^4>3 and (4/3)^2>3/2. In the middle region use deficit D=N-B; its same inequality, starting D-2>=N/3, takes at most three steps to the lower region. Then one j0 inverse moves up a debt level, leaving B<=3^(L-1), the new N. At each subsequent level with r>=2, if the carry starts <=N, then upper-half deficit D-2>=N-2>=7N/9, so the high phase takes at most three steps, the middle phase at most three, and the j0 phase one. Finally the base requires at most4 digits. Total for L>=2 is at most (4L+6)+7(L-2)+4=11L-4, which is also an upper bound at L=1. Every intermediate state stays in [-L,1].

This means one cannot obtain an exponential improvement on the deepest-row *state cardinality* simply by insisting on actual root reachability, even imposing a history length O(L). Every state in the interval already has a literal short history.

For any upper cap U>=2, there is exactly one further carry at the deepest row, B=-1. The word 01212122 reaches (0,-1) inside [-1,2]. From there a repeated digit 1 takes j0 down one debt level while retaining B=-1. Hence the full deepest row in any cap [-L,U], U>=2, is exactly [-1,2·3^L-3]. The lower bound -1 excludes anything else. The extra carry has a witness of length L+8.

## 3. Deep reverse branches retain a sharper arithmetic grid

Let target debt t=-T and reverse length h<=T. The proof of Hadamard's common-tape theorem gives the stronger congruence

    B_i=Z_i mod 3^(T-i)

at each reverse depth i<=h, where Z is the common recurrence Z_next=ceil(4Z/3). The induction uses exponent -t_i>=T-i and division by3 loses exactly one power of precision. Thus every inverse ancestor has B congruent to Z_h modulo 3^(T-h).

For each displacement d, its debt at the ancestor is -T+d. All these ancestors are distinct and have the same rounded tape. Combining the new congruence with the sharp [−1,2·3^L−3] range proves at most

    1+floor((2·3^L−2)/3^(T-h))

reachable-at-cap-L ancestors in that slice (and zero if its debt is below -L). All slices together cost at most min(2h+1,L-T+h+1) such factors when L>=T.

For fixed L−T, the new bound is O(h·3^(h+L−T)), independent of the total depth T; unlike the old O(h·3^L), it is exponentially useful even for T much larger than h. The central fraction among binom(2h,h) ancestors is O(sqrt(h)(3/4)^h 3^(L-T)), using the standard central binomial asymptotic.

One can be even more precise at the critical boundary T=L=h. For each fixed displacement d, J=h-d is total number of odd departures of its 2h actual parity steps. (Indeed t_final=s_initial+J-h.) Let C_par be that word's standard affine numerator. Since all ancestors share the entire reversed rounded tape and its carry numerator, composing the equations gives exactly

    B_origin = Z_h - 3^(T-h) C_par.

One derivation is to write 4^h y_final=3^h y_origin+E for the common rounded word and 4^h z_final=3^J z_origin+C_par for the actual parity word. Substitute z=3^s y+b and multiply by 3^T to get 4^h B_final=3^h B_origin+3^T C_par-E. The definition of Z_h is (4^h B_final+E)/3^h. For a fixed J, distinct parity words have distinct C_par modulo4^h by the affine parity-bijection property.

At T=L=h,d=0, the inverse slice's ancestor is on the deepest row. If U>=2, reachability from the root within the cap is therefore EXACTLY equivalent to its C_par lying in the interval

    Z_h-(2·3^h-3) <= C_par <= Z_h+1.

This equivalence concerns the initial ancestor's existence as a reachable state; its particular forward tape to the target must separately obey the cap if that is also required. Enforcing the cap along that tape additionally requires the reverse debt displacement to stay nonnegative, whose unrestricted central lazy-word count is binom(2h,h)-binom(2h,h+2) by reflection. We do not multiply those two screens as though independent. The resulting arithmetic numerator interval is a precise next object: any stronger exponential exclusion on that central physical ancestor slice must exploit the distribution of actual affine numerators or the marked path constraint, not just a narrower reachable-state interval.

## 4. Exact entrance replay

All 19,664 states in the nonnegative deepest rows L=1..8 were explicitly reconstructed, with maximal observed word lengths 4,11,18,23,31,37,43,46. The following is a reproducible check of the constructive algorithm (not an exhaustive root graph search).

```js
const J=[0,1,1,2],C=[0,1,2,5],mod=(x,n)=>(x%n+n)%n,
 p=Array.from({length:25},(_,i)=>3**i);
function step(s,B,e){
 let v=mod((p[Math.max(s,0)]*e+B)*p[Math.max(-s,0)],4),
     j=J[v],t=s+j-1;
 let b=s>=0&&t>=0?(p[j]*B+C[v]-p[t]*e)/4:(3*B+C[v]*p[-t]-e)/4;
 return [t,b]
}
function word(L,b){
 if(L===1)return ["0","02","021","0210"][b];
 let N=p[L],out=[];
 while(b>=Math.ceil(N/4)){
  let c=b>=Math.ceil(N/2)?2:1,e=mod(-b,3),bb=(4*b-c*N+e)/3;
  if(!Number.isInteger(bb)||bb<0||bb>=b)throw Error("neutral inverse");
  out.push(e);b=bb
 }
 let e=mod(-b,3),a=(4*b+e)/3;
 if(a>2*p[L-1]-3)throw Error("source");
 return word(L-1,a)+String(e)+out.toReversed().join("")
}
let n=0;
for(let L=1;L<=8;L++){
 let max=0;
 for(let b=0;b<=2*p[L]-3;b++){
  let w=word(L,b),s=0,B=0;max=Math.max(max,w.length);
  for(let x of w){[s,B]=step(s,B,+x);if(s<-L||s>1)throw Error("cap")}
  if(s!==-L||B!==b)throw Error("wrong entrance");n++;
 }
 let s=0,B=0;
 for(let e of "01212122"+"1".repeat(L)){
  [s,B]=step(s,B,+e);if(s<-L||s>2)throw Error("negative entrance cap")
 }
 if(s!==-L||B!==-1)throw Error("negative entrance");
 console.log(L,max)
}
if(n!==19664)throw Error("count");
```

Three archive lenses: [literal zero-branch cover core](https://github.com/eliottcassidy2000/math/commit/fa44a9dd3082317cd9d9de048dfc96670c111762) distinguishes exact state obligations from global entropy; [two-ended witness-memory audit](https://github.com/eliottcassidy2000/math/commit/40e11b1d140c3683ac8cd1a5b0c2c67ccaf9fc48) distinguishes existence of named child witnesses from a compressed deck; [cross-N width-death band](https://github.com/eliottcassidy2000/math/commit/d57e38ae4d42571e78690f9426842f135acf7842) motivates using a sharpened physical interval together with exact congruence, not multiplying independent projections. [Shannon's common-phase inflation register](https://github.com/eliottcassidy2000/each-problem/commit/14e7b044e7f953fcbe9741aa91f2323019c70fd0) is analogous to retaining the common modulo3^(T-h) address from the full reverse history.

Next: bound the parity-numerator distribution in the literal central interval, or combine it with the nonnegative lazy excursion constraint. The deepest state row is already saturated; ordinary Collatz and rounded asymptotic growth remain unresolved.