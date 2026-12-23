# Exact distinct-value census of the four-address two-reservoir language (S6035)

Source [exact two-reservoir center](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exact_two_reservoir_center_20261118/README.md). It constructs a unit/offset switch H=3k±h with two reservoirs, and provides two H23 reservoirs with distinct odd parts of P2. Combining the reservoirs arbitrarily (not just choosing one of two phases) produces an address language whose **distinct** output growth can be proved exactly.

## Physical language

Keep X singleton. Let Y be an ordinal sum of a copies of the first H23 block (P2=272=16·17), b copies of the second H23 block (P2=296=8·37), j copies of D (H5,P2=32), and t singletons. Here a,b,j,t are nonnegative and not all zero. The archive's switch gives
N_ε(a,b,j,t)=6·272^a296^b32^j2^t+ε·23^(a+b)5^j, ε=±1.
Each address is realized literally by one edge switch; order inside Y may vary but we count just its scalar output. The first term is the absolute center C; the second magnitude is h. Although C does not determine j and t separately, the *pair* (C,h) determines the whole tuple: prime17 and prime37 in C recover a,b, prime5 in h recovers j, and the remaining dyadic valuation recovers t. The pair is not an unconstrained Cartesian product, since a+b is the exponent of23 in h.

## All but finitely many collisions are absent

Use the [Evertse–Schlickewei–Schmidt S-unit theorem, Annals 155 (2002)](https://annals.math.princeton.edu/2002/155-3/p04), which implies finitely many nondegenerate solutions of a fixed linear equation in a finite-rank multiplicative group (after dividing a homogeneous equation by one nonzero term).

Every nontrivial collision satisfies
C_1−C_2+ε_1 h_1−ε_2 h_2=0.
All four terms are nonzero S-units with S={2,3,5,17,23,37}. Any vanishing proper subsum must have exactly two terms in this four-term equation; a three-term vanishing subsum would force the remaining nonzero term to vanish. A cross-kind center/offset cancellation is impossible, since centers are even and offsets odd. If the two centers cancel, the two signed offsets must cancel too, giving identical tuple and sign by the exact factorization above. If the two signed offsets cancel, the same conclusion follows. Thus any collision of distinct addresses is nondegenerate, and there are only finitely many such collision classes up to common rational scaling by the S-unit theorem.

The scaling ambiguity here is **completely absent**. In two proportional solutions, each center belongs to the multiplicative subgroup supported on {2,3,17,37}, and each h to the subgroup supported on {5,23}; their intersection in positive rationals is {1}. Any positive scale preserving both is therefore1. So there are only finitely many nontrivial collision pairs, not merely finitely many projective shapes. It follows that counting addresses gives the genuine distinct-value count up to O(1). This argument uses a proven external Diophantine finiteness theorem, not a heuristic about random smooth numbers, and does not enumerate the possible exceptional collisions.

## Exact distinct-value asymptotic

Let L=ln X. Since h≤K^ρ with K=C/3 and ρ=max(log23/log272, log23/log296, log5/log32)=0.5593301687…<1, N=C+O(C^ρ). Counting addresses with C≤X is counting nonnegative lattice points in the four-dimensional simplex
a ln272+b ln296+j ln32+t ln2 ≤ ln(X/6).
The standard unit-cell volume bound gives
L⁴/(4! ln272 ln296 ln32 ln2)+O(L³).
Changing C≤X to N_ε≤X affects only a boundary shell of bounded logarithmic thickness, also O(L³). Excluding the all-zero tuple changes O(1). Both signs contribute, and the finite-collision theorem then gives the **actual number of distinct physical H values**
[
D(X)=\frac{(\ln X)^4}{12\ln272\,\ln296\,\ln32\,\ln2}+O((\ln X)^3).
]
The leading constant is about 0.001087477718. This is a four-axis refinement of the archive's quadratic pure-dyadic menu, still polylogarithmically sparse and nowhere near all prime targets.

## Fixed residue distribution for distinct values

For any fixed M coprime to 2·3·5·17·23·37 choose L_M a common multiple of the multiplicative orders of 272,296,32,2,23,5 modulo M. The residue N_ε depends only on the four exponents modulo L_M and the sign. Let c_r(M) denote the exact finite number of those 2L_M⁴ phase cells giving residue r. For each fixed cell the same simplex count, on a translated L_M-grid, has its leading volume divided by L_M⁴. Summing and applying the finite-collision result gives
[
D_r(X)=\frac{c_r(M)(\ln X)^4}{24 L_M^4\ln272\,\ln296\,\ln32\,\ln2}+O_M((\ln X)^3).
]
Therefore the relative distinct-value masses converge to c_r(M)/(2L_M⁴), not a product of independently sampled center and offset marginals. Every residue in the finite image occurs infinitely often, no other residues occur. This is an exact finite phase-count algorithm; it does not assert uniformity or universal local coverage. At arbitrary moduli containing bank primes, one can analogously fix a finite exponent threshold at which the relevant valuations saturate; exceptional low exponent faces have O_M((ln X)^3) addresses. The same argument then applies to the eventual periodic phase boxes.

## Finite control and archive dictionary

Direct BigInt enumeration through X=10^30 visits 34174 addresses, all distinct (not a proof that the exceptional collision set is empty). The loops stop once C>2X since h≤C/12 by the nonempty physical reservoir inequality.
```js
const X=10n**30n,S=new Set;let total=0;
for(let a=0,A=1n,ha=1n;6n*A<=2n*X;a++,A*=272n,ha*=23n)
for(let b=0,B=1n,hb=1n;6n*A*B<=2n*X;b++,B*=296n,hb*=23n)
for(let j=0,D=1n,hj=1n;6n*A*B*D<=2n*X;j++,D*=32n,hj*=5n)
for(let t=0,R=1n;6n*A*B*D*R<=2n*X;t++,R*=2n){
 if(!a&&!b&&!j&&!t)continue;
 let C=6n*A*B*D*R,h=ha*hb*hj;
 for(let e of [-1n,1n]){let N=C+e*h;if(N<=X){total++;S.add(String(N))}}
}
console.log(total,S.size);
```

Three source roots: the Terras inverse-clock distinction, the coupled Goldbach-style factor-profile requirement, and the bounded-local monomial-switch power obstruction. [Shannon S158's exact component-budget distinct-count law](https://github.com/eliottcassidy2000/each-problem/commit/5eca75a5762ec54dddd9e2b02669cd7484463947) is the complementary example where real address recognizability gives output counts. Here the finite-rank multiplicative theorem replaces a conjectural absence of signed collisions. [Kaczynski S202](https://github.com/eliottcassidy2000/each-problem/commit/1eeca800fb16605f906092213a4bb8dd8680a8c9) similarly insists on joint boundary consistency rather than marginal counts. Exact arithmetic output census does not imply positive prime density or absolute-shtuka existence.
