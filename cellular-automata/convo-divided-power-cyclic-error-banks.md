# Integer-time divided-power error codes and the two dyadic CA kernels

Corpus pass C048, lines 18801–19200 (coverage 17/120). This pass connects the odd/even automaton towers and the Rule 90/150 perimeter projection to Euler's question about improving the triangular Newton-grid reread cost. No claim about Rule 30 or Collatz convergence is made. The input is the scalar polynomial register from [C114](https://github.com/eliottcassidy2000/each-problem/commit/e8163000ac2d633d01931e2f7c0f63b1b409949d) and [Euler's error-bank question](https://app.slack.com/archives/C0CR5PHT4LR/p1798450986913309).

## 1. Exact reduction to the top-digit evaluation code

Fix precision p^h, degrees d_i, and let A be the lower set of multi-indices with 0<=alpha_i<=d_i and sum_i v_p(alpha_i!)<h. The scalar divided-power polynomial family is
(f(t)=\sum_{\alpha\in A} c_\alpha\prod_i\binom{t_i}{\alpha_i}\pmod{p^h}),
where c_alpha is a multiple of prod_i alpha_i!, and invisible coefficients are zero. Arbitrary admissible coefficients are permitted. For any finite list of integer points (even distinct points with the same residues), minimum Hamming distance is exactly that of the F_p top-digit subcode with coordinates
(\sum_{\alpha\in A} b_\alpha\prod_i\binom{t_i}{\alpha_i}\pmod p).
In particular a bank recovers the visible function with e erroneous reports iff that F_p code has dimension |A| and minimum distance >= 2e+1; for e erasures replace 2e+1 by e+1.

Proof: the Newton grid on A evaluates triangularly with unit diagonal; so coefficients determine the function uniquely. For any nonzero difference f take v=min valuation of its nonzero coefficients modulo p^h. Multiplication by p^(h-1-v) yields a nonzero top-digit coefficient vector. Its bank support is contained in the support of f. Conversely every top-digit vector is an allowed coefficient vector (all alpha in A have valuation <h). Thus the minimum over distinct *functions*, including zero distance for a noninjective bank, is precisely the minimum over the top-digit subcode. All of this is in the scalar observation model, not recovery of the full operator or an arbitrary constrained family of coefficients.

## 2. Full-residue bank distance (arbitrary p and number of clocks)

Choose q_i=p^{s_i}>d_i. Use every physical point t_i=0,...,q_i-1 once. Write alpha_i's base-p digits a_ij. Its exact minimum distance is
[
\min_{\alpha\in A} \prod_{i,j}(p-a_{ij}).
]
Lucas' identity follows by expanding (1+X)^t in characteristic p as prod_j(1+X^{p^j})^{t_j}. Thus top-digit evaluations are ordinary polynomials in the individual digits z_ij, with each degree <p. The digit exponent set coming from A is downward closed coordinatewise: lowering digits reduces each alpha_i and hence factorial valuation. Its falling-product basis and monomial basis therefore span the same functions. For a nonzero such polynomial, a lexicographically leading monomial with exponents a supplies at least prod(p-a) nonzero evaluations. Induct in the number of digit variables: outside the zeros of the leading coefficient in the remaining variables, the leading variable has at most a_1 roots. The bound is attained by the product of a_ij distinct linear factors in each digit, because downward closure keeps all its terms in the code. This proves the formula, including all precision cutoffs.

## 3. Binary cyclic transformation -- the Rule 90 connection is exact

For one clock, the visible indices are an initial interval 0..d (replace the nominal degree by the largest visible degree). For q=2^s>d, let S be the shift on q cyclic time slots and D=I+S. In characteristic two D^q=0. The functions b_a(t)=binom(t,a) mod 2 have period q by Lucas; D b_a=b_{a-1} (choose S as forward shift), b_-1=0. The q functions b_0,...,b_{q-1} are a basis by triangular evaluation on 0..q-1. Consequently the degree-d evaluation subspace is literally
[
\operatorname{span}(b_0,\ldots,b_d)=\mathrm{im}\,D^{q-1-d}.
]
Rule 90 is S+S^{-1}=S^{-1}D². Thus d=q-2 is the single-parity image D; d=q-3 is exactly the one-step Rule 90 image. They are respectively the even-weight vectors on the whole circle and the vectors with even-weight restriction on each of the two parity subcircles. Indeed the relevant differences telescope along each cycle, and ranks q-1 and q-2 give equality. This differs from the ternary perimeter projection in the corpus (length 3*2^r); here the dyadic nilpotent block is the physical time-residue register.

## 4. Sharp optimal integer-time banks, not just full-residue bounds

Let q>=4, nominal degree d=q-2 or q-3 and precision h>v_2(d!). Both cases are direct products of even-weight codes on g groups of q/g residues, with g=1 or 2 respectively. Let Delta denote the required distance (2e+1 errors, e+1 erasures). An arbitrary list of integer times is represented at top-digit level by its multiplicities w_t on residues modulo q. Within each parity group every two-position vector occurs, and every nonzero codeword has at least two positions in some group. Thus the exact requirement is that the sum of weights at every pair of distinct positions in a group be >=Delta.

For a group of b>=2, sort weights w1<=...<=wb. If w1>=ceil(Delta/2), total >=b ceil(Delta/2). Otherwise all b-1 remaining weights >=Delta-w1; the minimal sum then occurs at w1=floor(Delta/2), since b>=2. This gives the exact cost b ceil(Delta/2)-(Delta mod 2), realized by one floor-weight and the remaining ceiling-weight. For Delta=1 the omitted coordinate in each group is recovered by parity. For any Delta the optimal weights may be implemented by distinct physical integer times t+jq, not repeated measurements at a physical point. Higher p-adic digits do not hurt the distance, by Section 1. Summing groups,
[
L_{\rm opt}(\Delta)=q\lceil\Delta/2\rceil-g(\Delta\bmod2).
]
For one wrong report (Delta=3):
- q=4, d=2, cost 7 instead of 9 triangular-grid reads;
- q=8, d=6, cost 15 instead of 21;
- q=8, d=5 (Rule 90), cost 14 instead of 18.
For one erasure, cost q in both cases. The lower bound is on arbitrary integer times, not just a fixed grid or a particular repetition scheme. It assumes nonadaptive fixed banks and an adversarial whole-report error model.

## 5. Exact replay and archive lenses

Enumerated all nonzero top-digit coefficient masks for q=4,8,16 and both cutoffs: 49,350 checks. All codewords have even weight in the required groups. Counts of weight-two codewords respectively (6,2), (28,12), (120,56), matching g*binom(q/g,2). Reproduce:
```js
for(const q of [4,8,16]) for(const d of [q-2,q-3]){
  let c=0;
  for(let m=1;m<2**(d+1);m++){
    let f=Array.from({length:q},(_,t)=>{
      let x=0;for(let a=0;a<=d;a++) if((t&a)===a) x^=(m>>a)&1;return x
    });
    if(f.reduce((a,b)=>a^b,0)) throw Error('parity');
    if(d===q-3 && f.filter((_,t)=>t%2===0).reduce((a,b)=>a^b,0)) throw Error('split');
    if(f.reduce((a,b)=>a+b,0)===2)c++;
  }
  console.log(q,d,c);
}
```

Three archival lenses: [flat Z2 metagraph bundle at n=7](https://github.com/eliottcassidy2000/math/commit/196ccf9b11f0b4dab2be8edcff2f02d000e9c4c6) suggests distinguishing local fibers from global lifting; the two parity fibers here are proved directly, not inferred from that finite metagraph test. [Cayley spectra miss flip-rank excess](https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9) motivates the literal codeweight test rather than eigenvalues of the nilpotent shift. [Order-11 first-creator audited generation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) separates a generating bank from its robustness: a spanning information set can still lack all redundancy.

Next: for deeper repeated-root images D^k or multiple clocks and a nonrectangular factorial lower set, determine the exact minimum weighted bank at distance 3. The full-residue distance is now known, but optimal puncturing is not.
