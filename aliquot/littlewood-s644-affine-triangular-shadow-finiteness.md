# S644: effective affine aliquot-shadow finiteness and the parity-asymmetric cutoff

Status: completed scoped elementary theorem and exact finite classification, independently audited by arithmetic_bridges. The two asymptotic sharpness statements at the end are conditional on Dickson's conjecture.

## Archive and prior work

Read [S644](https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57), HYP-2220, reflection, computational source and output. It records A=binom(n,2), 8A+1=(2n−1)^2, and s(A)=σ(A)−A. In particular s(91)=21, and if p and 2p−1 are prime then s(binomial(2p,2))=3p. [Gauss transfer 2078](https://github.com/eliottcassidy2000/each-problem/commit/04f7f52ebd4b36b7c7f8469f5a046cc69177d172) already established the exact defect identity, converse and prime-m two-neighbor obstruction. The new results are effective affine-slope cutoffs, the stronger plus-side bound, high-rung classification, exhaustive parity-asymmetric census, and two adjacency barriers for arbitrary m.

## Exact affine-shadow compiler

Write m≥2, v_−=2m−1, v_+=2m+1, N_±=mv_±=binom(2m+(1±1)/2,2). Put d(x)=σ(x)−x−1 (x>1), so d(x)=0 iff x is prime. The baselines are b_−=3m, b_+=3m+2. Since gcd(m,v_±)=1, expand σ(m)σ(v_±) to obtain
    Δ_± := s(N_±)−b_± = (v_±+1)d(m)+(m+1)d(v_±)+d(m)d(v_±).
In particular Δ≥0 and Δ=0 iff both factors are prime. For all composite x, d(x)≥√x since a largest proper divisor is ≥√x. If x is composite but not a prime square, there are two distinct nontrivial complementary divisors (for a square with composite square root, choose a proper divisor below the root). Their sum is ≥2√x, so d(x)≥2√x.

For integer k>3 consider either affine shadow s(N_−)=km or s(N_+)=km+2. In both cases Δ=(k−3)m. If m is composite, since v_±+1≥2m, m≤(k−3)^2/4. If m is prime, the minus equation forces σ(v_−)=jm and the plus equation σ(v_+)=jm+2 by reduction modulo m. Direct multiplication by m+1 gives, in both cases,
    k=(j−2)m+j+1.
When k>3 the neighbor is composite; hence j≥3 from σ(v_±)>v_±+1. Thus m≤k−4. Therefore either side has a finite complete search bound
    B(k)=max(floor((k−3)^2/4), k−4).
For k<3 there are no solutions; for k=3 the exact condition is the corresponding prime pair (no claim of infinitude).

### Sharper plus-side bound

When m is a composite other than a prime square, Δ≥4m√m, so m≤(k−3)^2/16. If m=p² and v_+ is prime, the required integer slope is k=3+2p+2/p, impossible for odd p; p=2 gives v_+=9, not prime. If p is odd and v_+ composite, v_+≡3 mod8 is nonsquare, hence d(v_+)≥2√v_+. Together with d(m)=p we obtain
    Δ_+/m ≥ (2+2/m)√m+(1+1/m)·2√(2m+1)>4√m.
At p=2, Δ_+=10·2+5·3+6=41, not divisible by m=4. This proves the strictly sharper complete bound
    B_+(k)=max(floor((k−3)^2/16), k−4).

### Classification of the entire high minus rung

If m is composite but not a prime square, again m≤(k−3)^2/16. For m=p² with v_− composite, Δ_−/m≥2√m+(1+1/m)√(2m−1)>(2+√2)√m; squaring the second term gives 2m+3−1/m²>2m. Therefore if
    m>max(k−4, (k−3)^2/(2+√2)^2),
the only possibilities are m=p², 2p²−1 prime, and k=3+2p. Conversely every such prime p with 2p²−1 prime has precisely that slope and attains the original quadratic bound m=(k−3)^2/4 (whether it meets the strict high-rung threshold is a separate numerical condition). No infinitude of these prime-square cases is assumed.

## Complete classification for integer slopes 4 through 1000

Using B(1000)=248502, sieve σ for x≤497005. There are exactly 548 minus-side pairs (k,m), on 244 distinct slopes. The largest m is 237169=487² at k=977, with v_−=474337 prime; the original bound is attained. The smallest k with a minus solution is 7 at m=4. The plus side has exactly one solution in this entire bank: k=114,m=36. Here v_+=73, σ(36)=91, N_+=2628 and s(N_+)=4106=114·36+2. This is a complete bounded-slope classification, not a height-limited guess.

Exact sieve (independently replayed; all integer products remain below 2^53):
```js
const K=1000,M=Math.floor((K-3)**2/4),N=2*M+1;
const s=new Float64Array(N+1);
for(let d=1;d<=N;d++)for(let i=d;i<=N;i+=d)s[i]+=d;
const E=[],O=[];
for(let m=2;m<=M;m++){
 const a=s[m]*s[2*m-1]-m*(2*m-1);
 const b=s[m]*s[2*m+1]-m*(2*m+1);
 if(a%m===0&&a/m>3&&a/m<=K)E.push([a/m,m]);
 if((b-2)%m===0&&(b-2)/m>3&&(b-2)/m<=K)O.push([(b-2)/m,m]);
}
if(E.length!==548||new Set(E.map(x=>x[0])).size!==244||
 JSON.stringify(O)!=="[[114,36]]")throw Error("census");
const max=E.reduce((a,b)=>a[1]>b[1]?a:b);
if(max[0]!==977||max[1]!==237169||s[474337]!==474338)throw Error("sharp");
```

## Two all-order adjacent-shadow barriers, and scope

For m≥4, at least one among m,2m−1,2m+1 is divisible by 3 and greater than 3. If m itself is divisible, d(m)≥m/3; otherwise the corresponding v has d(v)≥v/3. Thus
    max(Δ_−(m),Δ_+(m)) ≥ 2m²/3.
This extends Gauss's prime-m two-neighbor barrier to every m.

The other adjacency compares n=2m+1 and n=2m+2, sharing factor 2m+1:
    max(Δ_+(m),Δ_−(m+1)) ≥ m(m+1)  (m≥4).
Indeed one of m,m+1 is even composite. Its proper divisor half itself contributes at least m/2 or (m+1)/2, with common coefficient 2m+2. Thus the only run of adjacent zero-defect indices with m≥2 is n=4,5,6,7, and no later two adjacent rows both attain baseline. At n=14 the exact shadow 21 survives while neighboring shadows have a strict quantitative defect; this does not decide the LRC 27-shell.

The constants 2/3 and 1 in the two quadratic lower bounds are asymptotically sharp *conditional on Dickson's conjecture*. First choose m=3t+1 with m,2t+1,6t+1 simultaneously prime; then v_− prime and v_+=3(2t+1), d(v_+)=2t+4 for q=2t+1≠3, so the first maximum divided by m² tends to 2/3. Second choose m=2p with p=3t+1, q=2t+1, 12t+5 all prime. Then m+1=3q and 2m+1 prime. Here d(m)=p+2, d(m+1)=q+3, so the two defects divided by m² tend to 1 and 2/3. These triples of linear forms are locally admissible: take t even at 2, t=0 at 3, and at p≥5 the ≤3 forbidden residues cannot exhaust the field. (For the first triple t=0 avoids zeros for every prime.) The needed one-variable prime triples are not covered by finite-complexity Green–Tao–Ziegler. No unconditional sharpness or prime infinitude is claimed.

## Three archive lenses

- [HYP-2211 rational shadow obstruction](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/05-knowledge/hypotheses/HYP-2211-rational-shadow-carrier-obstruction.md): complementary reads force a literal arithmetic restriction; here the integrality of k rejects the prime-square plus branch.
- [HYP-2216 resonance product ledger](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/05-knowledge/hypotheses/HYP-2216-resonance-product-ledger.md): expanding σ product gives exact additive charges and a cross-term.
- [HYP-2217 section/bulk 27-quantum](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/05-knowledge/hypotheses/HYP-2217-lrc14-unit-distance21-difficulty-bridge.md): the physical shell remains separate from the sharp aliquot shadow.

Independent arithmetic_bridges audit verified the multiplicative identity, both height bounds, high-rung characterization, exact census and conditional sharpness. Related [Hardy Mersenne triangular aliquot gap](https://github.com/eliottcassidy2000/each-problem/commit/bd23846e04af94789367e48d970c4b8bfc678e46) likewise uses genuine paired divisors to strengthen an isolated sign; the new integer-slope test selects forms where those gap costs become effective finiteness. No general odd-perfect, LRC or Chan–Pak claim.
