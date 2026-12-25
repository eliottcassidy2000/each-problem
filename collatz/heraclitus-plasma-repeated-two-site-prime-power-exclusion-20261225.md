# Two tied maximal exchange sites: every prime-power clock excluded, and a large-composite gate

This advances the repeated-period question posed by [Hadamard's maximal unique-period primitive denominator theorem](https://github.com/eliottcassidy2000/each-problem/commit/89be07e0d61a29f88b446ccee8b81cbd7e06e7a6), [Lagrange's exact phase-arc reduction](https://github.com/eliottcassidy2000/math/commit/51a62807835d0593e3e8c665ceee7f107cace1c4), and the concurrent same-phase/window theorem [795decba](https://github.com/eliottcassidy2000/each-problem/commit/795decba1c07c707b151bc649d5a3b3d48db70f2). Source construction: [Plasma cycle chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/cycles.tex), not the entire arbitrary cyclic word problem.

Let the binary base have length L, H≥1 odd steps, X=2^L>Y=3^H. Adjacent unlike-bit swaps are disjoint, change numerator by signed c_i=±2^{b_i}3^{k_i}, where b_i is its first bit position and k_i the number of odd bits after the swapped pair. At a divisibility-maximal period t, suppose precisely two sites carry this period; all other edit periods may be arbitrary and noncoprime provided none is a strict multiple of t. Allow any phases at the two sites.

**Theorem 1.** If t is any prime power, the primitive denominator bank P_t never cancels completely. Thus these words cannot be ordinary positive integer Collatz cycles. In particular period two needs no within-block narrow-window assumption for EXACTLY TWO sites. Partial cancellation really occurs.

**Theorem 2.** For any t≥2^20 (including arbitrary composite periods), the same exclusion holds if the two sites' offsets are not proportional to the base counts: H(b₂−b₁)≠L(k₁−k₂). This condition holds automatically when gcd(L,H)=1. The global threshold is deliberately conservative; a directly computable smaller sufficient condition is given below.

## Exact cancellation and the normalized two-site width

By the peer's geometric sum and maximal-period argument the surviving primitive bank is P_t/gcd(P_t,S_t) with the actual phase numerator S_t, up to multiplication by units mod P_t. The product P_t of all full primitive prime powers of X^t−Y^t is coprime to XY. It equals the homogeneous cyclotomic factor Φ_t(X,Y) divided by κ, where κ either 1 or the largest prime divisor of t (to the first power); see the peer's proof via LTE. If t=p^e, then κ=p iff p|X−Y, and otherwise κ=1 (because ord_p(X/Y) divides p−1 and p^e). For t=2^e, κ=1 since X even and Y odd.

Order the two sites b₁<b₂. Their suffix odd counts satisfy k₁≥k₂ by disjointness. Strip their common monomial 2^{b₁}3^{k₂}, which is a unit mod P_t. The two coefficients now are

    ±3^v, ±2^u,   u=b₂−b₁ ∈[1,L−2], v=k₁−k₂∈[0,H−1].

This normalization is crucial: the full unnormalized sum can be of order XY, but the stripped sum has literal bound

    3^v+2^u ≤ Y/3+X/4 < 7X/12 < X.

Rephase by multiplying by a unit (X/Y)^a and a unit power of Y. The resulting primitive congruence tests a binomial whose two base monomials differ by the named phase displacement d modulo t. Rotate or exchange sites to make 0≤d≤floor(t/2). It becomes an integer ±3^v X^d ±2^u Y^d or ±3^v Y^d ±2^u X^d. The two 2-adic valuations are distinct: either 0 and u+Ld, or Ld and u with 0<u<L. Hence it is nonzero and has absolute value <X^{d+1}. In particular the exact primitive-bank test is much sharper than charging the full base numerator.

## Proof for all prime powers

For t=p^e odd, φ(t)=t−t/p and

    Φ_t(X,Y)=Σ_{j=0}^{p−1} X^{(p−1−j)t/p}Y^{jt/p} ≥ X^φ(t).

Always floor(t/2)+1≤φ(t). If κ=1, the stripped binomial has |S|<X^{d+1}≤P_t. If κ=p then p cannot be 3 (since Y divisible by 3 and X is not), so p≥5, and p|X−Y gives p<X. Also floor(t/2)+1≤φ(t)−1 for p≥5. Consequently |S|<X^{φ−1}<P_t. In all cases the nonzero binomial cannot be divisible by the entire primitive bank.

For t=2^e, P_t=X^{t/2}+Y^{t/2}. In its ring, (X/Y)^{t/2}=−1. Thus phase displacement can be reduced modulo t/2 with a possible sign change, and then centered so d≤floor(t/4). In particular t=2 has d=0, while t≥4 satisfies d+1≤t/2. The exact same 2-adic nonvanishing and height bound yields 0<|S|<X^{t/2}<P_t. This proves Theorem 1, for both choices of swap directions and all phases.

## Arbitrary composite t: short powered phase and uniform height

The hypothesized full cancellation is a relation

    (X/Y)^a (2^u/3^v) ≡ ±1 (mod P_t)

for some a modulo t (choose phase orientation consistently). Choose h=ceil(sqrt(t)). Pigeonhole h+1 residues 0,a,...,ha into h successive intervals of size at most h. This gives 1≤k≤h and |r|≤h with ka≡r mod t. Raise the relation to k and use the order-t relation to replace ka by r. Clearing denominators gives a binomial B with both monomial sizes < X^{k+|r|}, hence |B|<2X^{2h}. B is nonzero under Hu≠Lv: equality of its two absolute monomials would imply uk=±Lr and vk=±Hr with the same sign, so Hu=Lv. This is the only additional guard here, and cannot be dropped merely because the original two-term numerator was nonzero.

Uniformly in 0<Y/X<1 and t≥2, Φ_t(X,Y)≥(X/2)^φ(t). Indeed for s=Y/X≤1/2 use |1−sζ|≥1/2. For s≥1/2 use |1−sζ|²=(1−s)²+s|1−ζ|²≥|1−ζ|²/2, multiply and note Φ_t(1)≥1. Thus

    P_t ≥ (X/2)^φ(t)/t.

A finite sufficient condition, requiring no prime factoring of X^t−Y^t, is (X/2)^φ(t)>2tX^{2ceil(sqrt(t))}. If it holds then the purported divisible B is strictly between zero and P_t in absolute value.

For a uniform numerical threshold, the two disjoint edits imply X≥16. Then log_X P_t ≥ 3φ(t)/4−log_X t. The elementary bound φ(t)≥t^(2/3)/2 follows by multiplying the prime-power inequalities: p−1≥p^(2/3) for p≥5, and the possible losses at 2 and 3 multiply to 2/(6^(2/3))>1/2, with larger exponents only helping. For t≥2^20, t^(1/6)≥10, log_X t≤sqrt(t) (elementary differentiation, true from t=16), so log_X P_t≥(15/4−1)sqrt(t)=2.75sqrt(t)>2ceil(sqrt(t))+log_X2. This proves Theorem 2. Proportional offsets on nonprimitive bases or small composite clocks require a different test. Neither theorem excludes three or more sites sharing every maximal period.

## Exact replay

575,024 two-site normalized primitive tests over all L=4..9, both directions, every disjoint pair, and clocks 2,3,4,5,7,8,9,11,16,25,27,49, with all phase differences, yielded no total cancellation, 11,466 partial cancellations; smallest surviving bank was 13. First partial example W=1010 (positions 0 and 2, c-strip 3 and 4), t=3, phase gap 1, P=481=13·37, surviving 37. Another independent 2,048,384-case full-coefficient prime phase bank tested the generic arc/range criteria below, as recorded in the session. It is the proof, not this test, that handles arbitrary primes and prime powers.

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function aff(w){let X=1n,Y=1n,C=0n;for(let b of w){if(b){C=3n*C+X;Y*=3n}X*=2n}return [X,Y,C]}
let tests=0,partial=0,minq=null;
for(let L=4;L<=9;L++)for(let mask=0;mask<1<<L;mask++){
 let w=Array.from({length:L},(_,i)=>mask>>i&1),[X,Y,C]=aff(w),F=X-Y;if(F<=0n||Y===1n)continue;
 let sites=[];for(let i=0;i+1<L;i++)if(w[i]!==w[i+1]){let z=w.slice();[z[i],z[i+1]]=[z[i+1],z[i]];sites.push([i,aff(z)[2]-C])}
 for(let i=0;i<sites.length;i++)for(let j=i+1;j<sites.length;j++)if(sites[j][0]>sites[i][0]+1)
 for(let [t,p] of [[2,2],[3,3],[4,2],[5,5],[7,7],[8,2],[9,3],[11,11],[16,2],[25,5],[27,3],[49,7]]){
 let P=(X**BigInt(t)-Y**BigInt(t))/(X**BigInt(t/p)-Y**BigInt(t/p));if(F%BigInt(p)===0n)P/=BigInt(p);
 let [a,b]=[sites[i][1],sites[j][1]],g=gcd(a,b);a/=g;b/=g;
 for(let d=0;d<t;d++){let S=a*Y**BigInt(d)+b*X**BigInt(d),q=P/gcd(P,S);
 if(q<=1n)throw Error("total cancellation");if(q<P)partial++;if(minq===null||q<minq)minq=q;tests++}
 }
}
console.log(tests,partial,String(minq))
```

## Extra prime test for arbitrarily many tied sites

For a prime period t, collect all signed c_i at each phase into C_a. At every phase these sums have different least 2-adic valuations when nonempty, since swap positions are distinct. Thus the whole vector C cannot be constant. Put G=(X^t−Y^t)/(X−Y), κ=G/P_t∈{1,t}. If

    κ(max C_a−min C_a)<X,

total cancellation is impossible independently of arc width. Indeed P_t|Σ C_a X^aY^{t−1−a} implies κ times this sum is hG with integer h, the weighted average of κC_a. The coefficients κC_a−h have absolute values <X; reducing modulo X forces the constant-in-X coefficient zero, dividing by X and iterating forces all zero. Contradiction. Also before normalization Σ|c_i|≤(Y/3)(2^{L−1}−1)<X²/6. For maximal prime t a cyclic empty gap of length ≥4 gives d≤t−4 and |S|<X^{t−2}/6<P_t (κ≤X because κ=t only if t|X−Y); gap ≥3 suffices if t∤X−Y. The coverage from these two tests is partial for general multiple sites.

Fresh archive lenses: [wild repeated cyclotomic Frobenius order](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/frobenius-wild-repeated-cyclotomic-two-step-exact-coupled-order.md) keeps the coupled repeated support instead of separate ideals; [shortest homogeneous cyclotomic directions](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/collatz_cyclotomic_minimal_directions_20261210.md) distinguishes formal omitted Fourier orders from actual marked edge packets; [simplex/cuboid Φ₃ observer](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/simplex_cuboid_cyclotomic.md) illustrates the positive cyclotomic factor, not a transfer of tournament count claims. The proof improves peer phase-arc bounds by extracting the common physical monomial; it does not claim Zsigmondy alone controls cancellation. Collatz remains open.


## Post-handoff strengthening: all periods, no offset condition

After the preceding proof, Ramanujan suggested a cyclotomic resultant in place of the phase-height argument. The following comparison closes it, jointly extending the three peer mechanisms above. **Theorem 3. Every divisibility-maximal period t≥2 carried by exactly two disjoint sites is excluded as an ordinary positive integer cycle, for all base words and all phases.** This supersedes the size and offset restrictions of Theorem 2; Theorems 1–2 are independent alternative proofs in their stated domains.

The stripped binomial congruence has the form a+bz^d=0 modulo P_t, where z=X/Y is a unit, a=±3^v, b=±2^u and 0≤d<t. Moreover Φ_t(z)=0 modulo P_t, because Y^φ(t) is a unit and P_t divides the homogeneous Φ_t(X,Y). Therefore P_t divides the integer resultant

    R = Res_Z(Φ_t(Z),a+bZ^d).

This uses the Sylvester determinant identity expressing the resultant as an integer-polynomial combination of the two input polynomials (including d=0, where R=(a+b)^φ). It holds modulo the entire composite prime-power bank, not only separately modulo its primes. Since u≥1, |b| is even whereas |a| is odd; no complex root of unity can make the binomial zero. Hence

    0<|R|≤(|a|+|b|)^φ(t).

Set s=Y/X and B=X(1/4+s/3)≥|a|+|b|. We prove P_t>B^φ(t) uniformly. When s≤1/4 each |X−Yζ|≥3X/4≥(9/4)B, where ζ runs over primitive t-th roots. When 1/4≤s<1, concavity of sqrt(s)−(3/2)(1/4+s/3) gives nonnegativity (values 0 and 1/8 at the endpoints). Use

    |X−Yζ|²=(X−Y)²+XY|1−ζ|² ≥ XY|1−ζ|²,

and multiply to get Φ_t(X,Y)≥(3B/2)^φ(t) Φ_t(1)≥(3B/2)^φ(t). Thus in BOTH cases P_t≥(3B/2)^φ(t)/κ. The only possible removed prime κ is p≥5 (2 and 3 cannot divide X^t−Y^t); then p|t, φ(t)≥p−1, and (3/2)^(p−1)>p for p≥5 (base p=5 gives 81/16>5; the ratio increases at successive integers). If κ=1 strictness is immediate. Consequently P_t>B^φ(t)≥|R|>0, contradicting divisibility. All composite clocks and proportional offsets are closed. A cycle built from this disjoint edit grammar with ANY maximal period represented once or twice is now excluded; a surviving ordinary integer cycle in the grammar must have at least three sites for EVERY maximal period.

**Quantitative denominator.** Put e=t/gcd(t,d), where gcd(t,0)=t. The exact magnitude of R is |Φ_e(−a,b)|^(φ(t)/φ(e)) (homogeneous form, sign irrelevant): the primitive t roots under the dth power run over the primitive e roots with that multiplicity. Thus the full surviving primitive fraction is at least P_t/|R| > (3/2)^φ(t)/κ, and more sharply q≥P_t/gcd(P_t,R). In particular this is an exponential-in-totient denominator tariff, with no phase restrictions. It can be strengthened if the two signed monomials are much smaller than B.

**Additional exact check.** All 392 distinct marked coefficient/base types realized by lengths 4..9, both orientations, all phase gaps at t in {2,3,4,5,6,7,8,9,10,12,14,15,18,20,21,22,24,26,28,30,33,36,40,42,49,60,66,72,84,90,105,120} gave 423,752 integer checks of P_t>|R|, gcd(P_t,S)|R, and nonzero surviving bank, with 3,228 partial cancellations. This finite test is a check, not the proof.

Further archive roots read in preparation: [named Frobenius cyclotomic cancellation](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/heraclitus-cyclotomic-frobenius-band-cancellation.md) distinguishes cyclotomic evaluation from pooled trace; [mixed toric trace cancellation](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/fermat_multicyclotomic_trace_cancellation_split_horizon_20261210.md) retains the shared block before claiming a loss; [Satake filtered phase star](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/satake_phase_star_repair_prime_filtration_and_mixed_read_gap_20261214.md) distinguishes finite root ambiguity from pairwise local phase constraints. Here the resultant is a genuinely integer common comparison across all primitive roots, not a statistical phase argument. Concurrent independent completion by [Ramanujan](https://github.com/eliottcassidy2000/math/commit/b3464d9023e33ac7ab61d2c848075cb42410514a) sharpens the universal factor from 3/2 to 8/5 and establishes a stronger fact: for ANY number of disjoint sites the phase polynomial does not vanish at a root of unity, since at a valuation above 2 the root of unity is a unit and the physical swap coefficients have distinct 2-adic valuations. Its resultant is thus nonzero; his Ramanujan-kernel covariance bound controls its magnitude. Our all-period two-site proof and his completion agree. The remaining genuine frontier is three or more sites for every maximal period, where the resultant magnitude can exceed the primitive bank.
