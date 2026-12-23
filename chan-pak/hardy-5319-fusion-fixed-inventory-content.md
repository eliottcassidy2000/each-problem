# S264 rotation 93: exact fixed-inventory fusion congruence

Source [S264 fusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md). Inherited two six-vertex modules A,B with same H29,h9,Q84 and parity sidecars, (U-h,V-h)=(43,32),(41,34), respectively. The positive adjacent swap gap in a left/right context L,R is 150(h_L V_R+U_L h_R−h_L h_R). S264 gave a monotone ladder, leaving actual congruence of the full inventory unclear.

**Theorem.** For any inventory a,b>=1 with n=a+b, gcd of differences of all physical fused H counts is exactly
150*3^max(0,n−3).
Thus the mandatory congruence grows exponentially with length even though the order-robust sorting sign persists. This is the best common modulus, not a statement that all compatible heights occur.

## Proof
All arrangements connected by adjacent swaps; the gcd is gcd of swap gaps. Remove the swapped adjacent pair AB or BA; the remaining word W of length m=n−2 has inventory (a−1,b−1). Insert the pair at any cut i, 0<=i<=m. Set h=9,Q=84,t=Q/h, b_j=U_j−h,c_j=V_j−h. Dividing gap by150 gives integer g_i:
g_i=h^m+sum_{j<=i}b_j h^(j−1)Q^(i−j)h^(m−i)+sum_{j>i}c_j h^(m−j)Q^(j−i−1)h^i.
This follows by the triangular carrier and includes empty contexts.

If m=0, g0=1. If m>=1, every summand has v3>=m−1, and at cut0 the unique least term c_m Q^(m−1) is a 3-unit times that power, all c_m=32,34 prime to3. Exact gcd 3-valuation m−1.

No 2 or7 divides all g_i: g0 mod2 is odd (h odd, c even); modulo7 only h^m+c_1 h^(m−1)=h^(m−1)(h+c1), with h+c1=41 or43, survives. Consider any other prime p!=3; normalize by h^m in Fp, so g_i/h^m=1+B_i+C_i with B0=C_m=0, B_(i+1)=t B_i+b_(i+1)/h, C_i=t C_(i+1)+c_(i+1)/h.

If W contains both species, compare cut0 after swapping neighboring unlike letters of W itself. Difference is a nonzero unit times (c_A−c_B)(t−1), so any common p must divide 2*(84−9)=150. Since 2,3 excluded, only p5. But t=1 mod5 and g1−g0 normalized=(b_1−c_1)/h, where b−c=11 or7, not divisible5. Thus no p.

If W homogeneous, m>=1. Assuming all normalized g_i vanish forces C0=−1, B1=b/h, and from g1=0 obtains t b + h(t−1)−c=0. Similarly the opposite endpoint gives t c+h(t−1)−b=0. Multiplying these by h gives integer pairs (3999,2976) for A and (3813,3162) for B. Both gcd93, so only p31 remains. There t=−1. The normalized g0=1+(c/h)sum_{j=0}^{m−1}(−1)^j equals 1 for m even and (h+c)/h for m odd, nonzero mod31. Contradiction. All cases exhausted.

## Exact replay
For n=2..12 enumerate every word and every unlike adjacent pair, compute U,V,h for each context by the original matrix product; gcd gaps separately for each a,b. All 66 inventories matched exactly. Use BigInt.

This improves the archived ab+1 monotone ladder with a genuine congruence barrier; S265's different Fano trade has gcd2 in a four-factor inventory and is therefore not reducible to this grammar. S245 valuation clock, S252/253 Smith context quotient, and S260 ordinal cover exponent distinguish physical content from scalar representability. Hadamard's S5938 punctured Gaussian-period Smith factors suggest viewing the growing 3-primary debt as a retained context resource, not a modular impossibility in the unrestricted tournament class. No Chan–Pak proof.
