# Transfer 1082/S21: recover the trivalent finite controls and decode the exact center tail

2027-01-01. Frozen chronological S21 (2026-10-21). Read full [recovery README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session21_recovery_20261021/README.md), [reconstructed overview](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session21_recovery_20261021/RECONSTRUCTED_MATHEMATICS.md), and full [reconstructed metagraph proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session21_recovery_20261021/RECONSTRUCTED_METAGRAPH_PROOFS.md). The reconstruction explicitly lost the old audit certificates. Followed its cited incoming [actual classification/series source](https://github.com/eliottcassidy2000/math/blob/881a9903995884c02a03ffb45c68e9174f8b6c58/05-knowledge/results/metagraph_classification_20261021a/README.md) to the end. This note supplies NEW independently reproduced bounded controls, not byte-identical recovery of lost files; the imported all-order pure-blue, deficit and Hamilton bypass statements remain named inputs.

## New exact finite prefix certificates

The reconstruction lists 24 historical normalized order-nine/eleven circulant prefix witnesses that were missing. Normalize the skew step set S so 1∈S (for the cycle-cut index-one case the marked successor itself gives this normalization). For each choose a directed four-cycle C through 0 and a Hamilton tail P on its complement, whose first vertex is beaten by ≥3 vertices of C. Cut C just after each such exit and prepend it to P. This produces ≥3 distinct Hamilton words with the same tail. Their relative prefix permutations are nonidentity powers of a four-cycle (even order), with supports disjoint from the reversed prefix since n≥8. By the exact half-support lemma in the reconstructed proof they are in distinct orbits, no two are both blue or converse mates. Hence at least four black orbits in the self-converse circulant, excluding h=3. This directly checks the actual tail without relying on the complement's strongness to find one by a theorem.

| n | S | C, cyclic order | literal common tail |
|---:|---|---|---|
| 9 | 1,7,6,5 | 0,1,2,3 | 7,8,4,5,6 |
| 9 | 1,2,6,5 | 0,1,2,4 | 6,3,5,7,8 |
| 9 | 1,7,3,5 | 0,1,4,2 | 5,3,6,7,8 |
| 9 | 1,2,3,5 | 0,1,3,4 | 5,6,2,7,8 |
| 9 | 1,7,6,4 | 0,1,2,3 | 7,4,8,5,6 |
| 9 | 1,2,6,4 | 0,1,2,3 | 4,5,6,7,8 |
| 9 | 1,7,3,4 | 0,1,2,5 | 3,4,7,8,6 |
| 9 | 1,2,3,4 | 0,1,2,5 | 3,4,6,7,8 |
| 11 | 1,9,8,7,6 | 0,1,2,3 | 8,9,4,10,5,6,7 |
| 11 | 1,2,8,7,6 | 0,1,2,3 | 8,4,5,6,7,9,10 |
| 11 | 1,9,3,7,6 | 0,1,2,5 | 3,4,7,8,6,9,10 |
| 11 | 1,2,3,7,6 | 0,1,2,4 | 3,5,6,7,8,9,10 |
| 11 | 1,9,8,4,6 | 0,1,2,3 | 9,4,5,6,10,7,8 |
| 11 | 1,2,8,4,6 | 0,1,2,3 | 4,5,6,7,8,9,10 |
| 11 | 1,9,3,4,6 | 0,1,2,5 | 3,4,7,8,6,9,10 |
| 11 | 1,2,3,4,6 | 0,1,2,5 | 3,4,6,7,8,9,10 |
| 11 | 1,9,8,7,5 | 0,1,2,3 | 8,4,9,5,10,6,7 |
| 11 | 1,2,8,7,5 | 0,1,2,3 | 8,4,5,6,7,9,10 |
| 11 | 1,9,3,7,5 | 0,1,4,2 | 5,3,6,7,8,9,10 |
| 11 | 1,2,3,7,5 | 0,1,2,4 | 3,5,6,7,8,9,10 |
| 11 | 1,9,8,4,5 | 0,1,2,6 | 10,3,4,5,9,7,8 |
| 11 | 1,2,8,4,5 | 0,1,2,3 | 4,5,6,7,8,9,10 |
| 11 | 1,9,3,4,5 | 0,1,2,6 | 4,5,3,7,8,9,10 |
| 11 | 1,2,3,4,5 | 0,1,2,6 | 3,4,5,7,8,9,10 |

Each normalized set is covered exactly once (8+16). The complement also independently passed a reachability test. Fresh order-seven permutation replay, all 5040 permutations per normalized set, gives exactly
    S={1,4,5}: (H,Aut,h,b)=(175,7,25,9)
    S={1,2,4}: (189,21,9,3)
    S={1,3,5}: (175,7,25,9)
    S={1,2,3}: (175,7,25,9).
This reproduces the mathematical controls of the missing §2.4 record without claiming the same witness order or hashes. No new full order-eight class census or unknown R6 coefficient is asserted.

## A sharper trivalent asymptotic with universal parity amplitude

Use the source's fundamental paired-black graph (loops count twice), not its doubled physical network. For its degree-three node count g_n, the source's proved generating series is
    G(z)=(z^5 A(z)^2−z^5 A(z²))/2 + A(z²)R(z)+z^10 A(z²)^2(1+z+z³),
    A(z)=1/p(z), p(z)=1−z−z³.
Here R=R6 is the finite but incompletely classified strong self-converse deficit-six center polynomial. The recovered proof gives deg R≤4095 (using absence of orders divisible by16) and exact eventual recurrence order18. We derive finer consequences of this actual series, subject to its imported classification.

Put B(z)=R(z)−z^5/2 and write B(z)=B_0(z²)+z B_1(z²). Also H_0(x)=x^5, H_1(x)=x^5(1+x). Then with e∈{0,1}, n=2m+e, the following is exact:
    g_(2m+e)−(1/2)[z^(2m+e)] z^5 A(z)^2
      =[x^m](A(x)B_e(x)+A(x)^2 H_e(x)).
This requires no approximation or unknown center coefficients. The first term is the known ordinary three-presentation count divided by two; its half-integer values cancel against the residual.

Let ρ∈(0,1) be the positive root of p, D=1+3ρ², C=ρ³/(2D²), κ=(4+6ρ²)/D as in the recovery. The two other p-roots have modulus ρ^(−1/2)>1. At x=ρ with w=1−x/ρ,
    A(x)=1/(ρD w)+3ρ/D²+O(w).
Consequently the actual even and odd second-order tails satisfy
    g_(2m)−C(2m−κ)ρ^(−2m)      = (ρ³/D²) mρ^(−m)+O(ρ^(−m)),
    g_(2m+1)−C(2m+1−κ)ρ^(−2m−1)= (ρ³(1+ρ)/D²) mρ^(−m)+O(ρ^(−m)).
In particular, the ratio of the two universal residual slopes, normalized in the SAME m clock, is exactly 1+ρ, independently of every unknown center coefficient. R contributes only to the next constant on each parity. This replaces the unmarked O(nρ^(−n/2)) in the reconstruction by literal parity amplitudes.

More precisely,
    ρ^m {g_(2m+e)−C(2m+e−κ)ρ^(−2m−e)}
      = L_e m + K_e + o(1),
    L_e=H_e(ρ)/(ρ²D²),
    K_e=L_e−H_e'(ρ)/(ρD²)+6H_e(ρ)/D³+B_e(ρ)/(ρD).
The formula follows by retaining the two Laurent terms of A²H_e+AB_e. The other roots' contribution vanishes after multiplication by ρ^m. Thus the two exact subleading constants recover B_0(ρ), B_1(ρ). This is exact algebraic information, not a numerical-precision assertion. The cubic p is irreducible over Q by the rational root test, so the two values recover precisely the six rational coefficients of the two degree≤2 remainders of B_e modulo p.

## Six consecutive tail coefficients recover exactly the surviving center register

A purely integral alternative needs no limiting observations. Subtract BOTH known noncenter terms from the full G, yielding
    F(z)=A(z²)R(z)=R(z)/u(z), u(z)=1−z²−z^6.
Divide R=u V+S with deg S<6. The quotient polynomial V affects only finitely many coefficients, while S/u determines the entire eventual sequence. Two finite center polynomials yield equal eventual trivalent sequences iff their difference is divisible by u. Necessity follows because a rational series with finitely many nonzero coefficients is a polynomial; sufficiency is immediate. No choice of infinitely many large orders can distinguish the polynomial part V.

The remainder S has integral coefficients because u has leading coefficient −1. Let h_n=[z^n]S/u. At all n≥6 its recurrence is h_n=h_(n−2)+h_(n−6). With any six consecutive observations beyond deg V, invert backward by
    h_j=h_(j+6)−h_(j+4).
This reconstructs h_0,...,h_5, and S_i=h_i−h_(i−2) for i=0,...,5, negative indices zero. With the source degree bound4095, deg V≤4089, so six reads beginning at any N≥4090 suffice after subtracting the two known noncenter terms. The recurrence transition is unimodular; the decoder has no denominators. For unrestricted rational center remainders, six independent linear scalar observations are necessary by dimension and sufficient by this construction. The parity split is exactly two independent order-three recurrences. Exact asymptotic constants and this finite integer register describe the same quotient.

In particular, a synthetic difference z^k(1−z²−z^6) changes one center coefficient into two at later positions, but changes the entire trivalent series only by z^k. Both alternatives can be nonnegative (R=z^k versus z^(k+2)+z^(k+6)), and if desired add the same known lower-degree coefficients. For k=17 none of the three exponents is divisible by16. This is an algebraic indistinguishability example, not two asserted physically realizable center catalogues. The actual R6 classification and wiring are still open. The six-coordinate register cannot supply them.

## New exact replay (independent code)

Every prefix row above was generated by iterating normalized signed sets and four-cycles beginning at 0, testing full complement reachability and the three exit conditions. A depth-first tail search then found and verified the literal tail, with the three full Hamilton words validated individually. The seven-site counts used all permutations with automorphism and anti-reversal checks. Separately 256 synthetic integer polynomials through degree63 reproduced all 1,536 recovered remainder coefficients by exact integer recurrence, comparing against polynomial long division:
~~~js
let N=0;
for(let seed=0;seed<256;seed++){
 let R=Array(64).fill(0n);
 for(let i=0;i<64;i++)R[i]=BigInt(((seed+1)*(i+7)*(i+11)+i*i*i)%17);
 let H=[];
 for(let i=0;i<200;i++)H[i]=(R[i]??0n)+(H[i-2]??0n)+(H[i-6]??0n);
 let s=R.slice();
 for(let i=s.length-1;i>=6;i--){
  let a=s[i];s[i]=0n;s[i-4]-=a;s[i-6]+=a
 }
 let B=Array(200).fill(0n);
 for(let i=140;i<146;i++)B[i]=H[i];
 for(let j=139;j>=0;j--)B[j]=B[j+6]-B[j+4];
 let got=B.slice(0,6).map((v,i)=>v-(B[i-2]??0n));
 if(got.some((x,i)=>x!==s[i]))throw Error("decoder");
 N+=6
}
if(N!==1536)throw Error("count")
~~~

Three further lenses:
* [Sharp symmetry-slack pole orders](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/sharp_symmetry_slack_recurrences_20261021/session23-sharp-slack/SHARP_POLE_ORDER.md) explains why parity matters for general degree strata; here the next amplitudes and EXACT finite-center quotient are isolated for degree three.
* [Deficit centers](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/spectrum_basins_20261020e/deficit_centers.md) keeps the strong center alphabet distinct from palindromic padding.
* [Rule30 two-column linear twins](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/ramanujan_rule30_two_column_finite_periodicity_and_linear_twins_20261211.md) is a different case where a rational recurrence observer loses a physical initial register.

[Nemenyi's exact one-root Green decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798836713996389) removes a gradient gauge while retaining enough named coordinates to reconstruct its object. The trivalent tail removes an entire polynomial multiple of u: despite longer observations, the original center list is not reconstrued without finite-initial data. The next useful target is direct reconstruction of a few more actual center coefficients, not another fit to the universal tail.
