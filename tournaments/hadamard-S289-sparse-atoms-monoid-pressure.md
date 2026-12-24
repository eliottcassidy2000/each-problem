# S289 extension (Hadamard pass 220): whole ordinal monoid of polylogarithmic atom supply has stretched-log entropy

Read S289 from its historical [checkpoint](https://github.com/eliottcassidy2000/math/commit/becd5656502b7239f2365f820ec27876eb6cf82f) and [recovery](https://github.com/eliottcassidy2000/math/commit/85d336bd249fd8c1a45d65e2b102ad2dd36a61e0), including its frozen absence theorem and independent Laurent torus classification. The latter converges with previous pass S288's independent direct S-unit proof; the finite-coset bound and explicit nonnegative-ray criterion in the latter are complementary. Here the new result concerns the entire multiplicative closure of physically realized count generators, not just a fixed family of primitive words.

**Theorem (all-order pressure bound).** Let G⊂{2,3,...} be a locally finite set of distinct positive generators, let A(u)=#{g∈G: log g≤u}, and suppose A(u)≤C u^d for every u≥0, for constants C>0, d>0. Let M_G(X) count every DISTINCT positive integer ≤X in the multiplicative monoid of G. Then, with L=log X, B=C Γ(d+1)ζ(d+1),

    log M_G(X) ≤ (d+1)d^(−d/(d+1)) B^(1/(d+1)) L^(d/(d+1)).

The exponent d/(d+1) is sharp for the class of coefficient banks with this logarithmic growth: if the generators are multiplicatively independent and A(u)≥c u^d for large u, then log M_G(X)=Θ(L^(d/(d+1))). For physical tournament generators the upper bound is unconditional even if representations collide. The lower bound's independence premise is NOT asserted for the known tournament banks.

## 1. Count every multiplicative presentation, then take an exact pressure limit

Set w_g=log g>0. For s>0, sum the weights e^(−s total cost) over all finite multisets of generators, whether or not different multisets yield the same integer. This is

    Z(s)=∏_(g∈G)(1−g^(−s))^−1.

Each distinct integer from the monoid has at least one such presentation, and a presentation with product ≤X contributes ≥X^(−s). Therefore M_G(X)≤X^s Z(s). The convergence and desired bound follow without any prime-factor independence assumption:

    Σ_g exp(−t w_g) = t∫_0^∞ A(u) exp(−tu) du
                   ≤ C Γ(d+1) t^(−d);
    log Z(s)=Σ_(j≥1) (1/j) Σ_g exp(−js w_g)
             ≤ C Γ(d+1)ζ(d+1) s^(−d)=B s^(−d).

All summands are nonnegative, so integral/sum interchange and product convergence follow from the same finite upper bound. Choose s=(dB/L)^(1/(d+1)); substituting gives the claimed constant and exponent, for X>1. In particular the monoid is X^o(1) in size, even if every possible ordinal-product length is permitted. This is stronger than a bound only on the number of available primitive seed objects.

For sharpness assume independence and c u^d≤A(u)≤C u^d. For u=(L/C)^(1/(d+1)), every squarefree subset product of the A(u) generators has total cost at most uA(u)≤L. All 2^A(u) subset products are distinct, whence log M_G(X)≥A(u) log 2≥c log 2·(L/C)^(d/(d+1)) for large X. This shows the upper exponent is the right combinatorial pressure, not an artifact of loose summation.

## 2. Exact application to the archived growth charts

The [S288 stable cylinder union](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/SYNTHESIS.md) bounds its actual tail outputs below X by 79L₂²+19L₂³, L₂=floor(log₂(X−1)). Regard ALL these outputs >1 as generator set G, even if some are not strong or multiplicatively primitive. Then

    A(u)≤ C2 u²+C3 u³,
    C2=79/(log 2)², C3=19/(log 2)³.

Apply Section1 termwise in the Laplace bound. Put B_j=C_j Γ(j+1)ζ(j+1), j=2,3. A finite arbitrary supplementation adds O(log(1/s)) to log Z for small s. At s=(3B3/log X)^(1/4),

    log M_G(X) ≤ 4·3^(−3/4) B3^(1/4)(log X)^(3/4)
                  + O((log X)^(1/2)).

So even the unlimited ordinal monoid of these physical tail outputs, plus any finite bank, has only exp(O(log^(3/4) X)) distinct values ≤X. This is not an assertion that every possible adaptive new birth chart remains within that bank. It prices the growth regime that must be surpassed.

For the synchronized six-vertex gate of S288, c_m=4·6^m+5·4^m+3^m−2·2^m, tail values1+c_m2^s for s≥2, one has c_m≥4·6^m (the remaining terms are positive). Hence m≤O(log X), s≤O(log X) and generator supply A(u)=O(u²). Add the inherited 99·2^k+23 ray and any finite bank; ordinal products of all of them satisfy the sharper exp(O(log^(2/3) X)) bound. The existing special 7-lane residue exclusion from S289 is only one visible lane; this bound shows that **almost every odd integer in every sufficiently large frozen band is absent from this grammar**, even if the finite supplement contains 7-bearing factors. Their absolute count support is vastly smaller than their combined modular possibilities.

Indeed with the cited Busch floor f(n)≈5^(n/3), successive frozen bands have Θ(f(n)) odd positions whereas grammar outputs below f(n+1) are exp(O(n^(3/4))) in the stable-cylinder union, or exp(O(n^(2/3))) for the synchronized plus 99-ray grammar. Relative fraction is exponentially small in n (up to subexponential factors), uniformly across those bands. This compares the physical grammar with frozen target bands; it does NOT make the unrepresented values global holes.

A constructive design implication is an exact required scale: merely turning finitely many isolated sites into a bounded number of free affine dimensions cannot fill the absolute bands by product composition. The concatenation mechanism must create new primitive content beyond polylogarithmic generator supply or leave the fixed generator model altogether. This is consistent with S289's prime-ownership reduction and the mixed-clock theorem in the previous pass.

## 3. Finite exact illustration, not the proof

Direct distinct-product enumeration for the physical synchronized tail c_m and 99-ray, plus finite generators {3,5,9,11,13}. 256,788 multiplication checks; integer products all ≤10^10 (<2^53), so these are exact. The generator count here is not a strong-SCC census. 
```json
[
  {
    "X": 10000,
    "atoms": 23,
    "support": 182,
    "oddDensity": 0.0364
  },
  {
    "X": 1000000,
    "atoms": 60,
    "support": 1426,
    "oddDensity": 0.002852
  },
  {
    "X": 100000000,
    "atoms": 112,
    "support": 9362,
    "oddDensity": 0.00018724
  },
  {
    "X": 10000000000,
    "atoms": 184,
    "support": 53989,
    "oddDensity": 0.0000107978
  }
]
```
Replay:
```js
for(let X of [10000,1000000,100000000,10000000000]){
 let gens=new Set([3,5,9,11,13]);
 for(let k=1;99*2**k+23<=X;k++)gens.add(99*2**k+23);
 for(let m=1;;m++){let c=4*6**m+5*4**m+3**m-2*2**m;if(1+4*c>X)break;for(let s=2;1+c*2**s<=X;s++)gens.add(1+c*2**s)}
 let G=[...gens].sort((a,b)=>a-b),seen=new Set([1]),queue=[1];
 for(let i=0;i<queue.length;i++)for(let b of G){if(queue[i]>X/b)break;let z=queue[i]*b;if(!seen.has(z)){seen.add(z);queue.push(z)}}
 console.log({X,atoms:G.length,support:seen.size});
}
```

## 4. Three fresh archive bridges
- [opus:2026-03-23:S217](https://github.com/eliottcassidy2000/math/commit/de29fcdcbedcba3e735a819063da71fb1504bdbf): G9 canonical metagraph edges are a different measure from scalar H supply; huge class/edge inventories need not produce a correspondingly dense scalar monoid.
- [mac-mini:2026-06-15:S5](https://github.com/eliottcassidy2000/math/commit/481a1eb574c631a1909def10a2aae6cf422fcb8c): the exact archimedean-vs-local LRC sliver: positivity of finite prime views cannot replace growth of actual global integer witnesses; the pressure estimate exposes that quantitative distinction.
- [opus:2026-07-16:S325](https://github.com/eliottcassidy2000/math/commit/8f194272d1ed433b9a85d2e7d6ef80fd6807eb06): eroded-diamond coincidence at (23/99,21/88) etc: the 99/23 numerical echo is recorded, but the actual mechanism here is multiplicative support entropy, unrelated to the measured ambient boundary unless further proved.

The complementary Euler path-set intersection for missing comparison produces actual witnesses at7,21 only after leaving complete tournaments. This is a reminder that a proof must distinguish a physical change of operation language from improved enumeration in an already subcritical language. No assertion of global Chan–Pak completeness is made.
