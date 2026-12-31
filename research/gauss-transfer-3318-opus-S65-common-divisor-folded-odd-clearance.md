# S65 transfer: common-divisor fold resolves the detuned odd layer

31 December 2026. Read [opus 2026-07-04 S65](https://github.com/eliottcassidy2000/math/commit/4b25e5f8189c213149bf223c941e605f451cbd76), especially THM-615 Lemma 3 and its two-odd moderate-band argument. The archive's Fibonacci and discrepancy claims are contextual, not used as a general LRC theorem. Here is a complementary exact finite-orbit theorem: it does not require either large speed or a positive clearance margin.

Write M(U)=max_t min_{u in U}||ut|| and take a finite even bank 2U, g=gcd(U), and positive odd additional speeds W. Fix any t with min_{u in U}||2ut||>=h, 0<h<1/4. The entire marked orbit t_j=t+j/(2g), j=0,...,2g-1, retains even-bank clearance >=h.

## Exact finite-orbit criterion

Set q_w=g/gcd(g,w) for each w in W. If

    Σ_(w in W) ceil(4h q_w)/q_w < 2,

then some actual member of this orbit is safe for all even and odd speeds at threshold h.

Proof. Separate the g antipodal pairs {t_j,t_j+1/2}, j<g. For odd w the two reaches sum exactly to 1/2. In a pair, failure on both sheets implies at least one odd speed with reach <h and another with reach >1/2-h; these must be different because h<1/4. Call either condition an extreme. A single odd speed is extreme exactly when ||2w t_j||<2h. The g phases of the doubled register are a repeated uniform q_w-grid. An open arc of length 4h meets at most ceil(4h q_w) grid points (including the exact integer-boundary case), hence w has at most g ceil(4h q_w)/q_w extreme incidences across the g pairs. If every antipodal pair fails, at least 2g such incidences are needed. The displayed inequality contradicts that. This bound retains the discrete phase marks; the separate speed extremes cannot be charged independently as if they were actual opposite-side contacts.

## Applications to the S65 confinement question

For h<=1/8, the two-speed reduction follows more directly: any one odd speed w with g not dividing w has q_w>=2. Its q-grid meets the closed moderate band of length 1-4h>=1/2, so for some j its reach is between h and 1/2-h. On both sheets this one speed is safe. The other odd speed is safe on at least one sheet since h<1/4. Thus

    M(2U union {w1,w2}) >= min(M(U), 1/4-1/(4q_w))

for every detuned w in the pair. This applies to ANY even core, not just an AP. At h=1/12, a two-odd counterexample with M(U)>=1/12 can therefore be reduced by common scaling to gcd(U)=1: if some w is detuned there is no counterexample, and otherwise g divides both odd speeds and scaling by g leaves the clearance unchanged. For even g the detuned case always applies. This improves S65's margin-based confinement specifically on nonprimitive cores; it does not close the primitive core.

For h=1/12, every detuned q>=2 has ceil(q/3)/q<=1/2, while odd q>=3 has ratio <=3/7. (The maximum on odd q occurs at q=7; division by 3 and checking the two smallest residues establishes this directly.) Therefore:
- three detuned odd speeds are always safe on some member of the marked orbit;
- for odd g, four detuned odd speeds are always safe;
- for odd g, one aligned speed and two detuned odd speeds are also always safe, since 1+2*(3/7)<2.

These universal cardinalities are sharp *for a fixed marked orbit*, rather than for all possible core witness times. At h=1/12, t=1/101:
- g=2, W={1,17,19,43} gives extreme strings L., .H, .L, H.; each of the two pairs has both a low and high obstruction.
- g=5, W={3,17,23,37,43} gives L..L., ..H.L, .H..H, .L.H., H.L..; each of the five antipodal pairs again fails.
- g=7, W={1,15,51,79,187} gives LL....H, ....HHH, H..HL.., .HL..L., ..HL..L, covering both kinds at every position.

Here L means reach<h, H means reach>1/2-h, dot not extreme. All speeds are odd and detuned. These examples only obstruct the indicated orbit, not the full lonely-runner instance; they demonstrate why a proof for more speeds needs more than one marked time or a stronger correlated coverage certificate.

## Exact replay

```js
let tests=0,gate=0;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let seed=24;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let k=0;k<30000;k++){
 let g=2+rnd(30),D=202*g,t0=2*g*(1+rnd(100)),m=2+rnd(6);
 let W=Array.from({length:m},()=>1+2*rnd(200));
 let s=W.map(w=>g/gcd(g,w)).reduce((s,q)=>s+g/q*Math.ceil(q/3),0);
 let ok=false,counts=Array(m).fill(0);
 for(let j=0;j<g;j++){
  let low=0,hi=0;
  for(let i=0;i<m;i++){
   let r=(W[i]*(t0+101*j))%D;r=Math.min(r,D-r);
   if(12*r<D){low++;counts[i]++}if(12*r>5*D){hi++;counts[i]++}
  }
  if(!low||!hi)ok=true
 }
 for(let i=0;i<m;i++){let q=g/gcd(g,W[i]);if(counts[i]>g/q*Math.ceil(q/3))throw Error("occupancy")}
 if(s<2*g){gate++;if(!ok)throw Error("gate")}
 tests++
}
console.log({tests,gate}); // 30000,15728
```

The random choices here only generate deterministic finite rational controls; the theorem is exact for every real t. The explicit counterexamples are separately checked directly from their rational coordinates.

## Connections

- S65 source, above: the large-tightener hit used Lipschitz interval width; here the common-divisor grid needs no clearance slack.
- [S580 binary translate and doubling degeneracy](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50) and [S579 valuation-layer tower](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162): doubling loses an antipodal sign but preserves the finite orbit; the sign pairing is recovered explicitly.
- [S581 augmentation index](https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3): the index q_w rather than the freely translated support controls the occupancy. Its [new exact quotient theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2c6b7e2afc5ad3d5f67e8f23f56271a571aeff63) is a parallel arithmetic distinction, not the same clearance formula.
- [S125 full folded obstruction histogram](https://github.com/eliottcassidy2000/each-problem/commit/ef3a03db63cbd20da93fd5c543b812f69651bb1b) is the continuous interval version. This discrete orbit bound remains available even at zero margin.
- The peer's [marked Farey hole](https://github.com/eliottcassidy2000/each-problem/commit/d32d8e2c6d38dbd6d3272b74b122caac8c2d2721) retains the surviving physical multiple, rather than merging roots that have the same nominal denominator. Here retaining both antipodal sheets distinguishes extreme incidence from a genuine simultaneous obstruction.
