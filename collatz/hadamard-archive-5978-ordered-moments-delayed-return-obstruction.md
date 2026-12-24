# S5978 — ordered p-adic moment hierarchy and arbitrarily delayed exact return obstruction

[Source: Zsigmondy and prime-power cycle sieve](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_stopping_zsigmondy_cycle_sieve_20261209/README.md). The first normalized 7-adic drift depends on totals and is arrangement-independent. The missing zero-drift case requires higher ordered registers. Here is an exact hierarchy and a renewable obstruction at every precision, with positive legal packet lengths. This rejects certain cyclic words, not all cycles or divergence.

## 1. Exact ordered translation moments

Let p≥5, u=p^h, and suppose synchronization orders o,d have v_p((3/2)^o−1)=v_p(2^d−1)=h≥1. Write λ=log((3/2)^o)/u, μ=log(2^d)/u, p-adic units. A packet of m_i=o a_i odd steps and j_i=d b_i even steps acts on z=n+1 as

z ↦ exp(u L_i) z + 1−exp(−u μ b_i), L_i=λ a_i−μ b_i.

Positive a_i,b_i are literal maximal-run lengths in the prescribed cyclic word. Let A=Σa_i, B=Σb_i and A_i=Σ_(j>i)a_j, B_i=Σ_(j>i)b_j, ℓ_i=λ A_i−μ B_i. The composed slope is exp(u(λA−μB)), depending only on totals, whereas translation is exactly

T=sum_i [exp(u ℓ_i)−exp(u(ℓ_i−μ b_i))].

Hence its coefficient at divided power u^r/r! is Σ_i[ℓ_i^r−(ℓ_i−μ b_i)^r]. For any desired p-adic precision keep the finitely many terms with r h−v_p(r!) below that precision; the omitted terms vanish. This is a complete ordered moment receiver before modular reduction, not a noncommutative correction guessed from mean counts.

Through cubic order (valid mod p^(4h) for p≥5), define C=Σ b_i A_i, S=Σ b_i A_i², R=Σ b_i A_i(2B_i+b_i). Then

T = u μB + u²(λμ C−μ²B²/2)
    + u³(μλ² S/2−λμ² R/2+μ³ B³/6)    mod p^(4h).

The area C is the first ordering register; cubic registers S,R are genuinely different. If A,B divisible p^h and write A=p^h a, B=p^h b, the second normalized return mod p^(3h) is

slope = 1+p^(2h)(λa−μb),
translation = p^(2h) μ(b+λ C).

Thus the identity-slope case requires the actual area C≡−b/λ mod p^h, not just totals. Swapping two adjacent packet types changes C by the determinant of their (a,b) columns up to sign. For a two-type multiset the inversion count realizes every integer between zero and the product of their multiplicities (construct by distributing inversions among a monotone list), so a unit determinant and enough multiplicities supply the whole second-layer residue. This is physical ordering freedom, not two independently chosen carries.

## 2. A literal pair with equal totals AND area but distinct cubic obstruction

Use p=7,h=1,o=d=6, so λ≡4, μ≡2 mod7. Types U=(1,2), V=(2,1) in normalized packet lengths. Two explicit fourteen-letter lists, each with seven U and seven V:
```
W = UUUUUUVVVVVVVU
Z = UUUUUVUVVVVVUV
```
Both have A=B=21,C=259. Their cubic pair (S,R) is (4165,7091) and (4087,7043), giving 2S−R mod7 equal to 0 and4 respectively. Append the SAME packet (a,b)=(126,273) to both. The new totals are A=147=49·3 and B=294=49·6, and C/7≡2 mod7 for each. The append is divisible by7 in both coordinates, so third moments unchanged mod7. Exact modular composition mod 2401 yields
```
W+pad : slope 1, translation 0
Z+pad : slope 1, translation 1372 = 4·7³.
```
Both agree through modulus343, despite the latter having no fixed point mod2401. The slope is real-contracting for these literal lengths; this particular example is not asserted to pass the necessary small-real-gap test. That is repaired in section 3.

## 3. Arbitrarily delayed obstruction: recursive adjacent replay and one common neutralizer

Choose U=(1,1), V=(1,2) or (1,3) so their determinant is a unit and the sum of their normalized slopes λ(a_U+a_V)−μ(b_U+b_V) is a unit; at least one choice works since the two candidate sums differ by μ. At p7 one can use the above U=(1,2), V=(2,1). Let W₁=UV, Z₁=VU and recursively W_(r+1)=W_r Z_r, Z_(r+1)=Z_r W_r. All pairs have **the same literal multiset of packets**, not just equal totals. Let common slope a_r and translation difference δ_r. Direct affine composition gives δ_(r+1)=(a_r−1)δ_r. Initial δ₁ has valuation exactly 2h by the unit determinant, and v_p(a_r−1)=h for every r, since a_r=a_1^(2^(r−1)) and p odd. Thus
```
v_p(δ_r)=(r+1)h
```
exactly. At every desired delayed precision we have an explicit pair of same-count schedules whose affine return maps agree up to that power and differ in the next digit. This is a Thue–Morse/Rule90-style recursively retained mixed bit, obtained by actual packet composition, not by assigning fictional carry states.

For any K>h, EVERY synchronized affine return G(z)=az+b modulo p^K (a≡1,b≡0 mod p^h) admits a single positive synchronized neutralizing packet appended to it. Set a'=a^-1 and choose positive B' satisfying
2^(-d B')≡1+a^-1 b mod p^K.
Then choose positive A' satisfying (3/2)^(o A')≡a'/(2^(-d B')) mod p^K. Both equations are solvable: exact valuation h of each base minus 1 means its positive powers exhaust the principal units ≡1 mod p^h, by LTE and cardinality, and digit-by-digit lifting finds the unique class of exponent mod p^(K−h). Identity is checked by composition. The same positive append to the competing schedule changes its difference by a unit multiplier and preserves all packet-multiset equalities.

Apply with K=(r+1)h+1. One schedule now has identity return modulo p^K, the other is a nonzero translation, so only one passes the local fixed-point test. All lower precision tests agree, exactly. The positive pad exponents may independently increase by multiples p^(K−h); actual total A,B therefore range over two fixed residue classes with arbitrarily large positive values. In the p7 case o=d the real gap B−A log₂(3/2) can be made positive and arbitrarily small by irrational rotation along these progressions. More generally target slope ratio o log₂(3/2)/d is irrational. Thus an arbitrarily small real contraction deficit is compatible with arbitrarily delayed local failure. No claim that any such word is an integer cycle: the neutralized branch passes only this local fixed-point test, and the competing one is rigorously excluded. No finite ORDER truncation of the normalized drift can universally settle return feasibility on this family.

## Replay

Exact cubic check above, plus the following 15 independent full modular recursive neutralizations (h=1..3, r=1..5). For h1,r2, K4, common pad=(106,169), the neutral map is identity mod2401 while competitor translates by1029=3·343. At h3,r5 the observed first differing modulus is 7^19. One never needs to form the exponentially large ordinary integer iterates.

```js
function mod(a,M){return (a%M+M)%M}
function inv(a,M){let [x,y,u,v]=[a,M,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}if(x!==1n)throw Error("inv");return mod(u,M)}
function pow(a,e,M){let r=1n;while(e){if(e&1n)r=r*a%M;a=a*a%M;e>>=1n}return r}
function compose(g,h,M){return [h[0]*g[0]%M,mod(h[0]*g[1]+h[1],M)]}
function logUnit(base,z,p,h,K){
 let d=0n,P=1n;for(let i=0;i<K-h;i++){let Q=p**BigInt(h+i+1),found=false;
 for(let t=0n;t<p;t++)if(pow(base,d+t*P,Q)===z%Q){d+=t*P;found=true;break}
 if(!found)throw Error("digit");P*=p}return d||P}
for(let h=1;h<=3;h++)for(let n=1;n<=5;n++){
 let p=7n,K=(n+1)*h+1,M=p**BigInt(K),d=6n*p**BigInt(h-1),q=pow(3n*inv(2n,M)%M,d,M),u=pow(inv(2n,M),d,M);
 function packet(a,b){let v=pow(u,b,M);return [pow(q,a,M)*v%M,mod(1n-v,M)]}
 let U=packet(1n,2n),V=packet(2n,1n),W=compose(U,V,M),Z=compose(V,U,M);
 for(let i=1;i<n;i++)[W,Z]=[compose(W,Z,M),compose(Z,W,M)];
 let A=inv(W[0],M),tt=mod(1n+A*W[1],M),b=logUnit(u,tt,p,h,K),a=logUnit(q,A*inv(tt,M)%M,p,h,K),pad=packet(a,b);
 let g=compose(W,pad,M),g2=compose(Z,pad,M);if(g[0]!==1n||g[1]!==0n||g2[0]!==1n||!g2[1]||g2[1]%(p**BigInt(K-1)))throw Error("not exact");
 console.log(h,n,K,String(a),String(b),String(g2[1]));
}
```

Three historical roots: S5975 translation-voltage parity and uncompressed Moore contact obstruction, S5971 arbitrary-depth 3-adic inverse isometry (here prime7 with both principal-unit slopes), S5965 voltage group-ring folding before scalar evaluation. Fermat S6094 cheap return tariff distinguishes actual cost from modular feasibility; Cauchy's Lucas prime-power filtration and Heraclitus's growing leading-layer support are complementary finite-precision hierarchies; the Thue–Morse doubling connects the user's Sierpinski/Rule90 themes. The result addresses exactly the source's missing order-sensitive higher drift but leaves open all unsynchronized cycles and global arithmetic realization.
