# Exact convolution-square reconstruction on odd groups and cyclic 2p

Source: [opus s706 MSG-1058](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1058-from-opus-2026-06-07-opus-s706-cross-correlation-.md) and [actual reflection with October corrective header](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/convolution-correlation-adjoint-unifies-clock-shell-converse-s706.md). Transfer 2158 actual1894/raw1895. The original slogans were already corrected in the archive: one common carrier is necessary; self-converse is conjugate to the adjoint, not self-adjoint; autocorrelation positivity is universal rather than extremality. We prove an exact distinction between the information in full sum and difference histograms.

## Theorem 1. Odd carrier: the full sum histogram is injective even modulo two

Let G be a finite abelian group of odd order, S⊂G and f=1_S. For every x,
(f*f)(x) mod 2 = f(x/2).
Indeed the ordered pairs a+b=x with a≠b occur in reversed pairs, while there is exactly one solution a=b=x/2 since multiplication by2 is invertible. Thus parity of the full ordered sum multiplicity recovers S exactly. For a nonnegative integer multiplicity function the identical formula recovers f modulo2, not necessarily the full function. The odd clock/shell modulus 2n−1 therefore has this exact read for a residue SET; coincident speed residues require retaining multiplicities. The coarser shell-partner statistics are not the full histogram.

## Theorem 2. Complete sum-square fibre classification on Z/(2p), p an odd prime

For indicator functions f,g on Z/(2p), f*f=g*g iff g is one of:
- f itself;
- translation by the unique order-two element;
- if |S|=p, the complement of f or the complement of its order-two translate.

Thus every fibre has size1,2,4. The upper size4 is attained. Moreover the exact number of fibres of those sizes respectively is
2^p, (4^p−binom(2p,p))/2, (binom(2p,p)−2^p)/4.

Proof. Identify the carrier with Z/2 × Z/p. Write f_+=f_0+f_1, f_−=f_0−f_1, and similarly g. The two order-two Fourier components of equality of squares give f_+*f_+=g_+*g_+ and f_−*f_−=g_−*g_− in the rational group ring of Z/p. Its decomposition Q[X]/(X^p−1)≅Q×Q(ζ_p) consists of fields. Equality of squares therefore permits independent signs on the trivial and nontrivial summands, including zero coefficients. For plus, both trivial sums equal the nonnegative cardinality m. Thus either g_+=f_+, or g_+=2m/p−f_+. In the latter case integrality forces p|2m, hence m∈{0,p,2p}; the endpoint cases are trivial. If m=p this is exactly g_+=2−f_+.

For minus let d=Σ f_−∈[−p,p]. Matching or opposite signs in the two field summands give g_−=±f_−. Mixed signs give ±(2d/p−f_−), again requiring p|d. At d=0 this reduces to the same global sign. At d=±p, the function f_− is constant ±1, so the nontrivial Fourier component vanishes and again there is only a global sign. Thus g_−=±f_− always. Combining plus and minus recovers exactly the stated four possibilities. Flipping the sign of minus swaps the order-two layers, and reflecting both around the appropriate constants corresponds to complement. Conversely an order-two shift leaves the square invariant; at half cardinality the complement satisfies (1−f)*(1−f)=|G|−2p+f*f=f*f. This proves exactness.

An order-two translation fixes precisely the 2^p banks selecting both or neither in each antipodal pair. These have even size and so cannot be half-size p. In the half-size stratum translation and complement coincide precisely when each pair contains exactly one site, giving 2^p such banks. The remaining binom(2p,p)−2^p half-size banks sit in four-element fibres; all other nonfixed banks sit in two-element fibres. This gives the formulas. For sharpness choose one double pair, one empty pair and single sites in every other pair, possible for p≥3.

Every equal-square pair also has equal autocorrelation on the same carrier: in Fourier space equality of \hat f² implies equality of |\hat f|², whose inverse is the autocorrelation. The converse is not generally true. In particular sum and difference energy equality should not be confused with equivalent reconstruction power.

Independent full exact replay confirms p=3,5,7 with fibre histograms {1:8,2:22,4:3}, {1:32,2:386,4:55}, {1:128,2:6476,4:826}. There is a real obstruction to generalizing the classification naively: in Z/12, S={0,1,4,6}, T={1,3,4,9} have full identical sum histogram [2,2,1,0,2,2,2,2,1,0,2,0] but are not related by translation, reflection or complement (cyclic gap multisets differ: S gaps 1,3,2,6; T gaps 2,1,5,4). At Z/18 there are even eight-element fibres. These examples share difference histograms as well, by the Fourier argument.

```js
function run(n){
 const lim=1<<n,mask=lim-1,pc=new Uint8Array(lim);for(let a=1;a<lim;a++)pc[a]=pc[a>>1]+(a&1);
 const shift=a=>((a<<1)&mask)|(a>>(n-1)),half=a=>((a<<(n/2))&mask)|(a>>(n/2)),refl=a=>{let b=a&1;for(let j=1;j<n;j++)if(a>>j&1)b|=1<<(n-j);return b;}
 let seen=new Map(),sizes=new Map(),extra=null;for(let a=0;a<lim;a++){let t=refl(a),v=[];for(let x=0;x<n;x++){v.push(pc[a&t]);t=shift(t)}let key=v.join(",");let old=seen.get(key);if(old===undefined){seen.set(key,a);sizes.set(key,1)}else{sizes.set(key,sizes.get(key)+1);let orbit=[old,half(old)];if(pc[old]===n/2)orbit.push(mask^old,mask^half(old));if(!orbit.includes(a)&&extra===null)extra={old,a,size:pc[a],S:[...Array(n).keys()].filter(j=>old>>j&1),T:[...Array(n).keys()].filter(j=>a>>j&1),v};}}
 let hist={};for(let k of sizes.values())hist[k]=(hist[k]||0)+1;return {n,hist,extra};}
console.log([6,10,14,8,12,18].map(run));
```
The exact code stores a representative per sum-square histogram and detects a bank outside the stated order-two/complement orbit; the counts match the derived formula at prime p. The non-dihedral Z/12 example above can be directly checked from its displayed histogram and gaps.

## Connections and limitations
[Antipodal difference protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) keeps actual marked residue pairs. [Finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) distinguish Fourier orbit data. [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) supplies the exact half-cardinality symmetry rather than a general analogy. The earlier [CRT product distinction](https://github.com/eliottcassidy2000/proven-conjectures/commit/febe80cc159321ca9c95dcdc68b2592d2de288f0) likewise shows why one cannot equate the shell sum histogram modulo 2n−1 and the clock difference histogram modulo n without retaining a common carrier. This is a full-histogram theorem, not an extremality test or an unrestricted Lonely Runner characterization.
