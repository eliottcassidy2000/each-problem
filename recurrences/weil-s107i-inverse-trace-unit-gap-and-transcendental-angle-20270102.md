# S107i: inverse-trace gap decoder, exact -1 classification and 64-bit +1 obstruction

Actual archive [S107i](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb) has a 281-line script and 101-line output. It interprets the damped correction to tribonacci powers as a transition at 7 and 21, with the trace counting returns. The trace interpretation is valid, but no restriction on tournament Hamilton counts follows from it. The actual complex angle is 124.689 degrees (not the prose's 108.5). Here is an exact discrete register behind the spiral.

Let τ>1, σ, σbar be roots of x³−x²−x−1, S_n their Newton sums at any integer n, U_n=S_(-n). Let e_n=S_n−τ^n. Vieta gives

    τ^n e_n=U_n−τ^(−n).

Indeed 1/σ^n=τ^n σbar^n. Since U_0,U_1,U_2=(3,−1,−1), with recurrence U_(n+3)=−U_(n+2)−U_(n+1)+U_n, U_n is odd for every integer n. Thus the rescaled error lies strictly below a uniquely marked odd integer, and |e_n|≥τ^(−n)(1−τ^(−n)) for n>0. Its sign is the sign of U_n. This is sharper than the naive degree-three norm bound, and does not say every spiral phase attains this scale.

## Exact negative unit and a huge positive-unit exclusion

**Theorem:** U_n=−1 for positive n iff n∈{1,2,5}. Moreover U_n=+1 for positive n implies

    n ≡ 371392973725879887647 (mod 2^70).

So no positive +1 occurs below 371392973725879887647, and for every 6≤n below this cutoff, |e_n|≥τ^(−n)(3−τ^(−n)). The +1 statement is a finite-precision exclusion, not an all-height classification.

Proof: C is the companion matrix [[1,1,1],[1,0,0],[0,1,0]], with det 1; C^4≡I mod2 because its characteristic polynomial is (X+1)^3 mod2. Thus C^(−2^b)−I is entrywise divisible by 2^(b−1) for b≥2. For U_(a+mt) with m=2^b use the binomial expansion of C^(−a)(I+B)^t, B=C^(−m)−I, with coefficients c_j=tr(C^(−a)B^j); v₂(c_j)≥(b−1)j. For integral t,u, v₂(binom(t,j)−binom(u,j))≥v₂(t−u)−floor(log₂ j): apply Vandermonde and binom(d,i)=d/i·binom(d−1,i−1). The same bounds extend continuously to Z₂.

For m=8, direct U_a for 0≤a<8 are 3,−1,−1,5,−5,−1,11,−15. The c_1 coefficients for these eight a are divisible by 8, while c_j divisible by 4^j for j≥2; hence U modulo 8 fixes the three −1 branches a=1,2,5 and the sole +1 branch a=7. For a=1,2,5, respectively c_1=(24,−40,−104) and c_2=(224,128,32). Thus v₂(c_1)=3, c_2 valuation ≥5, and all terms j≥2 after subtracting two input values have valuation >3+v₂(t−u). This proves v₂(U_(a+8t)+1)=3+v₂(t) for t≠0 and closes −1 at all heights.

For +1, a=7 mod8, split by mod16: a=7 has U_a−1=−16 and c_1=2176 at m16 (higher c_j≥3j), excluding that branch mod32. At m32,a=15 we have U_a−1=64 and c_1=−597248 (higher c_j≥4j), excluding it mod128. Remain n=31 or 63 mod64. The latter is parameterized n=−1+64t starting at U_(-1)=1. At m64 the first two c_j for a=−1 are 186203648 and 127329898966857728, of valuations 9 and 11. For a=31 they are 6132483078656 and 1976814437315969300480, also valuations 9 and 11; U_31−1=−2048. With higher c_j≥5j, both branches divided by 2^9 are isometries of Z₂ onto Z₂ (a unit linear term plus a strictly contracting nonlinear term). For a=−1 the unique root is t=0, hence no positive n there. For a=31 there is a unique 2-adic root t=β and exact difference valuation 9+v₂(t−β). This does NOT prove β is not a nonnegative integer. The certified lift β mod2^64=0x50887397847c379c=5803015214466873244 gives the stated n obstruction.

Replayed 3000 valuations on the three negative branches and the following exact modular root computation (no floating-point recurrence):
```js
const MOD=1n<<80n,C=[[0n,1n,0n],[0n,0n,1n],[1n,-1n,-1n]];
function mul(A,B){return A.map((row,i)=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)%MOD))}
function tr(n){let X=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],B=C;
 for(;n;n>>=1n,B=mul(B,B))if(n&1n)X=mul(X,B);
 return X.reduce((s,x,i)=>s+x[i],0n)}
let t=0n;
for(let b=0;b<64;b++){
 const m=1n<<BigInt(b+10);
 if((tr(31n+64n*t)-1n)%m!==0n)t+=1n<<BigInt(b);
 if((tr(31n+64n*t)-1n)%m!==0n)throw Error(b);
}
console.log(t.toString(16),(31n+64n*t).toString());
```

## Transcendental angular normalization, Cassidy comparison

θ=arg σ in (0,π) has θ/π transcendental. First σ/σbar cannot be a root of unity: the irreducible cubic admits a splitting-field automorphism sending σ to τ and hence σbar to a nonreal root; the transformed quotient has modulus τ^(3/2)>1. So θ/π is irrational. If it were algebraic, the Gelfond–Schneider theorem applied to (-1)^(θ/π)=e^(iθ)=σ/|σ| (algebraic nonzero, chosen branch arg(-1)=π) is a contradiction. This is an exact transcendental *angle normalization*, unlike the numerical closeness of the algebraic amplitude |σ|^19=τ^(−19/2)=.0030607671168888 to the proposed Cassidy epsilon .00306086045 (difference about 9.33·10^−8). No equality or transcendence of the proposed Cassidy epsilon follows.

The source's comparison of 21 with the quiet last negative unit is now literally true for this inverse trace: n=5 is the last negative unit by the proof above, not merely by looking at its plot. It does not prove the Chan–Pak forbidden-value theorem from tribonacci. The positive-unit branch remains open at unlimited precision.
