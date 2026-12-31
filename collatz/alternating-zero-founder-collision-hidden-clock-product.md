# Stationary alternating-zero details from single-founder extra-trit collisions: all hidden clocks factor exactly

The [sharp finite-history norm obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ac46c322c77df37c2f58ecfd9da84fa76ef5d16f) shows that arbitrary deep packets, even after any fixed history, cannot give uniform L² contraction. The [last-renewal hidden waiting time](https://github.com/eliottcassidy2000/each-problem/commit/334f6ebc6983117635ca0b8e1209b578a99af3ab) and [exact shell transport](https://github.com/eliottcassidy2000/each-problem/commit/f4fb7573d749584b5bd3aa98967a8008ab713752) motivate replacing those arbitrary packets by one literal founder collision count.

Keep X=1+3Z3, u=(x−1)/3, A(x)=x/4, B(x)=1+3x/2, G_h=A^h B and independent geometric h>=0 with p_h=(1/4)(3/4)^h. T is the corresponding density transfer. Let f_n be the stationary Haar cylinder density at depth n in u, L_n=||f_n||², D_n=L_n-L_(n−1). Let C_m be the normalized collision energy at depth m+1 of the *single founder* x=1 after exactly m independent renewals. This is the ordinary finite-modulus random inverse-address experiment, not the count of increasing physical integer ancestors.

## Exact reduction
For every m>=0,
    C_m = 37 L_(m+1) − 36 L_m,
    D_(m+1) = (C_m−L_m)/37.
Indeed the slope on u of every m-word G_(h1)...G_(hm) is 3^m/(2^m 4^(sum h)). Consequently at depth m+1 changing the initial u=0 to u=1 or u=2 translates the final extra trit by (-1)^m or 2(-1)^m respectively, independent of the word. The first m output digits are independent of the input. Write W for the distribution of the first m digits, necessarily the stationary p_m (contracting maps). In each W-cell the three founder output laws are cyclic permutations of one 3-vector. The Haar-start output is their average, with uniform extra trit and total collision energy L_m.

The degree-one density f_1 on its 3 sites has values 48/37,36/37,27/37 in some order. Its two nonconstant Fourier coefficients have equal modulus squared D_1/2=1/37. Since f_(m+1)=T^m f_1, in every prefix cell the extra-trit vector is the convolution of the founder vector with the reflected/rotated f_1 probability vector. On both nonconstant Fourier modes this multiplies squared energy by exactly 1/37. The DC contribution is L_m. Sum over prefix cells to obtain the claimed identity. No arbitrary test function enters.

## All hidden geometric quotients, not only the last one
For the outer-to-inner clocks i=1,...,m write j=m-i+1 and decompose
    h_i = r_i + 3^j q_i,   0<=r_i<3^j.
The geometric law implies independent r_i and q_i, with q_i geometric of ratio b_j=(3/4)^(3^j). Setting all q_i=0 defines the visible-clock founder law. Let V_m be its collision energy at depth m+1; its first m digits again have law p_m. This is because A^(3^j) fixes every residue of x modulo 3^(j+1). The one extra trit is where it can act nontrivially. In fact
    4^(3^j)=1+3^(j+1) mod 3^(j+2).
Thus increasing h_i by 3^j q_i changes its local output x by −3^(j+1) q_i modulo 3^(j+2). The outer i−1 affine slopes multiply this by 3^(i−1) times a unit congruent to (-1)^(i−1) mod3. In final u=(x−1)/3, the extra trit changes by −(-1)^(i−1)q_i, independent of the visible r's and other hidden quotients. Multiple changes add because their coefficients modulo3 are unchanged.

Hence within every named prefix cell the hidden quotients apply the SAME cyclic convolution (signs of individual shifts may alternate but their multipliers have the same moduli). For a geometric q of ratio b, its nonconstant Fourier multiplier is (1-b)/(1-b zeta_3) up to conjugation, whose squared modulus is (1-b)^2/(1+b+b²). Consequently the exact formula is
    37 D_(m+1) = C_m−L_m = K_m(V_m−L_m),
    K_m = product_(j=1..m) (1−b_j)^2/(1+b_j+b_j²).
The products K_m decrease to a strictly positive limit K_infty=0.1651586916484... (strictly >0.165). For a simple certified lower estimate each factor >=1−3b_j. After j=3, b_4<10^-10 (4^81>10^10 3^81) and b_(j+1)=b_j³, so the tail product >=1−6*10^-10. The first three exact rational factors times this lower estimate exceed 165/1000 by direct cross multiplication. Thus forgetting every independent hidden waiting quotient buys a fixed factor only; this operation alone cannot prove vanishing details. The missing estimate is precisely the extra-trit spread *between visible clock words with the same named prefix*, not one more hidden waiting phase.

As a quantitative implication, L² absolute continuity is equivalent to summability of V_m−L_m over m (positive K bounded above and below). The founder collision energy C_m is nonincreasing iff D_(m+2)/D_(m+1)<=36/37 at every compared step. This is a sufficient tail route, not an established monotonicity theorem.

## Independent exact replay
At m=0..6, C_m truncated at 12 decimal places is 3, 1.494463027043, 1.198235635070, 1.123667397780, 1.090193121560, 1.080391079769, 1.075512033602. The cross-multiplied identity passed each time under the literal modular recurrence:

```js
function push(st){const {nums,den}=st;let N=3*nums.length,M=3*N,idx=new Map(),x=1,xx=[];
 for(let j=0;j<N;j++){idx.set(x,j);xx.push(x);x=x*4%M}
 let b=Array(N).fill(0n),inv2=(M+1)/2;
 for(let i=0;i<nums.length;i++){let bx=(1+3*(1+3*i)*inv2)%M;b[idx.get(bx)]+=nums[i]}
 let D=4n**BigInt(N)-3n**BigInt(N),g=4n**BigInt(N-1),v=0n;
 for(let j=0;j<N;j++){v+=g*b[j];if(j<N-1)g=g/4n*3n}
 let out=Array(N).fill(0n),v0=v;
 for(let j=0;j<N;j++){out[(xx[j]-1)/3]=v;v=(4n*v-D*b[j])/3n}
 if(v!==v0)throw Error("cyclic");return {nums:out,den:D*den}
}
const L=x=>[BigInt(x.nums.length)*x.nums.reduce((s,v)=>s+v*v,0n),x.den**2n];
let st={nums:[1n],den:1n},ct={nums:[1n,0n,0n],den:1n};
for(let m=0;m<=6;m++){
 let next=push(st),[a,b]=L(st),[c,d]=L(next),[e,f]=L(ct);
 if(e*b*d!==f*(37n*c*b-36n*a*d))throw Error(m);
 st=next;ct=push(ct)
}
```

Archive bridges: [hidden Gram clock's silent rows](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-hidden-gram-clock-optimal-zero-cross-column.md) separate hidden directions from their exact range tests; here the last-trit phase has literally two Fourier directions. [Mahler/Collatz carry interface](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/mahler_carry_interface_20261014i.py) reminds one to retain the actual affine multiplier before transporting digit marks. [Cubic-wheel prime-power collision counts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-cubic-wheel-exact-prime-power-collision-count.md) read a collision moment unseen by support alone. Here the visible prefix law is fixed, but the extra digit still carries the entire unresolved stationary detail. No global Collatz convergence claim.
