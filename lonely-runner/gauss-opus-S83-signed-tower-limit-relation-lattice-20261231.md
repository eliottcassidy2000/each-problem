# S83 transfer: signed p-adic shadows and the actual tower-limit equivalence

Source: [opus S83 actual session](https://github.com/eliottcassidy2000/math/commit/129f2769d82123fec31703e5a6718c5aed89ebcb), multiplicative_tower_opus_S83.py and HYP-4126. Correct: multiplicative translates and nested witness lifting. The statement "level 3 only dilation shadows" and even the all-level version need an independent-sign quotient, not merely global reflection. S82's per-column heuristic is replaced by our exact one/two-column law (neither says the full cover count).

## Exact signed tower subfamily, every depth

For odd prime p and Q=p^e, e>=2, take d a unit modQ up to sign and independently choose signs for each pair {r,p-r}, r=1,...,(p-1)/2, applying the same sign to both slots. Reduce d*r with the chosen sign modulo Q and reorder by raw residue mod p. This produces a full complete-unit mod-p pattern, and every a/Q has min clearance <=1/p, by the ordinary p-point circle pigeonhole applied to the AP (1,...,p-1), since independent sign changes preserve clearance. Reduction of an a/Q witness with a not unit also cannot exceed 1/p. At time 1/p the clearance is exactly 1/p. Thus all these patterns cover at every level.

There are exactly (phi(Q)/2)*2^((p-1)/2) distinct signed charts. To prove no duplicates from different scalars up to sign, equality of folded sets implies multiplication by a unit u stabilizes the folded set +/-[1,p-1]. Because it must send 1 into that set, choose 1<=u<=p-1 up to sign. If u>=2 take r=ceil(p/u)<=p-1. Then p<=ur<=2p-2<Q-(p-1) for Q>=p^2, not a member of the set: contradiction. Once d is fixed up to sign, each pair's choice is recovered by its labeled residue value, since d*r and -d*(p-r) differ by dp, nonzero modQ. So the 2^((p-1)/2) choices are distinct. The ordinary unsigned dilation subset has phi(Q) charts, just two globally constant sign choices per d up to sign. Every parent signed chart has exactly p signed lifts within this subfamily: d lifts to the next unit group, signs unchanged.

At p=13 there are 32 times as many signed as literal unsigned shadows, forever. The literal level-3 shadow conjecture is false even if it held after independent signs. These exact counts for the signed subfamily (heavy means >=7 values exceed 13; primitive means ordinary gcd=1; sieve means every modulus 2..12 covered) show the physical height issue:
Q | total | heavy | primitive heavy | sieve-closed primitive heavy | least max in last class
169 | 4992 | 4948 | 4923 | 1146 | 75
2197 | 64896 | 64852 | 64529 | 16396 | 809
28561 | 843648 | 843604 | 839360 | 213449 | 9557
At Q=2197 d=740, mask18 gives (92,717,809,69,694,786,46,671,763,23,648,740), a genuinely primitive sieve-closed representative <1605, yet no a/2197 witness. Not a non-signed shadow; it refutes only the literal unmerged classification and the proposed unsigned finite row bank. All-level positive integer counterexamples to LRC are not claimed.

## Exact inverse-limit theorem: no independence heuristic needed

Let v=(v_1,...,v_(p-1)) in Z_p^(p-1) with residues complete nonzero mod p. Write R_e=v mod p^e, and consider the probability measure mu_e uniformly on the finite subgroup of T^(p-1) consisting of a R_e/p^e mod 1, a=0,...,p^e-1. These groups are nested. Define the integer relation lattice
  L={m in Z^(p-1): sum m_i v_i=0 in Z_p}.
It is saturated: k m in L with k nonzero implies m in L since Z_p is a domain. Hence a unimodular integer coordinate change takes L to the span of the first rank(L) coordinate covectors; the annihilator H={x: m dot x=0 mod1 for all m in L} is a connected torus.

For every character indexed by integer m, Fourier coefficient of mu_e is exactly 1 if m dot v=0 mod p^e and 0 otherwise. Thus it converges to 1_L(m), precisely Haar's coefficient on H (in the changed coordinates this is trivial). Trigonometric polynomials are uniformly dense in continuous periodic functions, e.g. by convolution with the product Fejer kernels. Consequently mu_e converges weakly to Haar on H, and the closure of the nested subgroup is H: every nonempty relatively open subset of H has positive Haar mass, so it meets some level. In particular
  all levels cover at threshold h  <=>  H intersects NO open box (h,1-h)^(p-1).
No character sum bound on a short interval alone gives this implication; the exact integral relation lattice is the missing register.

For each integer w in L^perp (literal equations m dot w=0), the real circle t*w lies in H. If all levels cover at 1/p, then any such w whose residues are complete mod p has M(w)=1/p, by the 1/p-grid lower bound. And there are such w at every precision: in the same unimodular coordinates, v has first rank(L) coordinates zero in Z_p, and choose arbitrary integer representatives of each of the remaining coordinates modulo p^e. Transform back to get integer w≡v mod p^e satisfying ALL exact relations. Gcd normalization is allowed because p does not divide the gcd and it permutes raw residues; signed speeds allowed.

This proves the following useful equivalence, entirely unconditionally as an equivalence:
- (A) Every integer bank of p-1 signed speeds with complete nonzero residues modulo p and M=1/p, after gcd normalization, has absolute speeds {1,...,p-1}.
- (B) Every p-adic bank as above which covers at every power p^e is a signed dilation shadow (v_i = unit times a signed permutation of 1,...,p-1, respecting the residue labels).

B=>A by embedding the integer bank in Z_p (rational scalar must be an integer after the primitive normalization since an absolute coordinate is the scalar). For A=>B, every approximant in the exact lattice is tight and therefore in one of finitely many signed AP rays. Some ray recurs for infinitely many e; compactness of Z_p^units gives a limit scalar on that ray. Equivalently, if H has dimension >=2, then a single congruence class of approximants w_0+p^e(L^perp) contains infinitely many distinct rational rays, so it cannot consist of signed AP rays. Hence a higher-rank limiting cover would give infinitely many ordinary primitive tight banks, all with complete residues. A rank-one cover is itself an integer primitive tight bank multiplied by a p-adic unit: choose a primitive integer generator w of L^perp, its Bézout coefficients give a scalar in Z_p, a unit as every coordinate of v is a unit. This identifies what the tower limit actually encodes. It does NOT prove either A or B outright, nor the stronger claim that a fixed finite level suffices.

## Exact finite replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let Q of [169,2197,28561]){
 let count=0,heavy=0,primitive=0,sieve=0,minH=Infinity,ex=null;
 for(let d=1;d*2<Q;d++)if(d%13)for(let mask=0;mask<64;mask++){
  let V=new Array(12);
  for(let r=1;r<=12;r++){
    let s=mask>>(Math.min(r,13-r)-1)&1?-1:1;
    let v=(s*d*r%Q+Q)%Q;V[v%13-1]=v;
  }
  count++;if(V.filter(v=>v>13).length<7)continue;heavy++;
  if(V.reduce(gcd)!==1)continue;primitive++;
  if(![7,8,9,10,11,12].every(d=>V.some(v=>v%d===0)))continue;
  sieve++;let h=Math.max(...V);if(h<minH){minH=h;ex={d,mask,V}}
 }
 console.log({Q,count,heavy,primitive,sieve,minH,ex});
}
```

The six maximal modulus checks imply all smaller d=2..6 because each divides one of 7..12. The scalar/sign proof guarantees distinctness, no huge set deduplication required. All arithmetic in these finite cases is exact; replay executed. No Lean replay.

Three archive lenses: [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Frobenius/gluing distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The peer [generating ternary odometer proof](https://github.com/eliottcassidy2000/each-problem/commit/068509e792ef1e9823fdd906c2bff79c243a9c38) also separates finite-digit observations from an actual limiting character register, but is a different arithmetic dynamical system.
