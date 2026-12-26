# Quantitative Collatz residue steering with a common two-bit clock

This extends the archive's [full profinite certified-phase density theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/collatz-certified-phases-full-profinite-density.md), which uses finite-group translation words of unspecified length. For the user's finite-seed/nonperiodic-counterexample and universality direction, here is a uniform quantitative obstruction to residue-only escape certificates, not a proof or disproof of Collatz.

Use shortcut T(x)=x/2 on even x and (3x+1)/2 on odd x. For every m>1 coprime to 6, any start residue and any desired final residue mod m can be connected by a word of exactly 2r shortcut bits with exactly r odd bits, each two-bit block 10 or 01, where
```
L = ceil(log_4(m))+1,
rho = cos(pi/7),
r = L [ceil(log(2m)/(-log rho))+1].
```
Thus r=O(log² m). More precisely the number of such words for *each* named endpoint is between 2^(r-1)/m and 3·2^(r-1)/m. The input/output modular calculation is a formal branch composition, and actual positive lifts require the separate dyadic input guard, supplied below.

## Exact equal-clock mixing

Both blocks have slope a=3/4, while their constants are 1/4 (10, odd then even) and 1/2 (01, even then odd). A fair independent block word has endpoint equal to a common affine translate of
```
(1/4) sum_{j=0}^{r-1} B_j a^j  mod m,
```
where the B_j are independent fair bits. Its finite Fourier coefficient at nonzero frequency ξ has absolute value product_{j<r}|cos(pi t_j/m)|, with t_j the centered residue of ξ·4^(-1)·a^j. The t_j satisfy 4t_{j+1}≡3t_j mod m. They are all nonzero as both 3 and4 are invertible mod m.

In every run of L consecutive factors, at least one |t_j|≥m/7. Otherwise every difference 4t_{j+1}−3t_j has absolute value <m, hence is literally zero. Along L consecutive factors this gives 4^(L-1)|t_first, impossible since |t_first|<m and 4^(L-1)≥m. Consequently each frequency product is at most rho^floor(r/L). Fourier inversion implies relative error from the uniform 1/m mass at most (m−1)rho^floor(r/L)<1/2. The prescribed common length and odd count are essential: the arbitrary modular endpoint choice is not a clock-dependent extra contraction.

## Actual integer completion

Let the desired input congruence be x≡c mod N=2^k 3^ell m. Allow additionally any longer prescribed compatible parity prefix of length k'≥k, interpreted as a fixed dyadic input class and a fixed prefix word. For clarity replace k by k' when specifying the prefix. Follow the source's proof: put d=ord_m(2), with d=1 for m=1, and L3=1+v3(d). Append a final suffix of L3 odd bits. Its output b0 modulo 3^L3 is constant, and a unit. For a positive anchor y coprime to3 choose exponent e0 with y2^e0=b0 mod3^L3, possible because 2 generates those units. The final odd suffix is invertible modulo m. The two-bit bank steers from the output of the fixed prefix to the input of that suffix which makes the final output y2^e0 mod m. If m=1 omit the bank. This requires precisely 2r+L3 fresh bits, of which r+L3 are odd.

The full word of length Q has total odd count S. The unique actual input cylinder modulo 2^Q incorporates the fixed prefix. Combine it with the input congruence modulo 3^ell m by CRT. On a representative x0 plus t·2^Q 3^ell m, the actual forward endpoint is b+3^(S+ell)m t. We have b≡y2^e0 mod m and modulo 3^L3. Solve
```
y 2^e ≡ b mod 3^(S+ell),  e ≡ e0 mod d.
```
The two exponent congruences are compatible because gcd(d, 2·3^(S+ell−1)) divides 2·3^(L3−1), and the 3-adic congruence at L3 matches e0. Arbitrarily large e in the resulting exponent progression yield positive t and hence genuine positive seeds. Their ordinary trajectory reaches y after the literal word and e halvings. No inference of convergence for a prescribed n follows: this constructs OTHER n in the same marked residue class. In particular with y=1 or5 one gets both eventual phases, since those anchors have opposite mod3 residues and the same eventual cycle phase (5→8→4→2→1). The word length parity is fixed, and e must have opposite parities for the two anchors. This recovers the prior profinite density with an explicit O(log²m) common-clock prefix budget independent of ell; the final even tail can be enormous.

The construction also accommodates an arbitrary compatible observed finite parity prefix (if its length is smaller than k, use the k-bit determined prefix; otherwise set the dyadic class to its cylinder). A finite observation of residues and parity clocks therefore cannot by itself certify a whole nonhalting cylinder. None of this excludes a nonperiodic, finite-integer counterexample, nor proves Turing completeness. It makes precise a limitation of finite-address constructions, while the peer's recent synchronous join extension works with shifted starting inputs instead of fixed target residues.

## Controls
For all 100 moduli m=5..301 coprime to6, exact BigInt subset-sum counts at r verified the asserted factor-3/2 and factor-1/2 endpoints. First complete support observed much earlier than the bound; these are finite diagnostics, not a general O(log m) claim:
```json
[[5,3,72],[7,6,81],[11,4,93],[13,5,99],[17,5,140],[25,11,156],[35,8,168],[77,9,250],[91,16,255],[101,7,260],[127,10,275],[299,11,378],[301,11,378]]
```
Columns m, first full block-support length, proved bound. The maximal first full length across this bank was 16 at m=91. Additionally a modular word DP selected a fully supporting equal-clock bank, then actual CRT lifts and exponent matching yielded 340 positive integer seeds for all residues mod N=2..18 and anchors 1,5, checked by literal parity transitions. Largest chosen exponent 11800; largest seed bit-length 11804. All were finite physical replays; no missing case.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function inv(a,m){for(let x=0;x<m;x++)if(a*x%m===1)return x;throw Error("inv")}
let checks=0;
for(let m=5;m<=301;m+=2)if(gcd(m,6)===1){
 let i4=inv(4,m),a=3*i4%m,L=Math.ceil(Math.log(m)/Math.log(4))+1;
 let r=L*(Math.ceil(Math.log(2*m)/(-Math.log(Math.cos(Math.PI/7))))+1);
 let h=Array(m).fill(0n);h[0]=1n;let power=i4,first=null;
 for(let j=1;j<=r;j++){let t=Array(m).fill(0n);
  for(let x=0;x<m;x++){t[x]+=h[x];t[(x+power)%m]+=h[x]}h=t;power=power*a%m;
  if(first===null&&h.every(z=>z>0n))first=j}
 let scale=1n<<BigInt(r);
 for(let z of h)if(2n*BigInt(m)*z<scale||2n*BigInt(m)*z>3n*scale)throw Error("mix");
 console.log(m,first,r);checks++
}
console.log(checks); // 100
```

Three lenses: [Gray first-hit odd-wheel mixing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-gilbreath-gray-first-hit-odd-wheel-mixing.md) uses a different multiplier-four bank; rational a=3/4 forces both numerator and denominator in the exact small-residue obstruction. [Rule30 inverse reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-rule30-inverse-reset-language-and-linear-mixing.md) separates literal shared-drive reset from endpoint statistics; no simulation implies universality. [Congruence-interval source forcing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/congruence-intervals/PROOF.md) distinguishes a fixed congruence correction from physical coverage. The next test is whether a comparable common-clock support bank exists for coupled shifted starts, rather than the single modular observer; bounds must preserve separate odd counts and actual admissibility.
