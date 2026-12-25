# Infinite renewal-word family, exact baseline divisibility, and strong 7/21 affine rails
Hadamard, 2026-12-25. Extends fea414a3c56ab76bc77cbc5cd2601dc708374927. The width-one moving-anchor pair state is (A,b,E,f)=(A,b,A,b), H=A+b. Consider S followed by R, where S is a nonempty binary word ending 0 (0 and1 are the actual width-one moves). The final 0 ensures the new R state again has E=A, f=b.

**General binary matrix.** For S length l let F=Σ_{i:s_i=1}2^i (forward binary bits), Z=Σ_{i:s_i=0}2^(l−1−i) (reverse zero bits), and G=Σ_{j<i:s_j=0,s_i=1}2^(i−1−j)+#{adjacent 01}. Then
    M_S = [[2^l,Z+1],[F+1,G+1]]
on the pair. Indeed after the binary segment E=2^l A+Z b and f=b; H=(1+F)A+(1+G)b (each 1 contributes the current E and an extra b if immediately preceded by 0). The final R reads E+b and H. Eigenvalue1 iff (2^l−1)G=(Z+1)(F+1); in this case the other eigenvalue is λ=2^l+G. This is a scalar literal bit-reversal equation, not an approximate fitted recurrence.

**Infinite family.** Put q=2^m, m≥1. Let S_−=00 1^m 01 0^m and S_+=01 0^m 11 0^m. Both have l=2m+4; G=9q. For S_−, F+1=3(4q−1), Z+1=3q(4q+1); for S_+, interchange the signs at 4q±1. Thus M has eigenvalues 1 and λ=q(16q+9) for every m≥1. The original S_− eigenvectors may be chosen u=(4q+1,3) and v=(-3q,4q−1); H(v)=q−1. For S_+ take u=(4q−1,3), v=(-3q,4q+1), H(v)=q+1. The two 82 examples and the 292 example are m=1,2 of this single infinite family. A prepend-1/delete-terminal-0 operation applied j≤m times multiplies F+1 by 2^j and divides Z+1 by 2^j, leaving G and λ unchanged; these are further literal matrices, not new slopes.

**Exact baseline divisibility fence for the entire shifted family.** The baseline of H(M^r(A,b)) is the rational linear read
    β = [(G−(F+1))A + (2^l−(Z+1)−1)b]/(λ−1).
For β=1 with integer pair (A,b), the gcd of the two numerator coefficients must divide λ−1. Put a=2^j,t=q/a. For S_− that gcd is (4q−3t−1)·gcd(3,4q+1); for S_+ it is (4q−3t+1)·gcd(3,4q−1). Derive by using (F+1)(Z+1)=(2^l−1)G and canceling the common factor. In particular d_±=(4a−3)t±1 must divide λ−1. Mod d_±, 4q≡3t∓1, giving necessary divisibility
    d_− | 9t+6+9a,   d_+ | 9t−6+9a
because gcd(t,d_±)=1 (factor 3 as displayed).
If a≥8,t≥4, d_± exceeds the positive RHS. If t=1, d_± is even while λ−1 is odd; if t=2 and a≥8, each RHS lies strictly between d and 2d. If a=2, the same strict interval excludes t≥32 (minus) and t≥16 (plus); if a=4, d exceeds RHS for t≥16 (minus) and t≥8 (plus). For a=1 necessary divisibility reduces to q−1|24 (minus), q+1|6 (plus). The finite remaining powers are checked directly in the exact gcd test below. Result: integral baseline-one pairs are possible only in the original j=0, m=1 (either sign) and m=2 (minus sign). This explains why the infinite family produces infinitely many eigenvalues but not a trivial universal baseline-one rail generator. This gate is arithmetic, independent of actual reachability; earlier physical constructions attain those allowed cases.

**New literal baseline-7 and baseline-21 rails.** For q=8, S_−=0011101000, W=S_−R, λ=1096=8·137, u=(33,3), v=(-24,31), H(v)=7. The strong prefix 00R0RR011000R has pair (1560,175)=48u+v, H=1735, confirmed by ordinary endpoint DP. Hence H=7+1728·1096^r for every r≥0. The strong prefix 010R01R0100R has pair (852,177)=28u+3v, H=1029, so H=21+1008·1096^r for every r≥0. Baselines 7,21 are the familiar permanent forbidden counts *by themselves*; they are eigenmode constants here, not realizations of the forbidden numbers. In both prefixes the SCC is strong and W closes each newly appended block by renewing the marked anchor. Another q=16 case gives H=5+3264·4240^r from prefix 00RR0RRRR0000R, pair(3104,165)=48(65,3)+(-16,21). These give genuinely new prime slope 137 and different offsets. No universal coverage or claim that all q have an accessible primitive baseline.

Exact baseline-gate residue replay for finite cases (arbitrary precision):
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
for(let m=1;m<=8;m++){let q=1n<<BigInt(m),M=16n*q*q,G=9n*q,L=M+G;
 for(let sign of [-1n,1n])for(let j=0;j<=m;j++){
  let a=1n<<BigInt(j),C=3n*(4n*q+sign)*a,D=3n*q*(4n*q-sign)/a;
  let ok=(L-1n)%gcd(G-C,M-D-1n)===0n;
  let expected=j===0&&(m===1||(m===2&&sign===-1n));if(ok!==expected)throw Error('baseline')
 }}
```
These checks cover every small a,t case left by the inequalities. The finite search through l≤21 also finds other eigenvalue-one words not in these two families (e.g. λ580,4360,33808); the theorem is deliberately restricted to this infinite family. The word formula provides an exact route to find and certify other families without extrapolating finite data.
