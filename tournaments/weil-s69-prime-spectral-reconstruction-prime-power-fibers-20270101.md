# S69: prime spectral reconstruction and sharp marked prime-power ambiguity

Source: [S69](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [THM-145 (archived as conjecture)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-145-spectral-topological-bridge.md). Independent proof, not a rank-formula computation.

Let n be odd, S a skew connection set in Z/n, and f=1_S-1_{-S}, with f(0)=0. Write F(X)=sum f(j)X^j. For every nontrivial n-th root z, F(z)=2 sum_{s in S}z^s+1 is purely imaginary. Thus Q(z)=|sum_{s in S}z^s|^2=(1-F(z)^2)/4.

**Theorem 1 (all odd primes).** For two skew sets S,T on Z/p, equality of even ONE Fourier magnitude Q_S(z)=Q_T(w), for nontrivial p-th roots z,w, forces a multiplier equivalence. Indeed choose a unit u so w=z^u; after relabeling T by u, F_S(z)^2=F_T(z)^2. The field property gives F_S(z)=±F_T(z). The polynomial difference has degree <=p-1, is divisible by Phi_p=1+...+X^(p-1), and has constant coefficient zero. Hence it vanishes identically. The negative sign is just multiplier -1. Conversely a multiplier permutes the unmarked Fourier spectrum. Consequently the complete ESF tuple determines the isomorphism type among prime circulant tournaments. All graph invariants, including GLMY path homology and the multiset of per-character Omega dimensions, follow; under the symbol-matrix independence of character used in THM-145 this proves precisely its all-prime uniqueness claim. A named Fourier character is transported, not necessarily fixed. This does not prove the desired explicit closed formula for Omega or any spectrum/topology assertion on unrestricted tournaments.

**Theorem 2 (marked spectra for arbitrary odd n).** For a fixed f, exactly the candidates obtained by choosing independently a sign on each nonzero conductor component can have identical *marked* magnitude data. CRT identifies Q[X]/(X^n-1) with the product of Q(zeta_d), d|n; the constant component is zero. In each factor the equal-square relation means sign ±. A candidate must still have coefficients f(0)=0, f(-x)=-f(x), f(x) in {±1} for x nonzero. This gives an upper bound 2^(tau(n)-1) without assuming arbitrary signs preserve the alphabet.

**Theorem 3 (sharp p-power rigidity at p^2 and equality classification at p^a).** Let n=p^a. The projection onto conductors dividing p^(a-1) is averaging f over cosets modulo p^(a-1); denote it A. The top component f-A is nonzero (the central fiber contains 0 and nonzero values). Reversing only this component gives 2A-f. For any fiber not containing 0, its p entries are ±1. If it is mixed, A is a nonzero odd numerator divided by p; for both signs of f to map to ±1 under 2A-f requires A=0, impossible. Thus a top-component-only reversal is valid iff all noncentral fibers are constant. The central fiber has mean zero by oddness, so it is automatically allowed.

At n=p² both conductor components are nonzero (coarse sums off 0 are odd); all signs differ only by global sign and top-only reversal. Therefore a marked spectrum has exactly two skew sets unless all noncentral fibers are constant, in which case it has exactly four. In the latter case the board is a lexicographic product of two p-site circulant tournaments: the first nonzero p-adic digit decides the arc, each layer independently reversible. These four orientations are isomorphic by reflecting their respective digits in the lexicographic coordinate system.

For n=p^a the upper bound 2^a is attained exactly by the iterated p-site lexicographic products just described. If attained all a components are nonzero and all sign choices legal; in particular top-only reversal legal, hence all noncentral fibers constant. Then f-A is supported on the central fiber, while A is a skew sign function on Z/p^(a-1) lifted periodically (zero on the central fiber). All lower sign choices must be legal on this smaller function; induction proves necessity. Conversely such products have one nonzero disjointly supported component per level: at the top the central fiber, at lower levels their lifted supports. Reversing each level independently gives 2^a distinct candidates, all realized and isomorphic as abstract tournaments by reflecting the appropriate digits. This is marked-spectrum rigidity/equality, not general unmarked composite rigidity.

Exact finite replay by correlation (equivalent to marked Q by the DFT):
```js
for (let n of [3,5,7,9,11,13,15,25]) {
 let m=(n-1)/2, C=new Map();
 for(let mask=0;mask<2**m;mask++){
  let f=Array(n).fill(0);
  for(let j=1;j<=m;j++){f[j]=(mask>>(j-1)&1)?1:-1;f[n-j]=-f[j];}
  let k=Array.from({length:m},(_,i)=>f.reduce((s,x,j)=>s+x*f[(j+i+1)%n],0)).join(",");
  C.set(k,(C.get(k)||0)+1);
 }
 let hist={};for(let k of C.values())hist[k]=(hist[k]||0)+1;console.log(n,hist);
}
```
Results n=3,5,7,11,13: respectively 1,2,4,16,32 fibers of size 2 only. n=9: 6 of size 2,1 of size 4. n=15: 56 of size 2,4 of size 4. n=25: 2040 of size 2,4 of size 4. At n=9 and25 respectively 4 and16 orientations in the lexicographic sector, in exact agreement.

**Three distinct archived lenses / scope:** [odd prime orbit charts](https://github.com/eliottcassidy2000/math/commit/7363371836804e94f3189ea56d4a9a09fb4cf894) distinguish multipliers from arbitrary spectrum permutations; [difference coverage vs homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) warns that removing actual difference multiplicities loses topology; [Paley chirality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md) marks the converse action. The K5 local-frame parity debate is a complementary example: global relabeling may exchange banks, whereas marked conductor signs and row classes are different observers. No inference of actual geometric trace realizability or Chan–Pak coverage.
