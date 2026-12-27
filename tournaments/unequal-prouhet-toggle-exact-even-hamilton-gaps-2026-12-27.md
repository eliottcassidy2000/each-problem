# Opposite unequal reflection toggles realize every exact even Hamilton gap with arbitrary protected low odd-cycle counts

Use the [reflected Prouhet gadget](https://github.com/eliottcassidy2000/each-problem/commit/2fa4a83221f784e99cb26264ec167abc6290d199). For every odd k>=3 and every even integer d, there exist two strong one-apex tournaments of the same order having exactly equal c_3,c_5,...,c_k, different c_(k+2), and Hamilton path counts differing by exactly d. In particular d=0 gives exact fixed-H collisions with arbitrarily deep matched initial odd-cycle profiles, while d=2 gives consecutive odd H values in such a fiber of protected low counts. It does not assert all H values occur nor find small witnesses uniformly in k.

## Exact single-toggle response

Let E and O be the gadget with ones at even and odd subset sums of k superincreasing steps d_i. The endpoint reflections agree on the pair-distance polynomial. Define C=Π(2^d_i−1), length L=1+Σd_i, and ΔP(z)=Π(1−z^d_i). For odd k, reverse(E)=O, hence the reversed one-polynomial difference is −ΔP. In a context X (prefix) and Y (suffix), write R_X(z), Z_Y(z) for the reversed ones and forward zeros polynomials, respectively. The exact pair polynomial change is
S_(XEY)(z)−S_(XOY)(z)=ΔP(z)[1/(1−z)−R_X(z)−Z_Y(z)].
This follows from the internal pair cancellation and the two crossing seam products. Since one-apex odd-cycle packs have at most one cycle, the Rédei–Berge count is H=1+S(2)+S(0): summing the even binomial coefficients in each pair interval gives (2^e+1_{e=0})/2. Therefore
ΔH=C[1+R_X(2)+Z_Y(2)]+1−R_X(0)−Z_Y(0).
The exterior-independent low coefficient cancellation from the earlier proof still holds exactly.

## Two unequal toggles and exterior arithmetic

Choose two gadgets with the same odd k, but steps d_i=2^i for gadget 1 and d_i=3^i for gadget 2, i=0,...,k−1. Then L_1=2^k, L_2=(3^k+1)/2 are both even, and C_1,C_2 are coprime: gcd(2^(2^i)−1,2^(3^j)−1)=2^gcd(2^i,3^j)−1=1. Also 3|C_1 but 3 does not divide C_2. Compare
W_+=X E_1 U O_2 Y,
W_−=X O_1 U E_2 Y,
where the separator U has length g (choose all zeros, for example). Put A=R_X(2), B=Z_Y(2). Telescope by toggling gadget 1 forward while gadget 2 is E_2, then gadget 2 backward while gadget 1 is E_1. By the preceding exact law,
ΔH = C_0 + α A + β B − (A mod 2) + (B mod 2),
where C_0 is the integer gap with X,Y empty, and
α=C_1−C_2 2^(L_1+g),     β=C_1 2^(L_2+g)−C_2.
Here A(0)=A mod2 and B(0)=B mod2 are the two endpoint reads. The constants absorb the unchanged separator and gadget components. C_0 is even because H is odd on every tournament. Since C_i<2^(L_i−1), α<0<β.

We can choose g with gcd(α,β)=1. Any common prime q is odd (both are odd); neither C_i can vanish mod q, because they are coprime. The defining two congruences imply q divides both
K=C_1^2 2^L_2−C_2^2 2^L_1
and
2^(L_1+L_2+2g)−1.
K≠0 because C_i are odd and L_1≠L_2. Let J be the lcm of the multiplicative orders ord_q(2) for the finitely many odd prime divisors of K (J=1 if there are none). Select g>=0 such that (L_1+L_2)/2+g ≡ 1 mod J. Then any common q has ord_q(2)|2, forcing q=3, but 3|C_1 and 3∤C_2 exclude even α divisible by 3. Hence gcd is one.

To achieve any even d choose A,B both positive EVEN integers, so the endpoint correction vanishes. Bezout solves α(A/2)+β(B/2)=(d−C_0)/2; shifting the integer solution by positive multiples of (β,−α) makes both coordinates positive without changing the equation. Encode A as the usual most-significant-bit-first prefix X and B's bits in reverse order, complemented, as suffix Y. Then X begins 1, Y ends 0, giving two strong tournaments. The words have the same length because each gadget pair does. Every earlier odd-cycle count c_3,...,c_k is identical by the protected-moment property on both toggles. Meanwhile Δc_(k+2)=2^binom(k,2)−3^binom(k,2)≠0. This last fact even certifies nonisomorphism when d=0.

## Literal order-50 witness with one protected cycle count

For k=3 a smaller odd-step family (1,3,5) works directly, with first gadget steps (1,2,4). No separator needed. Their Mersenne products and lengths are (45,8) and (217,10). Exact equation:
ΔH=−1852−55507 A+45863 B−(A mod2)+(B mod2).
Use A=30526, B=36945 (an odd suffix coordinate is allowed in this explicit equation). Prefix X=111011100111110, suffix Y=0111010111110110. The two 49-letter words, plus the apex, give strong order-50 boards:

```
1110111001111101001011001010100010111010111110110
1110111001111100110100110001010100111010111110110
```

H_+=295650922060363, H_−=295650922060361, exact difference 2. Their triangle counts agree and c5 differs by 8−15=−7. The equality of count c3 does not imply the orders of all other cycle lengths agree.

Direct replay for any binary word (no large path enumeration):
```js
function H(w){let r=0n,s=0n,adj=0n,prev='0';
 for(let c of w){if(c==='0'){s+=r;if(prev==='1')adj++}
 r=2n*r+BigInt(c);prev=c}return 1n+s+adj}
const w1="1110111001111101001011001010100010111010111110110",w2="1110111001111100110100110001010100111010111110110";
for(let w of [w1,w2]){
 let ones=0,tri=0,five=0n;
 for(let i=0;i<w.length;i++)if(w[i]==='1')for(let j=i+1;j<w.length;j++)if(w[j]==='0'){tri++;let r=j-i-1;five+=BigInt(r*(r-1)/2);}
 console.log(w.length,H(w).toString(),tri,five.toString());
}
```

Archive bridges: [Prouhet gcd marks](https://github.com/eliottcassidy2000/math/commit/f4e9ef1f3890bfb38acb2e52f7bd906ff9838e0c) guide the coprime pair; [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) explain why identical toggles are too rigid; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) is the physical seam; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) warns against exact coverage from residues. Here the actual ΔH is controlled integrally, but the base height itself remains uncontrolled.
