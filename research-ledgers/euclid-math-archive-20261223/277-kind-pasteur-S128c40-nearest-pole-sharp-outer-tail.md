# Pass 277 — Exact punctured nearest-pole orbit and sharp large-outer-coordinate tail

Source [Kind-pasteur S128c40](https://github.com/eliottcassidy2000/math/commit/3685489acb1a1d819006acc557618535d5c5bee5), current [THM-952 punctured near-pole congruence](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/01-canon/theorems/THM-952-punctured-nearpole-congruence-t3.md). The near-pole rotation orbit can be evaluated exactly, including the even-midpoint double-choice and the puncture. We price the large-outer-coordinate part, not all affine cosets.

As in [pass 275](https://github.com/eliottcassidy2000/each-problem/commit/0d36fc4e9b2e9762aec9a5191f68597896e82501), let reduced line equation A h1+B h2=-C t, gcd(A,B)=1, physical h3=d*t with d>=1. Close to the h1=0 pole, h1 must be a least-absolute signed residue r of -C*t*A^{-1} mod B. Exclude r=0. If r=B/2 is possible, count BOTH signs as two equally near but physically distinct lattice points. Let e=gcd(C,B), Q=B/e.

## Exact orbit rather than an upper harmonic average
As t passes one period Q, r/e runs once through the least-absolute representatives of all residues modulo Q. With the puncture and both half-period choices, the exact reciprocal sum over a whole period is
`W = (2/e) H_(floor(Q/2)).`
For Q odd, each absolute residue 1..(Q-1)/2 occurs twice; for Q even, the midpoint likewise supplies two choices at the same t. Thus the mean is W/Q=2 H_(floor(Q/2))/B. If Q=1 there are no nonzero nearest residues and W=0. If only a single tie representative is chosen, subtract 2/B from W when Q is even; all later formulas use both ties.

For any consecutive interval of L terms, strip complete periods, leaving fewer than Q distinct residue classes. The incomplete sum lies between 0 and W, and has the sharper upper bound given by the sum of the L mod Q largest elements of the *literal* weight multiset (including a zero and the double midpoint weight when present). This is valid regardless of rotation order. In particular for every start T the partial sums of w(t)-W/Q, where w(t)=sum_{nearest r≠0} 1/|r|, have absolute value <=W. Abel summation therefore gives
`|sum_(t>T) w(t)/t² - (W/Q) sum_(t>T)1/t²| <= W/(T+1)².`

## Exact leading constant for the selected nearest-pole outer tail
For T>=max(1,AB/C), all t>T have C t > AB>=2|A r|. In particular h2=-(Ct+Ar)/B is nonzero. The raw positive nearest-point mass on that line is
`sum_{nearest r≠0} B/[d*t*|r|*(Ct+Ar)]`.
Its difference from B*w(t)/(d C t²) has absolute value <=4AB/(d C² t³): each individual difference is <=2AB/(d C² t³), at most two signs. Negative t duplicates the positive mass by reflection. Write NP_A(T) for both signs of t>T at this pole family, then
```
|NP_A(T) - [4 H_floor(Q/2)]/(d C T)|
 <= 4AB/(d C² T²)
  + (2B/(d C)) * [ W/(T+1)² + (W/Q)/(T(T+1)) ].
```
Proof: integrate the t^-3 bound, Abel-sum the oscillation and use 1/(T+1)<=sum_{t>T}1/t²<=1/T. This gives an exact leading *outer* coefficient, not just an O(log Vmax/H) estimate. Reflection switches pole families: for h2=0 replace Q by A/gcd(C,A), and B by A in W. Since T>=AB/C the two sets of nearest points are disjoint except possible boundary equalities (strict t>T separates them), so the two leading constants add. Actual absolute sinc coefficients are bounded above by the reciprocal envelope divided by pi³ but need not have the same leading constant (sinc zeros suppress residue classes).

## Referee
2160 reduced triples 1<=A<=12, A<B<=24, gcd(A,B)=1, 1<=C<=16. Full period weights match the harmonic formula, including Q=1 and even Q. On each finite outer interval T<t<=T+4Q, compare the actual reciprocal sum against its linearized weighted sum and compare the latter against constant mean via Abel discrepancy: 2160 cases each with no disagreement. Code:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let A=1;A<=12;A++)for(let B=A+1;B<=24;B++)if(gcd(A,B)===1)for(let C=1;C<=16;C++){
 let e=gcd(C,B),Q=B/e,inv=1;while(A*inv%B!==1)inv++;
 let w=[],W=0,H=0;for(let i=1;i<=Math.floor(Q/2);i++)H+=1/i;
 function rs(t){let r=((-(C*t*inv)%B)+B)%B;if(!r)return[];if(2*r===B)return[r,-r];return[r*2>B?r-B:r]}
 for(let t=1;t<=Q;t++){let x=rs(t).reduce((s,r)=>s+1/Math.abs(r),0);w.push(x);W+=x}
 if(Math.abs(W-2*H/e)>1e-10)throw Error("period");
 let T=Math.max(1,Math.ceil(A*B/C)),U=T+4*Q,direct=0,lead=0;
 for(let t=T+1;t<=U;t++)for(let r of rs(t)){let s=-(C*t+A*r)/B;
  if(s===0||!Number.isInteger(s))throw Error("relation");
  direct+=1/(t*Math.abs(r)*Math.abs(s));lead+=B/(C*t*t*Math.abs(r))}
 if(Math.abs(direct-lead)>2*A*B/(C*C*T*T)+1e-12)throw Error("linearization");
 let weighted=0,base=0;for(let t=T+1;t<=U;t++){weighted+=w[(t-1)%Q]/(t*t);base+=W/Q/(t*t)}
 if(Math.abs(weighted-base)>W/(T+1)**2+1e-12)throw Error("Abel");
}
```
These are small floating numerical checks of exact harmonic identities and proved bounds; no truncated numerical sum certifies the omitted infinite tail.

The primitive alignment, near-window congruence and bulk harmonic terms now have distinct exact carriers. This result does not uniformly bound the small-t case or supply the affine T4/T5 strips/slabs.
