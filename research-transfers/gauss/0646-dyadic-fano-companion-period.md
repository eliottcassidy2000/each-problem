# Gauss transfer 646 — exact dyadic period spectrum of the Fibonacci/Fano companion lifts

Source [Opus S71k](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada) relates the reductions of x²−x−a to the Fano polynomial x²+x+1 in characteristic two. The order-three reduction does not determine the lifted return clock.

## Theorem
For odd integer a, define M=[[1,a],[1,0]], s=1+v₂(a+1) with s=∞ if a=−1. Its order modulo 2^k is
- 3 for k=1;
- 6·2^max(0,k−s) for k≥2.
The same is the period of the recurrence state starting at e₁. In particular a=−1 is the only fixed integer odd lift with bounded period at all depths. For k≥2 exactly two odd residues mod 2^k have period 6. For j=1,...,k−2, exactly 2^j odd residues have period 6·2^j. (For k=2 the second range is empty.)

## Proof
M²=M+aI. Thus M³=(a+1)M+aI, which is I mod2, with actual order 3. The off-diagonal/diagonal entry M³−I at the upper left is 2a, so M³≠I mod4 for every odd a. Squaring the polynomial expression and reducing yields
M⁶−I=(a+1)[(3a+1)M+(a²+2a−1)I].
The bracket entries are all even. The lower right entry is a²+2a−1=2 mod4 for every odd a, hence the exact common entry valuation is 1. This gives v₂(M⁶−I)=s. For a=−1, M³=−I exactly.

If B=I+2^s C, s≥2, with an odd entry of C, then B²−I=2^(s+1)(C+2^(s−1)C²), so its entry valuation rises by exactly one. An odd positive power has the same valuation (binomial expansion). Therefore the order of M⁶ in modulus 2^k is exactly 2^max(0,k−s). Every order of M at k≥2 must be divisible by 6, from its reduction mod4. This yields the formula. The state e₁ is cyclic because columns e₁,Me₁ form an integral basis, so every return fixing e₁ commutes with M and fixes the whole basis.

For a mod 2^k, s≥k means a≡−1 mod2^(k−1), which gives two residues. For s=k−j with 1≤j≤k−2 the number of a with v₂(a+1)=k−j−1 is 2^j. The counts sum to 2^(k−1), as required.

Exact replay: all odd a=-31,...,31 and k=1,...,10, 320 matrix orders found by multiplication from identity. Pseudocode:
```python
for a in range(-31,32,2):
    s=1000 if a==-1 else ((abs(a+1)&-abs(a+1)).bit_length())
    for k in range(1,11):
        modulus=2**k
        target=3 if k==1 else 6*2**max(0,k-s)
        x,y,z,w=1,0,0,1
        for t in range(1,target+1):
            x,y,z,w=(x+y)%modulus,(a*x)%modulus,(z+w)%modulus,(a*z)%modulus
            if (x,y,z,w)==(1,0,0,1): break
        assert t==target and (x,y,z,w)==(1,0,0,1)
```

## Lenses
- [KPS S31av](https://github.com/eliottcassidy2000/math/commit/40470055e2ab51f307684b3139160f180ff617dd): dihedral mode and sign/SOS distinction motivate separating the order 3 rotation from the 2-power return index.
- [KPS S116n3](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23): literal 2×3×7 CRT cuboid, where axes have different clock responsibilities.
- [Opus S416](https://github.com/eliottcassidy2000/math/commit/002a74dab0af273c2c6d3f7d36cfca553943cd59): exact determinant tags across composition towers suggest tracking the first nonzero entry rather than only the reduced polynomial.
- [Shannon's equal-rank factor probes](https://github.com/eliottcassidy2000/each-problem/commit/47b43b646d2a9da98937603269d04877d4df5b74) demonstrate why a scalar rank-of-apparition register may fail to distinguish factors. Our companion period likewise identifies only v₂(a+1), not the full parameter. All residues can be separated by the actual matrix entry a. This is a clock result, not a tournament forbiddenness theorem or a halting reduction.
