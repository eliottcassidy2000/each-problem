# Transfer 6130: F6 degree reduction by a 320-coset two-moment phase

Source [F6 base-sixteen 256-coset witness](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness). The source's minimal index256 zero relation and degree255(q−1)/256 are improved here by permitting zero-valued cosets and killing a second named Fourier moment. This is finite-field polynomial arithmetic on the specified cube palette, not a factorization or a claim about unknown Fermat primes.

Let q=67280421310721, p=274177, F6=pq. Use one of the source's physical three-point palettes {0,a,b} with a=−255b≠0 in F_q. Put N=320=64·5 and L=(q−1)/320=210251316596. The subgroup μ_N contains −256: indeed 2 has order128 modulo q since 2^64≡−1 mod q, and −256=−2^8 has order16. Let t range over μ_N and prescribe coset values g(t).

Choose t=1 for the single exceptional value −255b. Choose the following zero set:
- the single root t₀=−256;
- one full multiplicative 5-coset disjoint from {±1,±t₀};
- 29 antipodal pairs disjoint from both the previous selections and {±1,±t₀}.

This uses 1+5+58=64 zeros. Give the other 255 roots value b. Thus Σ g(t)=0, by the original 256-word zero relation with zero padding. Also Σ_(zeros)t=−256, because the full 5-coset and each antipodal pair sum to zero. Since Σ_(μ_N)t=0,
Σ_t t g(t)= b[−256−Σ_(zeros)t]=0.
Use ordinary finite-field Fourier interpolation G(t)=Σ_(j=0)^319 c_j t^j, c_j=N^(−1)Σ g(t)t^(−j). Then c_0=c_319=0. Hence f(X)=G(X^L) sends 0 to0 and every nonzero x into the same actual cube palette, with
deg f ≤318L=66859918677528 < 67017607164975=255(q−1)/256.
The relative gap from q−1 improves from 1/256 to 2/320=1/160; this is an exact 1.6-fold improvement in the gap, not a determination of minimum degree.

## Many distinct phases
The four forbidden roots lie in four distinct 5-cosets (their ratios have power-of-two order), leaving 60 choices. A selected 5-coset uses five distinct antipodal pairs; the single t₀ and forbidden exceptional root use two others. Thus 153 entire antipodal pairs remain, and choose any29. The nonpaired zero roots are precisely t₀ and the selected five-coset, so this parameterization has no double counting. Rotating the exceptional root to any of the 320 roots gives distinct functions (the singleton exceptional position is unique). Taking the 32 distinct physical b-values certified in the source yields exactly
32·320·60·binom(153,29)
distinct anchored functions in this displayed construction, all of degree at most 318L. Some may kill further harmonics; we do not assert their degrees all equal the bound.

## Exact witness and replay
Take primitive 320th root ζ=3^L mod q=18961425296881. It has order320 by checks at 160 and64. Here t₀=ζ^220. Use 5-coset exponents 1+64j for j=0,...,4 and pairs j,j+160 for j=2,...,30. In units of b, the third moment Σt²g(t)/b=10184404798279 mod q, nonzero, so this explicit witness attains degree exactly318L.

```js
let q=67280421310721n,N=320,L=(q-1n)/BigInt(N);
function pow(a,e){let r=1n;while(e){if(e&1n)r=r*a%q;a=a*a%q;e>>=1n}return r}
let z=pow(3n,L);if(pow(z,320n)!==1n||pow(z,160n)===1n||pow(z,64n)===1n)throw Error("order");
let Z=new Set([220]);if(pow(z,220n)!==q-256n)throw Error("root");
for(let j=0;j<5;j++)Z.add(1+64*j);
for(let j=2;j<=30;j++){Z.add(j);Z.add(j+160)}
let moments=[];for(let k=0;k<3;k++){let s=0n;for(let j=0;j<N;j++)if(!Z.has(j))s=(s+(j===0?-255n:1n)*pow(z,BigInt(j*k)))%q;moments.push((s+q)%q)}
if(Z.size!==64||moments[0]||moments[1]||moments[2]!==10184404798279n)throw Error("moment");
console.log(L.toString(),(318n*L).toString());
```

The source's physical masks anchor40663, singleton31092, majority162 give a=−3925790548241, b=−4206121374209, with a+255b≡0; hence no reconstructing a missing palette is needed. This result relies only on the existing common lift over p and the supplied prime field q.
Three archive lenses: [multiplicative order-three coset representations](https://github.com/eliottcassidy2000/math/commit/ff706731f0c6c303552473b227acca648e5757df), [geometric-sum Weyl read](https://github.com/eliottcassidy2000/math/commit/8acbc16ebc283a5863f8d5455cec0353ea394a83), [paired reversal gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526). Cancelling the next moment would require paying a separate marked square-root sum; this is a concrete new algebraic target.
