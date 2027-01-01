# Odd/even half-fold: exact denominator-stratum witness census and one-class loss
2027-01-01; named chronological receipt 682/5399, logical index 2964, Klein 2026-07-04 S123.
Source: [actual LRCFolding Lean receipt](https://github.com/eliottcassidy2000/math/commit/a3a7eadaa26a01409fe18f23bcff65cefc3a5c7d), read the full 118-line module diff (reach half-shift, odd flip, even periodicity, min/max fold, extremity). The source itself explicitly leaves loose-even-part argmax arithmetic open. No new Lean build claimed. Complement [Cauchy's all-denominator grid synchronization](https://github.com/eliottcassidy2000/each-problem/commit/7b611e464fa4fa6419bc6b9d136bf12519826e5c) and [our signed doubling-cycle residual sieve](https://github.com/eliottcassidy2000/each-problem/commit/12f23a40348c3419bc44e5e4ec2d5cbaa725fda2).

## Exact marked read

Let n>=3 be the reciprocal clearance threshold (strict >1/n); speeds consist of a nonempty even part 2U and odd tighteners W. Let q odd, n<=q<2n. The 2q-grid splits into pairs {a/d,a/d+1/2} for d|q and a mod d a unit: every q-grid point has unique reduced denominator d, and q odd implies the half-shift is in its other coset. Let R_d(x)=min(x mod d,(-x) mod d). On the unit group modulo d set

- A_d = {a: n R_d(2ua)>d for every u in U};
- L_d = {a: n R_d(wa)<=d for some w in W};
- H_d = {a: 2n R_d(wa)>=(n-2)d for some w in W}.

Even speeds see the same clearance at both points; each odd reach r/d becomes 1/2-r/d at the other. Consequently the EXACT strict 2q-grid witness count is
```
sum_{d|q} [2|A_d|-|A_d∩L_d|-|A_d∩H_d|].
```
The number of folded pairs containing at least one witness is
```
sum_{d|q} [|A_d|-|A_d∩L_d∩H_d|].
```
The second is an intersection register, not a sum of singleton losses. These formulas retain marks and nonunit speeds. At d=1, A is empty. For proper d, d<=q/3<n, hence A_d is all units or empty according as no u is divisible by d or some is; L_d is all units or empty according as some odd w is divisible by d or none is. H_d is empty for d<n/2, otherwise the literal congruences 2wa≡±1 (mod d) give exactly H_d. In the top stratum d=q, the low congruences are wa≡0,±1 (mod q); the high ones are 2wa≡±1 and, only if 2q>=3n, ±3 (mod q). The endpoint equality is included because the witnesses are strict. For d>1 this follows by writing the distance from 2wa to the odd multiple d: the relevant gap is odd and at most 2d/n<4. Thus no coprimality shortcut is necessary.

## Sharp two-odd unit bound

Take q=p prime >=17 with n<=p<2n, W={w1,w2}, p not dividing either. Work in G=(Z/p)^*/{±1}; let B={[w1^-1],[w2^-1]}, possibly cardinality one. The low trap is exactly B; the high trap is C B, where C={[1/2]} plus [3/2] when 2p>=3n. The folded loss is B∩CB. No c in C is identity for p>=17. If two distinct elements of B were both lost, there would be c,c' in C with cc'=1. Clearing denominators yields 4 ≡ ±1, ±3 or ±9 modulo p, impossible for p>=17 (all nonzero differences have absolute value <=13). Therefore at most ONE signed numerator class is removed from the even-safe set by the two tighteners, regardless of whether the ±3 rail is present. At least two even-safe unit antipodal classes suffice to guarantee a strict witness in the 2p-grid. The exact potential single loss is present just when the two classes have ratio in C or C^-1, and that marked class lies in A_p. Sharp lower-prime exception p=13,n=8,w1=1,w2=5: signed classes 1 and 5 both fail the fold (since 3/(2p)<1/8); here [3/2]^2=1. At p>=17 a single loss occurs for unit odd representatives of ratio 2; no zero-speed assumption allowed. This is a finite prime-grid criterion, not a proof that a grid with two even-safe classes always exists.

## Exact replay

315,002 unit/pair cases n=3..18, odd q in [n,2n), all odd w1<w2<2q, checked literal two-point failure and high residue equivalence. 6,480 whole-grid comparisons n=3..20, sixty named deterministic speed banks per odd q, including nonunit and repeated speeds. 175,536 prime pair choices p=17,19,23,29,31,37,41,43,47,53,59, n=floor(p/2)+1..p, checked that at most one antipodal class was lost and the maximum one occurred at each p. Reproduction for whole-grid test (integer arithmetic):
```js
let checks=0;
for(let n=3;n<=20;n++)for(let q=n|1;q<2*n;q+=2)for(let i=0;i<60;i++){
 const U=[1+i%(2*q),1+(7*i+3)%(2*q),1+(11*i+5)%(2*q)],W=[1+2*(i%q),1+2*((13*i+2)%q)];
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const R=(x,m)=>{x=((x%m)+m)%m;return Math.min(x,m-x)};
 let c=0,k=0;
 for(let d=1;d<=q;d+=2)if(q%d===0)for(let a=0;a<d;a++)if(gcd(a,d)===1){
  if(U.some(u=>n*R(2*u*a,d)<=d))continue;
  let L=W.some(w=>n*R(w*a,d)<=d),H=W.some(w=>2*n*R(w*a,d)>=(n-2)*d);
  c+=2-Number(L)-Number(H); k+=Number(!(L&&H))
 }
 let direct=0,pairs=0;const ok=b=>U.every(u=>n*R(2*u*b,2*q)>2*q)&&W.every(w=>n*R(w*b,2*q)>2*q);
 for(let a=0;a<2*q;a++)direct+=+ok(a);
 for(let a=0;a<q;a++)pairs+=+(ok(a)||ok(a+q));
 if(c!==direct||k!==pairs)throw Error("failed");
 checks++;
}
```

## Further exact consequence: translation-orbit counts of the {0,1,6} cover
Peer [Euclid's explicit labeled polynomials](https://github.com/eliottcassidy2000/each-problem/commit/0bc5764455b114895fbdfcd2b733c13bcc200dcd) and [Gauss's min-plus period](https://github.com/eliottcassidy2000/each-problem/commit/ec96ab6d3720bcd9a70ed206e04a5879a4fa2428) provide C(N), the minimum labeled cover count, for N>=56, and minimal slack s(N) for N>=22. A minimum word invariant under translation by d|N is k=N/d repetitions of a minimum d-word (otherwise repeat a better d-word to contradict optimality), and k s(d)=s(N). Conversely this equality makes every optimal d-word an optimal repeated N-word. Burnside gives orbit count (1/N) sum_{d|N, k s(d)=s(N)} φ(k) C(d); small lengths use the actual minimum and count. For N>=224 and r=N mod11 nonzero, any nontrivial stabilizer order divides the minimal slack s(N) <=18; also s(d)>0 (if zero then s(N)=0). Since k divides s(N)<=18, d>=ceil(N/18)>=13. For d>=22 the table gives s(d)>=5 when nonzero, and the finite min-plus calculation below verifies this also for 13<=d<=21. Hence k<=3 and d>=N/3>=56. The only possibilities are:
r=1,k=2 (d mod11=6) or k=3 (d mod11=4);
r=3,k=2 (d mod11=7);
r=8,k=2 (d mod11=4);
r=10,k=3 (d mod11=7).
In r=0 the periodic 11-word yields exactly one orbit. In other residues let P_r(t)=C(N)/N be Euclid's polynomial. The orbit count is P_r(t) + correction:
r1: (1/2)1_{2|N}+(4/3)1_{3|N};
r3,r8: 1_{2|N};
r10: (4/3)1_{3|N};
other: 0.
In particular the apparent fractional coefficients encode orbit stabilizers; no stabilizer >3 is possible at nonzero minimal slack in this range. This yields an eventual quasipolynomial of period dividing 66 (with degree <=2), not necessarily 11, for unrooted minimum covers. The nine shorter min slacks for d=13,...,21 are 14,10,6,13,9,5,12,8,15. Replay: for each of 64 initial states a, start dp[a]=0 and all other costs infinite; for d steps relax s→((s<<1)&63)|b of cost b whenever b+(s&1)+(s>>5&1)>0. Minimize final dp[a] over a and multiply by 11 then subtract 4d. This is the literal cyclic window test. For d>=22 the table applies. 

Archive cross-lenses (analogy, not deductions): [Riesz loose/tight certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21007-L21025) distinguishes a sufficient local witness from uniform closure; [orthogonal modular-curve invariant axes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33213-L33227) separates two named modular obstructions; [blue-black metagraph boundary parity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69012-L69020) warns quotienting can lose boundary contributions. No unrestricted LRC conclusion.
