# All prime-power pointwise filtrations: exact least degree and arbitrary lifts

Source: [December 22 all-period prime-square filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md). Independently rederive the extension from p^2 to *every p^e*, including the exact first genuinely new periods. The immediately following archive packet [all-prime-power section count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md) already states the count using Euler's degree-shift theorem. No novelty is claimed for that count or degree shift; the self-contained canonical weighted carry proof and additional palette comparison below are the transfer contribution. The result is independent of the representative section, despite higher-order carries.

Let p be prime, e>=1, and A a section F_p -> Z/p^e with zero lifted to zero. Let f:Z->A, f(0)=0 have forward-difference degree (least d>=0 with Delta^(d+1)f=0). Write P=p^k>=p, N=P/p, phi=P-N. For a nonzero f of exact period P, let d_p be the least difference degree of its reduction over F_p.

**Theorem.**
d_e(f)=(e-1)phi+d_p.
Here N<=d_p<=P-1. Thus fresh period P appears at degree F_e(P)=(e-1)phi+N, saturates at degree P-1+(e-1)phi, and no nontrivial period occurs before F_e(p).

For any finite degree d take T to be the largest p-power >=p with F_e(T)<=d, or T=1 if none. With phi_T=T-T/p when T>1:
- T=1: exactly 1 admissible anchored word;
- T>1: exactly p^(min(T,d+1-(e-1)phi_T)-1) admissible words of all periods.
The number of exact-period T words in the latter count is obtained by subtracting p^(T/p-1). The formula specializes to the source p^2 filtration (at the day before a fresh period, the source's alternative cutoff includes the same old words).

## Integral carry lemma without dividing an actual sequence

Use t=Delta and the monic group ring
R=(Z/p^e)[t]/((1+t)^P-1).
Its canonical basis is 1,t,...,t^(P-1).
The relation is t^P=-sum_(j=1)^(P-1) binom(P,j)t^j. As in the archive, v_p binom(P,j)=k-v_p(j); assign weight j+phi v_p(coefficient) to a monomial. Every carry weakly increases the weight, with unique equality at j=N. Indeed if h=k-v_p j, then j>=P/p^h, and h phi+P/p^h>=P; for h>=2 it is strict, while for h=1 equality requires j=N. For h>=2 the estimate follows from 2phi+P/p^h>=P+P/p^h if p>=2.

Take D=(e-1)phi+s with N<=s<=P-1. In reducing t^D to canonical form, no surviving coefficient of valuation <=e-2 can occur: its exponent would have to be >=D-(e-2)phi=s+phi>=P. All surviving coefficients are therefore divisible by p^(e-1) and have exponent >=s. The unique equal-weight path uses the equality carry e-1 times, ending at s. All intermediate exponents before the last carry are >=P. Its coefficient at s is p^(e-1) times (-binom(P,N)/p)^(e-1), a unit modulo p. Higher-weight paths cannot cancel that coefficient modulo p^e. Hence
t^D=p^(e-1)t^s U_s(t) in R,
where U_s(0) is a unit modulo p. If D>=P+(e-1)phi, no monomial of admissible degree and valuation can have sufficient weight; t^D=0. If e=1, the same assertion is immediate from t^P=0.

On the P-cycle over F_p, Delta is nilpotent and U_s(Delta) invertible. Therefore for every sequence f of period dividing P and s in the above band,
Delta^D f=0 mod p^e  iff Delta^s fbar=0 mod p.
This is an equality of annihilation tests, not merely rank after dividing by p. The finite difference degree over F_p is <P. Its period divides N exactly when Delta^N fbar=0, since (1+Delta)^N=1+Delta^N there. The section ensures f has exactly the same periods as fbar. As exact P requires Delta^N fbar!=0, the first candidate at the bottom of the band does not annihilate f. No earlier index can annihilate it either. The first annihilating index is exactly (e-1)phi+d_p+1, proving the theorem.

Finally finite difference degree forces p-power periodicity even if periodicity is not assumed: for large L, binom(p^L,j) is divisible by p^e for 1<=j<=d, and the binomial expansion of (1+Delta)^(p^L) acts trivially on f. This uses only the sequence endomorphism, not division by factorials. For a given d, descend from that p-power period using the exact first-entry tests. For the largest allowed T, d+1>=F_e(T)+1, so either the high band test applies or the bank has saturated. The F_p cycle is a single nilpotent shift block, so ker Delta^s has dimension min(T,s). It contains all constants, and fbar(0)=0 removes exactly one dimension. All reduced words lift uniquely. Lower-period words have saturated by the first entry of T, since F_e(T) >= (T/p-1)+(e-1)(T/p-T/p^2)+1 (for T=p handle T/p=1 separately). This proves the exact-period subtraction.

## Examples and replay

For Z/16, fresh periods 2,4,8,16 appear at degrees 4,8,16,32, with period16 saturation at39. For Z/27, periods 3 and9 enter at5 and15; period9 saturates at20. For Z/4 and Z/9 the old formula is recovered. The denominator and period still are separate pieces of information; this is not a result about digits of pi.

Exact checks on 385,168 anchored words over 26 palettes (including canonical and reflected residue-section representatives), p=2 e=1..5 period16; p=3 e=1..4 period9; p=5 e=1..4 period5:
```js
let total=0;
function test(p,e,L,sec){
 const q=p**e,T=p**L,M=p**(T-1);
 const hist=Array(T+(e-1)*(T-T/p)+1).fill(0);
 for(let i=0;i<M;i++){
  let x=i,v=[0];
  for(let j=1;j<T;j++){v.push(sec[x%p]);x=Math.floor(x/p)}
  let k=0;
  while(v.some(Boolean)){
   v=v.map((z,j)=>(v[(j+1)%T]-z+q)%q);k++;
   if(k>hist.length)throw Error("nilpotence");
  }
  hist[Math.max(0,k-1)]++;
 }
 let n=0;
 for(let d=0;d<hist.length;d++){
  n+=hist[d];let P=1;
  while(P*p<=T&&(e-1)*(P*p-P)+P<=d)P*=p;
  const expect=P===1?1:p**(Math.min(P,d+1-(e-1)*(P-P/p))-1);
  if(n!==expect)throw Error("filtration");
 }
 total+=M;
}
for(const e of [1,2,3,4,5])for(const sec of [[0,1],[0,2**e-1]])test(2,e,4,sec);
for(const e of [1,2,3,4])for(const sec of [[0,1,2],[0,3**e-2,3**e-1]])test(3,e,2,sec);
for(const e of [1,2,3,4])for(const sec of [[0,1,2,3,4],[0,5**e-4,5**e-3,5**e-2,5**e-1]])test(5,e,1,sec);
console.log(total);
```

Three archived lenses: [Lucas/Catalan Kummer valuation](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8), [second fresh ternary digit in the 997 ledger](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271), [hidden period-four guard carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2). Weil's mixed prime-power augmentation top-band theorem (each-problem e07419083fc7fd03172ed8841e0d7b88454eb049) is a complementary ambient ring statement; the section condition here turns the top-band weight into exact *first-entry* and all-period counts. Gauss's integral prime-power seam in cyclic root transport (6a9299b5f9abc649dd2ea88acbd2403b711243d5) similarly keeps carry data that separate characters would miss.
