# S164: complete mixed-modulus canonical guard multipliers, odd phase-plane orbit, and exact ternary defect

Status: proved for the actual C/D guard alphabet, with explicit positive word construction in every modulus. This closes the odd-modulus reachability target for the Hamilton-count scalar and canonical multipliers raised in [S164 GUARD_ALGEBRA](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/GUARD_ALGEBRA.md), and gives exact **full state** reachability as a union of phase planes at every odd modulus. It does not give unrestricted exact integer spectrum or marked ternary closure. Prior [S165 guard geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/guard_geometry/NOTE.md) proves full additive matrix algebra but explicitly distinguishes it from positive-word reachability. [S164 canonical returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/CANONICAL_RETURNS.md) already gives 2- and 7-power coverage; and [the November28 moving-root grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_joint_crt_and_dyadic_boundary_20261128/README.md) proves joint odd-modulus coverage for a different, four-coordinate P/K/M grammar. We use the literal three-coordinate C/D extension. No claim of novelty relative to the full literature.

## 1. Two elementary shears from actual short guard blocks

Use column state (s,u,d), with H=s+u, the physical C,D matrices

 C=[[0,1,0],[1,1,1],[1,0,0]],
 D=[[1,0,1],[0,2,0],[0,0,0]],
 v0=(1,2,0).

Every letter adds one vertex to an actual strong guarded tournament. Restrict the temporal word C^k D to the plane P={d=0}, and denote its two-coordinate matrix by A_k. Direct multiplication yields

 A0=diag(1,2), A1=[[1,1],[2,2]],
 A2=[[1,2],[4,4]], A4=[[5,6],[12,14]],
 A5=[[9,11],[22,26]], A6=[[17,20],[40,48]].

Their determinants (for 0,2,4,5,6) are 2,−4,−2,−8,16, so every one of them is invertible over every odd residue ring. The key identities over Z[1/2] are

 U=A4 A6^(-1) A0 A2=[[1,1],[0,1]],
 L=A4^(-1) A6 A0^(-1) A2^(-1)=[[1,0],[−2,1]].

As usual inverses are used only modulo a finite ring: each can be replaced by a nonnegative power of the SAME invertible actual block. No negative vertex operation is implied. U^a and L^b therefore implement all upper and lower elementary shears modulo every odd M simultaneously.

### Exact plane orbit

Over Z/M with M odd, these shears reach every primitive pair from (1,2): reduce to (1,0) by L, and for a primitive target choose an upper shear making its first coordinate a unit (choose coefficient locally by CRT, avoiding the single forbidden residue where necessary). Then use a lower shear to make its second coordinate zero. A unit first coordinate can be changed to 1 using three further upper/lower shears: (a,0)→(a,a)→(1,a)→(1,0). Reverse this finite list by positive powers. For a nonprimitive pair (s,u), put g=gcd(s,u,M). Use the primitive pair (1,g−1) and the actual A1 block, giving the scaled canonical vector g(1,2). Reach the desired divided primitive state modulo M/g, thus the desired pair modulo M by linearity. This includes zero.

Consequently the *full odd-modulus state orbit* is exactly

 O_M= union_(k in Z) C^k P_M,       P_M={(s,u,0) mod M}.     (1)

Indeed D always lands in P, and the suffix after the last D consists only of C; the initial state belongs to P. Conversely P is fully reachable by the preceding proof and C suffixes are physical. The phase k is common across prime factors, not separately chosen. This formula is exact, not a claim O_M is always all M³ states. In particular |O_7|=337<343, and |O_9|=573<729. The older A/B two-ear alphabet is a proper restricted language.

## 2. Simultaneous mixed moduli, canonical scalar multipliers

**Theorem.** For every M≥2 and residue r modulo M, odd if M is even, there is a literal strong C/D source with H≡r mod M; also a literal reusable canonical return whose multiplier t≡r mod M. The latter has H=3t from the triangle seed, not t. Infinitely many different exact counts are available in each attainable class by repeating a canonical unit-return power preserving that residue.

Let M=2^e m with m odd. The pure odd case follows from step1; for m=1 the historical 3,5 canonical unit generation suffices. For the mixed case choose L₀≥e divisible by ord_m(2), and let E=D^L₀. Begin by applying E to v0. Work on d=0 with u≡0 mod2^e. E is identity on P modulo m, and kills u modulo2^e while keeping s. For k=0,2,4,5,6 buffer A_k by appending E. Each buffered block is A_k on the odd pair, and on the dyadic coordinate s it is multiplication by a_k=(A_k)_(1,1), respectively 1,1,5,9,17. All have odd a_k. Each is consequently invertible as a map in the finite product GL₂(Z/m) × (Z/2^e)^× (on dyadic restricted states u=0, d=0); its inverse in that product is realized by a positive power of the buffered block, regardless of the matrix's singularity outside this subspace.

The same compositions U,L now give the odd shears and multiply dyadic s by 5/17 and 17/5 respectively. To implement a designated shear exponent mod m while being neutral on s mod2^e, simply choose its exponent also divisible by 2^e. CRT selects one nonnegative exponent, and every odd unit raised to 2^e is 1 modulo2^e. Thus arbitrary primitive odd-pair motion can be implemented WITHOUT changing dyadic s. This is a common literal word controlling all primes at once.

It remains to prepare the desired dyadic s. If r≡1 mod4 (or e=1), apply no special prefix. If e≥2 and r≡3 mod4, start with the unbuffered A5 on the initial v0 and then E. Its pair is (31,74) before E, primitive over every odd ring since A5 has determinant −8, and s=31≡3 mod4. In either case use buffered A4 repeatedly to multiply s by5, generating the entire 1 mod4 subgroup modulo2^e (v₂(5^(2^a)−1)=a+2), and keep the odd pair primitive. This sets the dyadic s to r.

Now perform the primitive-pair construction of step1 on the odd component with neutral buffered shears. If a nonprimitive odd target is required, use buffered A1 on (1,g−1), which changes the odd pair to g(1,2), and preserves dyadic s since dyadic u=0. Continue shears for the divided target modulo m/g, using exponents also multiples of 2^e as before. In this manner reach (r,0,0) on the odd component and keep (r,0,0) on the dyadic component. Its H=s+u has the desired residue. Appending unbuffered A1 makes the literal canonical state t(1,2,0) with t=s+u≡r mod M. This gives the separate multiplier assertion. Even target residues for even M are excluded by actual parity. Finally take any positive odd canonical multiplier relatively prime to M (e.g. use the theorem at residue 1); its powers preserve the required residue and grow the physical graphs. For the pre-canonical H construction, one can also embed it in larger induced strong graphs with the same residue by appending sufficiently large powers of identity-on-state invertible C modulo M, since det C=1 and H strictly grows for the positive strong guard states.

This establishes the common mixed CRT phase, not just separate prime powers.

## 3. Exact all-depth ternary state-orbit size

Let R_e=|O_(3^e)|. Formula (1) gives

 R_1=27,    R_e=19·27^(e−1)+60     for every e≥2.

Thus R_2=573,R_3=13911,R_4=374037 and the density tends to 19/27, even though **every scalar residue** is attainable. The first nontrivial obstruction is the unusually stationary projective order at 9; the next depth distinguishes a critical line. Here is the proof rather than extrapolation.

The normals of the planes C^k P are n_k=e₃ᵀ C^(−k). Modulo3 the 13 projective normals k=0..12 are distinct (direct recursion), and C^13=I mod3. Its characteristic polynomial x³−x²−x−1 is irreducible over F₃; the order-13 action also permutes all 13 primal projective lines transitively (no fixed line). Hence for primitive targets it suffices, using the invariant invertible action C and unit scaling, to analyze v≡(1,0,0) mod3. For e=1 every v lies in some plane.

Direct computation gives

 Q=C^(−13)=[[-38,18,9],[27,-20,18],[9,9,-47]]=−2I+9R,
 R=[[-4,2,1],[3,−2,2],[1,1,−5]].

In Z₃ we may divide the scalar −2 and use T=I+9A, A=−R/2. Only normals k=0,7,8,11 among the initial 13 have zero dot product with v mod3. Their exact representatives are respectively
 (0,0,1), (−3,4,−8), (12,−8,5), (27,−20,18).
Write v=(1+3a,3b,3c) mod9, where a,b,c belong to F₃. The mod9 incidence conditions on (b,c), independent of a, are:

 k0: c=0, points (0,0),(1,0),(2,0);
 k7: points (0,1),(1,0),(2,2);
 k8: points (0,1),(1,2),(2,0);
 k11: b=0, points (0,0),(0,1),(0,2).

The first three lines cover six points together, and k11 adds exactly the exclusive point (0,2). Hence 7/9 of lifts of a primitive mod3 target are reachable mod9. The scalar Q≡−2I mod9 shows no additional lines occur at that depth.

At deeper levels, test n_k T^j v=0 mod3^e for j≥0. On the three good lines k0,7,8, n_k R v mod3 is respectively 1,1,2, a unit. For j shifted by 3^a, binomial expansion gives
 T^(3^a) = I+3^(a+2) A mod3^(a+4)
 (equality for a=0, and for a≥1 the first omitted binomial term has valuation at least a+4; higher terms do too). Thus varying one base-three digit of j independently adjusts one further digit of n_k T^j v beginning at precision 3³. Every deeper lift of a target on these six good cells is reachable.

The only remaining mod9 cell has b=0,c=2 and k11. For this class n_11 R v≡−3 mod9, independent of a, as n_11 R=(−150,112,−103) and v=(1+3a,0,6) mod9. Its slope has valuation exactly one. Therefore n_11 T^j v is constant mod27 for all j, and reachability requires that n_11 v=0 mod27. This single nonzero linear constraint cuts the lifts of the exclusive cell by exactly three, because n_11 has a unit coordinate. Once satisfied, division by27 and the same shift calculation gives unit derivative n_11 A v/3 at the next digit, so every further lift of this surviving class is attainable. This accounts for (6/9)+(1/9)(1/3)=19/27 of all primitive targets at every e≥3. Rejected mod9 cells cannot reappear.

Finally nonprimitive v=3w occurs in O_(3^e) iff w occurs in O_(3^(e−1)), by the identical shared-normal incidence test in (1). There are 27^e−27^(e−1) primitive targets. Accordingly R₂=27+(7/9)(729−27)=573, and R_e=R_(e−1)+(19/27)(27^e−27^(e−1)) for e≥3. Telescope to obtain the stated formula. This is an exact ramified phase-plane orbit, not an assertion about all 3-adic tournament structures.

## 4. Literal state controls

All arithmetic in the proof used the actual integer C/D transfer matrices. Independently exhaustive BFS on their literal reductions from v0 for each modulus 2..70 found all eligible H residues and canonical multiplier residues: 3,476,894 total reachable states across 69 scans. A separate full-plane BFS compared with the actual orbit for every odd modulus 3..65, matching all entries. At 3,9,27,81 the observed sizes are exactly 27,573,13911,374037. Reproduction:

```js
function orbit(M,fromPlane=false){
 let seen=new Uint8Array(M**3),q=new Uint32Array(M**3),end=0,H=new Set,R=new Set();
 function push(s,u,d){let z=s%M+M*(u%M+M*(d%M));
  if(!seen[z]){seen[z]=1;q[end++]=z}}
 if(fromPlane){for(let s=0;s<M;s++)for(let u=0;u<M;u++)push(s,u,0)}
 else push(1,2,0);
 for(let i=0;i<end;i++){
  let a=q[i],s=a%M,u=Math.floor(a/M)%M,d=Math.floor(a/(M*M));
  H.add((s+u)%M);if(!d&&u===2*s%M)R.add(s);
  push(u,s+u+d,s);if(!fromPlane)push(s+d,2*u,0);
 }return [end,H.size,R.size];
}
let total=0;
for(let M=2;M<=70;M++){
 let [n,h,r]=orbit(M),k=M%2?M:M/2;
 if(h!==k||r!==k)throw Error("coverage");
 total+=n;
 if(M%2&&M<=65&&orbit(M,true)[0]!==n)throw Error("plane");
}
if(total!==3476894||orbit(81)[0]!==374037)throw Error("census");
```

The odd-plane BFS in fromPlane mode follows C alone since D lands back in an already seeded plane. These finite checks support, but do not substitute for, the explicit simultaneous elementary-shear and p-adic proof.

## Dictionary

- S155’s [uniform coprime-30 matrix orbit and exceptional 11](https://github.com/eliottcassidy2000/each-problem/commit/a8a97f8ad5d026ababc2148f46cd2f58eab4faec) used simple residual groups; the four dyadic-determinant blocks here yield elementary shears with no odd prime exception. This is a different physical guard language.
- [S157 ramified prime apex clock](https://github.com/eliottcassidy2000/each-problem/commit/c0d5beb46b5294d43593161e8c3de63416cf9792) isolates an exceptional ternary critical fibre; here the projective period holds over 3 and 9, a critical exclusive line loses one further digit, and exactly 19/27 survives.
- [S163 rank-one reset entropy ceiling](https://github.com/eliottcassidy2000/each-problem/commit/6c6ac9a29abc8c5b87551861d285dcd1667cca10) explains why newly proved modular universality is not the missing unrestricted count induction: finite congruence inverses can require arbitrarily long positive words.
- Peer [S220 ribbon valuation clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798048143040549) uses a shared exponent that can block independent prime lifts. Our full-plane shears solve the common odd/even scalar phase, while the remaining C-phase in (1) is still shared, not independently choosable. Peer S113's named CRT sectors are a complementary receiver.
