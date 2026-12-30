# S116m3 transfer 638 — a sharp two-sheet cyclotomic collision tariff

Source [S116m3](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e), full script and output read. The identity P(a)=Φ6(a)=a²−a+1=N(a+ω) is correct; P(3)=7 and P(5)=21. Both are norm values (21=(5+ω)(5+ω²)); primitive sixth roots are −ω and −ω², not ω and ω². No Chan–Pak explanation follows from the two coincidences. The actual two conjugate norm sheets do give an exact divisor law with a natural {2,4,8} cutoff.

## Sharp theorem
For any nonzero integer shift h let S(h) be the full part of |h| supported on primes p≡1 mod3, with multiplicities. Write oddpart(t)=t/2^v₂(t). Then

    max_{a∈Z} gcd(P(a),P(a+h))
      = G(h)=S(h) · oddpart(h²+3).

Moreover the maximum is attained on precisely 2^ω(S(h)) residue classes modulo G(h), where ω(S) is the number of distinct prime factors (0 for S=1). This completely determines the worst multiplicative overlap, not merely a generic resultant bound.

Examples:
* h=1: G=1, all adjacent values coprime.
* h=2: G=7, exactly one residue class mod7, a≡3 or equivalently −4.
* h=4: G=19, exactly one residue class a≡8 mod19.
* h=8: G=67, exactly one residue class a≡30 mod67.
* h=3: G=3, a≡2 mod3.
* h=7: G=7·13=91 with two same-sheet choices at 7 and one opposite-sheet choice at 13.

The examples 2,4,8 give exactly 7,19,67, and they are pairwise coprime, so three shifts with two of those distinct pair differences cannot share a nontrivial divisor. This is an exact cyclotomic analogue of the twin-prime-sandwich candidate discussion, not a theorem that the two polynomial values are prime.

## Proof at each prime power
P(a) is always odd. At p=3, it is divisible by 3 iff a≡2 mod3, and writing a=2+3t gives P(a)=3(1+3t+3t²), so v₃ exactly1. Thus simultaneous 3 occurs iff 3|h, exactly reflected by the factor 3 in h²+3 in this case.

At p>3, any root of P mod p is a primitive sixth root, so p≡1 mod3. There are exactly two roots mod every p^e by simple Hensel lifting, namely r and 1−r, with difference a unit. Two values P(a),P(a+h) vanish mod p^e iff

* same sheet: h≡0 mod p^e and a is either root (two choices);
* opposite sheet: 2a+h−1≡0 mod p^e and h²+3≡0 mod p^e (one choice).

Indeed the opposite candidate a=(1−h)/2 mod p^e satisfies 4P(a)=h²+3 modulo p^e. These two cases are exclusive at p>3 since p cannot divide both h and h²+3. Conversely every p>3 divisor of h²+3 is split: −3 is a quadratic residue, so the same quadratic equation has roots. This follows directly from existence of a primitive order6 residue, no reciprocity needed. Therefore the largest allowable valuation at a split p is v_p(h) or v_p(h²+3), whichever is nonzero. Taking the product of the allowed prime powers gives exactly G(h), and all local choices combine by CRT without interference. For odd h the 2-primary part h²+3 has valuation2 (h²=1 mod8), and for even h it has valuation0. The formula counts all attaining residue classes because the same-sheet slots have two choices, the opposite and ramified ones one each.

The complete distribution for an observed common divisor also follows: for every d|G(h), the number of a mod d satisfying d|both values is 2^{ω(gcd(d,S(h)))}. Thus uniform a mod G, the upper-tail probability Pr[d|gcd] is this count divided by d. Möbius inversion gives exact probability of each divisor, with independent prime digits ONLY after identifying the same/opposite sheets.

## Multi-offset extension
For any finite list of distinct integer offsets containing 0, at p>3 simultaneous divisibility by p^e is possible precisely if:
1. p≡1 mod3 and the offsets occupy one residue class mod p^e (two choices for base a), OR
2. p≡1 mod3 and the offsets occupy exactly two residue classes mod p^e whose difference d satisfies d²+3≡0 mod p^e (one base choice).
Three distinct residue classes cannot be covered by two sheets. At p=3 the maximum is just 3 if all offsets agree mod3 (one choice). The maximum multi-offset gcd is computed by intersecting pair upper bounds and then enforcing the per-prime two-sheet rule, and CRT attains it as before. In fact pair compatibility implies the multi-offset rule here at odd p>3: if three distinct residues had pair differences satisfying d²+3=0, after translate one to 0 the other two are opposite roots of that quadratic, whose difference doubles a root; its square is −12, not −3 mod p unless p divides9. So the multi-offset maximum is exactly the gcd of G(h_i-h_j) over distinct pairs. This last observation provides a very small all-order Helly test for this norm polynomial.

## Exact replay
500,500 direct checks for h=1..500, a=0..1000, plus constructed CRT witnesses attaining each of the 500 maxima. All pass. The computation checks gcds of actual polynomial values rather than relying on a prime-counting heuristic.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function factor(n){let f=[];for(let p=2;p*p<=n;p++)if(n%p===0){
 let q=1;while(n%p===0){n/=p;q*=p}f.push([p,q])}
 if(n>1)f.push([n,n]);return f}
function P(a){return a*a-a+1}
for(let h=1;h<=500;h++){
 let S=factor(h).filter(([p])=>p%3===1).reduce((a,[p,q])=>a*q,1),
 N=h*h+3;while(N%2===0)N/=2;let G=S*N;
 for(let a=0;a<=1000;a++)if(G%gcd(P(a),P(a+h)))throw Error("bound");
 let x=0n,M=1n;
 for(let [p,q] of factor(G)){
  let b=0;while(b<q&&(P(b)%q||P(b+h)%q))b++;
  if(b===q)throw Error("no local");
  let Q=BigInt(q),T=0n;while((x+M*T-BigInt(b))%Q!==0n)T++;
  x+=M*T;M*=Q;
 }
 const f=z=>z*z-z+1n;
 function gg(a,b){while(b)[a,b]=[b,a%b];return a}
 if(gg(f(x),f(x+BigInt(h)))!==BigInt(G))throw Error("attain");
}
```

Three archive lenses: [Eisenstein vs Farey mod-six](https://github.com/eliottcassidy2000/math/commit/65ac6bb80826b934e69862f58022a62e00af1d33), [Cayley cocycle torsion descent](https://github.com/eliottcassidy2000/math/commit/f00f59ee530092d44e5c1c084a6f24a0f3375d2c), [area observer fibers and coprime collision](https://github.com/eliottcassidy2000/math/commit/bff285e6cbf313584bd3c737250e04e88c132d45ae). The new [literal seven-cell radix](https://github.com/eliottcassidy2000/each-problem/commit/3987ded41430097590ce6c5e25e20b43098c05c0) explains why the two roots must remain named: conjugate lattice zooms are different local shores despite an equal norm. Compare [Shannon's shared-order separator](https://github.com/eliottcassidy2000/each-problem/commit/da6c3f2e592e5eac6e7cd10cfb0fc5a14dcc7793): the independence of CRT is available only after the common sheets have been read. No prime cutoff, actual prime adjacency, or Chan–Pak theorem claimed.
