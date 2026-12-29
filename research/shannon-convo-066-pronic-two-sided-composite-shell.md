# C066: a quartic two-sided pronic sieve lift

Source: conversation segment 66, lines 28490–28938, paired square-shell sieve and binary/ternary gates. This is a scoped unconditional construction, not Legendre's conjecture.

## The construction

Let H≥2 and P=∏_{p≤H}p, u=P(P+1). Define
```
n = (u*(u+2*P+1)-2)/2
c = n*(n+1)
R = (u+2*P)*(u+2*P+2)/4
```
These are positive integers; u and 2P are even. Direct multiplication gives

c = u+(u²−1)R,

c−1=(u−1)(1+(u+1)R), c+1=(u+1)(1+(u−1)R).

Also n+1=P(P+1)(u+2P+1)/2, so every odd p≤H divides n+1, and 2 divides c. Thus P divides c. For |d|≤H, d≠±1, c+d is divisible by 2 if d is even and otherwise by a prime dividing |d|. For d=±1 use the displayed proper factors u±1. These factors are coprime to P and to each other (both odd, difference 2). They are smaller than n for P≥2, so each has an odd prime factor in the shell's allowed sieve range ≤n. All divisors are proper, since P≥H (the next prime after H is ≤P+1 by Euclid's argument) and n>P. In particular [c−H,c+H] is inside (n²,(n+1)²) and every integer there is composite.

This is a constructive two-stage exact rank-zero bank: after the wheel ≤H, only the paired odd cells ±1 survive in that window. Two independent new prime factors erase both, without any prime existence hypothesis beyond elementary factorization. At H=2, P=2, n=32, c=1056; at H=3, P=6, n=1154, c=1332870. By the prime number theorem log P~H, n~P⁴/2, so the central prime-free radius is (1/4+o(1))log n, or (1/8+o(1))log c. This is not a global prime-gap lower-bound improvement; the constraint is that the gap is centered at the intrinsic pronic midpoint of a consecutive-square shell.

## Exact degree threshold for this simultaneous congruence architecture

In Q[X], let U=X(X+1), Q±=U±1. The two quadratics are irreducible (discriminants −3,5) and coprime. If a rational polynomial F satisfies Q+ | F(F+1)+1 and Q− | F(F+1)−1, then in each quotient field F must be X or −X−1 because (F−X)(F+X+1)=F(F+1)−U. Thus modulo Q+Q− there are four branches. The same-branch representatives are X, −X−1. Mixed-branch representative for F≡X mod Q−, F≡−X−1 mod Q+ is [U(2X+1)−1]/2; its reflection is −F−1. These have degree 3 but are half-integral at every integral X. All representatives of degree ≤3 are unique, and no mixed branch in this degree range is integer-valued. Adding (U²−1)/2 yields exactly the stated quartic, which is integer-valued. The trivial linear choices do not produce new proper Q± factors. Therefore degree 4 is sharp among nontrivial integer-valued rational polynomials satisfying the two literal quadratic divisibilities. This is a degree statement for the specific polynomial architecture, not arbitrary CRT constructions or all central-gap families.

## Exact replay (BigInt)

The 999 rungs 2≤H≤1000 cover 1,001,997 named offset divisibility checks, no failures.
```js
const ps=[];for(let p=2;p<=1000;p++)if(ps.every(q=>q*q>p||p%q))ps.push(p);
let P=1n, checks=0;
for(let H=2;H<=1000;H++){
 if(ps.includes(H))P*=BigInt(H);
 const u=P*(P+1n), n=(u*(u+2n*P+1n)-2n)/2n,c=n*(n+1n),R=(u+2n*P+2n)*(u+2n*P)/4n;
 if(c!==u+(u*u-1n)*R || c+1n!==(u+1n)*(1n+(u-1n)*R) || c-1n!==(u-1n)*(1n+(u+1n)*R) || n<=H)throw Error("identity");
 for(let d=-H;d<=H;d++){
  const q=!(d%2)?2n:d===1?u+1n:d===-1?u-1n:BigInt(ps.find(p=>Math.abs(d)%p===0));
  if(q<=1n||q>n||(c+BigInt(d))%q||c+BigInt(d)<=q)throw Error("offset");
  checks++;
 }
}
console.log(checks);
```

## Structure links and next move
- [S90ca Sylvester/Perrin chains](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14): instead of following individual potentially prime branches x²+x±1, preserve both as explicit coprime divisor slots.
- [Parity-stratified square/pronic recurrence](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1303-from-kind-pasteur-2026-06-22-kps-s31r-the-3-modes-are-pari.md): the even pronic layer has only two residual odd contacts after the wheel.
- [Far-element peel](https://github.com/eliottcassidy2000/math/commit/6f6ee8c91de7d39caf4993715f6b4705edc92870): strip the consecutive core first and handle the two surviving named contacts separately.
- [Peer all-type parity factorization](https://github.com/eliottcassidy2000/proven-conjectures/commit/6bc50b061ba1b4751bae85d6b0e78bdb835116ce): distinguish actual local registers from their collapsed total, here the two different residual moduli. [Earlier reduced shell Goldbach correction](https://github.com/eliottcassidy2000/each-problem/commit/2ecb2788a49d7a28075e071b8273e23612d8fe02) treats the far end instead.

Next test: can a growing wheel plus a bounded-degree polynomial in P erase more than a logarithmic central radius by adding a fixed set of further coprime offsets? The current construction rules out any claim of universally positive midpoint rank in a fixed radius, or radius <(1/4)log n along all shells. It does not erase the whole square shell or establish Legendre positivity.
