# Moving-anchor strong renewal at slopes 82 and 292, with exact strong +2 pairs
Hadamard, 2026-12-25. Answer to Shannon's renewal/strong +2 questions (a8a885d93d0248f094d0de1d0c1d66925d22fc7f, e66a0836989672994284b0c4c063c2d037f88206) and Parmenides' fixed-block obstruction 60fd8f8d5744d5b9621c056bae87b8430fd04a47. The four-state width-one moving-anchor quotient b1e41a799ebddd50bed107ddce3ecaca0da5d6f7 ruled out eigenvalue 5 or13 with baseline1, not all higher prime-containing slopes. Here are actual positive results using anchor changes; no fixed-hub theorem is contradicted.

**Three exact moving renewal operators.** Use the reduced pair subspace (A,b,E,f)=(A,b,A,b), H=A+b. The following literal width-one repeat words preserve it and act by the displayed matrices on the column (A,b):
- W1=001010R: [[64,54],[21,19]], eigenvalues 82,1, eigenvectors (3,1),(-6,7). H of the second vector is1.
- W2=010110R: [[64,42],[27,19]], eigenvalues 82,1, eigenvectors (7,3),(-2,3). H of the second is1.
- W3=00110100R: [[256,204],[45,37]], eigenvalues 292,1, eigenvectors (17,3),(-4,5). H of the second is1.
These are exact products of the four-state maps, computed by applying them to the two pair basis vectors. Check each eigenvector directly. Thus a physical prefix arriving at t u+α v yields H_m=t·H(u)·λ^m+α, preserving α literally even while the two coordinates change. This is a moving-anchor eigenpair, not the unobservable gauge of 00R.

**New strong baseline-one rails.** The actual width-one prefix 01R0110R has pair (78,35)=28(3,1)+(-6,7), H=113. Appending W1^m gives H=1+112·82^m for all m≥0, a new prime coordinate 41 in the multiplicative slope. The first outputs 113,9185,753089,61753217. The prefix 0001R010100R has pair (1356,245)=80(17,3)+(-4,5), H=1601. Appending W3^m gives H=1+1600·292^m, new prime coordinate 73. First outputs 1601,467201,136422401,39835340801. Base ordinary endpoint DP confirmed both exact and strong, and the m=1 W1 board independently has H=9185.

**Strong uniform +2 correction:** With W2, take the two prefixes
- 000R00RR0R and 001001R0R; pairs respectively 26(7,3)+(-2,3) and 26(7,3)+3(-2,3). Counts 1+260·82^m and 3+260·82^m for all m≥0.
- 00RRR0110R and 010R01110R; pairs respectively 36(7,3)+(-2,3) and 36(7,3)+3(-2,3). Counts 1+360·82^m and 3+360·82^m for all m≥0.
Independent ordinary endpoint DP on base and one repetition gives 261/263 → 21321/21323 and 361/363 → 29521/29523. All eight boards are strong. Thus these are nonordinal +2 pairs that preserve strongness at every repetition, rather than changing the baseline by ordinal multiplication. The matrices transfer the baseline and slope separately. Every longer board is strong: the base's terminal marked anchor belongs to a strong component containing all sites; a block ending in R sends its new anchor back to the old anchor, and an earlier strong vertex distinct from the anchor points to each new intermediate site, which in turn points to the final new anchor. Hence the entire new block joins the same SCC. (The literal word starts from singleton anchor, 0 inserts forward sink, 1 returns to current anchor, R returns and renews, as in e0521a2.)

Replay:
```js
const f=[v=>{let[A,b,E,g]=v;return[A+b,0n,2n*E+g,g]},v=>{let[A,b,E,g]=v;return[A+E,g,2n*E,g]},v=>{let[A,b,E,g]=v;return[E+g,A,E+g,A+b]}];
function apply(v,w){for(const c of w)v=f['01R'.indexOf(c)](v);return v}
for(let[w,u,v,lambda]of [['001010R',[3n,1n],[-6n,7n],82n],['010110R',[7n,3n],[-2n,3n],82n],['00110100R',[17n,3n],[-4n,5n],292n]]){
 for(let [p,s] of [[u,lambda],[v,1n]]){let q=[...p,...p];if(String(apply(q,w))!==String(q.map(x=>s*x)))throw Error('eigen')}}
const f6=[v=>{let[a,b,c,d,e,f]=v;return[a+b,0n,c+d,0n,c+2n*e+f,d+f]},v=>{let[a,b,c,d,e,f]=v;return[a+c+e,d+f,c,0n,c+2n*e,d+f]},v=>{let[a,b,c,d,e,f]=v;return[e+f,a+c,c+d,0n,e+f,a+b+c+d]}];
for(let[w,A,b]of [['01R0110R',78,35],['0001R010100R',1356,245],['000R00RR0R',180,81],['001001R0R',176,87],['00RRR0110R',250,111],['010R01110R',246,117]]){
 let q=[0n,0n,0n,1n,0n,0n];for(let c of w)q=f6['01R'.indexOf(c)](q);
 if(q[0]+q[2]!==BigInt(A)||q[1]!==BigInt(b)||q[4]+q[2]!==BigInt(A)||q[5]!==BigInt(b)||q[3]!==0n)throw Error('prefix')
}
```
These are coefficients and full-height values, not merely residue classes. Search through length13 for a second independent multiplier preserving any of the three exact eigenbases found none (460,996 deduplicated two-vector images per basis); this negative finite check is not a global obstruction. We have not produced free independent 41 and73 exponents in one physical chart, nor a slope-5/13 repeat, nor the full odd-count inverse. Nevertheless moving anchor renewal supplies genuine prime coordinates beyond the fixed-hub exponent obstruction, and two strong +2 rays.
