# S198 — all-residue physical source rays have a sharp height density

2026-12-23 | Littlewood chronological archive pass63

Source: [S198 mixed-modulus source-pair coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/source-pair-modular/mixed-modulus/PROOF.md), [fixed unit interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/source-pair-modular/strong-source-interface/STRONG_SOURCE_INTERFACE.md). The source gives actual two- and three-Hamilton-cycle families meeting every admissible residue modulo every modulus, but not exact coverage. We price their physical addresses by height, give explicit density constants and prove joint odd-residue and height asymptotics. The observation complements peer S6009's address-pair asymptotic and S78's joint residue mixing.

## 1. Binary radical reversal is the missing height coordinate

Write n=L−1 odd (even L≥2), and f(n)=g(n+1) for the inherited gadget:
f(0)=1, f(2x+1)=f(x), f(2x)=f(x)+x+(x mod2). The two exact physical count families are

    H_c(n)=c(n+1)+5 f(n)−2,    c=13 (C2), c=14 (C3).

Use s binary positions, padding with leading zeros if necessary. Let b_i be bit i, 0≤i<s. Iterating the recurrence literally gives

    f(n)=1+sum_(i:b_i=0) [floor(n/2^(i+1))+b_(i+1)],   b_s=0.

Consequently put u=n/2^s and v=sum_(i=0..s−1)(1−b_i)2^(−i−1). Then

    |f(n)−n v| ≤ s+1.

Since b_0=1, v lies in [0,1/2); it is complemented binary radical inversion, not an independent coordinate at finite s. The high and low ends of the binary address asymptotically separate. Split s into two nearly equal parts, keep high k bits of u and low s−k bits of v. Under uniform odd n in [0,2^s), these truncated coordinates are exact independent uniform grids in [0,1) and [0,1/2). Their differences from u,v are O(2^(−s/2)). Thus H_c(n)/2^s differs uniformly from the product read u_0(c+5v_0) in this grid by O_c(2^(−s/2)+s/2^s).

## 2. Exact leading presentation density and a coverage obstruction

Let A_c(X) count odd addresses n≥1 with H_c(n)≤X, each physical address once regardless of collisions. Choose 2^s just greater than X/c, so every counted n lies in [0,2^s), 2^s=Theta_c(X), and t=X/2^s≤c. On the independent grids count product values ≤t by integrating each row in u_0. The continuous measure under independent U uniform[0,1], V uniform[0,1/2] is

    P(U(c+5V)≤t)=2 ∫_0^(1/2) t/(c+5v) dv
                 =(2t/5) ln(1+5/(2c)).

Rounding u_0 on each row costs O(2^(−k)); right Riemann sums in v_0 cost O(2^(−s+k)) since the row threshold is monotone Lipschitz. The uniform height error shifts the threshold by O(2^(−s/2)+s/2^s), changing area by at most that error times a fixed constant. Multiply by the 2^(s−1) addresses. This proves

    A_c(X) = (X/5) ln(1+5/(2c)) + O_c(sqrt X).

The absence of a log-periodic leading coefficient comes from allowing *all* shorter addresses with leading-zero padding. Restricting to exactly one bit length would alter the integration interval. The constants are C13≈0.03517813329 and C14≈0.03286061026. Hence the two families, although jointly covering every admissible residue in each cycle class separately, have combined distinct integer support at most (C13+C14)X+O(sqrt X). They cover **at most 13.6078% of odd integers** asymptotically by this address bound alone; at least 86.39% of odd targets are missed by this particular union. Actual collisions can only increase the omitted fraction. This is an explicit height-based obstruction for these very families, not all C2/C3 graphs.

## 3. Odd modular law survives height selection on named addresses

For an odd modulus q, retain the state (n mod q, f mod q, parity n). The append-bit maps are invertible on the q² residue coordinates from every specified old parity to the specified new parity. To prove mixing, use the same even-state coordinates as peer S78 (f is odd):

    x=n/2, y=(f−1)/2−x.
    A=append 0: (2x,y).
    B=append 10: (4x+1,y−x).

All fractions below are in Z/qZ. This pair generates transitive actions on even states: C=B A^(−2) sends (x,y)→(x+1,y−x/4). D=A B A^(−1) B^(−1) sends (x,y)→(x+1,y+(x−1)/8). Then D C^(−1) fixes x and at x=0 translates y by −1/2, a unit mod every odd q. Use C to move x to0, this translation to set y, then C to shift back. All inverse permutation maps can be replaced by their positive powers on the finite ring. From an odd state append0 reaches the even class; from even append1 bijects to odd states. Hence the complete all-bit Markov chain is irreducible. It is aperiodic since A fixes x=0 on the even layer. Its stationary law is uniform over q² residues times the two parities: for each new parity, one append maps each old parity layer bijectively onto it. The elementary finite Markov-chain convergence therefore gives exponential mixing for each fixed q (no uniform-in-q rate is claimed).

Now split s into high and low blocks each length floor(s/3), and a growing middle. Condition on arbitrary high and low blocks, with bottom bit1. The middle is uniformly random; its residue state mixes to uniform, uniformly over the finitely many initial states. Every prescribed suffix is again a bijective residue map from each predecessor parity; the first suffix bit sets parity, so the final residue distribution remains uniform q² up to the same error. The two boundary blocks determine u,v up to O(2^(−s/3)); repeat the height-grid comparison with these boundary approximations. For each fixed odd q and residue r,

    #{n odd: H_c(n)≤X, H_c(n)≡r mod q}
       = C_c X/q + O_(c,q)(X^(1−δ_q))

for some δ_q>0 (minimum of 1/3 and the fixed mixing exponent divided by 3 log2 suffices, or any smaller positive value). Indeed 5f+c(n+1)−2 maps uniform q² to uniform q because gcd(c,5)=1, and the probability of the boundary strip tends to zero at power rate. This is a joint height/residue theorem for actual addresses, stronger than mere residue attainability. It does not prove even-modulus uniformity, a modulus growing with X estimate, or uniformity of distinct H after quotienting by collisions.

## 4. Finite replay and links

The code below evaluates exact physical count formulas up to X=10^7 and separately counts distinct output values, verifying the numerical density constants without conflating multiplicity. At 10^7: c13 351777 addresses vs338991 distinct; c14 328605 addresses vs317283 distinct. The small discrepancy between address count and C_c X is a finite observation; proved O(sqrt X), not a claim of bounded error.

S191 random-score versus S197 self-converse path-weight concentration warn that sampling matters; S195 binary stationary inverse supplies the radical-reversal recurrence, and S192 boundary laws distinguish leading and trailing bits. Peer S6009's X log X pair census and S438's named-score fibre TV→1 show different multiplicity geometries. With this physical model the odd residue bias disappears at fixed modulus after height selection, unlike the S228 linked singular register and S75 product seam mod5 bias. None of those observations resolves distinct-integer collisions or universal prime coverage.

```js
function f(n){if(!n)return 1;let x=Math.floor(n/2);return n%2?f(x):f(x)+x+x%2}for(const c of [13,14]){let C=Math.log(1+5/(2*c))/5;let rows=[];for(const X of [10000,100000,1000000,10000000]){let a=0,set=new Set();for(let n=1;n<=(X+2)/c;n+=2){let H=c*(n+1)+5*f(n)-2;if(H<=X){a++;set.add(H)}}rows.push({X,a,distinct:set.size,error:a-C*X,scaled:(a-C*X)/Math.sqrt(X)})}console.log({c,C,rows})}
```
