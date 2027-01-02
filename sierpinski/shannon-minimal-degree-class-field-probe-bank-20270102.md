# Minimal-degree Hilbert class probe banks for the five Sierpiński prime lanes

Jan 2, 2027. The marked CM cycle proposal [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798899093869219) and the explicit cubic probes [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798899166736079) motivate an exact tradeoff: retain the whole class group using the least total polynomial degree, rather than a single degree-h Hilbert class polynomial or a rational-radical bank. Classical CM premise: [Sutherland, Ring class fields and the CM method, §21](https://math.mit.edu/classes/18.783/2023/LectureNotes21.pdf), the class group acts regularly on the distinct CM j-invariants and its Artin symbol agrees with Frobenius (up to the choice of orientation). The theorem below is an independent finite group/CM deduction, not a new global class-field theorem.

## Exact degree floor

Let K be imaginary quadratic, H its Hilbert class field, A=Gal(H/K). Decompose A into elementary cyclic factors C_(p^e). Among all banks of rational polynomials whose distinct roots are contained in H and whose root action detects whether a split prime's ideal class is trivial, the minimum total number of roots is
```
mu(A)=sum_{elementary cyclic factors} p^e.
```
If the genus mark is already supplied, so that only the kernel 2A remains to be detected, omit exactly the elementary factors C2 (retain all C_(2^e), e>=2, at full cost). This is a minimum for class detection by splitting of finite polynomial root banks, not a lower bound on arbitrary algorithms or on coefficient height.

Proof. Every finite root bank is an A-set, whose orbits have sizes [A:B] and kernels B (A abelian). It detects principal class iff the intersection of these kernels is trivial, equivalently the subgroups of the character dual annihilating B generate A^*. Replace each orbit quotient A/B by its elementary cyclic quotient factors: the sum of their sizes is at most their product [A:B] (all nontrivial sizes >=2), and the common kernel remains the same. Thus we may lower-bound the total cost of a generating set of prime-power order characters, charging the order of each. For a p-primary dual P=⊕ C_(p^e_i), let r_s=count(e_i>=s). At least r_s generators of order >=p^s are needed: p^(s−1) times the generating set must span p^(s−1)P/p^sP, and lower-order generators vanish. Summing the resulting inequalities with weights p^s−p^(s−1), plus r_1 for the generator count, gives the claimed sum of elementary orders. Conversely projection onto each cyclic factor gives an attaining A-set. All subgroups of A are invariant under inversion, so these quotient actions extend to the generalized dihedral Galois group Gal(H/Q), where conjugation acts by inversion. For the genus-mark version, restriction to 2A removes C2 factors; odd character orders are unchanged, while a dyadic character of order 2^e restricts to order 2^(e−1). Apply the same counting proof on (2A)^*, charging twice each dyadic restricted order. Conversely choose exactly the stated factors. This proves sharpness.

## Actual rational CM resolvent construction, with finite scalar choice

Index distinct CM values j_a by a∈A, with principal value j_0 real and conjugation j_a→j_−a. For a quotient A/B of order d, m=|B|, form the monic degree-m coset products P_c(T)=∏_{a∈c+B}(T−j_a). Their coefficient vectors are distinct because their root sets are distinct. All coefficients are algebraic integers. For each coset take the same polynomial combination of its m nonleading coefficients, using (1,t,...,t^(m−1)). Choose an integer t in [0,binom(d,2)(m−1)] avoiding equality of these d scalar values: each difference is a nonzero polynomial of degree <=m−1 and can exclude at most that many t. The principal coset scalar is real, and its d translates are distinct and permuted by both A and conjugation. Their monic orbit polynomial is therefore in Z[X], of degree d, with A action by translations on A/B. This supplies the actual bounded-degree resolvent construction achieving the degree floor (no numerical coefficients claimed here). The finite coefficient-combination test can be carried out in the exact Hilbert class field. For split primes away from polynomial discriminants, reduction factor degrees are precisely the order of the ideal class projected to A/B. A jointly oriented cyclic quotient marking would recover the class itself; unmarked factor degrees recover its order, and suffice to detect identity.

## Independent five-lane census

Enumerated every reduced primitive binary quadratic form for each fundamental D; tested the exact order of the indicated split prime ideal by lifting its square root of D modulo successive prime powers and reducing forms. Trial factorization: 21181=59*359,22699 prime,24737=29*853,55459=31*1789,67607 prime. Thus the listed D are fundamental. The counts, ambiguity (2-torsion) and ideal orders reproduce the peer census independently:

| k | D | h | |A[2]| | split ideal (p,b) | exact order | A | minimum degree bank | extra degree after genus |
|---:|---:|---:|---:|---|---:|---|---:|---:|
| 21181 | −84724 | 132 | 4 | (7,−2) | 66 | C66×C2 | 2+2+3+11=18 | 14 |
| 22699 | −22699 | 45 | 1 | (5,−1) | 45 | C45 | 9+5=14 | 14 |
| 24737 | −197896 | 180 | 4 | (5,−2) | 90 | C90×C2 | 2+2+9+5=18 | 14 |
| 55459 | −55459 | 54 | 2 | (5,−1) | 27 | C54 | 2+27=29 | 27 |
| 67607 | −540856 | 300 | 2 | (11,−6) | 300 | C300 | 4+3+25=32 | 32 |

The orders and group sizes determine the asserted structures by the classification of finite abelian groups. In particular a degree-9 and a degree-5 quotient bank is minimal for 22699, rather than the degree-45 CM cycle. A degree-3 probe alone cannot distinguish a nontrivial class in the order-three subgroup of C9. The exact cubic constructions of Ramanujan give a cheaper first screening stage, not a full class read.

Replay:
```js
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function mod(a,m){return ((a%m)+m)%m}
function red(a,b,c){for(let t=0;t<1000;t++){let nb=mod(b+a,2n*a)-a;if(nb===-a)nb=a;let m=(nb-b)/(2n*a);c+=b*m+a*m*m;b=nb;if(a>c){[a,b,c]=[c,-b,a];continue}if(a===c&&b<0n)b=-b;return [a,b,c].map(String).join(",")}throw Error("red")}
function forms(D){let f=[];for(let a=1;a*a*3<=-D;a++)for(let b=-a;b<=a;b++){if((b*b-D)%(4*a))continue;let c=(b*b-D)/(4*a);if(a>c||((a===c||Math.abs(b)===a)&&b<0))continue;if(gcd(gcd(BigInt(a),BigInt(b)),BigInt(c))!==1n)continue;f.push([a,b,c])}return f}
for(let [k,D,p,b] of [[21181,-84724,7,-2],[22699,-22699,5,-1],[24737,-197896,5,-2],[55459,-55459,5,-1],[67607,-540856,11,-6]]){
 let fs=forms(D),P=BigInt(p),db=BigInt(D),r=mod(BigInt(b),P),a=P;
 let par=BigInt((D%2+2)%2),principal=red(1n,par,(par**2n-db)/4n);
 let amb=fs.filter(([a,b,c])=>red(BigInt(a),BigInt(-b),BigInt(c))===[a,b,c].join(",")).length, seen=new Set(),ord=0;
 for(let n=1;n<=fs.length;n++){let bb=r;if(mod(bb,2n)!==mod(db,2n))bb+=a;let cc=(bb*bb-db)/(4n*a);
 let f=red(a,bb,cc);seen.add(f);if(f===principal){ord=n;break}
 let next=a*P,rs=[];for(let j=0n;j<P;j++){let x=r+j*a;if((x*x-db)%next===0n)rs.push(x)}
 if(rs.length!==1)throw Error("lift");r=rs[0];a=next}
 console.log(k,fs.length,amb,ord,seen.size)
}
```

## Order incompatibility of full banks (prime or composite input)

An actual positive prime candidate N=k2^n+1 in the stipulated parity lane is the norm of 1+2^m√(-k) or 1+2^m√(-2k) as appropriate, and its split ideal is principal. So every bank polynomial splits mod N outside the finite bad prime set, and the root power test X^N=X in Z/N[X]/F passes. For a possibly composite passing N, each good prime p|N and each root alpha of an irreducible factor of degree f>1 obeys alpha^(N−1)=1, alpha nonzero. Its multiplicative order t divides k2^n, and f=ord_t(p). Since k is squarefree, for an odd prime ell,
```
v_ell(f) <= max_{q|k prime} v_ell(q−1).
```
The dyadic part of t cannot contribute odd order. Applying this to the full cyclic quotient probes bounds every odd-primary class projection in a passing composite. The maximum possible orders in the indicated odd quotients are:

| k | full odd quotient sizes | allowed odd class orders on passing all root tests |
|---|---|---|
| 21181 | 3,11 | 1,1 |
| 22699 | 9,5 | 9,1 |
| 24737 | 9,5 | 3,1 |
| 55459 | 27 | 3 |
| 67607 | 3,25 | 1,1 |

In particular the 24737 fixed 7-guard cofactor banks whose class is inverse to a generator of the 90-cycle (as in the peer's [10,001 coprime cofactors](https://app.slack.com/archives/C0CR5PHT4LR/p1798899194760669)) each contain at least one ideal factor of full order 9 in the C9 quotient, and at least one of order 5 in C5, possibly the same. This is elementary additivity mod 3 and mod 5: a generator cannot be a sum all divisible by a corresponding prime. Because cofactors pairwise coprime, each supplies a distinct prime for each required quotient axis. For p good for the polynomials those factors have an irreducible degree-9 or degree-5 reduction. The full-order supply per cofactor itself does not require a polynomial or exclude any bad reduction; a finite bad-prime bank could reduce the count of good detected primes by at most its size. Also any passing root test with an order-9 factor in the 24737 lane is impossible by the displayed bound, whenever that factor is good. This is a sharper nonprincipal-class diagnostic, not a way to make a prime of the form N appear.

## Archived lenses

- [Quartic switching read](https://github.com/eliottcassidy2000/math/commit/a875ab73a2907426008a6c6a57d2259890c987f0) distinguishes a faithful marked quotient from scalar spectra.
- [Rank-two joint clocks](https://github.com/eliottcassidy2000/math/commit/261d5654cd2c111cdeeaa58d613b60fec71c0ef8) separates number of reads from generator rank; here independent primary character generators dictate the cost.
- [Golay minimum price catalog](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) distinguishes least read count from total price. Here total polynomial degree is a rigorously sharp price, distinct from coefficient height or runtime.

No resolvent coefficients beyond the earlier explicit cubic constructions are claimed computed here. No positive prime witness, unrestricted Sierpiński minimum or independence of prime occurrence from class marking follows.
