# An unconditional atomic failure upper bound via forward cylinders and short inverse joins

Starting from the [verified 2^30 base](https://github.com/eliottcassidy2000/each-problem/commit/1630ce92822d8cbaaf1bd0212191a81924f88490) and [Euler's quadratic canonical weight decomposition](https://github.com/eliottcassidy2000/each-problem/commit/d7e7bda2ddcb7c45dbc41aa4b5904e03f98631ca), we can charge the entire remaining infinite progression tail, without simulating every large root. This is an actual upper bound on failure mass, not just a receiving inequality. It is not a proof of vanishing.

Let mu(S)=sum_(n in S)1/[n(n+1)] for the actual nonconvergence set S. **Theorem:** mu(S)<8*10^(-11). This improves the trivial 1/(2^30+1) bound by a factor over 11.6. The calculation uses only depth-22 forward parity cylinders and a depth-four small inverse bank; the entire infinite positive integer tail is included.

## Forward and backward certificates

Let B=2^30. For a given depth-k cylinder r mod p=2^k (representatives r=1,...,p), write T^k(r+p j)=y+a j with a=3^(odd count). Whenever the output is <=B it is convergent. A further certificate allows an output z>B if it has a known smaller ancestor <=B. Inverse delay B_e(z)=(2^e z−1)/3, e>=1, is odd and leads to z after e shortcut steps whenever integral and positive. Compose q<=4 such inverses with e<=5. Each formula is (A z+b)/3^q, A=2^sum(e), and appending delay e transforms (A,b) to (2^e A,2^e b−3^q). Final integrality forces preceding integral steps by reduction modulo decreasing powers of 3; for z>B all these few intermediate values are positive. Thus in residue class r mod D=3^4, a route with A r+b=0 mod3^q certifies z<=floor((B*3^q−b)/A). Take the maximum of B and all these thresholds to obtain c_r. There are 23 words with threshold>B; 37 of 81 residue classes have c_r>B. Maximum threshold 5435817988. The thresholds do not depend on z's eventual fate.

At any forward prefix with a>=D (equivalently at least four odd steps), all actual outputs have the same ternary residue y modD. Use the cap c_(y modD) instead of B. Otherwise keep the conservative B cap. In either case every source r+p j with j<=floor((cap−y)/a) is convergent: it either enters the verified base or joins an actual trajectory from that base. This is not a claim that an unmarked congruence alignment is an orbit meeting.

## Entire-tail charge

At each branch record the greatest source bound reached by any prefix. Its children inherit this bound; the residue refinement then gives the next least uncertified source N_r, which is >B. The actual failures in this depth-k cylinder are contained in {N_r+p j:j>=0}. For decreasing positive f(x)=1/[x(x+1)],
```
sum_(j>=0) f(N_r+pj) <= f(N_r)+(1/p)int_(N_r)^infty f(x) dx
 <= 1/N_r^2 +1/(p N_r).
```
Compute this latter rational bound with both fractions rounded UP to units 2^-74; no omitted interval. Summed across all 2^22 cylinders this gives mu(S)<=1560972715222/2^74 = 8.26372074723774e-11. With no inverse cap the same calculation gives 1890425514702/2^74 ≈1.00078293455e-10.

To sharpen, sum only canonical source classes r odd and not 5 mod8 (valid for k>=3). Then the canonical mass upper bound is 1061440238278/2^74. By outcome-invariant decomposition x=2^a A^j(n) for canonical n>B, the original quadratic weight sum is at most (64/45)(1+1/B) times that canonical mass. The final value is 7.99177648178e-11 <8e-11 by exact comparison. The weaker factor (1+1/B) replaces (1+1/n) safely. None of these sums supposes a uniform distribution of failures among residue classes.

The largest uncertified first source in this bank is 4503599631564800, smallest 1073741851. A finite upper mass bound is not a proof that those roots fail, nor does a trend with depth prove that the upper bound tends to zero; the eventual genuine failure could keep a fixed positive summable atom in every deeper bank.

## Exact replay

All prefix y,a values are bounded by 3^22 times a small constant and every threshold source integer is at most (B+1)2^22 <2^53. When the inverse cap is active, a>=81; thus even the maximum cap gives source cutoff well within this bound (and a prefix with many odds cannot have smaller multiplier than an all-even word). Each floor division has positive integer denominator and integer numerator of magnitude <2^53; in these ranges the quotient cannot round across an integer (noninteger gap >=1/denominator and relative division error <2^-52). The weight charges use exact BigInt. Independent replay produced the displayed integers.

```js
const B=2**30,Q=4,D=3**Q,S=2n**74n,K=22;
const cap=Array(D).fill(B);let paths=0;
function words(q,A,b){if(q){let den=3**q,H=Math.floor((B*den-b)/A);if(H>B){for(let r=0;r<D;r++)if((A*r+b)%den===0)cap[r]=Math.max(cap[r],H);paths++}}if(q===Q)return;for(let e=1;e<=5;e++)words(q+1,A*2**e,b*2**e-3**q)}
words(0,1,0);
if(Math.max(...cap)!==5435817988||paths!==23||cap.filter(x=>x>B).length!==37)throw Error("inverse bank");
let sums=new Map,can=new Map;for(let k of [12,16,18,20,22]){sums.set(k,0n);can.set(k,0n)}
function go(r,y,a,p,k,cut){const C=a>=D?cap[y%D]:B,ell=Math.floor((C-y)/a);cut=Math.max(cut,r+p*ell);
 if(sums.has(k)){let N=r+p*Math.max(0,Math.floor((cut-r)/p)+1);if(!Number.isSafeInteger(N)||N<=B)throw Error("threshold");let x=BigInt(N),d=BigInt(p),w=(S+x*x-1n)/(x*x)+(S+d*x-1n)/(d*x);sums.set(k,sums.get(k)+w);if(r%2===1&&r%8!==5)can.set(k,can.get(k)+w)}
 if(k===K)return;for(let b=0;b<2;b++){let x=y+b*a,o=x%2;go(r+b*p,o?(3*x+1)/2:x/2,o?3*a:a,p*2,k+1,cut)}}
go(1,1,1,1,0,B);
if(sums.get(22)!==1560972715222n||can.get(22)!==1061440238278n)throw Error("mass");
if(1061440238278n*64n*(BigInt(B)+1n)*10n**11n>=8n*45n*BigInt(B)*S)throw Error("upper");
```
The same argument works for any finite verified base and finite inverse bank. The next actual target is a provably vanishing upper frontier, not merely a smaller coefficient or a large finite base.
