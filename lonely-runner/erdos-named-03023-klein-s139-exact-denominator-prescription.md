# S139 transfer 741: prescribe the first witness denominator, including composites

Source logical index 3023, klein:2026-07-05:S139, [actual audit and reflection](https://github.com/eliottcassidy2000/math/commit/3dc8dd1cad3356181c9fa7e92669d5df07dbeaea). Read the underlying [KPS S11 refutation](https://github.com/eliottcassidy2000/math/commit/cdac14b3bf853cc311954c72ccefcb9bec546eb4), [literal pinned-only script](https://github.com/eliottcassidy2000/math/blob/cdac14b3bf853cc311954c72ccefcb9bec546eb4/04-computation/lrc_q50_pinned_only_dead_kps_S11.py), and [TemplateSurface through its definitions and EOF](https://github.com/eliottcassidy2000/math/blob/cdac14b3bf853cc311954c72ccefcb9bec546eb4/04-computation/lean/TournamentH7/TournamentH7/LRCTemplateSurface.lean). S139 correctly identifies the stale pinned-only banner. But failure of uniform finite denominator is not impossibility of finite-height certificates (S138 explicitly supplies them), nor of a structural argument. Here is an exact constructive strengthening of S11, not a new Lean replay.

## Theorem: exact denominator prescription

For EVERY integer Q>=32 with at most 10 distinct prime divisors, there exist arbitrarily high primitive 13 distinct positive speeds, with maximum/minimum ratio tending to 1, satisfying the actual nonzero/covering/compressed/primitive/argmax hypotheses of TemplateDichotomy, with non-tight primitive 12-speed base. For both the base AND the full 13-speed family, the least positive denominator of any witness is EXACTLY Q, simultaneously at every threshold 0<r<=1/3. In fact all smaller positive denominators have a literal zero-distance owner in the base. If primitivity is required only on the full family (as in the actual source), the result holds with up to 11 distinct prime factors.

Proof. Factor Q into distinct prime powers p^a. Put B=lcm(1,...,Q). For each p|Q, assign one named owner with required divisor

    M_p = lcm {1<=s<Q : p^a does NOT divide s}.

Then M_p|B and gcd(M_p,Q)=Q/p. To see this, at p the maximum included exponent is a-1 (p^(a-1)<Q), while each other full prime-power factor of Q is less than Q and occurs among the included s. The prime-power case has no other factors and is identical. Choose b_p modulo B with

    b_p ≡ 0 mod M_p,
    b_p ≡ floor(p/2) (Q/p) mod Q.

This is consistent by the displayed gcd; explicitly choose b_p=k M_p mod B for the single residue of k mod p satisfying the second congruence. For every s<Q there is SOME missing full prime-power factor p^a (else Q|s). Thus s divides that M_p and hence the corresponding speed.

Choose a unit A modulo Q with Q/2-2<=A<=Q/2: if Q odd use (Q-1)/2; if 4|Q use Q/2-1; otherwise Q≡2 mod4 and use Q/2-2. In all three cases gcd(A,Q)=1. Choose b_* in [0,B) congruent A mod Q and 1 modulo the maximal divisor C of B coprime to Q. Then gcd(b_*,B)=1, even when B contains larger powers of primes dividing Q than Q itself.

Use the first omega(Q) offsets for owners b_p and all remaining offsets for b_*. With indices i=0,...,12, define

    v_i = (T+i)B + b_i,    T>=30.

They are strictly increasing and all lie between TB and (T+13)B, so all ratios are less than 43/30<2. At least the last two speeds share the free offset and differ by B, proving full gcd=1. With omega(Q)<=10 the base also contains two such consecutive free entries, proving base gcd=1. The argmax is i=12. Every s<Q divides some base speed; hence CoveringFamily (2..14) holds and even the zero-or-pair pin condition through 25 is satisfied by a literal zero. The compressed inequality |v_i|<=13|v_j| for some j!=i follows immediately. The 12-card cannot consist of distinct positive multiples c*j for j in 1..12 because that would be the entire AP c,2c,...,12c of ratio 12. It is thus non-tight irrespective of the base gcd.

At t=1/Q, each owner has distance floor(p/2)/p>=1/3, and each free site has distance A/Q>=1/2-2/Q>=1/3. Therefore EVERY radius r in (0,1/3] is attained on this literal Q-grid, whereas every smaller denominator s has a speed divisible by s, independent of numerator. This also excludes unreduced representative templates with s<Q.

Furthermore t=1/(2v_12) gives the entire bank distance at least T/[2(T+13)], tending to 1/2. Thus these are genuinely very loose real families, not hypothetical counterexamples to LRC. For T=30 the maximum is at most 43B, and B is exactly exp(psi(Q)), where psi denotes the Chebyshev prime-power sum. No asymptotic prime-number estimate is required for the elementary height bound. This fills the entire prescribed-denominator range with omega(Q)<=11, not just a sequence of million-scale search hits; for any desired bound choose an arbitrarily large prime power Q.

## Sharp count of literal zero owners

For a target Q, in ANY construction killing every s<Q by a speed divisible by s, yet with a witness of positive margin on denominator Q, at least omega(Q) distinct speeds must own the small denominators. For each p|Q, the modulus Q/p must have an owner. One runner cannot own both Q/p and Q/p' for distinct p,p', since their lcm is Q and that would kill all Q-witnesses. The M_p construction uses exactly omega(Q) designated owners for the entire lower bank (the other sites are coprime to B, so add no owners for s>1). This lower bound is on literal zero certificates, not all possible ways to obstruct a rational grid by nonzero near-zero residues.

## Exact replay

All Q=32..200 (169 successive target denominators, including composites) pass; every s<Q has a literal divisor in the base, and at Q the full 13-card minimum is at least 1/3. Q=60 has three owners and positive witness margin 20/60. This is an independent BigInt replay. Code:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const powp=(n,p)=>{let z=1;while(n%p===0){n/=p;z*=p}return z};
const primes=n=>{let a=[];for(let p=2;p<=n;p++)if(n%p===0&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d))a.push(p);return a};
const inv=(x,m)=>{let a=x,b=m,u=1n,v=0n;while(b){let k=a/b;[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]}return (u%m+m)%m};
function make(q){let P=primes(q),Q=BigInt(q),B=1n;for(let s=1;s<=q;s++)B=lcm(B,BigInt(s));let a=BigInt(Math.floor(q/2));while(gcd(a,Q)!==1n)a--;let C=B;for(let p of P){let t=BigInt(p);while(C%t===0n)C/=t}let free=a;if(C>1n)free+=Q*(((1n-free)*inv(Q,C)%C+C)%C);
free=(free%B+B)%B;if(gcd(free,B)!==1n||free%Q!==a)throw Error("free "+q);let offsets=[];for(let p of P){let M=1n,pa=powp(q,p);for(let s=1;s<q;s++)if(s%pa!==0)M=lcm(M,BigInt(s));let g=gcd(M,Q);if(g!==Q/BigInt(p))throw Error("gcd");let z=BigInt(Math.floor(p/2))*g,k=0n;while((k*M)%Q!==z)k++;offsets.push((k*M)%B)}
while(offsets.length<13)offsets.push(free);
let V=offsets.map((b,i)=>30n*B+BigInt(i)*B+b);if(V.reduce(gcd)!==1n||V.slice(0,12).reduce(gcd)!==1n)throw Error("primitive");for(let s=1;s<q;s++)if(!V.slice(0,12).some(x=>x%BigInt(s)===0n))throw Error("guard");let mar=V.map(v=>{let r=v%Q;return r<Q-r?r:Q-r}).reduce((x,y)=>x<y?x:y);if(3n*mar<Q)throw Error("margin");return {q,omega:P.length,mar:mar.toString()}}
for(let q=32;q<=200;q++)make(q);console.log("169 target denominators verified");
```

Three fresh archive lenses:
- [Prime-power occupancy for offset LCM means](https://github.com/eliottcassidy2000/math/commit/19783fcab79942e94f241e1f044ae627c470e11e): the factorwise exact lcm is the true register, not the product of marks.
- [Affine holonomy denominator obstruction](https://github.com/eliottcassidy2000/math/commit/6069004e6f0b31de39ddfb5a495d23d11ec7bec0): locally factored denominator requirements, but the integral global lift must maintain each label.
- [Shallow Pollock primitive residue anchor](https://github.com/eliottcassidy2000/math/commit/7cc19ee72b9c6081183a04e0e94fb3bdc5196803): a named primitive affine anchor is retained, analogous to the free duplicate offset here.

Peer [recurrence-core weighted outsider antichain](https://github.com/eliottcassidy2000/each-problem/commit/9dab990f09fdc450ae1dba484cea2ede9b062f3c) gives a single real safe interval for full core plus tail with explicit conditions. Our full-card bank has a single threshold witness too, even while ANY fixed finite rational time bank can be defeated. Thus a minimal cardinality of one is radically different from a uniform bound on denominators. This is a source-precise obstruction to the fixed-template program, not a disproof of real TightLooseDichotomy or a proof of general LRC.
