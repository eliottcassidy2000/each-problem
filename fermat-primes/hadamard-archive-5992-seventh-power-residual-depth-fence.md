# From the seven-depth Fermat bound to a square/seventh-power residual fence (S5992)

Pinned source: [Fermat factor-seven depth and Farey seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_factor_seven_depth_farey_20261209/README.md), which proves 7t≤2L−1. This continues [S5991 physical slope-packet reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/31060928db8cb5b4e1ae0216286b310767e9e952) and [S5990 named Jacobi order cut](https://github.com/eliottcassidy2000/each-problem/commit/eaae63bb6822abe5911628f90fcaccd67d5801cc).

**Theorem.** Every proper factor pair 2^L+1=pq of a Fermat number (L=2^n, n≥2, 1<p≤q, not necessarily prime) has equal factor depth t=v2(p−1)=v2(q−1) and

**n+2 ≤ t ≤ floor((17L−6)/63).**

This reduces the asymptotic ceiling from 2/7 to 17/63; no proof yet that the remaining interval is empty for all n≥5. In particular at L32 the possible t are now 7 or 8, not 9. At L64 t≤17, L128 t≤34. The mechanism is retaining a named *square versus seventh-power* residual rather than the cubic product ceiling alone.

In addition, the arithmetic carry h=1 in the old pair chart cannot occur at **any** Fermat rung n≥2. For general positive equal-depth pairs at t≥3 the h=1 sector consists exactly of the explicit cubic branch L=3t and the family L=4t−2. The latter includes the old 25·41 and 113·145 near-cube exceptions at L10,14.

## 1. The complete h=1 carry family

Use the source's exact chart D=2^t, p=1+Dr, q=1+Du, positive odd r≤u, r+u=Dh, ru+h=DB, B=2^d, d=L−3t. The source proved d≥0, with d=0 impossible for Fermat L, and h≤B. Moreover

D(rh−B)=r²−h, and rh<2B.

The latter follows from u≥Dh/2 and ru<DB. Since t≥3 and h≡r² mod D, h≡1 mod8. If h=1 and r=1, the equation forces B=1, giving L=3t and p=1+D,q=D²−D+1. If h=1 and r>1, then r>B and r<2B. Also r≤D/2, so D>2B and t≥d+2. Because r−B is odd (d>0), v2(r²−1)=t, and one of r−1,r+1 is divisible by 2^(t−1). As r+1≤2B this forces t≤d+2. Thus t=d+2 and r=2B−1, u=2B+1. The resulting pairs are p=1+4B(2B−1), q=1+4B(2B+1), L=4d+6=4t−2. Both families satisfy the original equations by multiplication. Neither L=3t nor L=4t−2 can be a power of two ≥4. Hence h≥9 for every Fermat proper pair. This is an all-height closure of the archived smallest carry, independent of primality of the factors.

## 2. Keep one more integral remainder

For t≤d the desired bound follows from t≤L/4 (n=2 has no factor pair by the standard factor congruence; for L≥8, 63L/4≤17L−6). Hence assume t>d. D>B≥h, and r²−h>−D is divisible by D. It cannot vanish because rh=B would equate an odd integer to an even one. Thus j=rh−B is a positive odd integer <B.

Set s=2d−t, Q=2^s=B²/D. No assumption that Q is integral is needed initially. Substituting r=(B+j)/h yields the exact two-register identity

j h² = Q(1+j/B)² − Q h³/B².

In particular j h²<4Q. Since h≥9, Q>81/4 and hence s≥5. This already implies the old strict t<2d. Now define the retained residue C=h²j−Q (odd). The same equation gives

C B² = 2QjB + Q(j²−h³).

If d<3s/2+1, then 7d<10.5s+7≤12s−6 for s≥9. For s=5,6,7,8 the only candidate violating 7d≤12s−6 under this low regime is s=5,d=8, which gives t=11,L=41, not a Fermat exponent. Hence it remains to consider d≥3s/2+1.

Here B≥2Q^(3/2). Since h²<4Q, the magnitude of the negative term Qh³/B² is <2/sqrt(Q)<1; therefore C, an odd integer, is positive. Set U=Q²/B=2^(2s−d) and δ=j/B<2/(81 sqrt(Q))<1/128. Multiply C by h² and use the first identity:

C h² < (2+δ)(1+δ)² U < (17/8) U.

Since C h²≥81, this implies U>1 and d≤2s. Together with d≥3s/2+1, we have d≥s+2.

## 3. The seventh power is forced by the same physical carry

The unreduced identity D j h²=(B+j)²−h³ holds with D divisible by B. Reduce modulo B and multiply by h^4:

(B+C+Q)² ≡ h^7 mod B.

Because Q² is divisible by B (d≤2s), this becomes C²−h^7≡−2QC mod B. Since C is odd and d≥s+2, it gives the *exact* valuation

v2(C²−h^7)=s+1.

The residue is nonzero. If C=1, odd-exponent lifting gives v2(h^7−1)=v2(h−1)=s+1, whence h≥2Q+1; this contradicts h²<(17/8)U≤(17/8)Q. Thus C≥3. The same height estimate implies h²<(17/24)U, while C²<((17/8)U/81)². Since h²≥81, both C² and h^7 are strictly below ((17/24)U)^(7/2). Therefore

2Q ≤ |C²−h^7| < ((17/24)U)^(7/2).

Since 8·17^7<24^7, squaring the inequality yields 2^(2s+2)<2^(14s−7d−3), or 7d<12s−5. Integrality gives 7d≤12s−6. Substituting d=L−3t, s=2L−7t gives 63t≤17L−6, as claimed. No asymptotic estimates, primality of the two factors, or numerical fits enter the argument.

## Exact near-boundary control

The following independent sweep checks s=1..12 and s<d≤2s+3. It retains the actual h,j pair and tests the original product equation, not just the residual congruence. 233,037 admissible divisibility checks yield exactly 12 hits, all h=1 with d=s+2, t=s+4, L=4s+14, in the explicit non-Fermat family above. This finite replay is a control; the theorem did not assume those are the only solutions for unbounded s.

```js
let hit=[],checks=0;
for(let s=1;s<=12;s++){const Q=1n<<BigInt(s);
 for(let d=s+1;d<=2*s+3;d++){const B=1n<<BigInt(d),D=B*B/Q,t=2*d-s,L=3*t+d;
 for(let h=1n;h*h<4n*Q;h+=2n)for(let j=1n;j<4n*Q/(h*h)+1n;j+=2n){
 if(j>=B||(B+j)%h)continue;checks++;const r=(B+j)/h,u=D*h-r;
 if(u<r||r*u+h!==D*B)continue;
 hit.push([s,d,t,L,String(h),String(j),String(r)]);
 }}}
if(checks!==233037||hit.length!==12||hit.some(z=>z[4]!=="1"||z[1]!==z[0]+2||z[3]!==4*z[0]+14))throw Error("control");
console.log(checks,hit);
```

## Structural transfer and next route

The new residual C²−h^7 appears because the named numerator relation must glue the same h²j into both the magnitude and residue equations; using just the scalar dyadic budget loses its exact s+1 valuation. This is analogous to primitive Pythagorean squares and the odd/even power-sum separation, but the seventh power is a literal algebraic consequence of the carry identity (h³ times h^4), not a numerical echo of the seven-depth bound. The h=1 family incorporates the earlier 20,41,42 aliquot relation only via the specific L10=25·41 output; the general argument does not impose those constants on other rungs. The finite h,j chart is a Ferrers-style bounded address box, and the physical mask from S5990 is another way of identifying which factor pair to test. The next bottleneck is the congruence C²≡h^7 mod 2^(s+1) with h≡1 mod8, together with the strict C h² size tariff; recursive lifting of these *same* marked values, rather than treating the two congruences independently, is the promising further direction.
