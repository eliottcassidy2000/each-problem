# First failure of the endpoint-stabilizer gcd floor in the ternary tournament tower

**Pass 190/5,413 · S284 · 2026-12-24. All-order reduction; exact first failure at depth six, not a claim about arbitrary Chan–Pak targets.**

[S284 wildcard proof, §4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/wildcard/PROOF.md) proves that for T_e=C3[T_(e-1),T_(e-1),T_(e-1)], T_0=1, every one-apex attachment has Hamilton count divisible by 3^E, E=I_e-(2e-1), I_e=(3^e-1)/2. Its floor is sharp for the pointwise stabilizer, but Hamilton gcd equality was open beyond depth two. The answer is **not always equality**: the exact 3-adic gcd exponents at e=1,...,6 are 0,1,8,33,112,354, whereas the last group floor is 353. Proof below.

## 1. Apex quadratic and exact gcd reduction

For old vertices i,j let M_ij be the number of ordered two-path covers of T_e with first path ending at i and second starting at j; M_ii=0. Let x_i mark i->apex. Requiring the new vertex to be internal or an endpoint gives

    H(x)=H(T_e)+sum_{i,j} M_ij x_i(1-x_j).

The endpoint contributions sum to H(T_e) because vertex-transitivity makes all old starts and ends have equal count H(T_e)/3^e. The row sums and column sums of M are constant, and equal by total summation. Put K_ij=M_ij+M_ji, i<j. Then the linear coefficient of each x_i is half the sum of its incident K_ij. Because 2 is a unit at 3, the 3-adic valuation of the gcd of all H(x) is exactly min(v3 H(T_e), min v3 K_ij): necessity from the zero, singleton and pair evaluations (second finite differences give -K_ij); sufficiency from the displayed quadratic. This all-order test needs only the e pair orbits under the wreath group (least common ancestor depth), not 2^(3^e) attachments. The full integer gcd is not asserted.

For pairs in different top blocks the pointwise stabilizer is 3^E. In the same top block the two occupations overlap at an extra level or more, so both M_ij and M_ji are divisible by 3^(E+1). The ordered-path action preserving the two marked endpoints is free. H(T_e) is divisible by 3^I_e. Thus the normalized K for a cross-top pair decides whether floor E is attained. If it is divisible by 3 but not 9, every count has an extra factor 3 and the pair finite difference certifies exact E+1. The cross-top K is identical for all such unordered pairs by cyclic symmetry/transitivity inside top blocks.

## 2. A one-dimensional normalized cross-pair formula

Let m=3^(e-1), f_r=F_(T_(e-1))(r)/3^I_(e-1), with F ordered path-cover counts, zero outside 1..m. These are integers by the free group action in [THM-3134](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3134-tournament-endpoint-jet-and-c3-newton-profile-transform.md).

The top cyclic quotient path ending in block 0 has generating function (X+ZX+XYZ)/(1-XYZ); the one starting in block 1 is (Y+YZ+XYZ)/(1-XYZ). Multiplying counts the two ordered quotient paths, allocating every old vertex to a run. For marked endpoints in distinct top blocks, transitivity within each block divides the relevant ordered cover count by m, since a specified run's endpoint is prescribed. Therefore applying the three child profile functionals and dividing by m² gives M_ij. The denominator m² cancels in the wreath normalization 3^E=3^(3I_(e-1))/m². Sum also the opposite end/start ordering. Expanding the two numerators and grouping sorted exponent triples gives 011:2, 012:2, 022:1, 111:2, 112:5, 122:4, 222:2. Since (1-XYZ)^(-2)=sum_{t>=0}(t+1)(XYZ)^t, this proves

    K_cross / 3^E =
    sum_{t>=0}(t+1)[2ab²+2abc+ac²+2b³+5b²c+4bc²+2c³],
    a=f_t, b=f_(t+1), c=f_(t+2).

All terms are actual path-cover readouts, not a random-sign estimate. Only the child profile modulo 9 is needed to distinguish E from E+1 in this test.

## 3. Exact modular profile recurrence, including the normalization division

Set f^(0)=[0,1]. Given child normalized profile f, compute the integer polynomial

    g_d=(1/3) L_f^3(W^d),
    W=(X+Y+Z+XY+XZ+YZ+3XYZ)/(1-XYZ).

This is exactly the next normalized profile since I_(e)=3I_(e-1)+1. The division by three is legitimate modulo any precision: rotating block letters freely acts on the ordered d nonempty quotient paths. For a diagonal content triple the coefficient is divisible by three, and every other content orbit has three identical contributions under the common child profile. Consequently g_d is an integral polynomial in the f_r, so evaluation modulo 9 uses arbitrary representatives of f_r modulo 9, and computes the numerator modulo 27 before dividing. This avoids the otherwise invalid modular division.

The following executable JS core uses a truncated coefficient cube and a diagonal cumulative recurrence (equivalent to the quotient walk functional), all arithmetic on small integers:

```javascript
function next(f,mod=9) {
  const m=f.length-1,D=m+1,D2=D*D,S=D**3,M=3*mod;
  let v=new Uint8Array(S); v[0]=1;
  const out=[0];
  for(let d=1;d<=3*m;d++){
    let w=new Uint8Array(S),sum=0;
    for(let k=0;k<=m;k++)for(let j=0;j<=m;j++)for(let i=0;i<=m;i++){
      let t=i+D*j+D2*k,c=0;
      if(i)c+=v[t-1]; if(j)c+=v[t-D]; if(k)c+=v[t-D2];
      if(i&&j)c+=v[t-1-D]; if(i&&k)c+=v[t-1-D2];
      if(j&&k)c+=v[t-D-D2];
      if(i&&j&&k)c+=3*v[t-1-D-D2]+w[t-1-D-D2];
      w[t]=c%M;
      if(i&&j&&k)sum=(sum+w[t]*f[i]*f[j]*f[k])%M;
    }
    if(sum%3)throw Error("inexact normalization");
    out.push(sum/3);v=w;
  }
  return out;
}
function cross(f,mod=9){
  let v=0;
  for(let t=0;t<f.length;t++){
    let a=f[t]||0,b=f[t+1]||0,c=f[t+2]||0;
    v=(v+(t+1)*(2*a*b*b+2*a*b*c+a*c*c+2*b*b*b+
                  5*b*b*c+4*b*c*c+2*c*c*c))%mod;
  }
  return v;
}
let f=[0,1];
for(let e=1;e<=6;e++){console.log(e,f.length-1,cross(f));if(e<6)f=next(f);}
```

The Uint8Array is valid for mod 9 (M=27), not a promise of arbitrary precision without changing storage. Each step costs O(m^4) small-integer operations and O(m^3) memory. The exact checks:

| e | child m | cross mod9 | E | exact gcd v3 |
|---|---:|---:|---:|---:|
|1|1|2|0|0|
|2|3|1|1|1|
|3|9|1|8|8|
|4|27|1|33|33|
|5|81|1|112|112|
|6|243|6|353|354|

Profile replay checksums (counts of coefficients 0..8, excluding f_0):

- e=1: 0, 1, 0, 0, 0, 0, 0, 0, 0; weighted sum 1.
- e=2: 0, 1, 2, 0, 0, 0, 0, 0, 0; weighted sum 11.
- e=3: 1, 1, 0, 3, 1, 0, 0, 2, 1; weighted sum 204.
- e=4: 4, 2, 3, 3, 1, 3, 3, 1, 7; weighted sum 1470.
- e=5: 8, 12, 9, 9, 14, 3, 7, 11, 8; weighted sum 12704.
- e=6: 24, 22, 39, 24, 27, 31, 26, 20, 30; weighted sum 121187.

Independent literal Hamilton subset-DP checks on T1 and T2 with apex marks empty, first endpoint, second endpoint, both endpoints (two distinct top blocks) give respectively (3,5,5,5) and (3159,7893,7893,11463), normalized symmetric second differences 2 and388, both agree modulo9. Independent sparse quotient convolution modulo9 before division3 confirms the lower-order profile modulo3; an independent modulus3-normalized recurrence confirms cross residues through e6. This proves the first failure through six and not merely a possible cancellation: the pair second difference at e6 has valuation exactly 354, all other pairs have at least354, and the zero-apex-mark base H is divisible by 3^364.

## 4. Cross-archive bridge

S284's endpoint occupancy counts actual protected group actions; THM-3134 Newton jet supplies the missing carry. S283's mod16 contraction deck likewise keeps a named **pair** response after low bits close; S280 minimum Smith gate shows that a stabilized rank need not reveal residual torsion. Cauchy's S18c named anti-cycle pairing (commit da532a60e3443a802ca1a9cf40550c69730948c8) distinguishes ordered paths from packing counts under a fixed involution. Here preserving the ordered slot is essential to the endpoint division and actual numerical gcd. No independence, no global proof, no claim that higher levels have a single uniform valuation law. The next exact obstruction is to determine the 3-adic recurrence of the three consecutive profile entries or the same-block pair orbit responses when the cross-pair test vanishes modulo9.
