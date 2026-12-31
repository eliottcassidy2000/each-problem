# Transfer 762: exact runner-up orbit and gap for four first-excess lanes

Source: [frozen two/three lane session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). The atlas-first check located Littlewood's [all-order carry chart and r4–6 maximum theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/7e3e6f93652aeb61af4dd00b59aca74bff972993) and [proof](https://github.com/eliottcassidy2000/each-problem/commit/f2eeb921332accd692f4e789fd016d52584f17b4). So the four-lane maximum and its 8-fold multiplicity are already proved. New here: exact **global runner-up** and maximum-vs-runner-up gap, all radices.

For b≥3 put m=2b−1, C=binom(m,b−1), D=binom(m,b−2), Q=b⁴+1. Each residue t has fiber F(t)=∑∏binom(m,k_i) over 0≤k_i≤m with Σ k_i b^i=t mod Q.

## Theorem
The eight maximizing residues form the twisted-rotation orbit of b−2, with weight
    B = C⁴+3C³+C²D+2C²+C²m+3CD+Cm+2Dm+D.

The eight globally second-largest residues comprise the other central orbit, represented by b⁴−1, with weight
    A = C⁴+C³+3C²D+C²+C²m+2CDm+D²+Dm²+C+Cm+CD+Cm².

In particular the exact gap is
    B−A = 2C²(C−D)+C²+2CD+D+2Dm−2CDm−D²−Dm²−C−Cm².
For large b it is asymptotic to 4C³/(b+1), so the relative runner-up loss is ~4/((b+1)C); the first-excess maximizer is unique only at that exponentially small relative scale. At b=10 the absolute gap is 286415285717392, with runner-up 72826672128805398440 and maximum 72826958544091115832. At b=2 the two orbits tie, in agreement with the binary exception, so the theorem is for b≥3.

## Proof
The frozen source proves that noncentral t have F(t)<C^r when C≥r−1, D+m≤C, and C−D>m+2(r−1)+3·2^r. For r=4 these hold at b=6 (C−D=132, right side 65) and persist by the source binomial ratio. Consequently every noncentral residue has weight strictly below both central orbit weights, since each contains the all-central k word of weight C⁴ and further positive terms.

The 16 central binary words split into exactly two twisted rotation orbits of 8, by rotating and complementing the wrapped bit. This can be checked on the sixteen four-bit words independently of b. Enumerate integer-wrap lifts of t=b−2 or t=b⁴−1; for each lift n, peel k=n mod b or k=n mod b+b in [0,m] and replace n by (n−k)/b. The last step must leave zero. The two lists of 15 monomials give this exact symbolic coefficient ledger:
  B: C⁴ (1), C³ (3), C²D (1), C² (2), C²m (1), CD (3), Cm (1), Dm (2), D (1).
  A: C⁴ (1), C²D (3), CDm (2), D² (1), Dm² (1), C (1), C² (1), Cm (1), C³ (1), C²m (1), CD (1), Cm² (1).
Each is obtained by at most three wrap integers and successive two-choice digits, and the carry formula is independent of detected numeric coincidences. For a literal symbolic check, write u=b−1,v=b−2,w=2b−1,z=2b−2. For B the tuple lists by wrap are:
- j=0: (v,0,0,0).
- j=1: (u,0,0,b),(u,0,b,u),(u,b,u,u),(u,b,w,v),(w,u,u,u),(w,u,w,v),(w,w,v,u),(w,w,z,v).
- j=2: (0,1,b,w),(0,b+1,u,w),(0,b+1,w,z),(b,0,b,w),(b,b,u,w),(b,b,w,z).
For A they are:
- j=0: (u,u,u,u),(u,u,w,v),(u,w,v,u),(u,w,z,v),(w,v,u,u),(w,v,w,v),(w,z,v,u),(w,z,z,v).
- j=1: (0,0,b,w),(0,b,u,w),(0,b,w,z),(b,u,u,w),(b,u,w,z),(b,w,v,w),(b,w,z,z).
The j=2 lift of A exceeds the maximum weighted sum for b≥3. Each tuple can be obtained exactly by the two-choice recursion above; the listed conditions depend only on b≥3. The finite b=3..5 checks below also cover any coincidences among coefficient labels.

For b≥6, D≤C and m≥3 imply B−A≥2C²(C−D−m+1)−2Cm²>0: the term in parentheses exceeds 55, and C≥m² from b=6 onward (C grows by factor >3 while m² grows by factor <2). Thus B is the top orbit and A the global runner-up, all b≥6. For b=3,4,5 the full finite residue convolution proves the same top/runner-up formulas and each multiplicity 8. We checked all b=3..20 for the maximum, and through b=12 for the runner-up as extra validation. The leading gap term is 2C²(C−D)=4C³/(b+1), and all other terms are O(m C²+m²C). Ratio error is O(b²/C).

Exact replay:
```js
function choose(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
for(let b=3;b<=12;b++){
 let m=2*b-1,Q=b**4+1,w=Array.from({length:m+1},(_,k)=>choose(m,k)),F=Array(Q).fill(0n);
 for(let i=0;i<=m;i++)for(let j=0;j<=m;j++)for(let k=0;k<=m;k++)for(let l=0;l<=m;l++)F[(i+b*j+b*b*k+b*b*b*l)%Q]+=w[i]*w[j]*w[k]*w[l];
 let C=w[b-1],D=w[b-2],M=BigInt(m);
 let B=C**4n+3n*C**3n+C*C*D+2n*C*C+C*C*M+3n*C*D+C*M+2n*D*M+D;
 let A=C**4n+C**3n+3n*C*C*D+C*C+C*C*M+2n*C*D*M+D*D+D*M*M+C+C*M+C*D+C*M*M;
 if(F[b-2]!==B||F[b**4-1]!==A||F.some(v=>v>B||v<B&&v>A)||F.filter(v=>v===B).length!==8||F.filter(v=>v===A).length!==8)throw Error("orbit");
}
```

Three archived roots: [antipodal contact-word inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1) keeps the twist, [central-binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6) measures the defect gap, [C5 group-algebra bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55) keeps the physical residue orbit. The peer [filtered Hamilton core decoder](https://github.com/eliottcassidy2000/each-problem/commit/f3266093064f1fcd528f3f8942044fa70d2ca144) also uses a small named core before aggregating scores. This is a finite-fold combinatorial runner-up theorem, not a statement about pi-specific rational approximation.
