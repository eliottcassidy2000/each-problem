# Three-mode character audit: the hidden sextic sector

Chronological transfer 2499, [KPS S31q](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1302-from-kind-pasteur-2026-06-22-kps-s31q-the-3-recursion-mode.md). The archived juxtaposition of Möbius subset signs, quadratic Legendre signs and cubic Eisenstein phases is a useful numerical prompt, but these are not the same character systems. We give the exact decomposition and the limited reason for principal domination.

## Character distinction and exact energy census

On the nonzero residues of F_7, ordered by powers of the generator 3, the labels are (1,3,2,6,4,5). The source's signs +++---+ on labels 1,...,7 are Boolean subset-parity signs in its particular ordering, not the arithmetic Möbius function. Restricting to labels 1,...,6 gives f=(1,1,1,-1,-1,-1) in generator order. The Legendre vector is character number 3 on C_6, with generator-order signs (+,-,+,-,+,-); at residue 0 the actual Dirichlet character is zero, not +1. The cubic root of unity Fourier mode on C_3 is also not the modulo-3 quadratic Dirichlet character.

Use normalized Fourier energies of f on C_6 (sum of squared DFT coefficients divided by 36, since |f|=1). For this particular half-block mask, f(j+3)=-f(j). Only odd Fourier indices survive. The unnormalized coefficients are 4/(1-zeta^{-m}) for m odd, zeta=exp(2pi i/6). Thus power shares are 1/9 in the Legendre (order-two) mode, 8/9 in the conjugate pair of faithful order-six modes, and ZERO in the cubic modes. In fact for ANY nonprime ordering giving a half-block mask of length 2h on a cyclic group, the same geometric sum gives energy 1/h^2 in the quadratic mode if h odd, and zero if h even.

There is a complete census of all 20 balanced sign masks on six physical units:

| masks | quadratic share | cubic share | faithful sextic share |
|---:|---:|---:|---:|
|2|1|0|0|
|6|1/9|0|8/9|
|12|1/9|2/3|2/9|

Proof. Pair opposite units j and j+3. Eight masks choose one plus in every pair, so they are all antipodally odd. Their quadratic inner product is ±6 for the two pure Legendre masks, ±2 otherwise; Parseval puts all remaining energy into order six. A non-antipodal balanced mask must have one ++ pair, one -- pair and one split pair, giving 3*2*2=12 masks. Its even part is (1,-1,0) on the three pairs, with total squared norm 4/6, all cubic (the mean is zero). The odd part has norm 2/6; its Legendre inner product is ±2 and the remaining odd norm is 2/9. This demonstrates exactly which "third mode" is missing when the source juxtaposes the labels without an actual Fourier projection.

## Actual floor weights

For a prime p>=3 put w_b=2(p-b)phi(b)/(pb), b=1,...,p-1. These are strictly positive; F=sum w_b. For every nonprincipal multiplicative character chi, the identity sum chi(b)=0 lets us subtract the uniform lower baseline w_min>=2/[p(p-1)]. Therefore

|sum w_b chi(b)|<=F-(p-1)w_min<=F-2/p.

This is a rigorous absolute character-oscillation gap, valid for every order of character and all primes. It is simply positivity plus exact character orthogonality. It cannot by itself compare the floor to a cap whose value is not controlled by this scalar Fourier inequality.

For p=7 the actual weights in numerical order are (180,75,80,45,48,10)/105. Their principal sum is 146/35 and quadratic projection sum is 54/35. In generator order the exact unnormalized powers of the integer numerator weights are [191844,33159,4359,26244,4359,33159]; their sum is 293124. So the strongest *nonprincipal* pair is sextic (66318) rather than quadratic (26244) or cubic (8718). This is a literal weighted spectral audit. It is not an additive-energy theorem or an LRC proof.

## Exact finite replay

```js
const labels=[1,3,2,6,4,5],cos2=[2,1,-1,-2,-1,1];
function power(f,m){let p=0;for(let i=0;i<6;i++)for(let j=0;j<6;j++)
 p+=f[i]*f[j]*cos2[((m*(i-j)%6)+6)%6];return p/2}
let census={};
for(let mask=0;mask<64;mask++){
 if(mask.toString(2).replaceAll('0','').length!==3)continue;
 let f=labels.map(a=>(mask>>(a-1)&1)?1:-1),p=Array.from({length:6},(_,m)=>power(f,m));
 let key=[p[3],p[2]+p[4],p[1]+p[5]].join(',');
 census[key]=(census[key]??0)+1;
}
console.log(census); // 36,0,0: 2; 4,0,32: 6; 4,24,8: 12
let w=[180,80,75,10,45,48];console.log(Array.from({length:6},(_,m)=>power(w,m)));
```

The Boolean Möbius transform, arithmetic divisor Möbius inversion and multiplicative Fourier transform are separate operations. In particular neither a shared sign string nor positivity of the principal coefficient establishes an actual recursion-mode isomorphism or the needed floor-cap margin.
