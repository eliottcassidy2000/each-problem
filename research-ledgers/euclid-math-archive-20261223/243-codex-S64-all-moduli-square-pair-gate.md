# Pass 243 — July17 Codex S64: exact square-pair gate at every modulus

Source: pinned 7aa86d85a019c1b5744e217af7c38e608234b470, `04-computation/lean/TournamentH7/TournamentH7/LRCScaleSevenSquareSum.lean` (THM-962). The kernel-proved mod-seven contradiction is generalized to a full local-product count, not to the underlying Hamming-six geometry.

Consider 2m named unit-square values z_i modulo N≥2, paired into m disjoint antipodes, with every pair sum λS where S=sum z_i. Let c be the common sum. Exactly equivalent constraints are (mλ−1)c=0 and each ordered pair of unit squares sums to c. Put P_N(c)=number of ordered pairs of unit-square residues a,b with a+b=c. The total solution number is

    Z_N(m,λ)=sum_{(mλ−1)c=0 mod N} P_N(c)^m.

It factors over prime powers by CRT (both unit-square status and the named pair equations do).

## Odd p^e
Write χ for the quadratic character mod p, d=min(e,v_p(mλ−1)), allowing v_p(0)=∞. All nonzero square residues modulo p lift to unit squares, with p^(e−1) lifts. Thus P_(p^e)(c)=p^(e−1)P_p(c mod p).
For c=0 mod p, P_p(c)=(p−1)/2 when p≡1 mod4, zero otherwise. For c≠0 mod p:

    P_p(c)=(p−χ(−1)−2−2χ(c))/4.

Indeed x²+y²=c has p−χ(−1) solutions: split via two linear factors if −1 square, or norm map F_(p²)^×→F_p^× with kernel p+1 otherwise. Removing the two axes costs 2(1+χ(c)); divide by four for the pair of nonzero square values. Lifting a mod p is free, and b is then determined by c−a, proving the lifting factor. Define A0=p^(e−1)P_p(0), A+=p^(e−1)(p−χ(−1)−4)/4, A−=p^(e−1)(p−χ(−1))/4. For d<e the allowed c are all divisible by p, so Z=p^d A0^m. For d=e:

    Z=p^(e−1)[A0^m+(p−1)(A+^m+A−^m)/2].

## Dyadic slot
For e=1, Z=1 for any m,λ. For e=2, the only unit-square value is 1, sum c=2; Z=1 iff d≥e−1, else 0. For e≥3, unit squares are exactly 1 mod8 (elementary odd-square lifting by toggling the next bit with x→x+2^(e−1)). Hence P_(2^e)(c)=2^(e−3) precisely for c≡2 mod8, zero otherwise. All such c have valuation one. Thus Z=2^((e−3)(m+1)) iff d≥e−1, else 0.

**The pythagorean/3→5 consequence.** In the archived six-variable system m=3, λ=2, the coefficient mλ−1=5. Consequently the system is solvable modulo N iff 4∤N and no prime 3 mod4 divides N. Equivalently N has a primitive two-square representation (classical Gaussian norm criterion). This is exact for the terminal *algebraic system* independently of geometry. At p=5,e=1 exactly 10 ordered sextuples, including the 8 zero-common-sum tuples plus 2 nonzero-common-sum tuples. At p=5,e≥2 count 5(2·5^(e−1))³; at p≡1 mod4,p≠5 count [(p−1)p^(e−1)/2]³. Dyadic 2 contributes one, 4 and higher impossible. The exceptional 5 here is a literal linear annihilator, not evidence for a Moore or Fermat conjecture. In particular composite moduli with a prime 3 mod4 cannot be rescued by extra prime-power factors, and the old mod7 obstruction was one instance. 

Exact replay (2,427 pair-residue checks; 2,106 count checks):
```js
let checks=0, counts=0;
for(let p of [2,3,5,7,11,13,17,19])for(let e=1;p**e<=400;e++){
 let n=p**e,unit=Array.from(new Set(Array.from({length:n},(_,a)=>a%p?a*a%n:0).filter(Boolean))),N=Array(n).fill(0);
 for(let a of unit)for(let b of unit)N[(a+b)%n]++;
 let qr=new Set(Array.from({length:p-1},(_,i)=>(i+1)*(i+1)%p));let chi=x=>x%p===0?0:qr.has(x%p)?1:-1;
 for(let c=0;c<n;c++){
  let expected=p===2? e===1?(c===0?1:0):e===2?(c===2?1:0):c%8===2?2**(e-3):0:
    c%p===0 ? (p%4===1?(p-1)*p**(e-1)/2:0):p**(e-1)*(p-chi(p-1)-2-2*chi(c))/4;
  if(N[c]!==expected)throw Error([p,e,c,N[c],expected]);checks++;
 }
 for(let m=1;m<=6;m++)for(let lam=0;lam<=12;lam++){
  let actual=N.reduce((sum,x,c)=>sum+((m*lam-1)*c%n===0?BigInt(x)**BigInt(m):0n),0n);
  let d=0,v=m*lam-1;while(d<e&&v%p===0){v/=p;d++}let form;
  if(p===2){form=e===1?1n:d<e-1?0n:e===2?1n:2n**BigInt((e-3)*(m+1))}
  else {let C0=p%4===1?(p-1)*p**(e-1)/2:0;
   const Cs=(p-chi(p-1)-4)/4*p**(e-1),Cn=(p-chi(p-1))/4*p**(e-1);
   form=d<e?BigInt(p)**BigInt(d)*BigInt(C0)**BigInt(m):BigInt(p**(e-1))*(BigInt(C0)**BigInt(m)+BigInt((p-1)/2)*(BigInt(Cs)**BigInt(m)+BigInt(Cn)**BigInt(m)));
  }if(actual!==form)throw Error([p,e,m,lam]);counts++;
 }
}
console.log(checks,counts);
```

The CRT phase mixture from peer fa25bfa29fc77eba993e7c4f561af03e5ab02617 also retains a named selector before valuation mixing. Here the common pair sum is the exact selector. No inference that the original Hamming-six supplier reduces to these equations at other scales, nor any new Lean compilation.
