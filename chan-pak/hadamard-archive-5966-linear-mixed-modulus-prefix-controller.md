# S5966 — linear mixed-modulus tagged prefix compiler

The [historical tagged residue and height theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tagged_residue_and_height_20261209/README.md) programs protected 41/43 seams by separated tag groups and repeated isolated dyadic pairs. Its dyadic correction costs O(m r(r+tau)) bit positions for M=2^r m, tau=ord_m(2). The [historical fixed-prefix clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fixed_prefix_exact_gap_20261209/README.md) uses a quadratic-in-m finite permutation search for the odd part. Combine Fermat's recent scaled-unitary Fourier carry with a powered commutator in the actual odd affine group.

**Theorem.** For M=2^r m, m odd, r>=2, every high binary prefix P and every even residue D mod M have a fixed-width suffix giving A=0 mod M and C(A)=D mod M, with width O(m(tau+r)). Here C is the source's binary pair tariff. For purely dyadic M one may instead use precisely 4r−2 suffix bits, independent of P. This is a literal suffix of the original address, not a modular solution in abstract variables. Applying it to the protected 41/43 seam gives a compatible residue with only one small fixed flank B<=8, and O_M(sqrt X) upper and lower real brackets; dyadic modulus dependence is O(M^4 sqrt X), for sufficiently large X. Not an exact integer landing theorem.

## 1. Recover inversion and pair tariff from one another
Let f be the inversion read of the historical fixed-prefix clock. Each 1 bit contributes a weighted pair to either a later 0 (f) or a later 1 (C); weights are 2^(d−1)+[d=1], distance d. Summing all later positions yields exactly
f(A)+C(A)=A−[A odd].
Thus f and C can be exchanged once the address and last bit are kept. C(2A)=C(A), C(2A+1)=C(A)+A+[A odd]. For a concatenation A=2^k t+v, its C value is C(t)+C(v)+t rev_k(v)+[t odd][v starts with 1], so a high word t=0 mod M (even) contributes only its retained C(t), regardless of the low suffix.

## 2. Powered commutators replace the large odd-state BFS

Append 1 to the arbitrary high prefix. Work modulo odd m on odd binary addresses t, with x=t+1 and f the inversion read. The words 1,01,001 act as
B:(x,f)->(2x,f), A:(x,f)->(4x−2,f+x), D:(x,f)->(8x−6,f+3x−2).
The zero-length-mod-tau words C0=A B^(−2), F0=D B^(−3) have action
C0:(x,f)->(x−2,f+x/4), F0:(x,f)->(x−6,f+3x/8−2),
where all binary words append MSB-first, composition rightmost first; B negative powers are just enough consecutive ones mod tau. These words have lengths at most L=tau*ceil(3/tau), multiples of tau. Each map has order dividing m, by summing an arithmetic progression (m odd), so its negative powers can be implemented with nonnegative exponent <m.

First use a power of C0 to select x=1 (every x possible since 2 is a unit). We want f=−1−D mod m so odd t≡0 mod m implies C(t)=D. The key new higher-power translations, both fixing x, are
```
E_k = C0^(3k) F0^(−k):  delta f=(3kx+9k²+13k)/8
Z_j = F0^j C0 F0^(−j) C0^(−1): delta f=3j/4.
```
Derive E_k by summing the shifted arithmetic progressions for each affine gate; Z_j is the j-th commutator of a central translation, checked directly from the two affine maps. Unlike repeating a literal commutator j times (which would pay m for each inverse), these expressions use only a constant number of modular powers.
Write m=3^a q, gcd(q,3)=1. Choose k≡0 mod q and E_k to correct the f target mod 3^a; its polynomial in k has derivative (3x+18k+13)/8 a unit mod3, and is bijective mod3, so Hensel lifting covers every class. It contributes zero mod q. Then choose j≡0 mod3^a to correct the remaining target modulo q, where 3/4 is a unit. Both parameter choices are CRT-literal. There is no need to precompute m² state routes. Total at most seven C0/F0 powers, each <m, all lengths multiples of tau. Pad with B^tau (identity on odd register) to exactly 7mL bits. Append r zeros. The result t is zero mod M, and C(t)=D mod m is unchanged by those zeros. If m=1 one may omit the odd stage; for a uniform formula take tau=1 and the same dummy prefix padding.

## 3. A whole dyadic controller repeated only once per odd phase

The [scaled-unitary lemma S6055](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8) applies directly to C(v)/2: bit arrival low-first increments by the new bit times the weighted previous bits, adjacent and distance-two weights 1, distance d>=3 weight 2^(d−2). At conductor 2^j only the past j+1 bits matter; the two columns sharing successors differ in oldest coefficient 2^(j−1), hence orthogonal. The character transition has M* M=(1/2)I. Starting from any pinned history and ending with any deterministic terminal suffix, t_free free bits give character bound 2^((j+1−t_free)/2). Summing over all nontrivial conductors j<=r−1, with 2^(j−1) characters each, gives a sum <1 at t_free=W=3r−2. Therefore any even C(v) residue mod 2^r is attainable by W free bits. This holds even when the initial low bits are pinned to zeros and the high prefix deterministic; no random assumption needed.

Let ell be the smallest multiple of tau at least W+r+1. Form a width-ell word U consisting of a W-bit v, r+1 zeros below it and enough leading zeros. Concatenate exactly m copies of U to form a single word w. The low end of w is divisible by 2^(r+1). The m copies are congruent in address mod m, so w=0 mod m. Every within-copy C contribution sums to m C(v), and every pair of copies has the SAME cross-residue mod m: the factor 2^ell=1 makes their exponent separation irrelevant there. Since binom(m,2) divisible by odd m, C(w)=0 mod m. At the dyadic modulus every between-copy gap is >=r+1, killing all cross terms, so C(w)=m C(v) mod2^r. Choose C(v) to correct D−C(t) (multiplication by odd m invertible). This proves a single repeated *whole* dyadic packet, rather than m copies for each of r separate dyadic pair types. Finally append w to t; t≡0 mod M eliminates all mixed C terms. Both required reads hold.

Exact suffix width with the displayed uniform padding:
```
1 + 7m*tau*ceil(3/tau) + r + m*ell,
ell=tau*ceil((4r−1)/tau).
```
Thus width O(m(tau+r)); note tau can be large. For m=1 the cleaner proof is pin the last r bits zero, leave 3r−2 middle bits free, and use P as deterministic high suffix in the same Fourier bound. Directly gives width 4r−2 and C target, A=0 mod2^r.

Construction can use finite-state reachability for v; there is no polynomial-in-bitlength guarantee. Tests below use brute force only at small r. The odd control can solve k,j by CRT/Hensel rather than scanning their residue classes. The width gain is a physical guarantee, not a statement of shortest code.

## 4. One small flank suffices, and the real bracket uses the SAME words

Protected seam H_sigma(A,B) as in source. With A=0 mod M and A even, H≡h+78B−15 C(B)−6[B odd]−15D mod M. Choose h=41 or43 according to the target residue modulo3 if needed. If 5|M choose B in {0,2,4,6,8} to set H mod5 (78B≡3B, C term zero); otherwise B=0 suffices. For any permitted odd N, the congruence 15 D≡h+78B−15C(B)−N mod M has an even solution, because gcd(30,M) divides the RHS. Replace modulus by lcm(M,4) if r<2. Thus only one variable flank and the same protected physical switch suffice; no nondegenerate norm selection across multiple charts is required.

For absolute placement keep B fixed. Write W_total for the suffix width, K=2^W_total. Every positive prefix y has a matching z in [Ky,K(y+1)), z=0 mod M, C(z)=D. Take T=power of2 in [sqrt X,2sqrt X), and A=Tz. This preserves C(z) by the appended zeros and address congruence. H=h+78B−15C(B)+(57+120B)Tz−15C(z) (B even). In the range 0<z<=T, this is strictly increasing with z, since the maximum drop from the C term is 15T. For sufficiently large X the first prefix gives H<X and a prefix around X/((42+120B)TK)+2 gives H>X, still z<=T. Bisection over prefixes yields upper/lower bracket of O((57+120B) K sqrt X) since consecutive z differ by at most 2K. An exact equality can be retained and the strict brackets obtained from the neighboring prefixes. In the purely dyadic case K=2^(4r−2), so explicit polynomial O(M^4 sqrt X), as opposed to the old quadratic width. The actual words may be taken canonical, so if a flank is nonempty the outermost contact is a return to the old apex (or its dual); the original strong core and these returns keep the boards strong. No claim that increasing M with X forces equality; K grows with the requested precision.

## 5. Replay

7,560 full mixed-controller tests across m=1,3,5,7,9,13,15,21,25,27, r=2..5, every admissible even D, prefixes 1 and 101101. Each tests exact address, C and fixed physical width. All passed. This directly verifies the odd powered commutator and the whole repeated dyadic packet, not just marginal modular solvability.

```js
const mod=(x,m)=>((x%m)+m)%m;
function ord(m){if(m===1)return 1;let a=2%m,r=1;while(a!==1){a=2*a%m;r++}return r}
function read(s,M){let A=0,C=0;for(let c of s){let b=+c;C=(C+b*(A+A%2))%M;A=(2*A+b)%M}return [A,C]}
function build(P,r,m,R){
 let M=2**r*m,tau=ord(m),L=tau*Math.ceil(3/tau),s=P+"1",used="";
 let Cword="1".repeat(mod(-2,tau))+"01",Fword="1".repeat(mod(-3,tau))+"001";
 const pow=(w,k)=>{used+=w.repeat(mod(k,m))};
 let [A,c]=read(s,2*m),x=mod(A+1,m),f=mod(A-1-c,m);
 if(m>1){
  let k=mod((x-1)*((m+1)/2),m);pow(Cword,k);
  let cur=read(s+used,2*m);f=mod(cur[0]-1-cur[1],m);
  let goal=mod(-1-R,m),ma=1;
  while(m/ma%3===0)ma*=3;let q=m/ma,inv8=0;
  while(mod(8*inv8,m)!==1)inv8++;
  let k2=-1;for(let k=0;k<m;k++)if(k%q===0&&mod(f+(3*k+9*k*k+13*k)*inv8-goal,ma)===0){k2=k;break}
  if(k2<0)throw Error("E");
  pow(Fword,-k2);pow(Cword,3*k2);
  cur=read(s+used,2*m);f=mod(cur[0]-1-cur[1],m);
  let a=-1;for(let j=0;j<m;j++)if(j%ma===0&&mod(f+6*j*inv8-goal,m)===0){a=j;break}
  if(a<0)throw Error("Z");pow(Cword,-1);pow(Fword,-a);pow(Cword,1);pow(Fword,a);
  if(used.length%tau||used.length>7*m*L)throw Error("length");
  let check=read(s+used,2*m);if(check[0]%m||mod(check[1]-R,m))throw Error("odd");
 }
 s+=used+"1".repeat(7*m*L-used.length)+"0".repeat(r);
 let [a0,c0]=read(s,M);if(a0!==0||mod(c0-R,m))throw Error("odd reset");
 let W=3*r-2,ell=tau*Math.ceil((W+r+1)/tau),g=-1;
 for(let j=0;j<2**r;j+=2)if(mod(c0+m*j-R,2**r)===0){g=j;break}
 let V=null;for(let z=0;z<2**W;z++){let v=z.toString(2).padStart(W,"0");if(read(v,2**r)[1]===g){V=v;break}}
 if(V===null)throw Error("dyadic");
 let block="0".repeat(ell-W-r-1)+V+"0".repeat(r+1);
 s+=block.repeat(m);let q=read(s,M);
 if(q[0]||q[1]!==mod(R,M)||s.length-P.length!==1+7*m*L+r+m*ell)throw Error("joint");
}
let ct=0;
for(let m of [1,3,5,7,9,13,15,21,25,27])for(let r=2;r<=5;r++){
 let M=2**r*m;for(let R=0;R<M;R+=2)for(let P of ["1","101101"]){build(P,r,m,R);ct++}
}
console.log(ct); // 7560
```

## Archive and collaborative bridges
- [S5960 arbitrary-flank inverse](https://github.com/eliottcassidy2000/each-problem/commit/05aab109b790cf1dbe8fa7e8c8c200ddd3c568ba) gives literal split reads and exact in-family inverse. Here the same tariff is programmed at all moduli with one fixed small flank.
- [S5962 sevenfold mesh](https://github.com/eliottcassidy2000/each-problem/commit/871a74b4eda6fb225c191c55e2f789faffc8698e) uses the historical joint suffix compiler; this new faster compiler plugs directly into that proof via f+C=A−parity, improving its modulus width too.
- [S5965 Frobenius voltage fold](https://github.com/eliottcassidy2000/each-problem/commit/1017d840f92c0500533db32f7c3164c723429a6a): assemble physical repeated packets before reducing the odd and dyadic cross-terms; collapse only the truly neutral coordinate.
- Fermat S6061 and S6055 provide the genuine uniform Fourier estimate on dyadic pinned boundaries. The present result extends its physical width reduction to mixed moduli using a whole neutral packet and the powered odd commutator. Cauchy's S295 continuation quotient and Kaczynski S225 prime likelihood separation are complementary distinctions between joint state reachability and a marginal classifier. The exact absolute target is still a separate question.
