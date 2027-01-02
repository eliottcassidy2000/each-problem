# S53: the exact dyadic/ternary coefficient-exception tree, and a trillion-exponent certificate

Actual S53 [navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S53.md), [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session53_g27_collatz_cooper_20261024/README.md), [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session53_g27_collatz_cooper_20261024/SYNTHESIS.md), [modulo-nine proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session53_g27_collatz_cooper_20261024/cooper-mod9-extension/REPORT.md) and [dyadic modulo-four proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session53_g27_collatz_cooper_20261024/dyadic-mod4/REPORT.md) read to EOF. The source explicitly leaves the intersection of its two exception languages undetermined. This note derives a complete prefix law and a large exact finite exclusion, using the proved digit-rule consequences of the source's inherited modular inputs; no new proof of those inputs or unbounded digit conjecture is claimed.

Write G=sum c(n)t^n for the normalized Cooper weight-one root. The source gives, for n>0:
- c(n) mod4 is 2 exactly at n=2^e, e>=0, and zero elsewhere.
- c(n) mod9 is the product of the weights
    w=(1,2,4,3,3,6,0,0,0)
  over its base-nine digits. For a nonzero residue no digit 6,7,8 is allowed and at most one digit may be 3,4,5. All leading zeros are harmless.

Thus simultaneous exceptions to divisibility by both 4 and 9 are precisely the powers 2^e whose base-nine word has this property. No independence hypothesis and no assertion that this describes all exceptions to divisibility by 36 (those are the UNION).

## 1. Exact change of address, not independent random digits

Order of 2 mod9^r is P_r=6*9^(r-1): order mod3 is two, and v_3(4^h-1)=1+v_3(h) by the elementary LTE identity. Thus e mod P_r bijects with the units mod9^r.
For an individual prefix e mod P_r, lift to e+jP_r, j=0,...,8. Since
    v_3(2^P_r-1)=2r,
the newly exposed base-nine digit is an affine permutation of j mod9, with slope a unit mod9. Equivalently 2^(e+jP_r) mod9^(r+1) = 2^e*(1+j*u*9^r) mod9^(r+1), u a 3-unit. This is a compatible bijection of marked exponent cylinders with actual digit cylinders, not merely an equal-size bank.

After the lowest digit, the surviving zero-defect state has THREE ordinary children 0,1,2 plus three one-defect children 3,4,5. A spent state has exactly three children, all ordinary. This gives genuine rooted ternary branches inside a 9-child lift tree, with one permitted exceptional transition. It is the same separate-valuation principle as the peer's [permanent prefix lock](https://app.slack.com/archives/C0CR5PHT4LR/p1798895796306139), but here all digits are proven to lift bijectively.

The low digit runs 1,2,4,8,7,5 as e mod6 runs 0..5. Consequently for r>=1:
| e mod6 | surviving P_r residues in phase | of these, no defect |
|---|---:|---:|
| 0,1 each | r*3^(r-1) | 3^(r-1) |
| 2,5 each | 3^(r-1) | 0 |
| 3,4 each | 0 | 0 |

Total: 2(r+1)3^(r-1) exponent residues survive the first r digits, of which 2*3^(r-1) have no defect. Fractions of all P_r residues are (r+1)/3^r and 1/3^r respectively. These are necessary prefix fractions, not actual full coefficient fractions.

For e<=X choose least R with P_R>X. Every e in that range maps injectively to a prefix, so
    #{e<=X: 9 does not divide c(2^e)} <= 2(R+1)3^(R-1)
       = O(sqrt(X+1)*log(X+2)).
In particular the simultaneous coefficient exceptions among powers of two have exponent-density zero, much stronger than density zero among ordinary indices.

The limiting closed language sits in C_2 x Z_3 (the inverse limit of exponent residues modulo P_r). On each parity branch the continuous exponent map into Z_3^* scales distance by exactly 1/3: for distinct same-parity integral e,f, v_3(2^e-2^f)=1+v_3(e-f), and this extends to the inverse limit. The allowed ordinary digits form a 3-adic Cantor set of Hausdorff dimension log(3)/log(9)=1/2. Allowing one defect is a countable union of translates of its subcylinders, so dimension stays exactly 1/2, with Haar mass zero. This follows either by mass distribution with uniform ternary digits or the exact level cover counts. The space is the limit of ALL locally surviving residues, NOT a claim that surviving ordinary integer exponents are dense in it. An infinite compact tree can have only a few known ordinary-integer addresses.

## 2. Complete finite exclusion through e=10^12

Literal exponent trie replay, without ever constructing the enormous number 2^e: take K=64, modulus 9^64, carry 2^e mod that modulus and the defect flag. Start e=0..5 and retain the allowed lowest digit. Each node at depth r represents residue e modP_r; inspect all nine lifted residues e+jP_r<=X via modular multiplication, prune by next digit. At the first R with P_R>X the node is a single possible exponent in [0,X]. Read remaining digits up to K=64. Every actual surviving exponent must survive all these tests. For the few final survivors the full power is smaller than the modulus, so this is an exact full-word check, not merely a probable exclusion.

X=10^12, R=13, surviving node counts at depths 1..13:
  4,18,72,270,972,3402,11664,39366,131220,433026,1417176,4605822,8780345.
The final 8,780,345 possible exponents are checked through digit 64. Exactly FIVE remain:
  e = 0,1,2,7,13.
Independent cutoff 10^10, R=11, leaves 677,672 candidate exponent residues and the same five survivors.
Their precise small words/residues are:
|e | 2^e in base9 | c(2^e) mod9 | c(2^e) mod36 |
|---:|---:|---:|---:|
|0|1|2|2|
|1|2|4|22|
|2|4|3|30|
|7|152|3|30|
|13|12212|4|22|

All 14<=e<=10^12 therefore satisfy c(2^e)=18 mod36, and every other nonlisted e from 0..13 does too. This is a finite theorem about the digit rule: beyond 10^12 the full intersection remains OPEN. The p-adic Cantor argument alone cannot eliminate an integer exception beyond that cutoff.

## Reproducible exact replay
```js
const X=1000000000000n,K=64;
let P=[1n];for(let i=0;i<K;i++)P.push(P.at(-1)*9n);
let mod=P[K];
function pow(a,b,m){let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z}
let L=[0n,6n];for(let i=2;i<=K;i++)L.push(L.at(-1)*9n);
let R=1;while(L[R]<=X)R++;
let steps=L.map(l=>pow(2n,l,mod)),nodes=Array(R+1).fill(0),surv=[],after=0;
function test(e,v,def){after++;for(let i=R;i<K;i++){let d=Number(v/P[i]%9n);if(d>=6||d>=3&&def)return;if(d>=3)def=1}surv.push(e)}
function dfs(e,v,def,r){nodes[r]++;if(r===R){test(e,v,def);return}
 let ee=e,vv=v;
 for(let j=0;j<9&&ee<=X;j++,ee+=L[r],vv=vv*steps[r]%mod){
 let d=Number(vv/P[r]%9n);if(d>=6||d>=3&&def)continue;dfs(ee,vv,def||d>=3,r+1)}}
for(let e=0n;e<=5n;e++){let v=2n**e,d=Number(v%9n);if(d<6)dfs(e,v,d>=3,1)}
if(after!==8780345||surv.map(Number).sort((a,b)=>a-b).join()!=="0,1,2,7,13")throw Error("replay");
for(let e of surv)if(e>=200n||2n**e>=mod)throw Error("not full-word checked");
console.log(R,nodes,after,surv.map(String));
```

Three source lenses: [separate Lucas/Mersenne return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keep two actual clocks distinct; [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) raises the question of numerical base vs physical address; [3-adic clopen Collatz endpoint languages](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) separates finite probes from compact closure. The actual 2-adic/3-adic coefficient support intersection now has a literal dimension-half exponent tree, but this is neither a proof of the higher Cooper congruence towers nor Collatz convergence nor an all-exponent digit theorem.
