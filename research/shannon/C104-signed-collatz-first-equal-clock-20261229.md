# C104: signed Collatz's first common odd valuation clock is five, not a numerical guess

Corpus chunk104, lines 45572–46033, proposes the four-ray signed Collatz model and its common 8:9 block clock. Distinguish real (3x+1) and imaginary (3x−1) ghost charts with the SAME positive odd physical seed. Let K_±(h,x) be the sum of the actual accelerated valuations of the first h odd steps on each chart. Then:

* K_+(h,x)≠K_−(h,x) for every odd positive x and h=1,2,3,4.
* At h=5, equality occurs on precisely eight disjoint odd residue cylinders:
  K=8: x≡175,337 mod512;
  K=9: x≡123,431,593,901 mod1024;
  K=10: x≡635,1413 mod2048.
  These have combined density 9/512 among odd seeds. The first positive common seed is 123, with K=9. No bound on seed size is assumed.

## Exact all-depth compiler
For a positive valuation tape a_1,…,a_h with total K, let s_j be the first j valuations summed, s_0=0. Define C(s)=Σ_{j=0}^{h−1}3^{h−1−j}2^{s_j}. Then the signed endpoint is (3^h x ± C(s))/2^K. Actual realization of the tape is equivalent to the single odd residue condition 3^h x ± C(s)≡2^K mod 2^{K+1}: for any intermediate j<h, reduce this congruence mod 2^{s_j+1}; the tail at index j contributes precisely 2^{s_j} and subsequent terms vanish, giving the exact odd intermediate endpoint. For two tapes with common K, the residues coincide iff C(s)+C(t)≡0 mod 2^{K+1}. Each pair meeting this condition therefore gives exactly one residue class of actual positive odd seeds. Different realized tapes cannot give overlapping cylinders at the same h.

Search all exponent lists WITHOUT a K cutoff as follows. Both initial exponents 0 are included, so initial coefficient C=2·3^{h−1}. List the remaining distinct exponents in increasing order. At some prefix with last exponent e and positive partial sum C, let f be the next exponent. Necessarily e<f≤v₂(C): all future terms are multiples of 2^f, and required final divisibility by 2^{K+1} with K>f forces divisibility of the partial sum by 2^f. At f either rail may take its next exponent, or both rails take f. At the last exponent e, list all K with e<K<v₂(C). This recursion is exhaustive by induction and finite for every h: depth ≤2h−2 and each node has finitely many f. Conversely every returned tape pair meets the exact residue condition. The recursion naturally retains the signed ghost relation through the same physical seed, rather than independently choosing a plus cylinder and a minus cylinder.

Exact BigInt replay:
```js
function v2(x){let v=0;while(!(x&1n)){v++;x>>=1n}return v}
function solve(h){
 let p=Array.from({length:h},(_,j)=>3n**BigInt(h-1-j)), hits=[],nodes=0;
 function rec(a,b,e,C){
  nodes++;let v=v2(C);
  if(a.length===h&&b.length===h){
   for(let K=e+1;K<v;K++)hits.push({K,a:[...a],b:[...b]});return}
  for(let f=e+1;f<=v;f++){
   if(a.length<h)rec([...a,f],b,f,C+(p[a.length]<<BigInt(f)));
   if(b.length<h)rec(a,[...b,f],f,C+(p[b.length]<<BigInt(f)));
   if(a.length<h&&b.length<h)rec([...a,f],[...b,f],f,C+((p[a.length]+p[b.length])<<BigInt(f)));
  }
 }
 rec([0],[0],0,2n*p[0]);return {hits,nodes}
}
```
For h=1,…,8 the numbers of nodes are 1,8,40,194,976,5028,26342,139730, and returned ordered pairs are 0,0,0,0,8,84,578,3434. For h5 the K histogram is 2,4,2 at 8,9,10 respectively; invert 3^5 modulo 2^{K+1} to obtain the listed residues. Under negation plus/minus tapes swap. Direct scanning all odd seeds <2^20 independently matched the density at h5, with 9,216 actual starts, and gave no equal clocks at h≤4. The exact recursion, rather than this scan, certifies the all-start cutoff. This is an actual signed clock obstruction; it does not show eventual convergence, nor does equal clock imply equal endpoint. At h5 the two actual orbits have necessarily different positive outputs because the two positive offsets add when compared.

Three archive lenses: [signed valuation phase fence](https://github.com/eliottcassidy2000/math/commit/dbee893dd0fbc80c2e816ea4d14297e235e81dd5), [first crossing mechanical boundary](https://github.com/eliottcassidy2000/math/commit/cd00f21afb7d9c71a22d9280e269f9eee81297f3), [binary/ternary graph carrier](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md).
