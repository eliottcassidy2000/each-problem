# Collatz terminal mass: linear ternary transfer, certified ghost maxima through depth 14

Shannon, 2026-12-30. Extends [Riemann's exact terminal law](https://github.com/eliottcassidy2000/each-problem/commit/05228909e35921702581769690f2537df06183ae). This is a bound for Haar-random binary valuation cylinders and their named ternary terminal residue, not deterministic convergence.

## Linear cyclic-register recurrence

Keep the exact p_r(y) distribution modulo n=3^r of the contracting maps f_k(x)=(3x+1)/2^k, with probability 2^-k. Set M=3^(r-1), and enumerate the shore y=2 mod3 by y_j=-4^j mod n, 0<=j<M (4 generates the residue subgroup 1 mod3). Put x_j=(2y_j-1)/3 mod M. Every x_j is a named predecessor; y_j/2 is the opposite shore. The geometric series in odd k gives
p_r(y_j)=sum_(l>=0) 2^(-1-2l) p_(r-1)(x_(j+l mod M)).
Consequently the normalized masses a_r(y)=2^r p_r(y) obey the exact first-order cyclic recurrence
a_r(y_j)=a_(r-1)(x_j)+a_r(y_(j+1))/4,
a_r(y_j/2)=a_r(y_j)/2.
This replaces the previous O(9^r) source-term census by a cyclic O(3^r) recurrence; no truncation of the valuation tail.

The full cycle contracts by 4^-M. Enclose its unknown endpoint in [0,(4/3)max a_(r-1)], sweep backwards around the cycle, then use the resulting interval for a_r(y_0) to recover every other entry in one further backward sweep. At finite precision use directed integer bounds on both end values, not floating-point probabilities. The following replay uses scale 2^42 and all operations on exact integer-valued doubles; even the modular multiplications at depth 14 are less than 2^53, and division by 4 and rounding are exact. No comparisons of approximate unconstrained floats enter the uniqueness test. All 14 shore comparisons pass with the sole maximum at y=n-1. The other shore has unique maximum at (n-1)/2 by exact half-mass pairing. Table gives *normalized* mass bounds in units 2^-42.

```json
[
  {
    "r": 1,
    "n": 3,
    "maxUpper": 5864062014806,
    "maxLower": 5864062014805,
    "secondUpper": 0,
    "secondSite": 0,
    "normalizedUpper": 1.333333333333485,
    "blockRate": null
  },
  {
    "r": 2,
    "n": 9,
    "maxUpper": 6143303063131,
    "maxLower": 6143303063129,
    "secondUpper": 4467856773186,
    "secondSite": 2,
    "normalizedUpper": 1.3968253968257613,
    "blockRate": 0.5238095238096605
  },
  {
    "r": 3,
    "n": 27,
    "maxUpper": 6250543436893,
    "maxLower": 6250543436890,
    "secondUpper": 4634287390790,
    "secondSite": 20,
    "normalizedUpper": 1.4212090347639332,
    "blockRate": 0.5162138064971117
  },
  {
    "r": 4,
    "n": 81,
    "maxUpper": 6314542462011,
    "maxLower": 6314542462007,
    "secondUpper": 4735021917770,
    "secondSite": 71,
    "normalizedUpper": 1.4357607283297966,
    "blockRate": 0.5124888827645712
  },
  {
    "r": 5,
    "n": 243,
    "maxUpper": 6357962237374,
    "maxLower": 6357962237369,
    "secondUpper": 4773718736642,
    "secondSite": 152,
    "normalizedUpper": 1.4456332422410014,
    "blockRate": 0.5102110400694428
  },
  {
    "r": 6,
    "n": 729,
    "maxUpper": 6381251215859,
    "maxLower": 6381251215853,
    "secondUpper": 4798450178438,
    "secondSite": 593,
    "normalizedUpper": 1.4509285428764542,
    "blockRate": 0.5085240086919189
  },
  {
    "r": 7,
    "n": 2187,
    "maxUpper": 6396213002137,
    "maxLower": 6396213002130,
    "secondUpper": 4809908486292,
    "secondSite": 890,
    "normalizedUpper": 1.4543304592136792,
    "blockRate": 0.5072912812680543
  },
  {
    "r": 8,
    "n": 6561,
    "maxUpper": 6406835474684,
    "maxLower": 6406835474676,
    "secondUpper": 4821103653485,
    "secondSite": 4616,
    "normalizedUpper": 1.4567457298389854,
    "blockRate": 0.5063632161822988
  },
  {
    "r": 9,
    "n": 19683,
    "maxUpper": 6415288992359,
    "maxLower": 6415288992350,
    "secondUpper": 4826318531714,
    "secondSite": 16766,
    "normalizedUpper": 1.4586678372231745,
    "blockRate": 0.5056467417962857
  },
  {
    "r": 10,
    "n": 59049,
    "maxUpper": 6420078634877,
    "maxLower": 6420078634867,
    "secondUpper": 4830917542820,
    "secondSite": 54674,
    "normalizedUpper": 1.4597568758465513,
    "blockRate": 0.5050580698281243
  },
  {
    "r": 11,
    "n": 177147,
    "maxUpper": 6423843393752,
    "maxLower": 6423843393741,
    "secondUpper": 4832930161049,
    "secondSite": 170585,
    "normalizedUpper": 1.4606128829091176,
    "blockRate": 0.5045795479749087
  },
  {
    "r": 12,
    "n": 531441,
    "maxUpper": 6426704162186,
    "maxLower": 6426704162173,
    "secondUpper": 4835349464731,
    "secondSite": 255878,
    "normalizedUpper": 1.4612633463425482,
    "blockRate": 0.5041819048238487
  },
  {
    "r": 13,
    "n": 1594323,
    "maxUpper": 6428368704691,
    "maxLower": 6428368704677,
    "secondUpper": 4836558277758,
    "secondSite": 1180979,
    "normalizedUpper": 1.4616418194898415,
    "blockRate": 0.5038429541143093
  },
  {
    "r": 14,
    "n": 4782969,
    "maxUpper": 6429263989544,
    "maxLower": 6429263989529,
    "secondUpper": 4838420176460,
    "secondSite": 1771469,
    "normalizedUpper": 1.4618453836974368,
    "blockRate": 0.503551690723975
  }
]
```

Certified bound at r=14: 2^14 p_14(-1) <= 6429263989544/2^42. The previous exact block inequality c_b=max p_(b+1)(y)/p_1(y mod3) is submultiplicative. With b=13,
c_13 <= (3*6429263989544/(4*2^42))*2^-13.
Cross-multiplying positive integers shows (3*6429263989544)*1000000^13 < (4*2^42)*1007104^13. Hence c_13^(1/13)<0.503552 and for **every** r and named terminal residue y, p_r(y)=O(0.503552^r). The all-one rail still gives lower bound 2^-r. The exponential rate 1/2 and unique ghost extremality for unbounded r remain open. The second-largest shore ratio stays about 0.752 at large tested r, so an attempted induction requiring a <=3/4 uniform gap is false already at r=5. Even where the ghost has its maximal predecessor, the complete cyclic tail cannot be thrown away. The interval certificate through r=14 is finite, but the block rate upper bound holds at all r.

## Replay
```js
let M=1,S=2**42,Plo=new Float64Array([S]),Phi=new Float64Array([S]);
for(let r=1;r<=14;r++){
 let n=3*M,inv4=(n%4===1?3*n+1:n+1)/4;
 let maxprev=0;for(let v of Phi)if(v>maxprev)maxprev=v;
 let lo=0,hi=Math.ceil(4*maxprev/3),loops=Math.max(1,Math.ceil(32/M));
 for(let z=0;z<loops;z++){
  let y=((n-1)*inv4)%n;
  for(let j=M-1;j>=0;j--){let x=((2*y-1)/3)%M;
   lo=Plo[x]+Math.floor(lo/4);hi=Phi[x]+Math.ceil(hi/4);y=y*inv4%n}
 }
 let Qlo=new Float64Array(n),Qhi=new Float64Array(n);
 function set(y,lo,hi){Qlo[y]=lo;Qhi[y]=hi;let yh=(y%2?y+n:y)/2;
  Qlo[yh]=Math.floor(lo/2);Qhi[yh]=Math.ceil(hi/2)}
 set(n-1,lo,hi);let y=(n-1)*inv4%n;
 for(let j=M-1;j>0;j--){let x=((2*y-1)/3)%M;
  lo=Plo[x]+Math.floor(lo/4);hi=Phi[x]+Math.ceil(hi/4);set(y,lo,hi);y=y*inv4%n}
 let m=0,sec=0,mi=0;for(let y=2;y<n;y+=3){let v=Qhi[y];if(v>m){sec=m;m=v;mi=y}else if(v>sec){sec=v}}
 if(r>1&&!(mi===n-1&&Qlo[n-1]>sec))throw Error("uncertified");
 if(r===14){let num=3n*BigInt(m),den=4n*(2n**42n);
  if(!(num*1000000n**13n<den*1007104n**13n))throw Error("rate");}
 M=n;Plo=Qlo;Phi=Qhi;
}
```

## Cross-lenses
- [Golden all-radix minimal automaton](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212): exact periodic carry state, with no representative guessed from raw size.
- [Lucas/Mersenne return split](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): keep the periodic root order distinct from the weighted transient.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): cyclic renewal parameter is exactly geometric here.
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the circular boundary value is uniquely fixed by the contraction and retained across all named cuts.
