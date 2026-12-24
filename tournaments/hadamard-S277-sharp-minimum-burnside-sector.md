# S277 extension (Hadamard chronological pass 208): the absolute minimum Burnside sector

**Theorem (unconditional asymptotic with all logarithmic orders).** Let (T_n) be the smallest positive normalized odd-cycle Burnside sector for A000568(n). All sufficiently large minimizers have no unit parts and have pairwise coprime parts. Let L=log₂ n, and put

    f_n(r)=n/2+r²/2−r−r log₂(n/r),   r>0.
    ρ+log₂ρ=L+1−log₂ e.

For every fixed A>0,

    log₂ T_n = min_{r positive integer, r≡n mod 2} f_n(r) + O_A(L^(−A)).

Every minimizing partition has its number of parts among the two parity-compatible neighbors of ρ (if ρ is itself compatible, only ρ). Moreover every part is n/r·(1+O_A(L^(−A))) for each fixed A. Hence

    log₂ T_n = n/2−ρ²/2−ρ log₂ e + (dist(ρ, 2Z+n))²/2 + O(1/L).

The parity oscillator multiplies the baseline sector by a factor between 1 and √2 asymptotically. The minimum grows exponentially, but the true comparison is sharper than the inherited lower bound by order L log L. This is an all-order asymptotic for the *smallest discarded positive sector*, not for the entire census.

## 1. Separate geometric energy and discrete collision tariff

Source: [S277 absolute recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/absolute/PROOF.md). Notation: odd parts a_i, multiplicities m_j, z=∏a_i∏m_j!, and e=Σ(a_i−1)/2+Σ_{i<j}gcd(a_i,a_j). Sector weight=2^e/z.

Write p_i=a_i/n, u_i=1/r and D₂(u||p)=Σ u_i log₂(u_i/p_i). There is an exact identity

    log₂(weight)= f_n(r) + r D₂(u||p) + C − Σ_j log₂(m_j!),
    C=Σ_{i<j}(gcd(a_i,a_j)−1).

The first residual is a reverse relative entropy, not an approximation. Every repeated j≥3 pays at least 2·binom(m_j,2) in C, while log₂(m_j!)≤binom(m_j,2) (h≤2^(h−1)). Thus those repetitions pay a net tariff ≥1 if any occur. Every common divisor of distinct odd nonunit parts pays ≥2. Units need separate treatment because gcd(1,1)=1.

By the inherited bound, log₂(weight)≥n/2+r²/2−r(1+L). For odd n use partition (n), for even n use (1,n−1). Both have weight strictly below 2^(n/2) for n≥3. Consequently any minimum has r<2(1+L).

If k parts equal 1, s=r−k, the nonunit product is at most ((n−k)/s)^s (s=0 interpreted as empty product). Set g(x)=x log₂(n/x), g(0)=0. Then

    log₂(weight) ≥ f_n(r) + g(r)−g(s)−log₂(k!)
                         ≥ f_n(r) + k[log₂(n/r²)−log₂ e].

Indeed g'(x)=log₂(n/x)−log₂ e is decreasing and log₂(k!)≤k log₂ r; nonunit multiplicity terms are paid by C as above. In the possible minimizing range r<2(1+L), a unit part therefore costs >1 bit for large n. The two tariffs cannot be hidden by balancing the remaining lengths.

## 2. Near-equal, pairwise-coprime witnesses with exact sum

f''_n(r)=1+1/(r ln 2)>1. Its unique positive real minimizer ρ solves the stated equation and ρ=L−log₂ L+1−log₂ e+o(1). On the parity grid the minimum occurs at one of the two bracketing integers. In particular r∼L.

Fix any integer B≥3, and write x=n/r. Use r−1 distinct odd primes in

    x(1−L^(−B)) < p < x.

Existence for sufficiently large n follows unconditionally from de la Vallée Poussin's prime-number theorem with error O(x exp(−c√log x)): the interval contains ∼x/(L^B log x) primes, much larger than r. Reference: [de la Vallée Poussin, 1899, original memoir](https://doi.org/10.3406/marb.1899.2449). No conjectural prime gaps used. Set final part a_r=n−Σp_i; it is odd by the parity grid, and lies strictly between x and x(1+(r−1)L^(−B)). For large n it lies below twice every chosen prime, and above each of them. Hence gcd(a_r,p_i)=1, irrespective of whether a_r is prime.

Write a_i/x=1+δ_i. Then Σδ_i=0, max|δ_i|=O(r L^(−B)), and Σδ_i²=O(r² L^(−2B)). The exact entropy residual is −Σlog₂(1+δ_i)=O(r² L^(−2B)), by the cancellation of the linear term. C and all multiplicity terms vanish. Thus the parity-grid lower envelope is attainable to O_A(L^(−A)) for arbitrary A, by taking B sufficiently large.

For large n this upper bound is less than f-grid-min+1. Section 1 excludes every unit, every duplicate and every noncoprime pair in a minimizing partition. The exact identity now gives the lower bound without correction. Any parity-grid integer outside the two bracketing neighbors has f-excess at least 2 (integrate f''>1 from the nearer neighbor on the same side of ρ). It cannot minimize. If ρ is on the grid, the next possible integer is distance 2 with the same exclusion. The entropy residual of any minimizer is O_A(L^(−A)) for each A. Pinsker in natural logs bounds ||u−p||₁²≤2 ln 2 D₂(u||p); hence max|a_i/x−1|≤r||u−p||₁=O_A(L^(−A)), choosing a stronger A in the entropy bound.

Finally f_n(ρ)=n/2−ρ²/2−ρ log₂ e. Taylor's theorem on |r−ρ|≤2 gives f_n(r)=f_n(ρ)+(r−ρ)²/2+O(1/L). Both sides of the parity bracket may compete near a midpoint, so rounding ρ alone is not asserted to give the exact minimizer. This exact distinction matters for the archived interval/residue recovery. The correction to the inherited square-completion bound is +Θ(L log L).

## 3. Consequences for a real + discrete reader
- The smallest positive sector is asymptotically of size 2^(n/2−(log₂ n)^2/2+Θ(L log L)); every omission costs at least this. There is no shrinking real-error budget until the discrete support is complete or corrected.
- In the extremal sector there is no multiplicity factorial or gcd enhancement. Odd prime allocation supplies independent cycle clocks without requiring every part prime. In particular the last residual integer is a necessary closure leg, not an extra primality hypothesis.
- A finite exact minimization at sufficiently large n may restrict to the two possible part counts and coprime near-equal parts, maximizing their product. This does not make full A000568 enumeration polynomial-time or certify Chan–Pak coverage.
- Euclid S6007 distinguishes an exact angular blur loss from a local upper bound. Here the *exact* reverse-entropy residual distinguishes continuous balancing from the discrete gcd and multiplicity tariffs. Both retain the missing comparison coordinate instead of assuming marginal smoothness recovers the integer.

## 4. Reproducible finite controls (not used for asymptotic proof)
Exhaustive odd partitions for n=1..60, **101,982** sector comparisons, using exact integer cross-products (2^e z' vs 2^e' z). Representative minimum witnesses:
```json
[
  {
    "n": 1,
    "a": [
      1
    ],
    "e": 0,
    "z": "1"
  },
  {
    "n": 2,
    "a": [
      1,
      1
    ],
    "e": 1,
    "z": "2"
  },
  {
    "n": 3,
    "a": [
      3
    ],
    "e": 1,
    "z": "3"
  },
  {
    "n": 4,
    "a": [
      1,
      3
    ],
    "e": 2,
    "z": "3"
  },
  {
    "n": 5,
    "a": [
      5
    ],
    "e": 2,
    "z": "5"
  },
  {
    "n": 6,
    "a": [
      1,
      5
    ],
    "e": 3,
    "z": "5"
  },
  {
    "n": 7,
    "a": [
      7
    ],
    "e": 3,
    "z": "7"
  },
  {
    "n": 8,
    "a": [
      3,
      5
    ],
    "e": 4,
    "z": "15"
  },
  {
    "n": 9,
    "a": [
      9
    ],
    "e": 4,
    "z": "9"
  },
  {
    "n": 10,
    "a": [
      3,
      7
    ],
    "e": 5,
    "z": "21"
  },
  {
    "n": 11,
    "a": [
      11
    ],
    "e": 5,
    "z": "11"
  },
  {
    "n": 15,
    "a": [
      3,
      5,
      7
    ],
    "e": 9,
    "z": "105"
  },
  {
    "n": 20,
    "a": [
      9,
      11
    ],
    "e": 10,
    "z": "99"
  },
  {
    "n": 25,
    "a": [
      5,
      9,
      11
    ],
    "e": 14,
    "z": "495"
  },
  {
    "n": 30,
    "a": [
      13,
      17
    ],
    "e": 15,
    "z": "221"
  },
  {
    "n": 35,
    "a": [
      7,
      13,
      15
    ],
    "e": 19,
    "z": "1365"
  },
  {
    "n": 40,
    "a": [
      7,
      9,
      11,
      13
    ],
    "e": 24,
    "z": "9009"
  },
  {
    "n": 45,
    "a": [
      13,
      15,
      17
    ],
    "e": 24,
    "z": "3315"
  },
  {
    "n": 50,
    "a": [
      9,
      11,
      13,
      17
    ],
    "e": 29,
    "z": "21879"
  },
  {
    "n": 55,
    "a": [
      15,
      17,
      23
    ],
    "e": 29,
    "z": "5865"
  },
  {
    "n": 60,
    "a": [
      11,
      13,
      17,
      19
    ],
    "e": 34,
    "z": "46189"
  }
]
```
Replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n=1;n<=60;n++){
 let best=null,arr=[];
 function rec(rem,min,e,z,prev,m){
  if(!rem){
   if(!best||(1n<<BigInt(e))*best.z<(1n<<BigInt(best.e))*z)best={e,z,a:arr.slice()};
   return;
  }
  for(let j=min;j<=rem;j+=2){
   let de=(j-1)/2;for(let a of arr)de+=gcd(a,j);
   let mm=j===prev?m+1:1;arr.push(j);
   rec(rem-j,j,e+de,z*BigInt(j*mm),j,mm);arr.pop();
  }
 }
 rec(n,1,0,1n,0,0);console.log(n,best);
}
```

## 5. Three fresh archive roots
- [kind-pasteur:2026-03-22:S20ca](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7): orbifold isotropy and variable covering degree: the z-factor is the literal cycle-type stabilizer correction (not a topological Euler characteristic claim).
- [claudebox:2026-06-11:S1](https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97): Barba flag spectral two-level maxdet ladder: compare an ideal balanced AM–GM shape against the arithmetic multiplicities; the current extremum uses coprime cycle lengths instead of flat eigenvalues.
- [klein:2026-07-09:S199](https://github.com/eliottcassidy2000/math/commit/fcc2a9c40278a6ce6f2dec3fb682052646cab6fb): lonely-runner step-7 co-offset resonance: aggregate spread loses modular collisions. Here the gcd tariff detects each pair exactly, including a possible composite last leg.

No RH, Chan–Pak or other open conjecture resolved. Archive source remains read-only.
