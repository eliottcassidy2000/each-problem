# Exact semiconvergent cycle exclusion with paired carry

Chronological receipt 315/5415; manifest index 4960. [Source session](https://github.com/eliottcassidy2000/math/commit/e8322d5afb6296dc070894c5942ef22c5b61b795).

S16 corrected the precision required at (l,A)=(190537,301994). Here is a direct rational isolation plus a stronger minimum-height fence for that one hypothetical cycle.

Set S=10^60. For b=2,3, define L_b=sum_{j=0}^{99} floor(2S/[(2j+1)b^(2j+1)]). The atanh series for log((b+1)/(b-1)) has positive terms; its remaining scaled tail is <=2S b^2/[201 b^201 (b^2-1)]. Thus U_b=L_b+100+floor(tail bound)+1 is an upper bound. Integer division gives a bracket for theta=log_2(3), multiplied by S:
lo=1584962500721156181453738943947816508759814407692481060455520
hi=1584962500721156181453738943947816508759814407692481060455898
using floor(S L_2/U_3) and floor(S U_2/L_3)+1 (subscript b denotes the series parameter, not the logarithm's argument). Hence the positive margin A-l theta is between 9.30646543489428e-8 and 9.30646543489429e-8. This certifies more than 8.33e-8 without massive powers.

If an actual positive Syracuse cycle had this pair of parameters and minimum m, its log telescope would give delta=sum_i log2(1+1/(3x_i)). Every cyclic adjacent pair has at least one state >=(4m-1)/3, since a=1 makes the next >=3m/2 and a>=2 implies the preceding >=(4m-1)/3. Thus at least ceil(l/2) high states, and delta<=l/(2 ln2)*(1/(3m)+1/(4m-1)). At m>=9*10^11 this is strictly less than 8.911e-8 (using ln2>0.693), contradicting the isolated lower bound. A single-state bound would only give a cutoff about 9.846*10^11. This uses the physical paired carry from transfer 311 and applies to this one (l,A) type; no general cycle length classification or invocation of the classical Eliahou theorem. In particular no claim that the zero-slack set criterion is sufficient.

Replay (arbitrary integers):
```js
const S=10n**60n;
function bracket(b){let d=BigInt(b),L=0n;for(let j=0;j<100;j++)L+=2n*S/(BigInt(2*j+1)*d**BigInt(2*j+1));return [L,L+101n+2n*S*d*d/(201n*d**201n*(d*d-1n))]}
const [L3,U3]=bracket(2),[L2,U2]=bracket(3);
const lo=S*L3/U2,hi=S*U3/L2+1n;
const lower=301994n*S-190537n*hi;
if(!(lower*10n**15n>93064654n*S)) throw Error("margin");
```
