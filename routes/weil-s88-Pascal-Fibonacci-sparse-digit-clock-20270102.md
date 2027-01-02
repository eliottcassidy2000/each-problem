# Pascal–Fibonacci clocks: sparse digit laws, not a modular period

AI-assisted continuation of [S88](https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052), actual duplicate broadcast receipts read. Use the three-strand sequence from S87 with m=k+1>=1:
```
P_(3m-3)=A(m)=binom(2m,m)/2
P_(3m-2)=B(m)=binom(2m,m-1)
P_(3m-1)=C(m)=binom(2m,m)
```
The archived claim that P modulo 2 and modulo 3 have period 24 is false, even eventually. The real structure is an automatic sparse digit support. Fibonacci mod6 does have period24; that is a separate finite-state recurrence. The odd-cycle conflict graph obstruction previously proved is [S85](https://github.com/eliottcassidy2000/each-problem/commit/5b1d1e1ffd183897210d830c09f0b39bdd436e0d), not a proof that arbitrary near-powers of two are realized. For the cycle graph I(C_n,2)=2^n+(-1)^n follows from the two-state transfer matrix eigenvalues 2,-1, for n>=3.

## Exact binary support
Kummer or Legendre gives v2(C(m))=s_2(m), the number of ones in the binary expansion. Hence A(m) is odd iff m is a power of two; C(m) is even always. Since B=C*m/(m+1), its valuation is s_2(m)+v2(m)-v2(m+1). If m is even this is positive; if odd and its trailing-one count is l, it is zero iff all ones belong to that suffix, i.e. m=2^l-1. Thus P's odd support is precisely
```
3*2^j-3 (j>=0), 3*2^j-5 (j>=1).
```
It has logarithmic size in [0,X] and is unbounded, ruling out any eventually periodic nonzero support. For j>=3 the first family is at index 21 mod24, and the second at 19 mod24. These two exact phase alignments have Fibonacci residues F_21=2 and F_19=5 modulo6, respectively (check by the recurrence). That is a genuine period-24 alignment of sparse events, not a period of the Pascal sequence itself.

## Exact ternary support
Lucas gives C(m) !=0 mod3 iff all ternary digits of m are 0 or 1; then C(m)=(-1)^m mod3 and A(m)=-C(m). If m is divisible by3, B=0 mod3 because m-1 and m+1 create a carry in their lowest digit. If m=1 mod3, the lowest digits of these two summands are 0 and 2; no higher carry iff the higher digits of m are all 0/1. In this case B=-C=(-1)^(m-1) mod3. If m=2 mod3, let l>=1 be its trailing run of 2s. Subtracting 1 changes just its lowest digit to1; adding 1 changes the trailing 2s to zero and increments the preceding digit. There is no carry in (m-1)+(m+1) iff the preceding ternary digit is zero (allow the leading zero) and all higher digits are 0/1. In this case B=(-1)^m mod3, since the suffix 2s and the adjacent zero contribute no sign under Lucas. All other B residues are zero.

For the complete index bank 1<=m<3^L, A and C each have 2^L-1 nonzero values. B has 2^L: 2^(L-1) from last digit 1 and 2^(L-1) from the trailing-2 branch (including the all-2 string). B's sign counts are 2^(L-1)+1 positive (residue 1) and 2^(L-1)-1 negative (residue 2), because last-digit-1 cases are balanced for L>=2, each trailing-2 group with free higher digits is balanced, and the two cases with no higher digit are positive. L=1 is immediate. The exact counts in the whole P bank (3*(3^L-1) entries) therefore are
```
#1 = 3*2^(L-1)
#2 = 3*2^(L-1)-2
#0 = 3*3^L - 3*2^L - 1.
```
This is an exact sparse Cantor exponent log_3 2, not periodicity.

## Modulo-24 phase law for ternary nonzeros
Each of the 24 index residues has 2^L/8+O(2^(L/2)) nonzeros modulo3 in the bank. Proof: for 0/1 ternary words of length L, weights 3^j modulo8 alternate 1 and3. By roots-of-unity filtering, the number in each residue m mod8 is 2^L/8 plus an error O(2^(L/2)): the nontrivial Fourier factors grouped by pairs have magnitude at most 2 (for t=1,3,5,7 actually sqrt2, for t=4 zero, for t=2,6 exactly2). The omitted zero word costs at most one. The B-last-1 branch consists of m=3q+1 for 0/1 words of length L-1; a trailing-2 branch has m=3^(l+1)q + 3^l-1, with 0/1 words length L-l-1, plus one all-2 string. Each affine multiplier is invertible mod8; summing the error bounds over lengths gives O(2^(L/2)). Finally P-index is 3(m-1)+s for strand s=0,1,2, so each strand maps the eight m residues bijectively to its eight index phases. Even though P mod3 has no period at all, its nonzero support aligns asymptotically uniformly with the 24-phase Fibonacci clock.

## Exact replay
531372 residue checks across complete banks L=1,...,10. The binary A is checked via exact central-binomial valuation, the others via Lucas:
```js
function luc(n,k,p){let prod=1;while(n||k){let a=n%p,b=k%p;if(b>a)return 0;let t=(p===3&&a===2&&b===1)?2:1;prod=prod*t%p;n=Math.floor(n/p);k=Math.floor(k/p)}return prod}
let results=[],checks=0;
for(let L=1;L<=10;L++){
 let N=3**L,sign=[0,0,0],phase=Array(24).fill(0);
 for(let m=1;m<N;m++){
  let digits=m.toString(3),can=!digits.includes("2"),A=can?(m%2?1:2):0,C=can?(m%2?2:1):0,B=0;
  if(can&&m%3===1)B=m%2?1:2;
  else{let match=digits.match(/2+$/);if(match){let pref=digits.slice(0,-match[0].length);if(!pref||pref.endsWith("0")&&!pref.includes("2"))B=m%2?2:1}}
  let a=(2*luc(2*m,m,3))%3,b=luc(2*m,m-1,3),c=luc(2*m,m,3);
  if(a!==A||b!==B||c!==C)throw Error("mod3");
  let pow2=x=>(x&(x-1))===0,A2=pow2(m)?1:0,B2=pow2(m+1)?1:0,C2=0;
  let centralVal=0;for(let x=m;x;x&=x-1)centralVal++;
  if(A2!==(centralVal===1?1:0)||B2!==luc(2*m,m-1,2)||C2!==luc(2*m,m,2))throw Error("mod2");
  [a,b,c].forEach((v,i)=>{sign[v]++;if(v)phase[(3*(m-1)+i)%24]++});checks+=6
 }
 if(sign[1]!==3*2**(L-1)||sign[2]!==3*2**(L-1)-2)throw Error("counts");
 results.push({L,sign,phase})
}
if(checks!==531372)throw Error("count");
```
At L=10 the exact counts are (174074,1536,1534). The 24 nonzero phase counts (index order 0..23) are 130,130,130,120,130,120,130,126,130,136,130,136,126,126,126,120,126,120,126,129,126,135,127,135. This illustrates phase equilibration, rather than repeating residues. The peer finite half-clock marked lift census keeps actual word representatives rather than reading bare scalar H; the same distinction is decisive here. Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). No inference about a famous conjecture follows from matching finite periods.
