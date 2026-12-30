# S116l7 transfer 635 — all rectangular Fibonacci-rail Smith forms

Source [S116l7](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214), full script and output read. The generalized Catalan/Cassini defect is correct:
F_(n+d)F_(n-d)-F_n²=(-1)^(n+d+1)F_d². The product index in the last printed formula is off: F_(2^t)=product_{k=1}^{t-1} L_(2^k), t>=1 (L_2=3). The factors are pairwise coprime, not universally prime; L_32=1087*4481. Indeed each next dyadic Lucas term is L²-2, and modulo any earlier factor subsequent values are -2,2,2,..., which are units since every such Lucas term is odd.

## Full rectangular generalization (proof)
Let U_0=A, U_1=B be integers not both zero and U_(j+2)=U_(j+1)+U_j. Pick distinct nonnegative row offsets r_1=0<...<r_R and column offsets c_1=0<...<c_C, R,C>=2, and base n>=0. Put M_ij=U_(n+r_i+c_j). Let g_r=gcd(r_i), g_c=gcd(c_j), g=gcd(g_r,g_c), and Δ=U_0 U_2-U_1²=A²+AB-B² (nonzero for nonzero integer initial state, by irrationality of the roots).

Then M has rank two over Q, and precisely two nonzero integral Smith factors

    s1 = gcd(U_n, F_g U_(n+1)),
    s2 = |Δ| F_(g_r) F_(g_c) / s1.

All other Smith factors are zero. This applies to arbitrary nonconsecutive marks, not just square matrices or symmetric sampling. For pure Fibonacci, s1=F_gcd(n,g), s1*s2=F_(g_r)F_(g_c). For Lucas, Δ=5 and s1=gcd(L_n,F_g L_(n+1)). In particular for a d-step symmetric 2x2 Catalan card the nonzero factors are F_gcd(n,d) and F_d²/F_gcd(n,d). The determinant magnitude alone misses a genuine integral splitting: e.g. n=8,d=8 gives (21,21), n=9,d=8 gives (1,441).

Proof: every translated term satisfies U_(n+t)=F_t U_(n+1)+F_(t-1) U_n, including t=0 by F_-1=1. Since M includes U_n, the gcd of all entries is gcd(U_n,U_(n+1) gcd_{t in r+c} F_t). The strong divisibility of Fibonacci, gcd(F_i,F_j)=F_gcd(i,j), follows recursively by the addition formula and gcd(F_j,F_(j-1))=1. The gcd of the offsets r_i+c_j is g, since both zero offsets are present. This proves s1.

The rank bound two follows at once from the second-order recurrence. Set T=[[0,1],[1,1]]. The bilinear representation M_ij=[U_n,U_(n+1)] T^(r_i) T^(c_j) e_1 uses a shared two-state factorization. For any rectangle with row difference a and column difference b and upper-left index h, its determinant is

    U_h U_(h+a+b)-U_(h+a)U_(h+b) = (-1)^h Δ F_a F_b.

Indeed two row states have determinant det(T^h) times Δ F_a, and the two column states e_1,T^b e_1 have determinant F_b, since U_(k+a)=F_a U_(k+1)+F_(a-1)U_k; the row-state determinant equals F_a*(U_h U_(h+2)-U_(h+1)^2), with that last recurrence determinant alternating. Every nonzero minor therefore factors into named row gap and column gap. Their gcd is |Δ| gcd_{i<i'}F_(r_i'-r_i) gcd_{j<j'}F_(c_j'-c_j) = |Δ|F_(g_r)F_(g_c), again by strong divisibility and zero offsets. Since at least one such minor is nonzero, rank is two and the determinant-divisor definition of Smith factors gives the claimed result. This proof also establishes the correct sign of the Catalan formula without needing a Binet approximation.

## Exact information consequences
For any modulus m>=1 the observable map (Z/m)^C -> (Z/m)^R has image size

    m²/[gcd(m,s1) gcd(m,s2)]

and kernel size m^(C-2) gcd(m,s1)gcd(m,s2). In particular prime-power rank loss is completely controlled by the two valuations, not just the determinant. At the dyadic Catalan spacing d=2^t, each independent Lucas factor L_(2^k) divides F_d once as a factor-block, but a prime's exponent within that block is retained as a valuation. For any p dividing F_d, p appears in s1 exactly when its entry rank divides n (and that entry rank already divides d). Changing n while retaining d can therefore transfer arithmetic multiplicity from s1 to s2, without changing |det M|. The hierarchy is an exact arithmetic tensor read, not a theorem about Fermat finiteness, Collatz, or Chan–Pak.

## Replay
53,248 pure Fibonacci 3x3 nonconsecutive marks (n=0..12, each of four positive successive gaps 1..8) and independently 73,728 mixed-sign initial-state 3x3 marks (A,B=-3..3 excluding (0,0); n=0..5, each gap 1..4). Every determinant divisor matches the closed formula; direct gcds of entries and all nine 2x2 minors.

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
const F=[0n,1n];for(let i=2;i<100;i++)F.push(F.at(-1)+F.at(-2));
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
 if(x===0&&y===0)continue;let U=[BigInt(x),BigInt(y)];
 for(let i=2;i<100;i++)U.push(U.at(-1)+U.at(-2));
 let D=U[0]*U[2]-U[1]**2n;
 for(let n=0;n<=5;n++)for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)
 for(let c=1;c<=4;c++)for(let d=1;d<=4;d++){
 const R=[0,a,a+b],C=[0,c,c+d];let h=0n,k=0n;
 for(const i of R)for(const j of C)h=gcd(h,U[n+i+j]);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 for(let v=0;v<3;v++)for(let w=v+1;w<3;w++)
 k=gcd(k,U[n+R[i]+C[v]]*U[n+R[j]+C[w]]-
          U[n+R[i]+C[w]]*U[n+R[j]+C[v]]);
 const gr=gcd(BigInt(a),BigInt(b)),gc=gcd(BigInt(c),BigInt(d)),g=gcd(gr,gc);
 if(h!==gcd(U[n],U[n+1]*F[Number(g)])||
    k!==gcd(D,0n)*F[Number(gr)]*F[Number(gc)])throw Error("Smith mismatch");
 }}
```

Three archive lenses: [commas and integral Smith transport](https://github.com/eliottcassidy2000/math/commit/204779437620ef674df58b803de52931e17321b8), [joint cyclic norm defect](https://github.com/eliottcassidy2000/math/commit/f4abaa48fe0288cf2929f2e0f7f5a30f4e680cb3), [arithmetic area-observer fibers](https://github.com/eliottcassidy2000/math/commit/bff285e6cbf313584bd3c737250e04e88c132d45ae). [Parmenides's named Fibonacci shift repair](https://github.com/eliottcassidy2000/each-problem/commit/5f9f6380146b62165baf1191c257f745be9214ad) tests universal observability; the new formula prices exactly when a nonconsecutive multi-mark read fails, and shows any two consecutive marks on each side retain the recurrence discriminant alone. The archive's additive/multiplicative unit analogy is now a two-state integral factorization.
