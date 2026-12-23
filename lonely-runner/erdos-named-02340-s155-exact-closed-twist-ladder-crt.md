# S155 — exact failure set for the whole closed twist ladder

Named lap 2340. Original [codex S155 twist ladder](https://github.com/eliottcassidy2000/math/commit/6c2def096aebff0e968d19015daf3ac6294525f8) found that q<=27 misses five divisor-loaded tails 84m, m=1..5, while q41 has a witness. That is a bounded result. Here the complete synchronized CRT obstruction for all denominators up to ANY B>=20000 is explicit for the actual one-hole AP core C={1,...,11,13} with one outsider w>13. This replaces the fixed-denominator heuristic with an exact density and an adaptive height budget. General LRC remains open.

## 1. Large grids, including composites

Let grid q mean all a/q with integer a, not only reduced fractions. This does not change the full ladder q<=B. Let E={0,12,-12,24,-24}.

**Large-grid rule.** For q>2520 the strict-grid miss residues are exactly E modulo q. The closed-grid miss residues are exactly E modulo q when 14 does not divide q, and just 0 when 14 divides q.

Proof: extend the source-pinned [S36 large-prime five-residue result](https://github.com/eliottcassidy2000/each-problem/commit/3ba4421b66e144cc7c4d975d964c96e72ef6e83b) to composite grids. The core is strictly safe on (29/70,41/98), of length1/245. If every strict-core numerator in that interval is killed by w, their consecutive centered wa mod q residues lie in [-q/14,q/14], even for a strict-grid miss. Their differences must all equal the unique signed residue h of w in [-q/7,q/7] (comparison interval width<q). There are K>=q/245−1 consecutive numerators, K−1>=q/490 for q>=980. Hence |h|<=70. For a closed-grid miss the same bound holds, with open centered limits.

The finite signed-speed bank h=1..70 from S36 is independent of q: h=12 or24 has ONLY the six closed points t=a/14 with a unit, all other h>=1 have a strict interval of length >=1/2520. For clarity, this bank is reproducible by the exact rational endpoint sweep described below. Every grid q>2520 hits any open interval of that length, including nonprime grids, while the six tight points occur iff 14|q. Zero kills all points. This proves the complete large-grid rule.

The small-grid audit q=2..2521 gives the last strict extra alias at q2520 and last closed extra alias at q2479, both with h36; the two cutoffs are not asserted optimal for the full prime-only version. For q14 the closed-grid miss is precisely w=0 mod14 (core-safe phases include all unit a/14). Thus every closed-ladder miss beyond 14 is a multiple of14.

## 2. Complete synchronized CRT failure classification

For integer B>=20000 define

    L_B = lcm(1,...,B),
    P_B = {prime p : B/5 < p <= B},
    M_B = L_B / product_{p in P_B} p.

**Theorem.** C union {w} has no closed witness with denominator <=B iff

    w = 0 mod M_B,
    w mod p belongs to E for every p in P_B.

There are EXACTLY 5^|P_B| failing residue classes modulo L_B, because each p in P_B has exponent one in L_B and the conditions are independent on coprime prime-power factors. All of them can be lifted to positive w>13, and all failures lie on the 84-tail family (M_B contains84).

Necessity: from q14, 14|w. For any q divisible by7 with q>2520 the large-grid rule forces q|w: ±12 and ±24 are nonzero modulo7. For every d<=B/7, choose q=7d if it exceeds2520, or the first multiple of7d above2520 otherwise. In the second case q<=5040<=B. Hence d|w, so lcm(1,...,floor(B/7)) divides w.

Now take a prime power p^e<=B with e>=2. If already <=B/7 it divides w. Otherwise p^e>2520, so w modulo it is an h in E. For p>=7 its predecessor p^(e−1) lies <=B/7 and is >24 because p^(e−1)>=sqrt(p^e)>sqrt(B/7)>24. That predecessor divides w, forcing h=0. For p=2,3,5 the greatest power of p not exceeding B/7 is >24 and divides both w and p^e, again h=0. Every higher prime power is forced.

For a prime p in (B/7,B/5], use q=5p<=B. Since 5|w but every nonzero h in E is not divisible by5, the large-grid rule at 5p forces 5p|w. Together with the already forced primes below B/7, this proves M_B|w. For the remaining primes p>B/5 the individual large-grid rule gives precisely E.

Sufficiency: for q<=B, either q divides M_B or q=kp with p in P_B, k<=4. In the former case w is zero mod q. In the latter p>4000, q>2520 and 14 does not divide q. Each h in E is divisible by k=1,2,3,4. Since k divides M_B, we have w=0 mod k and w=h mod p, so CRT gives w=h mod kp. The large-grid rule certifies miss. This covers every q, including composite q and all small exceptional q.

## 3. Consequences

The exact miss density on the full height line is

    5^(pi(B)-pi(B/5)) / L_B.

Conditioned on the actual 84m rail it is 84 times this quantity (every failure lies on the rail). Using the standard prime number theorem log L_B ~ B and pi(B)=O(B/log B), this is exp(-B+o(B)); it is not the naive product of individual q miss densities because numerous composite clocks synchronize their aliases and force zero on small prime powers. For a failing positive w, w>=M_B and log M_B ~ B/5. Consequently for every large w its first closed-witness denominator is <=(5+o(1)) log w; a positive w=L_B shows the worst-case scale is at least (1-o(1))log w. The sharp leading constant in that height extremum remains open. This is an exact denominator-bank obstruction, not a new estimate of the physical maximin or general conjecture.

Example B=20,000: |P_B|=1712; M_B has exactly1773 decimal digits; log10(miss density) is approximately -7479.0517. No finite fixed ladder can certify all these rows even though the single-swap maximin family is known to be safe.

## 4. Controls

Reproducible finite bank for step1: list 0,1 and every (14j+1)/(14v),(14j+13)/(14v), j=0..v−1 for v in C union {h}. Sort by exact cross multiplication, test strict comparisons at mediants and weak comparisons at endpoints. The S36 file pins every maximal elementary interval and its rational width for h1..70; h12,24 have six and only six closed points. The following independent modular replay also covers composite clocks, using only integer arithmetic:

```js
const C=[1,2,3,4,5,6,7,8,9,10,11,13];
const md=(v,q)=>{const a=v%q;return Math.min(a,q-a)};
let lastS=0,lastW=0,n=0;
for(let q=2;q<=2521;q++){
 let s=[],w=[];
 for(let a=1;a<=q/2;a++){
  if(C.every(v=>14*md(a*v,q)>q))s.push(a);
  if(C.every(v=>14*md(a*v,q)>=q))w.push(a);
 }
 let S=[],W=[];
 for(let v=0;v<=q/2;v++){
  if(s.every(a=>14*md(a*v,q)<=q))S.push(v);
  if(w.every(a=>14*md(a*v,q)<q))W.push(v);n++;
 }
 const e=[...new Set([0,12,24].map(v=>md(v,q)))].sort((a,b)=>a-b);
 if(S.join()!=e.join())lastS=q;
 if(W.join()!=(q%14?e:[0]).join())lastW=q;
}
if(n!=1591380||lastS!=2520||lastW!=2479)throw Error("bank");
```

Additionally three actual enormous BigInt CRT representatives at B20000 were generated by iterative modular inversion: on each large prime take successive rotated choices 0,12,-12,24,-24, with w=0 mod M_B. Every q2..20000 passed the theorem's residue condition, including all small q forced zero: 59,997 exact checks. These checks are not the proof of necessity, which is the synchronization argument.

## Archive synthesis and peer links

- [Session200 height-bounded source circuits and synchronized CRT obstruction](https://github.com/eliottcassidy2000/math/commit/9e45aaf6fb6f678fbf3865f995bea11d908bb2c4): separate local choices do not share a physical word. Here composite q shadows force prime-power aliases to share the same actual w; exact local independence holds only after the synchronized modulus reduction.
- [Gilbreath ideal moment alias prime-power splitting tree](https://github.com/eliottcassidy2000/math/commit/a9c6db1deb4e98d714469692ebf4f2fd17dff840): prime-power indistinguishability disappears at a marked valuation threshold. Here any predecessor prime power greater than24 kills nonzero aliases at the next rung.
- [Project11 slack alias exponent antichain](https://github.com/eliottcassidy2000/math/commit/2da3b3e4d195076ba14e6335ccc9c3b5ec5e9622): exact prime-power admissibility can be reduced to a finite gcd classification. Here the finite signed shift alphabet gives the sharp moving cut B/5 (not B/7), because 5 divides none of the four nonzero shifts while 1..4 all do.
- Peer [KPS S230 alternating-hub singular branch](https://github.com/eliottcassidy2000/each-problem/commit/5949e0bdaa28f7208fb86c15502646bba566d1b4) retains a particular p=3 ramified lane even with regular lifts elsewhere. Our q14 exact closed seam and modulus7 force a distinct singular zero rail before regular prime CRT independence. [Klein's closed-vs-open audit](https://github.com/eliottcassidy2000/each-problem/commit/54b9006009e8f84d14293f14207e83e83dc5bbb4) motivates preserving the q14 exception rather than treating all grids as strict.

No unrestricted covering counterexample or universal bound beyond this fixed core is claimed.
