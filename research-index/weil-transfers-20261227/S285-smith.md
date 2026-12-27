# S285 — exact Smith invariants of reciprocal-dyadic compatibility curvature

Transfer 497 draft, posted Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798359944843709?thread_ts=1797987000.299619&cid=C0CR5PHT4LR; Git main publication pending authorization. Source https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/tournaments/PROOF.md. Peer Hadamard real inertia theorem https://github.com/eliottcassidy2000/each-problem/commit/c69281c6e065a7e2384222b2b84d407404a6e235. This is integral new content, not rediscovery of the real sign pattern.

## Theorem
K_m is symmetric m×m Toeplitz with diagonals (32,−25,11,−2). Set N=m+3, D=abs(det K_m). Its cokernel has at most three nontrivial factors, (d1,d2,d3) with dummy unit factors even when m<3:
- N≡0 mod6: h=(2^N−1)/3; d1=gcd(N,h/3), d2=(h/3) gcd(N,3h)/d1, d3=3Nh/gcd(N,3h).
- N≡1: h=(2^(N−1)−1)/3; d1=1, d2=2 gcd(N−1,h/3), d3=D/d2.
- N≡5: h=(2^(N+1)−1)/3; d1=1, d2=gcd(N+1,h/3), d3=D/d2.
- N≡2,3,4: d1=d2=1, d3=D.

Exact signed determinant formula: put T=2^m, r=m mod6, then det K_m=−[a_r(m) T²+b_r(m) T+c_r(m)]/9, where the triples (a,b,c) are
r0: (64(m−1),16m+48,m+7)
r1: (64(m−3),16m+96,0)
r2: (−256,16m+96,−m−5)
r3: (−64(m+3),16m+48,−m−3)
r4: (−64(m+1),16m,4)
r5: (0,16m,m+9).
This independently gives nonsingularity and the known negative index max(0,floor((m−2)/3)).

## Integral reduction
Let T0=I−A(path of m+2 vertices). Let C map polynomial coefficients to coefficients of (1−x)(2−x)Z(x), so C^T T0 C=K_m by convolution. Its image is the primitive integral kernel of the evaluation map E with rows (1,1,...) and (1,2,...). Integer divisibility by the monic factors (x−1)(x−2) follows by polynomial long division, or directly from C plus the first two coordinate vectors forming a unimodular basis (monic leading term). E on the first two coordinate vectors has determinant1. The bordered matrix
[T0 E^T; E 0]
is integrally equivalent to K_m plus four unit pivots: use the unimodular basis (C,e0,e1), and unimodular changes on the evaluation coordinates to make the coupling identity. Then the 4×4 block [D0 I; I 0] is unimodular, its inverse has zero top-left block, so eliminating it does not alter K_m.

Use x0=x_N=0, variable x1 and multipliers α,β. The interior equation x_i−x_(i−1)−x_(i+1)+α+β2^(i−1)=f_i eliminates the x_(i+1) with pivots −1 until the last equation. The remaining 3×3 integer register R has rows x_N, sum_(i=1)^(N−1)x_i, sum_(i=1)^(N−1)2^(i−1)x_i as linear forms of x1,α,β with f=0. All eliminated pivots are units, so coker K_m≅coker R, including 2-primary factors.

For s=(0,1,1,0,−1,−1) and t=(1,0,−1,−1,0,1) periodic mod6,
x_i=s_i x1+(1−t_i−s_i)α+(2^i−t_i−2s_i)β/3.
The initial equations and recurrence verify it. For N≡0 put h=(2^N−1)/3. The register exactly
[0,0,h; 0,N,h; −h,2h,h(2^N+4)/6].
Let c be the final entry; gcd(h,c)=h/3 by 2^N≡1 mod3. Subtract row1 from row2. Entry gcd d1=gcd(N,h/3), two-minor gcd gcd(h²,Nh,Nc)=(h/3)gcd(3h,N), det magnitude Nh². This gives formulas above.

For N≡1 use previous N0=N−1 multiple6 and h=(2^N0−1)/3. The first row is [1,0,2h], second [0,N0,2h], third [−h,2h,2h(2^N0+1)/3]. Eliminate the first coordinate; remaining 2×2 is [N0,2h;2h,(2h/3)2^(N0+1)]. Its entry gcd 2gcd(N0,h/3) because h odd and powers of 2 are prime to h. For N≡5 use next N0=N+1 multiple6 and same h, eliminate first pivot −1: remaining 2×2 exactly [N0,h;h,h/3], giving gcd(N0,h/3). These formulas follow by adding or subtracting the one boundary term in the above periodic sums. For r=2: row1=(1,1,(2^N−1)/3), row2=(1,N−2,(2^N−1)/3−1), subtract leaves unit −1. For r=4: row1=(−1,2,(2^N+2)/3), row2=(2,N−1,(2^N+2)/3−2), add twice row1 leaves (0,N+3,2^N), coprime since N even. For r=3: row1=(0,2,(2^N+1)/3), row2=(2,N−2,(2^N+1)/3−2); entry gcd1 and minors include −4 and odd c(4−N)−4. Thus cyclic in these residues. Third factor from determinant.

## Determinant derivation independent of inertia proof
The homogeneous recurrence Kx=0 has basis (1,i,2^i,32·2^(−i),2cos(iπ/3),2 sin(iπ/3)/sqrt(3)) on integer indices i. Extend interior to i=3..m+2 with zero boundary indices 0,1,2 and m+3,m+4,m+5. Let Δ(m) be the determinant of the six basis evaluations at these boundary indices. Coordinate map from all x_0..x_(m+5) to initial six plus the m interior K residuals is triangular with last diagonal −2, determinant (−2)^m. The further map to initial first3, residuals, final3 has determinant (−1)^(3m) times det of homogeneous right boundary as function of x3..x5. This equals Δ(m)/Δ(0), because the basis evaluation at 0..5 has determinant Δ(0). Thus det K=2^m Δ(m)/Δ(0), and explicit Δ(0)=−54. All basis columns except one periodic or geometric; expansion gives the table above. Reproduced exactly by the 720 determinant terms in six residue classes; compare with 240 leading banded Bareiss pivots. At r0 and r1 for m≥6, numerator positive; at r2,r3,r4 negative; at r5 positive. Initial m0..4 positive signs; gives the peer inertia formula by sign variations with no zero pivot. All m signs strict from the table.

Replay for Smith gcds (120 exact sizes checked against independent determinant):
```js
let gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
for(let m=1;m<=120;m++){
 let p=[0n,0n,0n],x=[1n,0n,0n],sum=[0n,0n,0n],weighted=[0n,0n,0n],N=m+3;
 for(let i=1;i<N;i++){for(let j=0;j<3;j++){sum[j]+=x[j];weighted[j]+=x[j]*(2n**BigInt(i-1))}let y=x.map((v,j)=>v-p[j]+(j===1?1n:j===2?2n**BigInt(i-1):0n));p=x;x=y;}
 let M=[x,sum,weighted],g1=M.flat().reduce(gcd,0n),g2=0n;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)g2=gcd(g2,M[i][a]*M[j][b]-M[i][b]*M[j][a]);
 let n=BigInt(N),h,a=1n,b=1n;
 if(N%6===0){h=(2n**n-1n)/3n;a=gcd(n,h/3n);b=(h/3n)*gcd(n,3n*h)/a;}
 if(N%6===1){h=(2n**(n-1n)-1n)/3n;b=2n*gcd(n-1n,h/3n)}
 if(N%6===5){h=(2n**(n+1n)-1n)/3n;b=gcd(n+1n,h/3n)}
 if(g1!==a||g2/g1!==b)throw Error("Smith "+m);
}
```

Sources: https://github.com/eliottcassidy2000/math/commit/ceedba87d8cafc8d0a0c115af09a82e71ecc244b (Neményi stress composite-period Dirichlet Smith), https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005 (prime-power one-unit Smith carries), https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173 (cyclotomic recursion modes). Peer skipped-nacci sandpile group discussion. This is a real/integral matrix theorem for compatible continuous variations, not binary realizability. No Chan–Pak claim.
